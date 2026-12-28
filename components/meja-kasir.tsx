'use client'

import { useEffect, useRef, useState } from 'react'
import { Ikon } from '@/components/ikon'
import { usaha } from '@/lib/hinpos'

const angka = (nilai: number) => nilai.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')

/** Meja kasir tiga dimensi: layar asli HINPOS, HP, dan printer yang mencetak struk sesuai jenis usaha. */
export function MejaKasir() {
  const [pilih, setPilih] = useState(0)
  const adegan = useRef<HTMLDivElement>(null)
  const { toko, barang, pakai } = usaha[pilih]
  const total = barang.reduce((jumlah, [, banyak, harga]) => jumlah + banyak * harga, 0)
  const bayar = Math.ceil(total / 50000) * 50000

  useEffect(() => {
    const el = adegan.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const gerak = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--ry', `${(event.clientX / innerWidth - 0.5) * 16}deg`)
        el.style.setProperty('--rx', `${(0.5 - event.clientY / innerHeight) * 7}deg`)
      })
    }
    addEventListener('pointermove', gerak, { passive: true })
    return () => {
      removeEventListener('pointermove', gerak)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="kasir3d">
      <div className="panggung" ref={adegan}>
        <div className="adegan">
          <div className="lantai" aria-hidden="true" />

          <div className="kotak monitor">
            <img className="depan" src="/layar/kasir.webp" alt="Layar Kasir HINPOS dengan daftar barang dan keranjang" width={1600} height={1000} fetchPriority="high" />
            <i className="kanan" /><i className="kiri" /><i className="atas" />
          </div>
          <div className="kotak leher" aria-hidden="true"><i className="depan" /><i className="kanan" /><i className="kiri" /></div>
          <div className="alas" aria-hidden="true" />

          <div className="kotak hp">
            <img className="depan" src="/layar/hp-dasbor.webp" alt="Dasbor HINPOS di HP" width={780} height={1600} />
            <i className="kanan" /><i className="kiri" /><i className="atas" />
          </div>

          <div className="kotak cetak">
            <i className="depan" /><i className="kanan" /><i className="kiri" /><i className="atas"><b /></i>
          </div>
        </div>

        {/* Kertas digambar di lapisan sendiri supaya tidak terpotong bidang 3D lain. */}
        <div className="adegan lapis">
          <div className="kotak cetak">
            <div className="kertas">
              <div className="struk" key={pilih}>
                <strong>{toko}</strong>
                <hr className="ganda" />
                <p className="judul-struk">Struk penjualan</p>
                <table>
                  <thead><tr><th>Barang</th><th>Qty</th><th>Jumlah</th></tr></thead>
                  <tbody>
                    {barang.map(([nama, banyak, harga, catatan]) => (
                      <tr key={nama}><td>{nama}{catatan ? <em>{catatan}</em> : null}</td><td>{banyak}</td><td>{angka(banyak * harga)}</td></tr>
                    ))}
                  </tbody>
                </table>
                <p className="total"><span>TOTAL</span><span>Rp {angka(total)}</span></p>
                <p className="baris"><span>Tunai</span><span>{angka(bayar)}</span></p>
                <p className="baris"><span>Kembali</span><span>{angka(bayar - total)}</span></p>
                <p className="salam">Terima kasih.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pilihan" id="usaha">
        <p id="label-usaha">Usaha Anda apa? Pilih, lalu lihat struknya.</p>
        <div role="group" aria-labelledby="label-usaha">
          {usaha.map(({ nama, ikon }, urutan) => (
            <button type="button" key={nama} aria-pressed={urutan === pilih} onClick={() => setPilih(urutan)}><Ikon nama={ikon} besar={18} />{nama}</button>
          ))}
        </div>
        <p className="pakai" aria-live="polite">{pakai}</p>
      </div>
    </div>
  )
}
