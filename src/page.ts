import { faq } from './data'

const arrow = `<svg class="arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`
const logo = `<span class="logo-mark"><i></i></span>`

export const page = () => `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Presstic — Beli Produk Plastik & Cetak Custom dengan Estimasi AI</title>
<meta name="description" content="Presstic: platform e-commerce untuk membeli produk plastik siap pakai dan memesan cetak custom dengan estimasi biaya AI, konsultasi teknisi mold, dan reward poin.">
<meta name="theme-color" content="#0B1A2E">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%23E8501F'/%3E%3Crect x='20' y='20' width='24' height='24' rx='6' fill='%230B1A2E' transform='rotate(45 32 32)'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800&family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
<link href="/static/style.css" rel="stylesheet">
</head>
<body>
<div id="cursor-glow"></div>

<header id="site-header">
  <nav class="nav" aria-label="Navigasi utama">
    <a href="#beranda" class="logo" aria-label="Presstic beranda">${logo}Presstic</a>
    <ul class="nav-links" id="nav-links">
      <li><a href="#beranda" class="active">Beranda</a></li>
      <li><a href="#fitur">Fitur</a></li>
      <li><a href="#shop">Shop</a></li>
      <li><a href="#reward">Reward</a></li>
      <li><a href="#konsultasi">Konsultasi</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#faq">FAQ</a></li>
      <li class="m-only"><button class="btn btn-ghost" data-open="login">Masuk</button></li>
      <li class="m-only"><button class="btn btn-primary" data-open="register">Buat Akun</button></li>
    </ul>
    <div class="nav-actions">
      <button class="cart-btn" id="open-cart" aria-label="Buka keranjang"><i class="fa-solid fa-cart-shopping"></i><span class="cart-count" id="cart-count">0</span></button>
      <button class="btn btn-ghost btn-sm btn-login" data-open="login">Masuk</button>
      <button class="btn btn-primary btn-sm" data-open="register">Buat Akun</button>
      <button class="menu-btn" id="menu-btn" aria-label="Menu" aria-expanded="false"><i class="fa-solid fa-bars"></i></button>
    </div>
  </nav>
</header>

<main>
<!-- HERO -->
<section id="beranda" class="hero">
  <div class="container hero-grid">
    <div class="hero-copy">
      <span class="eyebrow rv">Platform plastik #1 untuk UMKM &amp; brand</span>
      <h1 class="rv d1">Beli, <span class="word-rot" id="word-rot">Cetak</span><br>&amp; Estimasi <span class="grad-text">dengan AI.</span></h1>
      <p class="lead rv d2">Temukan produk plastik siap pakai, pesan cetak custom, dan dapatkan perkiraan biaya produksi dalam hitungan detik — dibantu teknisi mold berpengalaman.</p>
      <div class="hero-cta rv d3">
        <a href="#shop" class="btn btn-primary">Mulai Belanja ${arrow}</a>
        <a href="#shop" class="btn btn-ghost" data-goto-print>Coba Estimasi AI</a>
      </div>
      <div class="hero-stats rv d3">
        <div><b data-count="12500" data-prefix="+ ">0</b><span>Produk terjual</span></div>
        <div><b data-count="12">0</b><span>Toko</span></div>
        <div><b data-count="2020" data-plain="1">0</b><span>Berdiri di Bandung</span></div>
      </div>
    </div>
    <div class="hero-visual rv d2">
      <div class="blob"></div>
      <div class="phone" aria-hidden="true">
        <div class="phone-notch"></div><span class="ph-status">9:41</span>
        <div class="phone-screen" id="phone-screen">
          <div class="ph-slide splash on"><span class="logo-mark">${'<i></i>'}</span><b style="font-family:var(--font-head);font-size:1.3rem">Presstic</b></div>
          <div class="ph-slide"><div class="ph-dots"><i class="a"></i><i></i><i></i></div><img src="/static/img/ill-bag.png" alt=""><h4>Beli Produk Plastik</h4><p>Temukan berbagai produk plastik siap pakai dan beli langsung lewat aplikasi dengan mudah.</p><div class="ph-btns"><span>Masuk</span><span class="p">Buat Akun</span></div></div>
          <div class="ph-slide"><div class="ph-dots"><i></i><i class="a"></i><i></i></div><img src="/static/img/ill-ai.png" alt=""><h4>Cetak Custom + Estimasi AI</h4><p>Masukkan detail cetakan, lalu AI menghitung perkiraan biaya produksi dalam hitungan detik.</p><div class="ph-btns"><span>Masuk</span><span class="p">Buat Akun</span></div></div>
          <div class="ph-slide"><div class="ph-dots"><i></i><i></i><i class="a"></i></div><img src="/static/img/ill-tech.png" alt=""><h4>Konsultasi Teknisi Mold</h4><p>Tanyakan material dan desain yang tepat kepada teknisi sebelum produksi dimulai.</p><div class="ph-btns"><span>Masuk</span><span class="p">Buat Akun</span></div></div>
        </div>
      </div>
      <div class="float-chip fc1"><span class="ic"><i class="fa-solid fa-bolt"></i></span><div>Estimasi AI<small>Hasil dalam detik</small></div></div>
      <div class="float-chip fc2"><span class="ic" style="background:#fde5dc;color:var(--ember)"><i class="fa-solid fa-qrcode"></i></span><div>Bayar QRIS<small>Cepat &amp; aman</small></div></div>
      <div class="float-chip fc3"><span class="ic"><i class="fa-solid fa-gift"></i></span><div>2.450 poin<small>Tukar pulsa &amp; e-wallet</small></div></div>
    </div>
  </div>
</section>

<div class="marquee" aria-hidden="true"><div class="marquee-track" id="marquee"></div></div>

<!-- FITUR -->
<section id="fitur">
  <div class="container">
    <span class="eyebrow rv">Kenapa Presstic</span>
    <h2 class="sec-title rv d1">Satu platform,<br><span class="grad-text">dari botol sampai mold.</span></h2>
    <p class="sec-sub rv d2">Semua kebutuhan plastik bisnismu — belanja cepat, cetak custom, sampai konsultasi teknis — dalam satu tempat.</p>
    <div class="bento">
      <article class="bcard dark b1 rv"><div class="bnum">01</div><h3>Beli Produk Plastik</h3><p>Temukan berbagai produk plastik siap pakai dan beli langsung dengan mudah.</p><img src="/static/img/ill-bag.png" alt="Ilustrasi tas belanja berisi produk plastik"></article>
      <article class="bcard b2 rv d1"><div class="bnum">02</div><h3>Cetak Custom + Estimasi AI</h3><p>Masukkan detail cetakan, AI menghitung perkiraan biaya produksi dalam hitungan detik.</p><img src="/static/img/ill-ai.png" alt="Ilustrasi komputer dengan badge AI"></article>
      <article class="bcard paper b3 rv"><div class="bnum">03</div><h3>Konsultasi Teknisi</h3><p>Tanya material &amp; desain yang tepat sebelum produksi.</p><img src="/static/img/ill-tech.png" alt="Ilustrasi teknisi mold" style="width:46%"></article>
      <article class="bcard dark small b4 rv d1"><div class="bnum">04</div><h3>Bayar dengan QRIS</h3><p>Scan, konfirmasi, selesai. Semua bank &amp; e-wallet.</p><div class="big"><i class="fa-solid fa-qrcode"></i></div></article>
      <article class="bcard small b5 rv d2"><div class="bnum">05</div><h3>Reward Poin</h3><p>Setiap transaksi dapat poin, tukar pulsa &amp; e-wallet.</p><div class="big grad-text">2.450P</div></article>
    </div>
  </div>
</section>

<!-- SHOP -->
<section id="shop">
  <div class="container">
    <div class="shop-head">
      <div>
        <span class="eyebrow rv">Shop</span>
        <h2 class="sec-title rv d1">Belanja atau <span class="grad-text">cetak sendiri.</span></h2>
      </div>
      <div class="seg rv d2" id="shop-seg" role="tablist">
        <span class="pill" id="seg-pill"></span>
        <button class="on" role="tab" data-tab="beli" aria-selected="true">Beli Produk</button>
        <button role="tab" data-tab="cetak" aria-selected="false">Cetak Produk</button>
      </div>
    </div>

    <div class="tab-pane on" id="pane-beli">
      <div class="chips" id="cat-chips">
        <button class="chip on" data-cat="all">Semua</button>
        <button class="chip" data-cat="botol">Botol &amp; Jerigen</button>
        <button class="chip" data-cat="wadah">Wadah &amp; Toples</button>
        <button class="chip" data-cat="cup">Cup &amp; Gelas</button>
        <button class="chip" data-cat="kantong">Kantong</button>
      </div>
      <div class="prod-grid" id="prod-grid"></div>
    </div>

    <div class="tab-pane" id="pane-cetak">
      <p class="sec-sub" style="margin-top:30px">1. Pilih material cetakmu, 2. isi detail, 3. biarkan AI menghitung estimasinya.</p>
      <div class="mat-grid" id="mat-grid"></div>
      <div class="est-wrap" id="est-wrap">
        <form class="panel" id="est-form" novalidate>
          <h3 style="font-size:1.3rem;margin-bottom:20px">Detail Cetak</h3>
          <div class="fld"><label for="f-name">Nama / Jenis barang</label><input class="inp" id="f-name" placeholder="Botol kemasan 500ml"></div>
          <div class="fld"><span class="lbl">Foto / Gambar teknik</span>
            <label class="upload" id="upload" for="f-file"><span class="ic"><i class="fa-solid fa-arrow-up"></i></span><b id="up-title">Unggah File</b><small id="up-sub">JPG, PNG, atau PDF · maks. 10 MB</small></label>
            <input type="file" id="f-file" accept=".jpg,.jpeg,.png,.pdf" hidden>
          </div>
          <div class="fld"><span class="lbl">Dimensi (mm)</span>
            <div class="dims">
              <div><input class="inp" id="f-l" type="number" min="10" max="1000" value="60" aria-label="Panjang"><span>Panjang</span></div>
              <div><input class="inp" id="f-w" type="number" min="10" max="1000" value="60" aria-label="Lebar"><span>Lebar</span></div>
              <div><input class="inp" id="f-h" type="number" min="10" max="1000" value="180" aria-label="Tinggi"><span>Tinggi</span></div>
            </div></div>
          <div class="fld"><span class="lbl">Ketebalan dinding</span>
            <div class="pills" id="thick"><button type="button" class="pill-opt" data-v="1">1 mm</button><button type="button" class="pill-opt on" data-v="1.5">1.5 mm</button><button type="button" class="pill-opt" data-v="2">2 mm</button><button type="button" class="pill-opt" data-v="3">3 mm</button></div></div>
          <div class="fld"><label for="f-qty">Jumlah Produksi (pcs)</label><input class="inp" id="f-qty" type="number" min="100" value="1000"></div>
          <div class="fld"><label for="f-note">Catatan Tambahan</label><textarea class="inp" id="f-note" placeholder="Tulis Catatan..."></textarea></div>
          <p class="err" id="est-err" role="alert"></p>
          <button class="btn btn-primary" style="width:100%" type="submit"><i class="fa-solid fa-wand-magic-sparkles"></i> Hitung estimasi dengan AI</button>
        </form>
        <div class="result" id="result" aria-live="polite">
          <div class="empty"><div class="ic"><i class="fa-solid fa-microchip"></i></div><h4 style="font-size:1.2rem;margin-bottom:6px">Hasil Estimasi AI</h4><p style="font-size:.9rem;opacity:.8">Isi detail cetak di samping lalu tekan tombol hitung. Hasil akan muncul di sini.</p></div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- REWARD -->
<section id="reward">
  <div class="container">
    <span class="eyebrow rv">Reward</span>
    <h2 class="sec-title rv d1">Belanja lagi,<br><span class="accent">tukar poinnya.</span></h2>
    <p class="sec-sub rv d2">Kumpulkan poin dari setiap transaksi berhasil, lalu tukar menjadi pulsa &amp; e-wallet.</p>
    <div class="rw-grid">
      <div class="points-card rv">
        <small>Poin Tersedia</small>
        <div class="pts" id="pts">2.450</div>
        <small>Dari 6 transaksi · Berlaku s.d. 31 Des 2026</small>
      </div>
      <div class="rw-list" id="rw-list"></div>
    </div>
  </div>
</section>

<!-- RIWAYAT -->
<section id="pesanan">
  <div class="container">
    <span class="eyebrow rv">Pesanan</span>
    <h2 class="sec-title rv d1">Pantau pesananmu,<br><span class="grad-text">ajukan retur mudah.</span></h2>
    <div class="track rv">
      <div class="top"><span style="font-size:.85rem;color:rgba(11,26,46,.65)"># PRS-0001 · <b style="color:var(--navy)">Botol Pet 500ml</b></span><span class="badge Diproses">Diproses</span></div>
      <div class="steps4"><i class="d"></i><i class="d c"></i><i></i><i></i></div>
      <small style="font-size:.76rem;color:rgba(11,26,46,.6)">Tahap 2 dari 4: Produksi. Estimasi kirim 14 Des</small>
    </div>
    <div class="orders" id="orders"></div>
  </div>
</section>

<!-- KONSULTASI -->
<section id="konsultasi">
  <div class="container kon-grid">
    <div>
      <span class="eyebrow rv">Konsultasi Teknisi</span>
      <h2 class="sec-title rv d1">Tanya teknisi mold <span class="grad-text">sebelum produksi.</span></h2>
      <p class="sec-sub rv d2">Material apa yang cocok? Berapa ketebalan ideal? Dimas dan tim siap membantu menentukan material dan desain yang tepat.</p>
      <ul class="checks rv d2"><li><i class="fa-solid fa-check"></i>Rekomendasi material PP, PE, ABS, Acrylic</li><li><i class="fa-solid fa-check"></i>Review gambar teknik &amp; ketebalan dinding</li><li><i class="fa-solid fa-check"></i>Balasan rata-rata ± 5 menit</li></ul>
      <img class="kon-img rv d3" src="/static/img/ill-tech.png" alt="Ilustrasi teknisi mold Presstic">
    </div>
    <div class="chat rv d2">
      <div class="chat-head"><div class="avatar"><i class="fa-solid fa-user"></i></div><div><b>Dimas</b><br><small>Tersedia · Teknisi Mold · balas ± 5 menit</small></div></div>
      <div class="chat-body" id="chat-body"></div>
      <div class="quick" id="quick"><button>Material apa yang cocok?</button><button>Berapa estimasi biayanya?</button><button>Berapa lama produksinya?</button></div>
      <form class="chat-in" id="chat-form"><input id="chat-input" placeholder="Tulis Pertanyaan..." autocomplete="off" aria-label="Tulis pertanyaan"><button aria-label="Kirim"><i class="fa-solid fa-arrow-up"></i></button></form>
    </div>
  </div>
</section>

<!-- ABOUT -->
<section id="about">
  <div class="container">
    <span class="eyebrow rv">About Us</span>
    <h2 class="sec-title rv d1">Mitra produksi plastik<br><span class="grad-text">yang cepat &amp; transparan.</span></h2>
    <div class="about-grid">
      <div>
        <div class="ab-block rv"><h4>About Us</h4><p>Presstic adalah platform untuk membeli produk plastik siap pakai dan memesan cetak custom dengan estimasi biaya AI.</p></div>
        <div class="ab-block rv d1"><h4>Vision and Mission</h4><p>Menjadi mitra produksi plastik yang cepat, transparan, dan terpercaya bagi UMKM, brand owner, dan perusahaan manufaktur.</p></div>
        <div class="ab-block rv d2"><h4>About Presstic</h4><p>Berdiri tahun 2020 di Bandung, Presstic menyediakan produk plastik siap pakai dan cetak custom, dari konsultasi teknisi sampai produksi.</p></div>
        <div class="stats rv d2"><div class="stat"><b data-count="12500" data-prefix="+ ">0</b>Produk Sold</div><div class="stat"><b data-count="12">0</b>Stores</div></div>
      </div>
      <div class="rv d1">
        <div class="map" id="map"><div class="map-inner" id="map-inner"></div><div class="map-hint"><i class="fa-solid fa-hand"></i> Drag to explore map</div></div>
      </div>
    </div>
  </div>
</section>

<!-- FAQ -->
<section id="faq">
  <div class="container faq-wrap">
    <div style="position:sticky;top:110px">
      <span class="eyebrow rv">FAQ</span>
      <h2 class="sec-title rv d1">Pertanyaan <span class="grad-text">yang sering ditanya.</span></h2>
      <p class="sec-sub rv d2">Tidak menemukan jawabannya? Tanyakan langsung ke teknisi kami.</p>
      <a href="#konsultasi" class="btn btn-primary rv d3" style="margin-top:24px">Tanya Teknisi ${arrow}</a>
    </div>
    <div class="faq-list">
      ${faq.map((f, i) => `<div class="fq rv d${(i % 3) + 1}"><button aria-expanded="false"><span>${f.q}</span><span class="chev"><i class="fa-solid fa-chevron-down"></i></span></button><div class="ans"><div><p>${f.a}</p></div></div></div>`).join('')}
    </div>
  </div>
</section>

<section style="padding:40px 0 0">
  <div class="container"><div class="cta rv"><h2>Siap produksi plastik <span style="color:#ffb99f">tanpa ribet?</span></h2><p>Buat akun gratis dan dapatkan estimasi cetak custom pertamamu hari ini.</p><button class="btn btn-ember" data-open="register">Buat Akun ${arrow}</button></div></div>
</section>
</main>

<footer>
  <div class="container">
    <div class="foot-grid">
      <div><a href="#beranda" class="logo" style="margin-bottom:14px">${logo}Presstic</a><p style="opacity:.7;font-size:.9rem;max-width:280px">Beli produk plastik siap pakai &amp; cetak custom dengan estimasi biaya AI. Berdiri 2020 di Bandung.</p></div>
      <div><h5>Jelajahi</h5><ul><li><a href="#shop">Shop</a></li><li><a href="#reward">Reward</a></li><li><a href="#pesanan">Pesanan</a></li></ul></div>
      <div><h5>Bantuan</h5><ul><li><a href="#konsultasi">Konsultasi</a></li><li><a href="#faq">FAQ</a></li><li><a href="#about">About Us</a></li></ul></div>
      <div><h5>Kontak</h5><ul><li>Bandung, Jawa Barat</li><li>halo@presstic.id</li><li>Senin–Sabtu · 08.00–17.00</li></ul></div>
    </div>
    <div class="foot-bot"><span>© 2026 Presstic. Semua hak dilindungi.</span><span>Dibuat dengan <i class="fa-solid fa-heart" style="color:var(--ember)"></i> di Bandung</span></div>
  </div>
</footer>

<button class="fab" id="fab-chat" aria-label="Chat teknisi"><i class="fa-solid fa-comment-dots"></i></button>

<!-- Overlays -->
<div class="scrim" id="scrim"></div>
<aside class="drawer" id="cart-drawer" aria-label="Keranjang" aria-hidden="true">
  <div class="dr-head"><button class="x" data-close aria-label="Tutup"><i class="fa-solid fa-arrow-left"></i></button><h3>Keranjang</h3></div>
  <div class="dr-body" id="cart-body"></div>
  <div class="dr-foot" id="cart-foot"></div>
</aside>

<div class="modal" id="modal" role="dialog" aria-modal="true"><div class="m-card" id="modal-card"></div></div>
<div class="analyze" id="analyze"><div><div class="spin"></div><h3 style="font-size:1.4rem">Menganalisa Cetakan...</h3><p style="opacity:.75;font-size:.9rem;margin-top:6px">Menghitung volume material dan biaya mold</p><div class="bar"><i id="an-bar"></i></div></div></div>
<div class="toasts" id="toasts"></div>

<script src="/static/app.js"></script>
</body>
</html>`
