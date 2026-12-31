import type { NamaIkon } from '@/components/ikon'

/** Setiap ada rilis baru: taruh kedua Setup.exe di folder unduhan, ganti VERSI, lalu push. */
const VERSI = '2.6.2'
const FOLDER = 'https://raw.githubusercontent.com/themufid/hinpos-landingpage/main/unduhan'

/** Berkas di balik alamat /unduh/... */
export const berkas = {
  windows: `${FOLDER}/HINPOS-Setup-${VERSI}.exe`,
  'windows-lama': `${FOLDER}/HINPOS-Setup-${VERSI}-Windows7.exe`,
  android: 'https://hinpos.hinaitech.com/unduh/HINPOS-Android.apk',
}

export const unduhan = {
  versi: VERSI,
  windows: { url: '/unduh/windows', ukuran: '91 MB' },
  windowsLama: { url: '/unduh/windows-lama', ukuran: '71 MB' },
  android: { url: '/unduh/android', ukuran: '4,5 MB' },
}

/** Salinan promosi/Panduan-Toko-HINPOS.pdf dari repositori aplikasi. Panduan admin tidak boleh ditaruh di sini. */
export const panduan = {
  url: '/panduan/Panduan-Toko-HINPOS.pdf',
  ukuran: '5,6 MB',
  halaman: 25,
  isi: [
    ['mulai', 'Memasang dan mengaktifkan', 'Dari berkas Setup sampai lisensi aktif.'],
    ['produk', 'Mengisi barang', 'Satu per satu, lewat Excel, dan label barcode.'],
    ['kasir', 'Melayani pembeli', 'Tunai, transfer, QRIS, kembalian, dan retur.'],
    ['printer', 'Mencetak struk', 'Menyambungkan printer dan mengatasi struk yang tidak keluar.'],
    ['laporan', 'Stok dan laporan', 'Stok opname, pembelian, dan cara membaca laba.'],
    ['hp', 'Karyawan, HP, dan cadangan', 'Akun kasir, kasir tambahan, dan menjaga data toko.'],
  ] as [NamaIkon, string, string][],
}

export const HARGA = 'Rp 2.500.000'
export const WA = 'https://wa.me/6282144137914?text=' + encodeURIComponent('Halo HINAI Tech, saya ingin memakai HINPOS paket Lifetime. Mohon informasinya.')

export type Barang = [nama: string, jumlah: number, harga: number, catatan?: string]

/** Contoh struk per jenis usaha. Susunannya sama dengan struk yang dicetak aplikasi. */
export const usaha: { nama: string; ikon: NamaIkon; toko: string; barang: Barang[]; pakai: string }[] = [
  { nama: 'Warung', ikon: 'toko', toko: 'Warung Bu Ratna', barang: [['Telur Ayam 1 kg', 1, 29000], ['Kopi Sachet', 5, 2000], ['Gula Pasir 1 kg', 1, 17500]], pakai: 'Stok, harga modal, dan piutang pelanggan langganan.' },
  { nama: 'Kafe', ikon: 'kafe', toko: 'Kedai Senja', barang: [['Es Kopi Susu', 2, 22000, 'less sugar'], ['Roti Bakar', 1, 18000]], pakai: 'Nomor meja, tiket dapur, serta pilihan gula dan es.' },
  { nama: 'Rumah makan', ikon: 'meja', toko: 'RM Sederhana Rasa', barang: [['Nasi Ayam Bakar', 2, 27000], ['Es Teh Manis', 2, 5000], ['Sayur Asem', 1, 8000]], pakai: 'Makan di tempat, bungkus, dan pesanan langsung ke dapur.' },
  { nama: 'Toko baju', ikon: 'baju', toko: 'Butik Melati', barang: [['Kemeja Linen M', 1, 165000], ['Kerudung Voal', 2, 45000]], pakai: 'Label barcode, retur barang, dan poin pelanggan.' },
  { nama: 'Laundry', ikon: 'laundry', toko: 'Laundry Wangi', barang: [['Cuci Setrika per kg', 4, 8000], ['Bed Cover', 1, 35000]], pakai: 'Jasa tanpa stok, data pelanggan, dan piutang.' },
  { nama: 'Bengkel', ikon: 'bengkel', toko: 'Bengkel Maju Motor', barang: [['Oli Mesin 0,8 L', 1, 58000], ['Jasa Ganti Oli', 1, 15000], ['Kampas Rem', 1, 42000]], pakai: 'Suku cadang dan ongkos jasa dalam satu nota.' },
  { nama: 'Salon', ikon: 'salon', toko: 'Salon Anggun', barang: [['Potong Rambut', 1, 50000], ['Creambath', 1, 75000]], pakai: 'Komisi karyawan dan riwayat pelanggan.' },
  { nama: 'Konter HP', ikon: 'hp', toko: 'Konter Jaya Cell', barang: [['Casing HP', 1, 35000], ['Charger 20 W', 1, 95000], ['Tempered Glass', 1, 25000]], pakai: 'Nomor seri barang yang terjual dan retur.' },
  { nama: 'Toko bangunan', ikon: 'bangunan', toko: 'TB Sumber Kokoh', barang: [['Semen 50 kg', 10, 68000], ['Cat Tembok 5 kg', 2, 125000]], pakai: 'Penjualan kredit, pengiriman, dan beberapa gudang.' },
  { nama: 'Fotokopi & ATK', ikon: 'printer', toko: 'Fotokopi Cahaya', barang: [['Fotokopi per lembar', 40, 500], ['Jilid Spiral', 1, 12000], ['Pulpen Hitam', 2, 3000]], pakai: 'Jasa per lembar dan barang ber-barcode sekaligus.' },
]

/** Seluruh fitur paket Lifetime yang sudah bisa dipakai, mengikuti katalog fitur di aplikasi. */
export const fitur: { judul: string; ikon: NamaIkon; isi: [string, string][] }[] = [
  { judul: 'Kasir', ikon: 'kasir', isi: [
    ['Penjualan', 'Keranjang, diskon, pajak, dan kembalian dalam satu layar.'],
    ['Pembayaran', 'Tunai, transfer, dan QRIS toko.'],
    ['Transaksi tunda', 'Simpan keranjang, layani pembeli lain, lalu buka lagi.'],
    ['Sesi kasir', 'Buka dan tutup kas dengan saldo awal dan akhir.'],
    ['Retur penjualan', 'Barang kembali, stok ikut bertambah.'],
    ['Struk', 'Kertas 58 mm dan 80 mm, isi struk bisa diatur.'],
  ] },
  { judul: 'Barang dan stok', ikon: 'stok', isi: [
    ['Produk', 'Kategori, harga, SKU, satuan, dan merek.'],
    ['Barcode', 'Pindai barang dan cetak labelnya.'],
    ['Stok', 'Stok awal, masuk, keluar, dan penyesuaian.'],
    ['Stok opname', 'Hitung stok fisik dan catat selisihnya.'],
    ['Nomor seri', 'Lacak barang yang sudah terjual.'],
    ['Gudang', 'Daftar tempat penyimpanan barang.'],
    ['Departemen', 'Kelompok barang untuk laporan.'],
    ['Impor Excel', 'Isi banyak produk sekaligus dari template.'],
  ] },
  { judul: 'Pembelian dan pengiriman', ikon: 'pembelian', isi: [
    ['Pemasok', 'Data pemasok dan hutang pembelian.'],
    ['Pembelian', 'Barang diterima, stok langsung bertambah.'],
    ['Retur pembelian', 'Kembalikan barang ke pemasok.'],
    ['Pengiriman', 'Catat barang yang dikirim ke pelanggan.'],
  ] },
  { judul: 'Makanan dan minuman', ikon: 'dapur', isi: [
    ['Meja', 'Lihat meja kosong dan terisi.'],
    ['Dapur', 'Tiket pesanan dari baru sampai disajikan.'],
    ['Pilihan menu', 'Level gula, es, pedas, dan tambahan lain.'],
    ['Makan di tempat', 'Pesanan per meja, bayar belakangan.'],
    ['Bungkus', 'Pesanan dibawa pulang.'],
  ] },
  { judul: 'Pelanggan', ikon: 'pelanggan', isi: [
    ['Data pelanggan', 'Kontak dan riwayat transaksi.'],
    ['Piutang', 'Penjualan kredit dan pelunasannya.'],
    ['Poin', 'Kumpulkan dan tukar poin belanja.'],
  ] },
  { judul: 'Laporan dan keuangan', ikon: 'laporan', isi: [
    ['Dasbor', 'Penjualan, kas, dan stok menipis hari ini.'],
    ['Laporan penjualan', 'Jumlah transaksi dan ringkasan pembayaran.'],
    ['Laba rugi', 'Juga penjualan per kasir dan per kategori.'],
    ['Analitik', 'Tren penjualan dari transaksi Anda.'],
    ['Pengeluaran', 'Catat biaya operasional toko.'],
    ['Mata uang tambahan', 'Tampilkan harga selain rupiah.'],
  ] },
  { judul: 'Karyawan', ikon: 'karyawan', isi: [
    ['Akun dan izin', 'Atur apa yang boleh dibuka tiap karyawan.'],
    ['Salesman', 'Catat penjualan atas nama penjualnya.'],
    ['Komisi', 'Dihitung dari penjualan yang selesai.'],
    ['Penggajian', 'Catatan gaji yang mengurangi kas.'],
    ['Jejak audit', 'Lihat siapa mengubah apa dan kapan.'],
  ] },
  { judul: 'Perangkat dan data', ikon: 'hp', isi: [
    ['HP dan tablet', 'Android dan iPhone lewat Wi-Fi toko.'],
    ['Kasir tambahan', 'Komputer lain memakai data yang sama.'],
    ['Printer otomatis', 'Printer yang dicolokkan langsung terdeteksi.'],
    ['Tanpa internet', 'Data tersimpan di komputer toko Anda.'],
    ['Cadangan', 'Otomatis tiap hari, dan bisa dipulihkan.'],
  ] },
]

export const layar: { id: NamaIkon; nama: string; teks: string }[] = [
  { id: 'kasir', nama: 'Kasir', teks: 'Pilih atau pindai barang, terima uang, cetak struk.' },
  { id: 'dasbor', nama: 'Dasbor', teks: 'Penjualan hari ini, saldo kas, dan produk terlaris.' },
  { id: 'produk', nama: 'Produk', teks: 'Isi satu per satu atau unggah dari Excel.' },
  { id: 'laporan', nama: 'Laporan', teks: 'Laba, cara bayar, per kasir, dan per kategori.' },
  { id: 'analitik', nama: 'Analitik', teks: 'Naik turunnya penjualan selama 30 hari.' },
  { id: 'meja', nama: 'Meja', teks: 'Untuk usaha makanan: meja kosong dan terisi.' },
  { id: 'dapur', nama: 'Dapur', teks: 'Pesanan bergerak dari baru, dimasak, sampai disajikan.' },
  { id: 'printer', nama: 'Pusat Printer', teks: 'Printer terdeteksi sendiri, isi struk bisa diatur.' },
  { id: 'karyawan', nama: 'Karyawan', teks: 'Akun, peran, dan izin tiap karyawan.' },
]

export const tanya: [string, string][] = [
  ['Komputer dan HP seperti apa yang bisa dipakai?', 'Windows 7, 8, 8.1, 10, dan 11. Untuk Windows 7, 8, 8.1, atau Windows 32-bit ada installer tersendiri dengan fitur yang sama. HP Android mulai versi 5.1, dan iPhone lewat Safari.'],
  ['Apakah unduhannya gratis?', 'Ya, siapa pun bisa mengunduh dan memasangnya. Untuk dipakai berjualan, aplikasi perlu diaktifkan dengan lisensi yang dibayar sekali.'],
  ['Bagaimana cara membayar lisensinya?', 'Buka menu Langganan di aplikasi, pilih paket, lalu bayar. Setelah pembayaran diterima, HINPOS aktif sendiri. Komputernya perlu tersambung internet saat itu.'],
  ['Usaha saya bukan toko atau rumah makan. Bisa pakai?', 'Bisa. Jasa seperti laundry, salon, bengkel, atau fotokopi dicatat sebagai produk tanpa stok. Barang dan jasa bisa masuk dalam satu nota.'],
  ['Apakah semua fitur tampil sekaligus?', 'Saat membuat toko, Anda memilih jenis usahanya. Usaha makanan mendapat menu meja dan dapur, sedangkan usaha barang mendapat menu pembelian, barcode, dan stok opname. Fitur lainnya tampil untuk semua.'],
  ['Apakah aplikasi Android bisa dipakai tanpa komputer?', 'Tidak. Aplikasi Android menjadi kasir tambahan dari satu komputer Windows yang menyimpan data toko. Setelah dipasang, pindai QR di Pengaturan pada komputer itu, lalu masuk dengan akun toko.'],
  ['Harus selalu tersambung internet?', 'Tidak. Data tersimpan di komputer toko Anda dan kasir tetap jalan tanpa internet. HP dan kasir tambahan cukup memakai Wi-Fi yang sama.'],
  ['Apa bisa dibuka di iPhone?', 'Bisa. Pindai QR di Pengaturan pada komputer utama, lalu simpan ke Layar Utama. Komputer utama harus menyala.'],
  ['Satu lisensi untuk berapa perangkat?', 'Satu komputer utama. Kasir tambahan dan HP yang tersambung ke komputer itu ikut aktif. Bila komputernya diganti, hubungi kami untuk kode baru.'],
  ['Windows menampilkan peringatan saat dipasang. Kenapa?', 'Karena aplikasinya belum banyak dikenal Windows. Pilih Info selengkapnya, lalu Tetap jalankan.'],
]
