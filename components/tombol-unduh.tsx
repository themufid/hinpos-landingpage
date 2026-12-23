'use client'

import { useEffect, useState } from 'react'
import { unduhan } from '@/lib/hinpos'

type DataAgen = { platform: string; getHighEntropyValues(petunjuk: string[]): Promise<{ platformVersion?: string; bitness?: string }> }

/** Windows 7, 8, 8.1, dan Windows 32-bit perlu installer tersendiri. */
async function windowsLama(): Promise<boolean> {
  const agen = navigator.userAgent
  if (!/Windows/.test(agen)) return false
  if (/Windows NT 6\./.test(agen)) return true
  // Chrome 107 ke atas selalu mengaku Windows 10, jadi versi aslinya ditanyakan langsung.
  const data = (navigator as Navigator & { userAgentData?: DataAgen }).userAgentData
  if (data) {
    const { platformVersion = '', bitness } = await data.getHighEntropyValues(['platformVersion', 'bitness'])
    return /^0(\.|$)/.test(platformVersion) || bitness === '32'
  }
  return !/Win64|WOW64|x64/i.test(agen)
}

export function TombolUnduh({ kecil = false }: { kecil?: boolean }) {
  const [lama, setLama] = useState(false)
  useEffect(() => {
    windowsLama().then(setLama, () => undefined)
  }, [])
  const url = lama ? unduhan.windowsLama.url : unduhan.windows.url
  if (kecil) return <a className="tombol kecil" href={url}>Unduh</a>
  return (
    <a className="tombol utama" href={url}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0 5-5m-5 5-5-5M4 20h16" /></svg>
      Unduh untuk Windows
    </a>
  )
}
