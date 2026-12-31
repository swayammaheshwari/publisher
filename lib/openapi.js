// Turns an OpenAPI 3 or Swagger 2 document into simple data for the endpoint pages.
const METHODS = ['get', 'post', 'put', 'patch', 'delete', 'head', 'options'];

function lookup(spec, ref) {
  return ref
    .replace(/^#\//, '')
    .split('/')
    .reduce((value, key) => value?.[key.replace(/~1/g, '/').replace(/~0/g, '~')], spec);
}

// Replaces local $ref links with the thing they point to, and merges allOf.
function resolve(spec, value, seen = []) {
  if (Array.isArray(value)) return value.map((entry) => resolve(spec, entry, seen));
  if (!value || typeof value !== 'object') return value;
  if (typeof value.$ref === 'string') {
    // Stop when a schema contains itself.
    if (seen.includes(value.$ref) || seen.length > 8) return { type: 'object' };
    return resolve(spec, lookup(spec, value.$ref) ?? {}, [...seen, value.$ref]);
  }
  const result = Object.fromEntries(
    Object.entries(value).map(([key, entry]) => [
      key,
      key === 'example' || key === 'examples' ? entry : resolve(spec, entry, seen),
    ])
  );
  if (!Array.isArray(result.allOf)) return result;
  const { allOf, ...rest } = result;
  return allOf.reduce(
    (merged, part) => ({
      ...merged,
      ...part,
      properties: { ...merged.properties, ...part.properties },
      required: [...(merged.required ?? []), ...(part.required ?? [])],
    }),
    rest
  );
}

function sample(schema, depth = 0) {
  if (!schema || depth > 6) return null;
  if (schema.example !== undefined) return schema.example;
  if (schema.default !== undefined) return schema.default;
  if (schema.enum) return schema.enum[0];
  const variant = schema.oneOf?.[0] ?? schema.anyOf?.[0];
  if (variant) return sample(variant, depth + 1);
  if (schema.properties || schema.type === 'object') {
    return Object.fromEntries(
      Object.entries(schema.properties ?? {}).map(([key, value]) => [key, sample(value, depth + 1)])
    );
  }
  if (schema.type === 'array') return [sample(schema.items, depth + 1)];
  if (schema.type === 'integer' || schema.type === 'number') return 0;
  if (schema.type === 'boolean') return true;
  if (schema.format === 'date-time') return '2026-01-01T00:00:00Z';
  if (schema.format === 'date') return '2026-01-01';
  if (schema.format === 'email') return 'user@example.com';
  return 'string';
}

function typeName(schema = {}) {
  if (schema.type === 'array') return `${typeName(schema.items)}[]`;
  if (schema.oneOf || schema.anyOf) return 'one of';
  if (Array.isArray(schema.type)) return schema.type.join(' | ');
  return schema.type ?? (schema.properties ? 'object' : 'string');
}

// A flat list of body fields, with nested ones indented and their example values.
function fields(schema, example, depth = 0) {
  if (!schema || depth > 4) return [];
  if (Array.isArray(example)) example = example[0];
  if (schema.type === 'array') return fields(schema.items, example, depth);
  return Object.entries(schema.properties ?? {}).flatMap(([name, value]) => [
    {
      name,
      depth,
      type: typeName(value),
      required: Boolean(schema.required?.includes(name)),
      description: value.description ?? '',
      value: ['string', 'number', 'boolean'].includes(typeof example?.[name])
        ? String(example[name])
        : '',
    },
    ...fields(value, example?.[name], depth + 1),
  ]);
}

function mediaExample(media) {
  if (!media) return undefined;
  if (media.example !== undefined) return media.example;
  const first = Object.values(media.examples ?? {})[0];
  if (first?.value !== undefined) return first.value;
  return media.schema ? sample(media.schema) : undefined;
}

function pickContent(content = {}) {
  const type = Object.keys(content).find((key) => key.includes('json')) ?? Object.keys(content)[0];
  return type ? [type, content[type]] : [null, null];
}

function authFields(spec, operation) {
  const schemes = spec.components?.securitySchemes ?? spec.securityDefinitions ?? {};
  const requirement = (operation.security ?? spec.security ?? [])[0] ?? {};

  return Object.keys(requirement).flatMap((key) => {
    const scheme = schemes[key];
    if (!scheme) return [];
    const base = {
      required: true,
      secret: true,
      type: 'string',
      description: scheme.description ?? '',
      placeholder: `<YOUR_${key.replace(/([a-z])([A-Z])/g, '$1_$2').replace(/\W+/g, '_').toUpperCase()}>`,
    };
    if (scheme.type === 'apiKey') return [{ ...base, name: scheme.name, in: scheme.in }];
    const basic = scheme.scheme === 'basic' || scheme.type === 'basic';
    return [
      {
        ...base,
        name: 'Authorization',
        in: 'header',
        prefix: basic ? 'Basic ' : 'Bearer ',
        placeholder: basic ? '<BASE64_CREDENTIALS>' : '<YOUR_TOKEN>',
      },
    ];
  });
}

function toParameter(parameter) {
  const schema = parameter.schema ?? parameter;
  const value = parameter.example ?? schema.example ?? schema.default ?? schema.enum?.[0];
  // Some files describe the key as a plain `authkey` header, so treat it as a secret here.
  const key = parameter.name?.toLowerCase() === 'authkey';

  return {
    ...(key && { secret: true, placeholder: '<YOUR_AUTHKEY>' }),
    name: parameter.name,
    in: parameter.in,
    type: typeName(schema),
    required: Boolean(parameter.required),
    description: parameter.description ?? '',
    value: value === undefined ? '' : String(value),
  };
}

function serverList(spec) {
  if (spec.servers?.length) {
    return spec.servers.map((server) =>
      // Fill {variables} in the server address with their defaults.
      server.url.replace(/\{(\w+)\}/g, (match, key) => server.variables?.[key]?.default ?? match)
    );
  }
  if (spec.host) return [`${spec.schemes?.[0] ?? 'https'}://${spec.host}${spec.basePath ?? ''}`];
  return [spec.basePath ?? ''];
}

export function parseSpec(spec) {
  const servers = serverList(spec);

  const operations = Object.entries(spec.paths ?? {}).flatMap(([route, rawItem]) => {
    const item = resolve(spec, rawItem);
    return METHODS.filter((method) => item?.[method]).map((method) => {
      const operation = item[method];
      const merged = new Map();
      for (const parameter of [...(item.parameters ?? []), ...(operation.parameters ?? [])]) {
        merged.set(`${parameter.in}:${parameter.name}`, parameter);
      }
      const all = [...merged.values()];
      const parameters = all.filter((p) => p.in !== 'body' && p.in !== 'formData').map(toParameter);

      for (const auth of authFields(spec, operation)) {
        const index = parameters.findIndex(
          (p) => p.in === auth.in && p.name.toLowerCase() === auth.name.toLowerCase()
        );
        if (index === -1) parameters.push(auth);
        else parameters[index] = { ...parameters[index], ...auth };
      }

      // Request body: OpenAPI 3 first, then the Swagger 2 styles.
      let [contentType, media] = pickContent(operation.requestBody?.content);
      const bodyParameter = all.find((p) => p.in === 'body');
      const formFields = all.filter((p) => p.in === 'formData');
      if (!media && bodyParameter) {
        [contentType, media] = ['application/json', { schema: bodyParameter.schema }];
      }
      if (!media && formFields.length) {
        contentType = 'application/x-www-form-urlencoded';
        media = {
          schema: {
            type: 'object',
            required: formFields.filter((p) => p.required).map((p) => p.name),
            properties: Object.fromEntries(formFields.map((p) => [p.name, p])),
          },
        };
      }
      const body = media
        ? { contentType, example: mediaExample(media) ?? {} }
        : null;
      if (body) body.fields = fields(media.schema, body.example);

      if (body && !parameters.some((p) => p.name.toLowerCase() === 'content-type')) {
        parameters.push({
          name: 'content-type',
          in: 'header',
          type: 'string',
          required: true,
          description: '',
          value: contentType,
        });
      }

      const responses = Object.entries(operation.responses ?? {}).map(([status, response]) => {
        const [, responseMedia] = pickContent(response.content);
        const example = responseMedia
          ? mediaExample(responseMedia)
          : response.examples?.['application/json'] ?? (response.schema && sample(response.schema));
        return { status, description: response.description ?? '', example: example ?? null };
      });

      const name = operation.operationId ?? operation.summary ?? `${method} ${route}`;
      return {
        name,
        title: operation.summary ?? name,
        description: operation.description ?? '',
        deprecated: Boolean(operation.deprecated),
        method: method.toUpperCase(),
        path: route,
        server: (operation.servers?.[0]?.url ?? servers[0]).replace(/\/$/, ''),
        tag: operation.tags?.[0] ?? '',
        parameters,
        body,
        responses,
      };
    });
  });

  return {
    title: spec.info?.title ? String(spec.info.title) : '',
    description: String(spec.info?.description ?? ''),
    version: spec.info?.version ? String(spec.info.version) : null,
    servers,
    operations,
  };
}
