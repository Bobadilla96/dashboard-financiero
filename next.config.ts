import type { NextConfig } from 'next';

const isGitHubActions = process.env.GITHUB_ACTIONS === 'true';
const repository = process.env.GITHUB_REPOSITORY?.replace(/^[^/]+\//, '') ?? '';
const basePath = isGitHubActions && repository ? `/${repository}` : '';

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true
  },
  ...(basePath
    ? {
        basePath,
        assetPrefix: `${basePath}/`
      }
    : {})
};

export default nextConfig;