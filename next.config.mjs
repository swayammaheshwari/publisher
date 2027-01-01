// STATIC_EXPORT=1 builds plain files into out/, for hosts such as GitHub Pages.
// BASE_PATH is the sub-path they are served under, such as /publisher.
const basePath = process.env.BASE_PATH ?? '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(process.env.STATIC_EXPORT === '1' && { output: 'export', trailingSlash: true }),
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  devIndicators: false,
  turbopack: { root: import.meta.dirname },
  // Ship the content folders with the server build.
  outputFileTracingIncludes: { '/**': ['./main.json', './*/*.{md,yaml,yml,json}'] },
};

export default nextConfig;
