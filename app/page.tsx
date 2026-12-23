import { MejaKasir } from '@/components/meja-kasir'
import { TombolUnduh } from '@/components/tombol-unduh'
import { TurLayar } from '@/components/tur-layar'
import { fitur, HARGA, tanya, unduhan, usaha, WA } from '@/lib/hinpos'

const jumlahFitur = fitur.reduce((jumlah, kelompok) => jumlah + kelompok.isi.length, 0)

export default function Page() {
  return (
    <>
      <a className="lompat" href="#isi">Langsung ke isi</a>
      <header className="nav">
        <div className="lebar">
          <a href="#beranda"><img src="/logo-hinpos.png" alt="HINPOS, ke atas halaman" width={796} height={282} /></a>
          <nav aria-label="Menu utama">
            <a href="#layar">Tampilan</a>
            <a href="#fitur">Fitur</a>
            <a href="#harga">Harga</a>
            <a href="#mulai">Cara mulai</a>
            <a href="#tanya">Tanya jawab</a>
          </nav>
          <TombolUnduh kecil />
        </div>
      </header>

      <main id="isi">
        <section className="hero" id="beranda">
          <div className="lebar">
            <div className="hero-teks">
              <h1>Satu aplikasi kasir untuk semua jenis usaha.</h1>
              <p>Dari warung sampai bengkel, dari kafe sampai laundry. HINPOS mencatat penjualan, stok, dan laporan di komputer Anda, dan bisa dibuka dari HP.</p>
              <div className="aksi">
                <TombolUnduh />
                <a className="tombol garis" href={unduhan.android.url} target="_blank" rel="noopener noreferrer">Android di Play Store</a>
              </div>
              <p className="kecil">Versi {unduhan.versi}, gratis diunduh, aktif setelah lisensi dibayar.</p>
              <ul className="edisi">
                <li><a href={unduhan.windows.url}>Windows 10 dan 11</a> ({unduhan.windows.ukuran})</li>
                <li><a href={unduhan.windowsLama.url}>Windows 7, 8, 8.1, atau 32-bit</a> ({unduhan.windowsLama.ukuran})</li>
                <li>Android 5.1 ke atas, dipakai bersama komputer utama</li>
              </ul>
            </div>
            <MejaKasir />
          </div>
        </section>

        <section className="lebar bagian" id="layar">
          <h2>Ini tampilan aslinya</h2>
          <p className="pengantar">Semua gambar diambil langsung dari HINPOS dengan toko dan angka contoh.</p>
          <TurLayar />
        </section>

        <section className="bagian cocok" aria-labelledby="judul-cocok">
          <div className="lebar">
            <h2 id="judul-cocok">Dipakai sesuai cara usaha Anda</h2>
            <p className="pengantar">Jual barang, jual jasa, atau keduanya. Usaha rumahan sampai yang punya beberapa kasir.</p>
            <dl>
              {usaha.map(({ nama, pakai }) => <div key={nama}><dt>{nama}</dt><dd>{pakai}</dd></div>)}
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
                <h3>{kelompok.judul}</h3>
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
                <a className="tombol garis" href={WA} target="_blank" rel="noopener noreferrer">Pesan lewat WhatsApp</a>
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

        <section className="lebar bagian tanya" id="tanya">
          <h2>Yang sering ditanyakan</h2>
          <div>{tanya.map(([soal, jawab]) => <details key={soal}><summary>{soal}</summary><p>{jawab}</p></details>)}</div>
        </section>

        <section className="penutup">
          <div className="lebar">
            <h2>Pasang hari ini, lihat sendiri isinya.</h2>
            <div className="aksi">
              <TombolUnduh />
              <a className="tombol garis" href={WA} target="_blank" rel="noopener noreferrer">Tanya lewat WhatsApp</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="lebar">
          <p>HINPOS dibuat oleh <a href="https://hinaitech.com/">HINAI Tech</a>, PT Heroic Inovasi Nusantara.</p>
          <p><a href={unduhan.windows.url}>Windows 10 dan 11</a> <a href={unduhan.windowsLama.url}>Windows 7, 8, 8.1</a> <a href={unduhan.android.url} target="_blank" rel="noopener noreferrer">Play Store</a> <a href={WA} target="_blank" rel="noopener noreferrer">WhatsApp</a></p>
        </div>
      </footer>
    </>
  )
}
