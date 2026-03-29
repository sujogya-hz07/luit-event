/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // If you want to disable Turbopack, you usually do it 
  // in your package.json scripts, not here.
}

export default nextConfig