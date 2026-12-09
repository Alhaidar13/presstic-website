(() => {
  'use strict'
  const $ = (s, r = document) => r.querySelector(s)
  const $$ = (s, r = document) => [...r.querySelectorAll(s)]
  const rp = (n) => 'Rp ' + Math.round(n).toLocaleString('id-ID')
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))

  /* ---------- Ikon produk (SVG) ---------- */
  const G = (inner) => `<svg viewBox="0 0 100 120" fill="none" aria-hidden="true">${inner}</svg>`
  const ICONS = {
    bottle: G(`<rect x="40" y="6" width="20" height="12" rx="3" fill="#fff" stroke="#0B1A2E" stroke-width="2.5"/><path d="M42 18h16v10c0 6 14 10 14 24v52a8 8 0 0 1-8 8H36a8 8 0 0 1-8-8V52c0-14 14-18 14-24z" fill="rgba(255,255,255,.75)" stroke="#0B1A2E" stroke-width="2.5"/><path d="M36 56v44" stroke="#1F4E8C" stroke-width="3" stroke-linecap="round" opacity=".35"/>`),
    jar: G(`<rect x="22" y="22" width="56" height="16" rx="4" fill="#cfd6df" stroke="#0B1A2E" stroke-width="2.5"/><path d="M26 38h48v62a8 8 0 0 1-8 8H34a8 8 0 0 1-8-8z" fill="rgba(255,255,255,.75)" stroke="#0B1A2E" stroke-width="2.5"/><path d="M34 48v48" stroke="#1F4E8C" stroke-width="3" stroke-linecap="round" opacity=".35"/>`),
    cup: G(`<path d="M18 30h64l-8 76a6 6 0 0 1-6 5H32a6 6 0 0 1-6-5z" fill="rgba(255,255,255,.75)" stroke="#0B1A2E" stroke-width="2.5"/><rect x="14" y="22" width="72" height="10" rx="4" fill="#fff" stroke="#0B1A2E" stroke-width="2.5"/><path d="M30 44l5 52" stroke="#1F4E8C" stroke-width="3" stroke-linecap="round" opacity=".35"/>`),
    bag: G(`<path d="M18 36h64l6 70a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6z" fill="#0B1A2E"/><path d="M36 36c0-14 4-24 14-24s14 10 14 24" stroke="#0B1A2E" stroke-width="3.5" fill="none"/><path d="M28 50l-4 52M50 50v56M72 50l4 52" stroke="#1F4E8C" stroke-width="2" opacity=".5" stroke-linecap="round"/>`),
    box: G(`<path d="M10 52h80l-6 46a6 6 0 0 1-6 5H22a6 6 0 0 1-6-5z" fill="#0B1A2E"/><rect x="8" y="38" width="84" height="16" rx="5" fill="rgba(255,255,255,.8)" stroke="#0B1A2E" stroke-width="2.5"/><path d="M22 66h56" stroke="#1F4E8C" stroke-width="3" stroke-linecap="round" opacity=".6"/>`),
    jerry: G(`<path d="M24 38h52a8 8 0 0 1 8 8v54a8 8 0 0 1-8 8H24a8 8 0 0 1-8-8V46a8 8 0 0 1 8-8z" fill="rgba(255,255,255,.85)" stroke="#0B1A2E" stroke-width="2.5"/><rect x="28" y="22" width="18" height="16" rx="3" fill="#fff" stroke="#0B1A2E" stroke-width="2.5"/><path d="M52 38V20h22v18" stroke="#0B1A2E" stroke-width="2.5" fill="none"/><rect x="26" y="62" width="48" height="6" rx="3" fill="#1F4E8C" opacity=".3"/>`),
    spray: G(`<path d="M40 30h20v10H40z" fill="#fff" stroke="#0B1A2E" stroke-width="2.5"/><path d="M60 34h22l4 8h-26" stroke="#0B1A2E" stroke-width="2.5" fill="#fff"/><rect x="38" y="14" width="22" height="16" rx="4" fill="#fff" stroke="#0B1A2E" stroke-width="2.5"/><path d="M36 40h28v10c0 4 8 8 8 18v38a8 8 0 0 1-8 8H36a8 8 0 0 1-8-8V68c0-10 8-14 8-18z" fill="rgba(255,255,255,.75)" stroke="#0B1A2E" stroke-width="2.5"/>`),
    pudding: G(`<path d="M22 46h56l-6 52a6 6 0 0 1-6 5H34a6 6 0 0 1-6-5z" fill="rgba(255,255,255,.8)" stroke="#0B1A2E" stroke-width="2.5"/><rect x="18" y="38" width="64" height="10" rx="4" fill="#E8501F" stroke="#0B1A2E" stroke-width="2.5"/><path d="M34 60l3 30" stroke="#1F4E8C" stroke-width="3" stroke-linecap="round" opacity=".35"/>`)
  }

  /* ---------- State ---------- */
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} }
  }
  let PRODUCTS = [], MATERIALS = [], REWARDS = [], ORDERS = []
  let points = store.get('pr_points', 2450)
  let cart = store.get('pr_cart', []) // [{id, qty}]
  let lastEstimate = null
  let selMaterial = 'pp'
  let currentTotal = 0

  const api = async (url, opts) => {
    const r = await fetch(url, opts)
    const j = await r.json().catch(() => ({}))
    if (!r.ok) throw new Error(j.error || 'Terjadi kesalahan.')
    return j
  }

  /* ---------- Toast ---------- */
  function toast(msg, icon = 'fa-circle-check') {
    const t = document.createElement('div')
    t.className = 'toast'
    t.innerHTML = `<i class="fa-solid ${icon}"></i><span>${esc(msg)}</span>`
    $('#toasts').appendChild(t)
    setTimeout(() => { t.style.transition = '.3s'; t.style.opacity = 0; t.style.transform = 'translateY(10px)'; setTimeout(() => t.remove(), 300) }, 2600)
  }

  /* ---------- Header / nav ---------- */
  const header = $('#site-header')
  addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 20), { passive: true })
  $('#menu-btn').addEventListener('click', (e) => {
    const open = $('#nav-links').classList.toggle('open')
    e.currentTarget.setAttribute('aria-expanded', open)
    e.currentTarget.innerHTML = `<i class="fa-solid ${open ? 'fa-xmark' : 'fa-bars'}"></i>`
  })
  $('#nav-links').addEventListener('click', (e) => { if (e.target.closest('a,button')) { $('#nav-links').classList.remove('open'); $('#menu-btn').innerHTML = '<i class="fa-solid fa-bars"></i>' } })
  const secs = ['beranda', 'fitur', 'shop', 'reward', 'konsultasi', 'about', 'faq']
  const spy = new IntersectionObserver((en) => {
    en.forEach((e) => { if (e.isIntersecting) $$('#nav-links a').forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id)) })
  }, { rootMargin: '-45% 0px -50% 0px' })
  secs.forEach((id) => spy.observe($('#' + id)))

  /* ---------- Reveal + counters ---------- */
  const io = new IntersectionObserver((en) => {
    en.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } })
  }, { threshold: 0.12 })
  const observeRv = () => $$('.rv:not(.in)').forEach((el) => io.observe(el))
  observeRv()
  const counters = new IntersectionObserver((en) => {
    en.forEach((e) => {
      if (!e.isIntersecting) return
      counters.unobserve(e.target)
      const el = e.target, end = +el.dataset.count, pre = el.dataset.prefix || '', plain = el.dataset.plain
      const t0 = performance.now(), dur = 1600
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - p, 3)))
        el.textContent = pre + (plain ? v : v.toLocaleString('id-ID'))
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    })
  })
  $$('[data-count]').forEach((el) => counters.observe(el))

  /* cursor glow (desktop) */
  const glow = $('#cursor-glow')
  if (matchMedia('(hover:hover)').matches) {
    addEventListener('mousemove', (e) => { glow.style.opacity = 1; glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px' }, { passive: true })
  }

  /* ---------- Hero ---------- */
  const words = ['Cetak', 'Belanja', 'Konsultasi', 'Hemat']
  let wi = 0
  setInterval(() => {
    wi = (wi + 1) % words.length
    const el = $('#word-rot')
    el.style.opacity = 0; el.style.transform = 'translateY(10px)'
    setTimeout(() => { el.textContent = words[wi]; el.style.opacity = 1; el.style.transform = 'none' }, 250)
  }, 2600)
  $('#word-rot').style.transition = '.25s'
  const slides = $$('.ph-slide')
  let si = 0
  setInterval(() => { slides[si].classList.remove('on'); si = (si + 1) % slides.length; slides[si].classList.add('on') }, 3200)

  // marquee
  const mq = ['Botol PET', 'Toples', 'Gelas Cup', 'Kantong PE', 'Kotak Makan PP', 'Jerigen', 'Cetak Custom', 'Estimasi AI', 'Bayar QRIS', 'Reward Poin']
  $('#marquee').innerHTML = [...mq, ...mq].map((m) => `<span>${m}</span>`).join('')

  /* ---------- Shop tabs ---------- */
  const seg = $('#shop-seg'), pill = $('#seg-pill')
  function movePill() {
    const b = $('button.on', seg)
    pill.style.left = b.offsetLeft + 'px'; pill.style.width = b.offsetWidth + 'px'
  }
  function setTab(t) {
    $$('button', seg).forEach((b) => { const on = b.dataset.tab === t; b.classList.toggle('on', on); b.setAttribute('aria-selected', on) })
    $$('.tab-pane').forEach((p) => p.classList.toggle('on', p.id === 'pane-' + t))
    movePill()
  }
  $$('button', seg).forEach((b) => b.addEventListener('click', () => setTab(b.dataset.tab)))
  addEventListener('resize', movePill)
  document.fonts && document.fonts.ready.then(movePill)
  setTimeout(movePill, 100)
  $('[data-goto-print]').addEventListener('click', () => setTab('cetak'))

  /* ---------- Produk ---------- */
  let cat = 'all'
  function renderProducts() {
    const list = PRODUCTS.filter((p) => cat === 'all' || p.cat === cat)
    $('#prod-grid').innerHTML = list.map((p, i) => `
      <article class="pcard" style="animation-delay:${i * 60}ms">
        <div class="pimg">${p.tag ? `<span class="ptag">${esc(p.tag)}</span>` : ''}${ICONS[p.icon] || ICONS.bottle}</div>
        <h4>${esc(p.name)}</h4><small>Min. ${p.min} pcs</small>
        <div class="pfoot"><span class="price">${rp(p.price)}<small> /pcs</small></span>
        <button class="add" data-add="${p.id}" aria-label="Tambah ${esc(p.name)} ke keranjang"><i class="fa-solid fa-plus"></i></button></div>
      </article>`).join('')
  }
  $('#cat-chips').addEventListener('click', (e) => {
    const b = e.target.closest('.chip'); if (!b) return
    cat = b.dataset.cat
    $$('#cat-chips .chip').forEach((c) => c.classList.toggle('on', c === b))
    renderProducts()
  })
  $('#prod-grid').addEventListener('click', (e) => {
    const b = e.target.closest('[data-add]'); if (!b) return
    addToCart(+b.dataset.add)
    b.classList.add('done'); b.innerHTML = '<i class="fa-solid fa-check"></i>'
    setTimeout(() => { b.classList.remove('done'); b.innerHTML = '<i class="fa-solid fa-plus"></i>' }, 1200)
  })

  /* ---------- Keranjang ---------- */
  const saveCart = () => store.set('pr_cart', cart)
  function addToCart(id) {
    const p = PRODUCTS.find((x) => x.id === id); if (!p) return
    const it = cart.find((c) => c.id === id)
    if (it) it.qty += p.min; else cart.push({ id, qty: p.min })
    saveCart(); renderCart()
    const cc = $('#cart-count'); cc.classList.remove('show'); void cc.offsetWidth; cc.classList.add('show')
    toast(`${p.name} ditambahkan`)
  }
  const cartTotals = () => {
    const subtotal = cart.reduce((s, c) => { const p = PRODUCTS.find((x) => x.id === c.id); return s + (p ? p.price * c.qty : 0) }, 0)
    const shipping = subtotal ? 28000 : 0
    return { subtotal, shipping, total: subtotal + shipping }
  }
  function renderCart() {
    const n = cart.length
    const cc = $('#cart-count'); cc.textContent = n; cc.classList.toggle('show', n > 0)
    const body = $('#cart-body'), foot = $('#cart-foot')
    if (!PRODUCTS.length) return
    if (!n) {
      body.innerHTML = `<div class="empty-cart"><i class="fa-solid fa-bag-shopping"></i><b>Keranjang masih kosong</b><p style="font-size:.88rem;margin-top:6px">Tambahkan produk dari katalog Shop.</p></div>`
      foot.innerHTML = `<button class="btn btn-ghost" style="width:100%" data-close>Mulai Belanja</button>`
      return
    }
    body.innerHTML = cart.map((c) => {
      const p = PRODUCTS.find((x) => x.id === c.id)
      return `<div class="citem" data-id="${p.id}"><div class="th">${ICONS[p.icon]}</div>
        <div style="flex:1;min-width:0"><h4>${esc(p.name)}</h4><small>${rp(p.price)} / pcs</small>
        <div class="stepper"><button data-dec aria-label="Kurangi">−</button><input type="number" min="${p.min}" step="${p.min}" value="${c.qty}" aria-label="Jumlah"><button data-inc aria-label="Tambah">+</button></div></div>
        <div style="text-align:right"><div class="sub">${rp(p.price * c.qty)}</div><button data-del style="font-size:.74rem;color:#b3260b;margin-top:6px">Hapus</button></div></div>`
    }).join('')
    const t = cartTotals()
    foot.innerHTML = `<div class="sum"><b style="font-family:var(--font-head)">Ringkasan Pembayaran</b>
      <div class="row"><span>Subtotal</span><span>${rp(t.subtotal)}</span></div>
      <div class="row"><span>Ongkos Kirim</span><span>${rp(t.shipping)}</span></div>
      <div class="row total"><span>Total Bayar</span><b>${rp(t.total)}</b></div></div>
      <button class="btn btn-primary" style="width:100%" id="pay-cart">Bayar dengan QRIS</button>`
  }
  $('#cart-body').addEventListener('click', (e) => {
    const row = e.target.closest('.citem'); if (!row) return
    const id = +row.dataset.id, it = cart.find((c) => c.id === id), p = PRODUCTS.find((x) => x.id === id)
    if (e.target.closest('[data-inc]')) it.qty += 100
    else if (e.target.closest('[data-dec]')) it.qty = Math.max(p.min, it.qty - 100)
    else if (e.target.closest('[data-del]')) cart = cart.filter((c) => c.id !== id)
    else return
    saveCart(); renderCart()
  })
  $('#cart-body').addEventListener('change', (e) => {
    if (e.target.tagName !== 'INPUT') return
    const row = e.target.closest('.citem'), id = +row.dataset.id, p = PRODUCTS.find((x) => x.id === id)
    const v = Math.floor(+e.target.value)
    cart.find((c) => c.id === id).qty = isFinite(v) ? Math.max(p.min, Math.min(1000000, v)) : p.min
    saveCart(); renderCart()
  })
  $('#cart-foot').addEventListener('click', async (e) => {
    if (e.target.closest('[data-close]')) return closeAll()
    if (!e.target.closest('#pay-cart')) return
    try {
      const r = await api('/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: cart }) })
      closeAll()
      setTimeout(() => openPay(r.total, 'belanja', r), 250)
    } catch (err) { toast(err.message, 'fa-triangle-exclamation') }
  })

  /* ---------- Drawer / modal ---------- */
  const scrim = $('#scrim'), drawer = $('#cart-drawer'), modal = $('#modal'), mcard = $('#modal-card')
  function openCart() { drawer.classList.add('on'); scrim.classList.add('on'); drawer.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden' }
  function closeAll() {
    drawer.classList.remove('on'); modal.classList.remove('on'); scrim.classList.remove('on'); drawer.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''
  }
  function openModal(html) {
    mcard.innerHTML = html; modal.classList.add('on'); scrim.classList.add('on'); document.body.style.overflow = 'hidden'
    const f = $('input,button', mcard); f && setTimeout(() => f.focus({ preventScroll: true }), 150)
  }
  $('#open-cart').addEventListener('click', openCart)
  scrim.addEventListener('click', closeAll)
  drawer.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) closeAll() })
  modal.addEventListener('click', (e) => { if (e.target === modal) closeAll() })
  addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll() })

  const successModal = (title, desc, btn = 'Continue', after) => {
    openModal(`<div class="center"><div class="okmark"><i class="fa-solid fa-check"></i></div><h3>${title}</h3><p>${desc}</p><button class="btn btn-primary" style="width:100%" id="m-ok">${btn}</button></div>`)
    mcard.classList.add('center')
    $('#m-ok').onclick = () => { closeAll(); after && after() }
  }

  /* ---------- QRIS Payment ---------- */
  function qrSvg(seed) {
    const n = 25, cell = 8; let s = 0; for (const ch of String(seed)) s = (s * 31 + ch.charCodeAt(0)) >>> 0
    const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296
    let rects = ''
    const finder = (x, y) => `<rect x="${x * cell}" y="${y * cell}" width="${7 * cell}" height="${7 * cell}" fill="#0B1A2E"/><rect x="${(x + 1) * cell}" y="${(y + 1) * cell}" width="${5 * cell}" height="${5 * cell}" fill="#fff"/><rect x="${(x + 2) * cell}" y="${(y + 2) * cell}" width="${3 * cell}" height="${3 * cell}" fill="#0B1A2E"/>`
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const inF = (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9)
      if (!inF && rnd() > 0.52) rects += `<rect x="${x * cell}" y="${y * cell}" width="${cell}" height="${cell}"/>`
    }
    const W = n * cell
    return `<svg viewBox="0 0 ${W} ${W}" role="img" aria-label="Kode QRIS"><rect width="${W}" height="${W}" fill="#fff"/><g fill="#0B1A2E">${rects}</g>${finder(0, 0)}${finder(n - 7, 0)}${finder(0, n - 7)}</svg>`
  }
  function openPay(total, kind, meta) {
    currentTotal = total
    const d = new Date(); d.setDate(d.getDate() + 1)
    const dl = d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) + ' · 23:59'
    const info = meta && meta.subtotal ? `<div class="sum" style="margin-bottom:12px"><div class="row"><span>Subtotal</span><span>${rp(meta.subtotal)}</span></div><div class="row"><span>Ongkos Kirim</span><span>${rp(meta.shipping)}</span></div></div>` : ''
    openModal(`<div class="pay"><div style="display:flex;align-items:center;gap:10px;margin-bottom:14px"><button class="x" data-x aria-label="Tutup"><i class="fa-solid fa-arrow-left"></i></button><h3 style="margin:0">Pembayaran</h3></div>
      <div class="deadline"><div><small>Selesaikan pembayaran sebelum</small><b>${dl}</b></div><i class="fa-regular fa-clock" style="font-size:1.2rem"></i></div>
      <div class="paytotal"><small>Total Pembayaran</small><b>${rp(total)}</b></div>${info}
      <div class="qrbox">${qrSvg(total + kind)}<div class="qris-word">QRIS</div></div>
      <b style="font-size:.9rem">Cara pembayaran</b>
      <ul class="how"><li><b>1</b>Buka aplikasi bank atau e-wallet.</li><li><b>2</b>Pindai kode QRIS di atas.</li><li><b>3</b>Periksa jumlah, lalu konfirmasi pembayaran.</li></ul>
      <button class="btn btn-primary" style="width:100%" id="paid">Saya sudah bayar</button></div>`)
    mcard.classList.remove('center')
    $('[data-x]', mcard).onclick = closeAll
    $('#paid').onclick = () => {
      if (kind === 'belanja') { cart = []; saveCart(); renderCart(); points += Math.floor(total / 1000); store.set('pr_points', points); renderPoints() }
      closeAll()
      setTimeout(() => successModal('Pembayaran Berhasil', kind === 'cetak' ? 'Pembayaran cetak custom berhasil dibayar. Teknisi akan menghubungimu untuk review desain.' : 'Pesananmu berhasil dibayar dan segera diproses. Poin reward sudah ditambahkan.'), 300)
    }
  }

  /* ---------- Cetak: material + estimasi ---------- */
  function triSym(m) {
    if (m.code === 'PMMA') return `<svg class="tri" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M10 40l12-8 12 8 12-8 8 5M22 32V18M34 40V26M46 32V20"/><circle cx="22" cy="18" r="3"/><circle cx="46" cy="20" r="3"/></svg>`
    return `<svg class="tri" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M32 8l24 42H8z"/><text x="32" y="40" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="16" fill="currentColor" stroke="none">${m.code.replace(/^0/, '')}</text><text x="32" y="60" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="9" fill="currentColor" stroke="none">${m.name}</text></svg>`
  }
  function renderMaterials() {
    $('#mat-grid').innerHTML = MATERIALS.map((m) => `
      <button class="mat ${m.id === selMaterial ? 'on' : ''}" data-m="${m.id}" aria-pressed="${m.id === selMaterial}">
        <span class="mat-sym">${triSym(m)}</span>
        <span><b>${esc(m.name)}, ${esc(m.full)}</b><small>${esc(m.desc)}</small><span class="mat-price">Mulai ${rp(m.pricePerKg)} / kg</span></span>
        <i class="fa-solid fa-arrow-right go"></i></button>`).join('')
  }
  $('#mat-grid').addEventListener('click', (e) => {
    const b = e.target.closest('.mat'); if (!b) return
    selMaterial = b.dataset.m; renderMaterials()
    $('#est-wrap').scrollIntoView({ behavior: 'smooth', block: 'center' })
  })
  $('#thick').addEventListener('click', (e) => {
    const b = e.target.closest('.pill-opt'); if (!b) return
    $$('#thick .pill-opt').forEach((x) => x.classList.toggle('on', x === b))
  })
  const up = $('#upload'), fin = $('#f-file')
  const setFile = (f) => {
    if (!f) return
    const okType = /\.(jpe?g|png|pdf)$/i.test(f.name)
    if (!okType) { $('#est-err').textContent = 'Format file harus JPG, PNG, atau PDF.'; return }
    if (f.size > 10 * 1024 * 1024) { $('#est-err').textContent = 'Ukuran file maksimal 10 MB.'; return }
    $('#est-err').textContent = ''
    up.classList.add('has'); $('#up-title').textContent = f.name; $('#up-sub').textContent = (f.size / 1024 / 1024).toFixed(2) + ' MB · klik untuk ganti'
  }
  fin.addEventListener('change', () => setFile(fin.files[0]))
  ;['dragenter', 'dragover'].forEach((ev) => up.addEventListener(ev, (e) => { e.preventDefault(); up.classList.add('drag') }))
  ;['dragleave', 'drop'].forEach((ev) => up.addEventListener(ev, (e) => { e.preventDefault(); up.classList.remove('drag') }))
  up.addEventListener('drop', (e) => setFile(e.dataTransfer.files[0]))

  $('#est-form').addEventListener('submit', async (e) => {
    e.preventDefault()
    const err = $('#est-err'); err.textContent = ''
    const payload = {
      materialId: selMaterial, length: +$('#f-l').value, width: +$('#f-w').value, height: +$('#f-h').value,
      thickness: +$('#thick .on').dataset.v, qty: +$('#f-qty').value
    }
    // validasi cepat sebelum animasi
    if (![payload.length, payload.width, payload.height].every((v) => v >= 10 && v <= 1000)) { err.textContent = 'Dimensi harus antara 10 – 1000 mm.'; return }
    if (!(payload.qty >= 100)) { err.textContent = 'Jumlah produksi minimal 100 pcs.'; return }
    const an = $('#analyze'), bar = $('#an-bar')
    an.classList.add('on'); bar.style.width = '0'
    let p = 0; const iv = setInterval(() => { p = Math.min(92, p + 8 + Math.random() * 10); bar.style.width = p + '%' }, 240)
    try {
      const [r] = await Promise.all([
        api('/api/estimate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }),
        new Promise((res) => setTimeout(res, 2200))
      ])
      clearInterval(iv); bar.style.width = '100%'
      await new Promise((res) => setTimeout(res, 350))
      lastEstimate = r.estimate; renderResult(r.estimate)
      an.classList.remove('on')
      $('#result').scrollIntoView({ behavior: 'smooth', block: 'center' })
    } catch (ex) { clearInterval(iv); an.classList.remove('on'); err.textContent = ex.message }
  })
  function renderResult(r) {
    $('#result').innerHTML = `<span class="ai-badge"><i class="fa-solid fa-wand-magic-sparkles"></i> Hasil Estimasi AI</span>
      <small style="opacity:.75;margin-top:18px">Total Estimasi</small>
      <div class="res-total">${rp(r.total)}</div>
      <small style="opacity:.75">${rp(r.perPcs)} / pcs · ${r.qty.toLocaleString('id-ID')} pcs</small>
      <div class="res-card"><h5>Rincian Estimasi</h5>
        <div class="row"><span>Biaya Mold · 1x</span><b>${rp(r.mold)}</b></div>
        <div class="row"><span>Biaya Produksi</span><b>${rp(r.production)}</b></div>
        <div class="row"><span>Material</span><b>${esc(r.material)}</b></div>
        <div class="row"><span>Ketebalan dinding</span><b>${r.thickness} mm</b></div>
        <div class="row"><span>Berat per pcs</span><b>${r.kgPerPcs.toLocaleString('id-ID')} kg</b></div>
        <div class="row"><span>Estimasi selesai</span><b>${r.days} hari kerja</b></div></div>
      <button class="btn btn-ember" style="width:100%;margin-top:auto" id="pay-print">Bayar dengan QRIS</button>
      <small style="opacity:.6;margin-top:10px;text-align:center">Estimasi bersifat perkiraan, harga final dikonfirmasi teknisi.</small>`
    $('#pay-print').onclick = () => openPay(r.total, 'cetak')
  }

  /* ---------- Reward ---------- */
  function renderPoints() { $('#pts').textContent = points.toLocaleString('id-ID') }
  function renderRewards() {
    $('#rw-list').innerHTML = REWARDS.map((r) => {
      const cls = r.kind === 'wallet' ? 'gp' : r.kind === 'ovo' ? 'ov' : ''
      const ic = r.kind === 'phone' ? 'fa-mobile-screen' : r.kind === 'wallet' ? 'fa-wallet' : 'fa-circle-notch'
      return `<div class="rv rw"><span class="ic ${cls}"><i class="fa-solid ${ic}"></i></span><div><b>${esc(r.name)}</b><small>${esc(r.note)}</small></div>
        <span class="pp">${r.points.toLocaleString('id-ID')}P</span><button class="btn btn-primary btn-sm" data-redeem="${r.id}" ${points < r.points ? 'disabled' : ''}>Tukar</button></div>`
    }).join('')
    observeRv(); $$('#rw-list .rv').forEach((x) => x.classList.add('in'))
  }
  $('#rw-list').addEventListener('click', (e) => {
    const b = e.target.closest('[data-redeem]'); if (!b) return
    const r = REWARDS.find((x) => x.id === b.dataset.redeem)
    openModal(`<h3>Konfirmasi Penukaran</h3>
      <div class="paytotal" style="margin-top:14px"><small>Reward dipilih</small><b>${esc(r.name)}</b></div>
      <div class="sum"><b style="font-family:var(--font-head)">Ringkasan Penukaran</b>
        <div class="row"><span>Reward</span><b>${esc(r.name)}</b></div>
        <div class="row"><span>Poin dipakai</span><b>${r.points.toLocaleString('id-ID')}P</b></div>
        <div class="row"><span>Sisa poin</span><b>${(points - r.points).toLocaleString('id-ID')}P</b></div></div>
      <div class="fld"><label for="r-phone">No. Handphone</label><input class="inp" id="r-phone" inputmode="tel" placeholder="0812 3456 7890"></div>
      <small style="color:rgba(11,26,46,.6);font-size:.74rem;display:block;margin:-8px 0 14px">Note: Saldo akan dikirim ke no yang telah dimasukkan, mohon menunggu 1x24 jam.</small>
      <p class="err" id="r-err"></p><button class="btn btn-primary" style="width:100%" id="r-go">Tukar Sekarang</button>`)
    mcard.classList.remove('center')
    $('#r-go').onclick = () => {
      const ph = $('#r-phone').value.replace(/[\s-]/g, '')
      if (!/^(\+62|62|0)8\d{8,11}$/.test(ph)) { $('#r-err').textContent = 'Masukkan nomor HP Indonesia yang valid (contoh 0812 3456 7890).'; return }
      points -= r.points; store.set('pr_points', points); renderPoints(); renderRewards()
      closeAll()
      setTimeout(() => successModal('Penukaran Berhasil', `${r.points.toLocaleString('id-ID')} poin berhasil ditukar. Saldo ${esc(r.name)} segera masuk ke nomor kamu.`), 300)
    }
  })

  /* ---------- Orders ---------- */
  function renderOrders() {
    $('#orders').innerHTML = ORDERS.map((o, i) => `
      <article class="order rv d${(i % 2) + 1}"><div class="thumb">${ICONS[o.icon]}</div>
        <div class="info"><div class="oid"><span>#${o.id}</span><span class="badge ${o.status}">${o.status}</span></div>
          <h4>${esc(o.name)}</h4><small>${o.date} · ${o.qty.toLocaleString('id-ID')} pcs</small>
          <div class="of"><b class="price">${rp(o.total)}</b>${o.status === 'Selesai' ? `<button class="btn btn-primary btn-sm" data-retur="${o.id}">Ajukan Retur</button>` : ''}</div></div></article>`).join('')
    observeRv()
  }
  $('#orders').addEventListener('click', (e) => {
    const b = e.target.closest('[data-retur]'); if (!b) return
    const o = ORDERS.find((x) => x.id === b.dataset.retur)
    const reasons = ['Barang rusak atau pecah', 'Barang tidak sesuai pesanan', 'Jumlah barang kurang', 'Cacat produksi']
    openModal(`<h3>Pengajuan Retur</h3>
      <div class="order" style="margin:14px 0;padding:12px"><div class="thumb" style="width:64px;height:64px">${ICONS[o.icon]}</div><div class="info"><div class="oid"><span>#${o.id}</span><span class="badge Selesai">Selesai</span></div><h4>${esc(o.name)}</h4><small>${o.date} · ${o.qty} pcs</small></div></div>
      <b style="font-size:.9rem;display:block;margin-bottom:8px">Alasan Pengembalian</b>
      ${reasons.map((r, i) => `<label class="radio"><input type="radio" name="rr" value="${i}" ${i === 1 ? 'checked' : ''}>${r}</label>`).join('')}
      <div class="fld" style="margin-top:14px"><label for="rt-q">Jumlah barang bermasalah</label><input class="inp" id="rt-q" type="number" min="1" max="${o.qty}" placeholder="Contoh: 10"></div>
      <div class="fld"><label for="rt-n">Keterangan Tambahan</label><textarea class="inp" id="rt-n"></textarea></div>
      <p class="err" id="rt-err"></p><button class="btn btn-primary" style="width:100%" id="rt-go">Kirim Pengajuan</button>`)
    mcard.classList.remove('center')
    $('#rt-go').onclick = () => {
      const q = +$('#rt-q').value
      if (!(q >= 1 && q <= o.qty)) { $('#rt-err').textContent = `Jumlah harus antara 1 – ${o.qty}.`; return }
      closeAll(); setTimeout(() => successModal('Retur Berhasil Diajukan', 'Tim kami akan memverifikasi pengajuanmu. Proses verifikasi paling cepat 7 hari.', 'Ok'), 300)
    }
  })

  /* ---------- Chat ---------- */
  const chatBody = $('#chat-body')
  const addMsg = (t, who) => { const d = document.createElement('div'); d.className = 'msg ' + who; d.textContent = t; chatBody.appendChild(d); chatBody.scrollTop = chatBody.scrollHeight; return d }
  chatBody.innerHTML = '<div class="day">Hari ini</div>'
  ;[['in', 'Halo Nadia, ada yang bisa dibantu soal cetakan?'], ['out', 'Saya mau cetak botol kemasan, material apa yang cocok?'], ['in', 'PP atau PE cocok untuk botol. Boleh kirim ukuran dan kegunaannya?'], ['out', 'Tinggi 150 mm, untuk minuman dingin. Saya siapkan gambarnya dulu.']].forEach(([w, t]) => addMsg(t, w))
  let busy = false
  async function send(text) {
    text = text.trim(); if (!text || busy) return
    busy = true; addMsg(text, 'out'); $('#chat-input').value = ''
    const ty = document.createElement('div'); ty.className = 'msg in typing'; ty.innerHTML = '<i></i><i></i><i></i>'; chatBody.appendChild(ty); chatBody.scrollTop = chatBody.scrollHeight
    try {
      const [r] = await Promise.all([api('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: text }) }), new Promise((res) => setTimeout(res, 900))])
      ty.remove(); addMsg(r.reply, 'in')
    } catch (e) { ty.remove(); addMsg('Maaf, koneksi bermasalah. Coba lagi sebentar ya.', 'in') }
    busy = false
  }
  $('#chat-form').addEventListener('submit', (e) => { e.preventDefault(); send($('#chat-input').value) })
  $('#quick').addEventListener('click', (e) => { if (e.target.tagName === 'BUTTON') send(e.target.textContent) })
  $('#fab-chat').addEventListener('click', () => $('#konsultasi').scrollIntoView({ behavior: 'smooth' }))

  /* ---------- FAQ ---------- */
  $$('.fq').forEach((f) => f.querySelector('button').addEventListener('click', (e) => {
    const was = f.classList.contains('open')
    $$('.fq').forEach((x) => { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false') })
    if (!was) { f.classList.add('open'); e.currentTarget.setAttribute('aria-expanded', 'true') }
  }))
  $('.fq').classList.add('open'); $('.fq button').setAttribute('aria-expanded', 'true')

  /* ---------- Peta (drag) ---------- */
  function buildMap(stores) {
    const inner = $('#map-inner')
    let roads = ''
    for (let i = 0; i < 16; i++) roads += `<path d="M${Math.random() * 100} 0 Q ${Math.random() * 100} 50 ${Math.random() * 100} 100" stroke="rgba(120,160,210,.14)" stroke-width=".35" fill="none"/>`
    for (let i = 0; i < 12; i++) roads += `<path d="M0 ${Math.random() * 100} Q 50 ${Math.random() * 100} 100 ${Math.random() * 100}" stroke="rgba(120,160,210,.14)" stroke-width=".35" fill="none"/>`
    inner.innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%"><defs><pattern id="g" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M5 0H0V5" fill="none" stroke="rgba(120,160,210,.07)" stroke-width=".2"/></pattern></defs><rect width="100" height="100" fill="url(#g)"/><path d="M0 70 Q 30 55 55 66 T 100 58 V100 H0z" fill="rgba(31,78,140,.18)"/><circle cx="50" cy="45" r="22" fill="rgba(31,78,140,.14)"/>${roads}<path d="M10 20 L90 70" stroke="rgba(232,80,31,.4)" stroke-width=".7" fill="none"/><path d="M15 75 L85 25" stroke="rgba(232,80,31,.3)" stroke-width=".5" fill="none"/></svg>` +
      stores.map((s) => `<div class="pin ${s.hq ? 'hq' : ''}" style="left:${s.x * 0.6 + 20}%;top:${s.y * 0.6 + 20}%"><i></i><span>${esc(s.name)}</span></div>`).join('')
    const map = $('#map'); let x = 0, y = 0, sx, sy, drag = false
    const bound = () => { const mw = map.clientWidth, mh = map.clientHeight, iw = inner.offsetWidth, ih = inner.offsetHeight; const ox = (iw - mw) / 2 - mw * 0 , oy = (ih - mh) / 2
      x = Math.max(-ox - 0, Math.min(ox, x)); y = Math.max(-oy, Math.min(oy, y)); inner.style.transform = `translate(${x}px,${y}px)` }
    map.addEventListener('pointerdown', (e) => { drag = true; sx = e.clientX - x; sy = e.clientY - y; map.setPointerCapture(e.pointerId) })
    map.addEventListener('pointermove', (e) => { if (!drag) return; x = e.clientX - sx; y = e.clientY - sy; bound() })
    map.addEventListener('pointerup', () => (drag = false))
    map.addEventListener('pointercancel', () => (drag = false))
    // tampilkan nama HQ
    $('.pin.hq', inner)?.classList.add('show')
  }

  /* ---------- Modal Login / Register ---------- */
  function authModal(mode) {
    const reg = mode === 'register'
    openModal(`<div style="text-align:center;margin-bottom:18px"><span class="logo" style="justify-content:center;margin-bottom:12px"><span class="logo-mark"><i></i></span>Presstic</span><h3>${reg ? 'Buat Akun' : 'Masuk'}</h3><p style="margin:0;font-size:.88rem">${reg ? 'Daftar dan mulai beli atau cetak produk plastik.' : 'Akses akun Presstic kamu'}</p></div>
      <form id="auth-form" novalidate>
      ${reg ? '<div class="fld"><label for="a-name">Nama lengkap</label><input class="inp" id="a-name" placeholder="Nama Lengkap" autocomplete="name"></div>' : ''}
      <div class="fld"><label for="a-mail">Email</label><input class="inp" id="a-mail" type="email" placeholder="email@gmail.com" autocomplete="email"></div>
      <div class="fld"><label for="a-pass">Password</label><div style="position:relative"><input class="inp" id="a-pass" type="password" placeholder="••••••••" autocomplete="${reg ? 'new-password' : 'current-password'}" style="padding-right:50px"><button type="button" id="a-eye" aria-label="Tampilkan password" style="position:absolute;right:16px;top:50%;transform:translateY(-50%)"><i class="fa-regular fa-eye"></i></button></div></div>
      ${reg ? '<div class="fld"><label for="a-co">Nama Perusahaan (Opsional)</label><input class="inp" id="a-co" placeholder="Nama Perusahaan" autocomplete="organization"></div>' : ''}
      <p class="err" id="a-err"></p><button class="btn btn-primary" style="width:100%">${reg ? 'Buat Akun' : 'Masuk'}</button>
      <p style="text-align:center;margin:16px 0 0;font-size:.85rem">${reg ? 'Sudah punya akun?' : 'Belum punya akun?'} <a href="#" id="a-sw" style="color:var(--cobalt);font-weight:600">${reg ? 'Masuk' : 'Buat Akun'}</a></p></form>`)
    mcard.classList.remove('center')
    $('#a-eye').onclick = () => { const i = $('#a-pass'); i.type = i.type === 'password' ? 'text' : 'password' }
    $('#a-sw').onclick = (e) => { e.preventDefault(); authModal(reg ? 'login' : 'register') }
    $('#auth-form').onsubmit = (e) => {
      e.preventDefault()
      const mail = $('#a-mail').value.trim(), pass = $('#a-pass').value, err = $('#a-err')
      if (reg && !$('#a-name').value.trim()) return (err.textContent = 'Nama lengkap wajib diisi.')
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) return (err.textContent = 'Format email tidak valid.')
      if (pass.length < 8) return (err.textContent = 'Password minimal 8 karakter.')
      closeAll()
      setTimeout(() => reg ? successModal('Akun berhasil dibuat', 'Selamat datang di Presstic. Yuk, mulai beli dan cetak produk plastik.') : toast('Berhasil masuk. Selamat datang kembali!'), 300)
    }
  }
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-open]'); if (b) authModal(b.dataset.open) })

  /* ---------- Init ---------- */
  renderCart()
  Promise.all([api('/api/products'), api('/api/materials'), api('/api/rewards'), api('/api/orders'), api('/api/stores')]).then(([p, m, r, o, s]) => {
    PRODUCTS = p.products; MATERIALS = m.materials; REWARDS = r.rewards; ORDERS = o.orders
    cart = cart.filter((c) => PRODUCTS.find((x) => x.id === c.id))
    renderProducts(); renderMaterials(); renderPoints(); renderRewards(); renderOrders(); renderCart(); buildMap(s.stores)
  }).catch(() => toast('Gagal memuat data. Muat ulang halaman.', 'fa-triangle-exclamation'))
})()
