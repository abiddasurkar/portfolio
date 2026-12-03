const isGitHubPages = process.env.GITHUB_PAGES === 'true';
const basePath = isGitHubPages
  ? process.env.NEXT_PUBLIC_BASE_PATH || '/portfolio'
  : process.env.NEXT_PUBLIC_BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  ...(basePath
    ? {
        basePath,
        assetPrefix: `${basePath}/`,
      }
    : {}),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
