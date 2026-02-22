/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export', // Required for S3 static hosting
  images: {
    unoptimized: true, // Required if using next/image with static export
  },
};

export default nextConfig;