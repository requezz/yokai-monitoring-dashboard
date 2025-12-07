/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  sassOptions: {
    includePaths: ['./src/shared/ui/styles'],
  },
  output: 'standalone',
}

module.exports = nextConfig

