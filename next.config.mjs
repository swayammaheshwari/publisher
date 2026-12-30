/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  turbopack: { root: import.meta.dirname },
  // Ship the content folders with the server build.
  outputFileTracingIncludes: { '/**': ['./main.json', './*/*.{md,yaml,yml,json}'] },
};

export default nextConfig;
