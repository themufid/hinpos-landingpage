import { berkas, WA } from '@/lib/hinpos'

/**
 * Alamat unduhan di pos.hinaitech.com. Begitu dibuka, browser langsung menyimpan installernya
 * dan pengunjung tetap di halaman ini. Berkasnya disimpan di GitHub Releases.
 */
export async function GET(_: Request, { params }: { params: Promise<{ edisi: string }> }) {
  const { edisi } = await params
  const alamat = berkas[edisi as keyof typeof berkas]
  if (!alamat) return Response.redirect(new URL('/', _.url), 302)

  const ada = await fetch(alamat, { method: 'HEAD', redirect: 'manual', cache: 'no-store', signal: AbortSignal.timeout(5000) })
    .then((jawab) => jawab.status !== 404, () => true)
  if (ada) return new Response(null, { status: 302, headers: { location: alamat, 'cache-control': 'no-store' } })

  return new Response(
    `<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Unduhan HINPOS</title><body style="font:18px/1.6 system-ui;max-width:34em;margin:15vh auto;padding:0 20px;color:#15213f"><h1 style="line-height:1.15">Installernya sedang disiapkan</h1><p>Coba lagi beberapa saat lagi, atau minta berkasnya lewat <a href="${WA}">WhatsApp</a>.</p><p><a href="/">Kembali ke halaman HINPOS</a></p></body></html>`,
    { status: 503, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'retry-after': '600' } },
  )
}
