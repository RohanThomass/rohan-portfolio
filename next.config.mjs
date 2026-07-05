/** @type {import('next').NextConfig} */

// When deploying to GitHub Pages under https://<user>.github.io/<repo>,
// set NEXT_PUBLIC_BASE_PATH="/<repo>" as an env var in your build step.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig = {
  output: 'export',
  basePath,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
