import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'

const archivo = localFont({
  src: './fonts/archivo.woff2',
  weight: '100 900',
  declarations: [{ prop: 'font-stretch', value: '62% 125%' }],
  variable: '--font-archivo',
  display: 'swap',
})

const deskripsi = 'Aplikasi kasir untuk warung, kafe, toko, laundry, bengkel, salon, dan semua jenis usaha. Unduh untuk Windows dan Android. Lifetime Rp 2.500.000, sekali bayar.'

export const metadata: Metadata = {
  metadataBase: new URL('https://pos.hinaitech.com'),
  title: 'HINPOS: aplikasi kasir untuk semua jenis usaha',
  description: deskripsi,
  keywords: ['aplikasi kasir', 'aplikasi kasir UMKM', 'aplikasi kasir offline', 'aplikasi kasir sekali bayar', 'POS Indonesia', 'kasir warung', 'kasir kafe', 'kasir laundry', 'kasir bengkel', 'HINPOS', 'HINAI Tech'],
  generator: 'HINAI Tech',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'HINPOS: aplikasi kasir untuk semua jenis usaha',
    description: deskripsi,
    type: 'website',
    locale: 'id_ID',
    siteName: 'HINPOS',
    images: [{ url: '/bagikan.jpg', width: 1200, height: 630 }],
  },
  icons: { icon: '/icon.png', apple: '/icon.png' },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#223a86',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={archivo.variable}>
      <body>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
