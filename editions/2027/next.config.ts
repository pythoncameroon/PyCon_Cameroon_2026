import type { NextConfig } from 'next';

const basePath = '/2027';

const nextConfig: NextConfig = {
  outputFileTracingRoot: __dirname,
  output: 'export',
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: { loader: 'custom', loaderFile: './lib/imageLoader.ts' },
  experimental: { globalNotFound: true },
};

export default nextConfig;
