import {
  Barcode, BookOpen, Boxes, ChartColumn, ChartLine, ChefHat, CircleQuestionMark, ClipboardCheck, Coffee, Download, Hammer, IdCard, LayoutDashboard, Menu, MessageCircle,
  Package, Printer, Scissors, Shirt, ShoppingCart, Smartphone, Store, Truck, Users, Utensils, Wallet, WashingMachine, Wrench, X,
} from 'lucide-react'

/** Ikon Lucide, keluarga ikon yang sama dengan menu di aplikasi HINPOS. */
const daftar = {
  analitik: ChartLine, baju: Shirt, bangunan: Hammer, barcode: Barcode, bengkel: Wrench, dapur: ChefHat, dasbor: LayoutDashboard, harga: Wallet, hp: Smartphone, kafe: Coffee,
  karyawan: IdCard, kasir: ShoppingCart, laporan: ChartColumn, laundry: WashingMachine, meja: Utensils, menu: Menu, mulai: ClipboardCheck, panduan: BookOpen, pelanggan: Users, pembelian: Truck,
  printer: Printer, produk: Package, salon: Scissors, stok: Boxes, tanya: CircleQuestionMark, toko: Store, tutup: X, unduh: Download, wa: MessageCircle,
}

export type NamaIkon = keyof typeof daftar

export function Ikon({ nama, besar = 20 }: { nama: NamaIkon; besar?: number }) {
  const Gambar = daftar[nama]
  return <Gambar className="ikon" size={besar} strokeWidth={2} aria-hidden="true" />
}
