'use client'

import { useState } from 'react'
import { Ikon } from '@/components/ikon'
import { layar } from '@/lib/hinpos'

/** Tumpukan layar asli aplikasi. Layar yang dipilih maju ke depan. */
export function TurLayar() {
  const [aktif, setAktif] = useState(0)
  const banyak = layar.length

  return (
    <div className="tur">
      <div className="tur-daftar" role="tablist" aria-label="Layar aplikasi" aria-orientation="vertical">
        {layar.map((item, urutan) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`tab-${item.id}`}
            aria-selected={urutan === aktif}
            aria-controls="tur-layar"
            tabIndex={urutan === aktif ? 0 : -1}
            onClick={() => setAktif(urutan)}
            onKeyDown={(event) => {
              const geser = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key]
              if (!geser) return
              event.preventDefault()
              const tujuan = (aktif + geser + banyak) % banyak
              setAktif(tujuan)
              document.getElementById(`tab-${layar[tujuan].id}`)?.focus()
            }}
          >
            <Ikon nama={item.id} />{item.nama}
          </button>
        ))}
      </div>
      <div className="tur-isi" id="tur-layar" role="tabpanel" aria-labelledby={`tab-${layar[aktif].id}`}>
        <div className="tumpukan">
          {layar.map((item, urutan) => {
            const jarak = (urutan - aktif + banyak) % banyak
            return (
              <img
                key={item.id}
                src={`/layar/${item.id}.webp`}
                alt={jarak === 0 ? `Layar ${item.nama} HINPOS` : ''}
                aria-hidden={jarak !== 0}
                width={1600}
                height={1000}
                loading="lazy"
                className={jarak === banyak - 1 ? 'lewat' : ''}
                style={{ '--jarak': Math.min(jarak, 4), zIndex: banyak - jarak } as React.CSSProperties}
              />
            )
          })}
        </div>
        <p>{layar[aktif].teks}</p>
      </div>
    </div>
  )
}
