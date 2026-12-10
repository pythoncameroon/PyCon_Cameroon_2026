import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // a stray lockfile in the home folder would otherwise be taken as the workspace root
  outputFileTracingRoot: __dirname,
  // The 2026 edition lives on its own site; nothing about it is kept here.
  async redirects() {
    return [{ source: '/report/2026', destination: 'https://cm.pycon.org/2026/en/', permanent: false }];
  },
};

export default nextConfig;
