/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: '.next',
  eslint: { ignoreDuringBuilds: true },
  output: 'export',
  images: { unoptimized: true },
};
module.exports = nextConfig;
