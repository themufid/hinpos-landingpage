// Penyimpan dan pengirim lisensi HINPOS (folder web/ di source code aplikasi).
const LICENSE_SERVER = process.env.HINPOS_LICENSE_SERVER || 'https://hinpos.hinaitech.com'

const privatePage = [
  { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'no-referrer' },
  { key: 'Cache-Control', value: 'no-store' },
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      { source: '/penjual', destination: '/penjual.html' },
      { source: '/api/penjual', destination: `${LICENSE_SERVER}/api/penjual` },
      { source: '/api/aktivasi/:path*', destination: `${LICENSE_SERVER}/api/aktivasi/:path*` },
    ]
  },
  async headers() {
    return [
      { source: '/penjual', headers: privatePage },
      { source: '/penjual.html', headers: privatePage },
    ]
  },
}

export default nextConfig
