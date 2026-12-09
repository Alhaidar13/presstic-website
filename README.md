# Presstic — Website E-Commerce

## Project Overview
- **Name**: Presstic
- **Goal**: Versi website dari desain HiFi mobile app Presstic (jual produk plastik siap pakai + cetak custom dengan estimasi biaya AI).
- **Stack**: Hono + TypeScript + Vite (Cloudflare Pages), HTML/CSS/JS vanilla di frontend.
- **Desain**: Font gabungan **Montserrat** (heading, pengganti font "Style" pada dokumen) + **Poppins** (body). 5 warna: Navy `#0B1A2E`, Cobalt `#1F4E8C`, Ember `#E8501F`, Mist `#DCE7F3`, Paper `#F5F3EE`. Gradient Navy → Cobalt.

## Fitur yang sudah selesai
- Hero + mockup HP animasi (Splash → Onboarding 1–3), marquee, bento fitur, counter animasi, scroll reveal, cursor glow
- **Shop – Beli Produk**: 8 produk, filter kategori, tambah ke keranjang
- **Keranjang** (drawer): stepper qty (min. 100), ringkasan pembayaran, ongkir, disimpan di localStorage
- **Pembayaran QRIS** + popup "Pembayaran Berhasil" (dan poin bertambah)
- **Shop – Cetak Produk**: pilih material (PP, PE, ABS, Acrylic), form Detail Cetak (upload JPG/PNG/PDF maks 10 MB), layar "Menganalisa Cetakan...", **Hasil Estimasi AI**, bayar QRIS
- **Reward**: poin 2.450, tukar Pulsa/Gopay/Ovo dengan konfirmasi + validasi nomor HP
- **Riwayat pesanan** + pelacak tahap + **Ajukan Retur** (alasan, jumlah, keterangan)
- **Konsultasi Teknisi** (chat Dimas dengan balasan otomatis berbasis aturan)
- **About Us** (visi misi, statistik, peta toko Bandung yang bisa di-drag), **FAQ** accordion (6 pertanyaan)
- Modal **Masuk / Buat Akun** (validasi sisi klien)
- Responsive (desktop, tablet, mobile), menu hamburger

## URI / API
| Path | Method | Keterangan |
|---|---|---|
| `/` | GET | Halaman utama |
| `/api/products` | GET | Daftar produk |
| `/api/materials` | GET | Material cetak |
| `/api/rewards` | GET | Poin & reward |
| `/api/orders` | GET | Riwayat pesanan |
| `/api/stores` | GET | Lokasi toko |
| `/api/faq` | GET | FAQ |
| `/api/estimate` | POST | `{materialId,length,width,height,thickness,qty}` → estimasi mold, produksi, total, hari kerja |
| `/api/chat` | POST | `{message}` → balasan teknisi |
| `/api/checkout` | POST | `{items:[{id,qty}]}` → subtotal, ongkir, total (divalidasi server) |

Contoh: PP 60×60×180 mm, 1,5 mm, 1000 pcs → Rp 19.300.000 (sama dengan desain HiFi).

## Data
Seluruh data (katalog, reward, pesanan) bersifat statis di `src/data.ts`; keranjang & poin disimpan di `localStorage`. Belum ada database.

## Belum diimplementasikan / saran lanjutan
- Autentikasi, akun & pesanan sungguhan (D1), QRIS & payment gateway nyata
- Estimasi AI memakai rumus; bisa disambungkan ke LLM/API sungguhan
- Foto produk asli (saat ini ikon SVG) — pembuatan gambar AI gagal karena kredit habis
- Chat real-time dengan teknisi, upload file ke R2

## Development
```
npm install
npm run build
pm2 start ecosystem.config.cjs   # http://localhost:3000
```
Deploy: `npm run deploy` (Cloudflare Pages) — status: belum di-deploy.
