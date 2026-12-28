'use client'

import { useEffect, useState } from 'react'
import { Ikon, type NamaIkon } from '@/components/ikon'
import { TombolUnduh } from '@/components/tombol-unduh'

const menu: [string, string, NamaIkon][] = [
  ['#layar', 'Tampilan', 'dasbor'],
  ['#fitur', 'Fitur', 'stok'],
  ['#harga', 'Harga', 'harga'],
  ['#mulai', 'Cara mulai', 'mulai'],
  ['#panduan', 'Panduan', 'panduan'],
  ['#tanya', 'Tanya jawab', 'tanya'],
]

export function Navigasi() {
  const [buka, setBuka] = useState(false)

  useEffect(() => {
    if (!buka) return
    const tutup = (event: KeyboardEvent) => { if (event.key === 'Escape') setBuka(false) }
    addEventListener('keydown', tutup)
    return () => removeEventListener('keydown', tutup)
  }, [buka])

  return (
    <header className="nav">
      <div className="lebar">
        <a className="nav-logo" href="#beranda" onClick={() => setBuka(false)}><img src="/logo-hinpos.png" alt="HINPOS, ke atas halaman" width={792} height={278} /></a>
        <nav id="menu-utama" className={buka ? 'buka' : undefined} aria-label="Menu utama">
          {menu.map(([ke, nama, ikon]) => <a key={ke} href={ke} onClick={() => setBuka(false)}><Ikon nama={ikon} besar={18} />{nama}</a>)}
        </nav>
        <TombolUnduh kecil />
        <button type="button" className="nav-buka" aria-expanded={buka} aria-controls="menu-utama" onClick={() => setBuka(!buka)}>
          <Ikon nama={buka ? 'tutup' : 'menu'} />Menu
        </button>
      </div>
    </header>
  )
}
