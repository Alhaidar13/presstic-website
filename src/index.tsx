import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { page } from './page'
import { products, materials, rewards, orders, faq, stores, estimate, validateEstimate, chatReply } from './data'

const app = new Hono()

app.use('/api/*', cors())

app.get('/api/products', (c) => c.json({ products }))
app.get('/api/materials', (c) => c.json({ materials: materials.map(({ id, name, full, desc, pricePerKg, code }) => ({ id, name, full, desc, pricePerKg, code })) }))
app.get('/api/rewards', (c) => c.json({ points: 2450, rewards }))
app.get('/api/orders', (c) => c.json({ orders }))
app.get('/api/faq', (c) => c.json({ faq }))
app.get('/api/stores', (c) => c.json({ stores }))

app.post('/api/estimate', async (c) => {
  let body: any
  try { body = await c.req.json() } catch { return c.json({ error: 'Body JSON tidak valid.' }, 400) }
  const r = validateEstimate(body)
  if (!r.ok) return c.json({ error: r.error }, 400)
  return c.json({ estimate: estimate(r.v) })
})

app.post('/api/chat', async (c) => {
  let body: any
  try { body = await c.req.json() } catch { return c.json({ error: 'Body JSON tidak valid.' }, 400) }
  const msg = String(body?.message || '').slice(0, 500).trim()
  if (!msg) return c.json({ error: 'Pesan kosong.' }, 400)
  return c.json({ reply: chatReply(msg) })
})

app.post('/api/checkout', async (c) => {
  let body: any
  try { body = await c.req.json() } catch { return c.json({ error: 'Body JSON tidak valid.' }, 400) }
  const items: { id: number; qty: number }[] = Array.isArray(body?.items) ? body.items : []
  let subtotal = 0
  for (const it of items) {
    const p = products.find((x) => x.id === it.id)
    const q = Math.floor(Number(it.qty))
    if (!p || !isFinite(q) || q < p.min) return c.json({ error: 'Item keranjang tidak valid (minimal 100 pcs).' }, 400)
    subtotal += p.price * q
  }
  if (!subtotal) return c.json({ error: 'Keranjang kosong.' }, 400)
  const shipping = 28000
  return c.json({ subtotal, shipping, total: subtotal + shipping })
})

app.get('/', (c) => c.html(page()))

export default app
