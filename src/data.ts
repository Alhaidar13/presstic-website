// Data katalog Presstic (diambil dari desain HiFi) + logika estimasi AI

export type Product = {
  id: number
  name: string
  min: number
  price: number
  icon: string
  cat: 'botol' | 'wadah' | 'kantong' | 'cup'
  tag?: string
}

export const products: Product[] = [
  { id: 1, name: 'Botol Pet 500ml', min: 100, price: 1850, icon: 'bottle', cat: 'botol', tag: 'Terlaris' },
  { id: 2, name: 'Toples 250 ml', min: 100, price: 2400, icon: 'jar', cat: 'wadah' },
  { id: 3, name: 'Gelas Cup 16 oz', min: 100, price: 650, icon: 'cup', cat: 'cup', tag: 'Hemat' },
  { id: 4, name: 'Kantong PE Hitam', min: 100, price: 480, icon: 'bag', cat: 'kantong' },
  { id: 5, name: 'Kotak Makan PP', min: 100, price: 3200, icon: 'box', cat: 'wadah', tag: 'Baru' },
  { id: 6, name: 'Jerigen 5 L', min: 100, price: 9500, icon: 'jerry', cat: 'botol' },
  { id: 7, name: 'Botol Spray 100ml', min: 100, price: 2900, icon: 'spray', cat: 'botol', tag: 'Baru' },
  { id: 8, name: 'Cup Pudding 60ml', min: 100, price: 380, icon: 'pudding', cat: 'cup' }
]

export type Material = {
  id: string
  name: string
  full: string
  desc: string
  pricePerKg: number
  density: number // g/cm3
  moldFactor: number
  code: string
  extraDays: number
}

export const materials: Material[] = [
  { id: 'pp', name: 'PP', full: 'Polypropylene', desc: 'Ringan, tahan panas, lentur', pricePerKg: 28000, density: 0.91, moldFactor: 1, code: '05', extraDays: 0 },
  { id: 'pe', name: 'PE', full: 'Polyethylene', desc: 'Elastis, tahan benturan', pricePerKg: 25000, density: 0.95, moldFactor: 0.95, code: '02', extraDays: 0 },
  { id: 'abs', name: 'ABS', full: 'ABS', desc: 'Kuat, cocok untuk komponen', pricePerKg: 42000, density: 1.05, moldFactor: 1.15, code: '07', extraDays: 2 },
  { id: 'acrylic', name: 'Acrylic', full: 'Acrylic', desc: 'Bening dan mengilap', pricePerKg: 65000, density: 1.19, moldFactor: 1.25, code: 'PMMA', extraDays: 3 }
]

const round = (n: number, step: number) => Math.round(n / step) * step

export type EstimateInput = {
  materialId: string
  length: number
  width: number
  height: number
  thickness: number
  qty: number
}

export function validateEstimate(b: any): { ok: true; v: EstimateInput } | { ok: false; error: string } {
  const num = (x: any) => (typeof x === 'number' ? x : parseFloat(String(x)))
  const v: EstimateInput = {
    materialId: String(b?.materialId || 'pp'),
    length: num(b?.length),
    width: num(b?.width),
    height: num(b?.height),
    thickness: num(b?.thickness),
    qty: Math.floor(num(b?.qty))
  }
  if (!materials.find((m) => m.id === v.materialId)) return { ok: false, error: 'Material tidak dikenal.' }
  for (const [k, label] of [['length', 'Panjang'], ['width', 'Lebar'], ['height', 'Tinggi']] as const) {
    const x = v[k]
    if (!isFinite(x) || x < 10 || x > 1000) return { ok: false, error: `${label} harus antara 10 – 1000 mm.` }
  }
  if (![1, 1.5, 2, 3].includes(v.thickness)) return { ok: false, error: 'Ketebalan dinding tidak valid.' }
  if (!isFinite(v.qty) || v.qty < 100 || v.qty > 1000000) return { ok: false, error: 'Jumlah produksi minimal 100 pcs dan maksimal 1.000.000 pcs.' }
  return { ok: true, v }
}

export function estimate(i: EstimateInput) {
  const m = materials.find((x) => x.id === i.materialId)!
  const surface = 2 * (i.length * i.width + i.length * i.height + i.width * i.height) // mm2
  const volCm3 = (surface * i.thickness) / 1000
  const kgPerPcs = (volCm3 * m.density) / 1000
  const materialCost = kgPerPcs * m.pricePerKg
  const bboxCm3 = (i.length * i.width * i.height) / 1000

  const mold = round((2000000 + bboxCm3 * 16204) * m.moldFactor, 50000)
  const factor = Math.min(1.3, Math.max(0.6, 1 - 0.12 * Math.log10(i.qty / 1000)))
  const perPcsProd = materialCost * 1.3 + 4320 * factor
  const production = round(perPcsProd * i.qty, 50000)
  const total = mold + production

  let days = 17 + Math.ceil(bboxCm3 / 200) + m.extraDays
  if (i.qty > 5000) days += 7
  if (i.qty > 20000) days += 7

  return {
    material: m.name,
    materialFull: m.full,
    thickness: i.thickness,
    qty: i.qty,
    mold,
    production,
    total,
    perPcs: Math.round(total / i.qty),
    kgPerPcs: Math.round(kgPerPcs * 1000) / 1000,
    days
  }
}

export const faq = [
  { q: 'Bagaimana cara memesan cetak custom?', a: 'Pilih produk yang ingin dicetak, tentukan ukuran, bahan, dan jumlah pesanan. Kemudian unggah desain sendiri atau gunakan fitur estimasi AI, lalu lanjutkan ke checkout.' },
  { q: 'Berapa minimal cetak custom?', a: 'Minimal pemesanan berbeda tergantung jenis produk dan bahan yang dipilih. Informasi jumlah minimum akan ditampilkan pada halaman detail produk.' },
  { q: 'Bagaimana cara kerja estimasi Ai?', a: 'Unggah desain yang ingin dicetak, kemudian AI akan menganalisis desain berdasarkan ukuran, warna, dan jenis produk untuk memberikan perkiraan biaya cetak secara otomatis.' },
  { q: 'Bagaimana cara membayar pesanan?', a: 'Pilih metode pembayaran yang tersedia saat checkout, seperti transfer bank atau QRIS. Setelah pembayaran berhasil, pesanan akan diproses oleh pihak percetakan.' },
  { q: 'Bagaimana cara menukar poin reward?', a: 'Kumpulkan poin dari setiap transaksi yang berhasil, lalu buka menu Reward. Pilih hadiah atau voucher yang tersedia dan tukarkan poin sesuai ketentuan.' },
  { q: 'Bagaimana cara mengajukan retur?', a: 'Buka riwayat pesanan, pilih pesanan yang ingin dikembalikan, lalu pilih menu Ajukan Retur. Sertakan alasan dan foto produk sebagai bukti untuk proses pemeriksaan.' }
]

export const rewards = [
  { id: 'pulsa10', name: 'Pulsa Rp 10.000', note: 'Semua operator', points: 500, value: 10000, kind: 'phone' },
  { id: 'pulsa25', name: 'Pulsa Rp 25.000', note: 'Semua operator', points: 1200, value: 25000, kind: 'phone' },
  { id: 'gopay20', name: 'Gopay Rp 20.000', note: 'Semua operator', points: 1000, value: 20000, kind: 'wallet', brand: 'Gopay' },
  { id: 'ovo25', name: 'Ovo Rp 25.000', note: 'Semua operator', points: 1250, value: 25000, kind: 'ovo', brand: 'Ovo' }
]

export const orders = [
  { id: 'PRS-001', status: 'Dikirim', icon: 'bottle', name: 'Botol Pet 500ml', date: '4 Des 2026', qty: 1000, total: 1850000 },
  { id: 'PRS-023', status: 'Diproses', icon: 'jar', name: 'Toples 250 ml', date: '28 Nov 2026', qty: 500, total: 1200000 },
  { id: 'PRS-007', status: 'Selesai', icon: 'cup', name: 'Gelas Cup 16 oz', date: '20 Nov 2026', qty: 200, total: 130000 },
  { id: 'PRS-008', status: 'Selesai', icon: 'bag', name: 'Kantong PE Hitam', date: '12 Nov 2026', qty: 100, total: 48000 }
]

// Koordinat toko (persen pada peta stilisasi area Bandung)
export const stores = [
  { name: 'Presstic HQ · Cihampelas', x: 46, y: 36, hq: true },
  { name: 'Presstic Dago', x: 56, y: 24 },
  { name: 'Presstic Pasteur', x: 38, y: 30 },
  { name: 'Presstic Buah Batu', x: 58, y: 62 },
  { name: 'Presstic Kopo', x: 28, y: 58 },
  { name: 'Presstic Antapani', x: 72, y: 44 },
  { name: 'Presstic Cibiru', x: 84, y: 38 },
  { name: 'Presstic Gedebage', x: 80, y: 68 },
  { name: 'Presstic Ciwastra', x: 66, y: 74 },
  { name: 'Presstic Lembang', x: 44, y: 10 },
  { name: 'Presstic Cimahi', x: 16, y: 34 },
  { name: 'Presstic Soreang', x: 34, y: 84 }
]

export function chatReply(msg: string): string {
  const t = msg.toLowerCase()
  if (/(halo|hai|hi|pagi|siang|sore|malam)\b/.test(t) && t.length < 25) return 'Halo! Saya Dimas, teknisi mold Presstic. Ada yang bisa saya bantu soal cetakan atau material?'
  if (/(material|bahan|cocok|pp|pe|abs|acrylic)/.test(t)) return 'Untuk kemasan makanan/minuman, PP atau PE paling aman dan ekonomis. Butuh bening mengilap? Acrylic. Butuh kuat untuk komponen? ABS. Boleh kirim ukuran dan kegunaannya?'
  if (/(harga|biaya|berapa|estimasi|mahal)/.test(t)) return 'Biaya terdiri dari mold (sekali bayar) dan produksi per pcs. Coba fitur Estimasi AI di menu Shop → Cetak Produk, hasilnya keluar dalam hitungan detik.'
  if (/(mold|cetakan|desain|gambar|gambar teknik)/.test(t)) return 'Siap. Kirim gambar teknik (JPG, PNG, atau PDF, maks. 10 MB) lewat form Detail Cetak, nanti saya review ketebalan dinding dan draft angle-nya.'
  if (/(lama|waktu|hari|selesai|kirim)/.test(t)) return 'Rata-rata 14–28 hari kerja tergantung ukuran mold dan jumlah produksi. Estimasi pastinya muncul di hasil estimasi AI.'
  if (/(minimal|min\.|moq|jumlah)/.test(t)) return 'Produk siap pakai minimal 100 pcs. Untuk cetak custom, minimal 100 pcs per produksi, tapi makin banyak makin murah per pcs.'
  if (/(terima kasih|makasih|thanks|thx)/.test(t)) return 'Sama-sama! Kabari saya kalau gambar teknik sudah siap ya.'
  return 'Terima kasih pertanyaannya. Boleh jelaskan ukuran (P × L × T), kegunaan produk, dan jumlah produksi? Supaya saya bisa rekomendasikan material dan desain yang tepat.'
}
