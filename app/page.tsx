import { Ikon } from '@/components/ikon'
import { MejaKasir } from '@/components/meja-kasir'
import { Navigasi } from '@/components/navigasi'
import { TombolUnduh } from '@/components/tombol-unduh'
import { TurLayar } from '@/components/tur-layar'
import { fitur, HARGA, panduan, tanya, unduhan, usaha, WA } from '@/lib/hinpos'

const jumlahFitur = fitur.reduce((jumlah, kelompok) => jumlah + kelompok.isi.length, 0)

export default function Page() {
  return (
    <>
      <a className="lompat" href="#isi">Langsung ke isi</a>
      <Navigasi />

      <main id="isi">
        <section className="hero" id="beranda">
          <div className="lebar">
            <div className="hero-teks">
              <h1>Satu aplikasi kasir untuk semua jenis usaha.</h1>
              <p>Dari warung sampai bengkel, dari kafe sampai laundry. HINPOS mencatat penjualan, stok, dan laporan di komputer Anda, dan bisa dibuka dari HP.</p>
              <div className="aksi">
                <TombolUnduh />
                <a className="tombol garis" href={WA} target="_blank" rel="noopener noreferrer"><Ikon nama="wa" />Tanya lewat WhatsApp</a>
              </div>
              <p className="kecil">Versi {unduhan.versi}, gratis diunduh, aktif setelah lisensi dibayar.</p>
              <ul className="edisi">
                <li><a href={unduhan.windows.url}>Windows 10 dan 11</a> ({unduhan.windows.ukuran})</li>
                <li><a href={unduhan.windowsLama.url}>Windows 7, 8, 8.1, atau 32-bit</a> ({unduhan.windowsLama.ukuran})</li>
                <li><a href={unduhan.android.url}>Android 5.1 ke atas</a> ({unduhan.android.ukuran}), dipakai bersama komputer utama</li>
              </ul>
            </div>
            <MejaKasir />
          </div>
        </section>

        <section className="lebar bagian" id="layar">
          <h2>Ini tampilan aslinya</h2>
          <p className="pengantar">Semua gambar diambil langsung dari HINPOS {unduhan.versi} dengan toko dan angka contoh.</p>
          <TurLayar />
        </section>

        <section className="bagian ponsel" id="hp">
          <div className="lebar">
            <div>
              <h2>Di HP, menunya sama</h2>
              <p className="pengantar">Pindai QR dari komputer utama, lalu masuk dengan akun karyawan. Penjualan dari HP langsung tercatat di komputer toko.</p>
              <ul>
                <li><Ikon nama="hp" /><span><strong>Android</strong> memakai aplikasi APK, mulai versi 5.1.</span></li>
                <li><Ikon nama="dasbor" /><span><strong>iPhone dan tablet</strong> cukup lewat browser, tanpa memasang apa pun.</span></li>
                <li><Ikon nama="karyawan" /><span><strong>Izin tiap karyawan</strong> tetap berlaku di semua perangkat.</span></li>
              </ul>
              <div className="aksi"><a className="tombol garis" href={unduhan.android.url}><Ikon nama="unduh" />Unduh untuk Android</a></div>
            </div>
            <div className="ponsel-deret">
              {[['hp-menu', 'Menu HINPOS di HP'], ['hp-kasir', 'Kasir HINPOS di HP'], ['hp-dasbor', 'Dasbor HINPOS di HP']].map(([id, alt]) => <img key={id} src={`/layar/${id}.webp`} alt={alt} width={780} height={1600} loading="lazy" />)}
            </div>
          </div>
        </section>

        <section className="bagian cocok" aria-labelledby="judul-cocok">
          <div className="lebar">
            <h2 id="judul-cocok">Dipakai sesuai cara usaha Anda</h2>
            <p className="pengantar">Jual barang, jual jasa, atau keduanya. Usaha rumahan sampai yang punya beberapa kasir.</p>
            <dl>
              {usaha.map(({ nama, ikon, pakai }) => <div key={nama}><dt><Ikon nama={ikon} />{nama}</dt><dd>{pakai}</dd></div>)}
            </dl>
            <p className="pengantar">Usaha Anda tidak ada di daftar? Selama ada yang dijual dan dibayar, HINPOS bisa mencatatnya.</p>
          </div>
        </section>

        <section className="lebar bagian" id="fitur">
          <h2>{jumlahFitur} fitur, semuanya termasuk</h2>
          <p className="pengantar">Semuanya sudah masuk dalam satu harga. Daftar ini mengikuti isi aplikasi versi {unduhan.versi}.</p>
          <div className="katalog">
            {fitur.map((kelompok) => (
              <section key={kelompok.judul}>
                <h3><Ikon nama={kelompok.ikon} besar={24} />{kelompok.judul}</h3>
                <dl>{kelompok.isi.map(([nama, teks]) => <div key={nama}><dt>{nama}</dt><dd>{teks}</dd></div>)}</dl>
              </section>
            ))}
          </div>
        </section>

        <section className="bagian harga" id="harga">
          <div className="lebar">
            <div>
              <h2>Bayar sekali, pakai seterusnya</h2>
              <p className="pengantar">Satu harga untuk semua jenis usaha. Tidak ada tagihan bulanan dan tidak ada tanggal kedaluwarsa.</p>
              <div className="aksi">
                <TombolUnduh />
                <a className="tombol garis" href={WA} target="_blank" rel="noopener noreferrer"><Ikon nama="wa" />Pesan lewat WhatsApp</a>
              </div>
              <p className="kecil">Pembayaran lewat QRIS HINAI Tech yang tampil di menu Langganan.</p>
            </div>
            <div className="nota">
              <strong>HINPOS</strong>
              <hr className="ganda" />
              <p className="judul-struk">Paket Lifetime</p>
              <table>
                <thead><tr><th>Yang Anda dapat</th><th>Harga</th></tr></thead>
                <tbody>
                  <tr><td>Semua {jumlahFitur} fitur</td><td>termasuk</td></tr>
                  <tr><td>Aplikasi Windows untuk satu komputer utama</td><td>termasuk</td></tr>
                  <tr><td>Kasir tambahan, HP, dan tablet yang tersambung</td><td>termasuk</td></tr>
                  <tr><td>Biaya bulanan</td><td>0</td></tr>
                  <tr><td>Biaya perpanjangan</td><td>0</td></tr>
                </tbody>
              </table>
              <p className="total"><span>TOTAL</span><span>{HARGA}</span></p>
              <p className="baris"><span>Pembayaran</span><span>Sekali bayar</span></p>
              <p className="baris"><span>Berlaku sampai</span><span>Selamanya</span></p>
            </div>
          </div>
        </section>

        <section className="lebar bagian mulai" id="mulai">
          <h2>Dari unduh sampai jualan</h2>
          <ol>
            <li><h3>Unduh dan pasang</h3><p>Buka berkas Setup di komputer yang akan jadi kasir utama.</p></li>
            <li><h3>Buat toko</h3><p>Isi nama usaha, jenisnya, dan akun pemilik.</p></li>
            <li><h3>Bayar lisensi</h3><p>Buka Langganan, pilih Lifetime, bayar lewat QRIS, lalu kirim buktinya lewat WhatsApp.</p></li>
            <li><h3>Aktif, mulai berjualan</h3><p>Setelah pembayaran dikonfirmasi, HINPOS aktif sendiri selama komputer tersambung internet. Tanpa internet, tempel kode yang kami kirim.</p></li>
          </ol>
        </section>

        <section className="bagian panduan" id="panduan">
          <div className="lebar">
            <div>
              <h2>Panduan lengkap untuk toko Anda</h2>
              <p className="pengantar">Buku panduan {panduan.halaman} halaman dalam bentuk PDF. Langkahnya berurutan dan disertai gambar dari aplikasi aslinya, jadi pemilik dan kasir bisa mengikutinya sendiri.</p>
              <ul>
                {panduan.isi.map(([ikon, nama, teks]) => <li key={nama}><Ikon nama={ikon} /><span><strong>{nama}</strong>{teks}</span></li>)}
              </ul>
              <div className="aksi">
                <a className="tombol nila" href={panduan.url} download><Ikon nama="unduh" />Unduh panduan (PDF)</a>
                <a className="tombol garis" href={panduan.url} target="_blank" rel="noopener"><Ikon nama="panduan" />Baca di browser</a>
              </div>
              <p className="kecil">Gratis, {panduan.ukuran}. Bisa dicetak di kertas A4.</p>
            </div>
            <a className="panduan-lembar" href={panduan.url} target="_blank" rel="noopener" aria-label="Buka panduan toko HINPOS">
              {['produk', 'kasir', 'sampul'].map((nama) => <img key={nama} src={`/panduan/${nama}.webp`} alt="" width={720} height={1018} loading="lazy" />)}
            </a>
          </div>
        </section>

        <section className="lebar bagian tanya" id="tanya">
          <h2>Yang sering ditanyakan</h2>
          <div>{tanya.map(([soal, jawab]) => <details key={soal}><summary>{soal}</summary><p>{jawab}</p></details>)}</div>
        </section>

        <section className="penutup">
          <div className="lebar">
            <h2>Pasang hari ini, lihat sendiri isinya.</h2>
            <div className="aksi">
              <TombolUnduh />
              <a className="tombol garis" href={WA} target="_blank" rel="noopener noreferrer"><Ikon nama="wa" />Tanya lewat WhatsApp</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="lebar">
          <p>© {new Date().getFullYear()} <a href="https://hinaitech.com/">HINAI Tech</a>, PT Heroic Inovasi Nusantara.</p>
          <p><a href={unduhan.windows.url}>Windows 10 dan 11</a> <a href={unduhan.windowsLama.url}>Windows 7, 8, 8.1</a> <a href={unduhan.android.url}>Android (APK)</a> <a href="#panduan">Panduan</a> <a href={WA} target="_blank" rel="noopener noreferrer">WhatsApp</a></p>
        </div>
      </footer>
    </>
  )
}
