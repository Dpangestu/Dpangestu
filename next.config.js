/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true, // Melewati peringatan ESLint selama build
  },
  images: {
    unoptimized: true, // Menonaktifkan optimisasi gambar
  },
}

module.exports = nextConfig;
