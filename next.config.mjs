/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'muralgraffiti.es' }
    ]
  },
  headers: async () => ([{
    source: '/embed',
    headers: [
      { key: 'X-Frame-Options', value: 'ALLOWALL' },
      { key: 'Access-Control-Allow-Origin', value: '*' }
    ]
  }])
}
export default nextConfig
