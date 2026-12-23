import { berkas } from '@/lib/hinpos'

/** Begitu dibuka, browser langsung menyimpan installernya dan pengunjung tetap di halaman HINPOS. */
export async function GET(permintaan: Request, { params }: { params: Promise<{ edisi: string }> }) {
  const { edisi } = await params
  const lokasi = Object.hasOwn(berkas, edisi) ? berkas[edisi as keyof typeof berkas] : new URL('/', permintaan.url).toString()
  return new Response(null, { status: 302, headers: { location: lokasi, 'cache-control': 'no-store' } })
}
