import { useEffect, useMemo, useState } from 'react'
import './App.css'

type Product = { id: number; name: string; icon: string; category: string; description: string; price: number; duration: string; stock: number; accent: string; packageId: number }
type ApiProduct = { id: number; name: string; description: string; packages: { id: number; name: string; duration_label: string; price: number; stock: number }[] }

const API_URL = import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:8000/api'
const accents = ['#e50914', '#1ed760', '#635bff', '#ff0033', '#c47b55', '#10a37f', '#111827', '#113ccf']
const icons = ['N', 'S', 'C', '▶', '✦', '✧', 'E', 'D+']
const categories = ['Hiburan', 'Musik', 'Kreativitas', 'Hiburan', 'Produktivitas', 'Produktivitas', 'Kreativitas', 'Hiburan']

const mapProduct = (product: ApiProduct, index: number): Product => {
  const packageItem = product.packages[0]
  return { id: product.id, name: product.name, icon: icons[index % icons.length], category: categories[index % categories.length], description: product.description, price: Number(packageItem?.price ?? 0), duration: packageItem?.duration_label ?? 'Paket aktif', stock: packageItem?.stock ?? 0, accent: accents[index % accents.length], packageId: packageItem?.id ?? 0 }
}

const fallbackProducts: Product[] = [
  { id: 1, name: 'Netflix', icon: 'N', category: 'Hiburan', description: 'Streaming film dan serial favorit tanpa batas.', price: 35000, duration: '1 bulan', stock: 12, accent: '#e50914', packageId: 1 },
  { id: 2, name: 'Spotify', icon: 'S', category: 'Musik', description: 'Musik bebas iklan dengan kualitas audio tinggi.', price: 25000, duration: '1 bulan', stock: 8, accent: '#1ed760', packageId: 2 },
]

const format = (value: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value)

function App() {
  const [view, setView] = useState<'home' | 'catalog' | 'admin'>('home')
  const [query, setQuery] = useState('')
  const [products, setProducts] = useState<Product[]>(fallbackProducts)
  const [cart, setCart] = useState<Product[]>([])
  const [toast, setToast] = useState('')
  const [paymentUrl, setPaymentUrl] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [apiError, setApiError] = useState('')
  const filtered = useMemo(() => products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase())), [products, query])
  const total = cart.reduce((sum, item) => sum + item.price, 0)

  useEffect(() => {
    fetch(`${API_URL}/products`)
      .then((response) => {
        if (!response.ok) throw new Error('Katalog tidak dapat dimuat.')
        return response.json() as Promise<ApiProduct[]>
      })
      .then((data) => setProducts(data.map(mapProduct)))
      .catch(() => setApiError('Backend belum tersambung. Menampilkan katalog sementara.'))
      .finally(() => setIsLoading(false))
  }, [])

  const checkout = async () => {
    if (!cart.length) return
    try {
      const response = await fetch(`${API_URL}/orders`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ customer: { name: 'Pembeli Demo', whatsapp: '6280000000000', email: 'demo@example.com' }, items: cart.map((item) => ({ package_id: item.packageId, quantity: 1 })) }) })
      const data = await response.json() as { order?: { invoice_number: string }; payment?: { qr_url?: string }; message?: string }
      if (!response.ok) throw new Error(data.message ?? 'Checkout gagal.')
      setPaymentUrl(data.payment?.qr_url ?? '')
      setToast(`Order ${data.order?.invoice_number ?? ''} dibuat`)
      setCart([])
    } catch (error) {
      setToast(error instanceof Error ? error.message : 'Checkout gagal.')
    }
  }

  const addToCart = (product: Product) => {
    if (!product.stock || apiError) return
    setCart((items) => [...items, product])
    setToast(`${product.name} ditambahkan ke keranjang`)
    window.setTimeout(() => setToast(''), 2400)
  }

  if (view === 'admin') return <Admin onBack={() => setView('home')} />

  return (
    <div className="app-shell">
      <header className="header"><button className="brand" onClick={() => setView('home')}><span className="brand-mark">G</span><span>Grafista <b>Digital</b></span></button><nav><button className={view === 'home' ? 'active' : ''} onClick={() => setView('home')}>Beranda</button><button className={view === 'catalog' ? 'active' : ''} onClick={() => setView('catalog')}>Katalog</button><button className="cart-link" onClick={() => setView('catalog')}>Keranjang <span>{cart.length}</span></button></nav><button className="admin-link" onClick={() => setView('admin')}>Admin <span>↗</span></button></header>
      {view === 'home' && <main><section className="hero"><div><div className="eyebrow">DIGITAL ACCESS, SIMPLIFIED</div><h1>Akses digital,<br /><em>tanpa ribet.</em></h1><p>Temukan layanan digital pilihan dengan proses cepat, aman, dan harga yang transparan.</p><div className="hero-actions"><button className="primary" onClick={() => setView('catalog')}>Jelajahi Katalog <span>→</span></button><button className="text-button" onClick={() => document.getElementById('how')?.scrollIntoView()}>Cara kerja <span>↓</span></button></div></div><div className="hero-art"><div className="orb"></div><div className="art-card card-a"><span>◈</span><strong>Premium<br />access</strong></div><div className="art-card card-b"><span>✦</span><strong>Simple<br />&amp; secure</strong></div><div className="art-center">G</div></div></section><section className="trust"><span>Dipercaya oleh pelanggan di seluruh Indonesia</span><div><b>50+</b> order diproses bulan ini</div><div><b>4.9/5</b> rating pelanggan</div><div><b>100%</b> proses aman</div></section><section className="featured"><div className="section-heading"><div><div className="eyebrow">PILIHAN TERBAIK</div><h2>Favorit minggu ini</h2></div><button className="outline" onClick={() => setView('catalog')}>Lihat semua <span>→</span></button></div><div className="product-grid">{products.slice(0, 4).map((product) => <ProductCard key={product.name} product={product} onAdd={addToCart} />)}</div></section><section className="how" id="how"><div className="eyebrow">MUDAH DAN CEPAT</div><h2>Mulai dalam tiga langkah</h2><div className="steps"><Step n="01" title="Pilih layanan" text="Temukan layanan digital yang kamu butuhkan." /><Step n="02" title="Bayar dengan QRIS" text="Pembayaran cepat dan aman melalui QRIS." /><Step n="03" title="Terima akses" text="Detail akses dikirim langsung via WhatsApp." /></div></section></main>}
      {view === 'catalog' && <main className="catalog-page"><div className="page-intro"><div><div className="eyebrow">SEMUA LAYANAN</div><h1>Katalog digital</h1><p>Pilih layanan favoritmu. Semua siap digunakan.</p></div><div className="cart-summary"><span>{cart.length} item</span><strong>{format(total)}</strong><button className="primary small" disabled={!cart.length} onClick={checkout}>Checkout →</button></div></div><div className="catalog-toolbar"><label className="search"><span>⌕</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari produk..." /></label><div className="filters"><button className="filter-active">Semua</button><button>Hiburan</button><button>Produktivitas</button><button>Kreativitas</button></div></div>{apiError && <p className="api-notice">{apiError}</p>}{isLoading ? <p className="api-notice">Memuat katalog...</p> : <div className="product-grid full">{filtered.map((product) => <ProductCard key={product.id} product={product} onAdd={addToCart} />)}</div>}</main>}
      <footer><span>© 2024 Grafista Digital</span><div><a>Tentang Kami</a><a>Kontak WhatsApp</a><a>Kebijakan Privasi</a><a>Syarat &amp; Ketentuan</a></div></footer><div className="mobile-nav"><button onClick={() => setView('home')}>⌂<small>Beranda</small></button><button onClick={() => setView('catalog')}>▦<small>Katalog</small></button><button onClick={() => setView('catalog')}>□<small>Keranjang ({cart.length})</small></button></div>{paymentUrl && <div className="payment-link"><span>QRIS siap.</span><img src={paymentUrl} alt="QR code pembayaran Midtrans" /><a href={paymentUrl} target="_blank" rel="noreferrer">Buka QR code</a><button onClick={() => setPaymentUrl('')}>Tutup</button></div>}{toast && <div className="toast">✓ {toast}</div>}
    </div>
  )
}

function ProductCard({ product, onAdd }: { product: Product; onAdd: (product: Product) => void }) { return <article className="product-card"><div className="product-top"><span className="product-icon" style={{ background: product.accent }}>{product.icon}</span><span className={product.stock ? 'stock' : 'stock out'}>{product.stock ? `● ${product.stock} tersedia` : '● Stok habis'}</span></div><div className="category">{product.category}</div><h3>{product.name}</h3><p>{product.description}</p><div className="product-bottom"><div><small>Mulai dari</small><strong>{format(product.price)}</strong><small>/ {product.duration}</small></div><button disabled={!product.stock} onClick={() => onAdd(product)}>{product.stock ? '+' : '—'}</button></div></article> }
function Step({ n, title, text }: { n: string; title: string; text: string }) { return <div className="step"><span>{n}</span><div><h3>{title}</h3><p>{text}</p></div></div> }

function Admin({ onBack }: { onBack: () => void }) { const [tab, setTab] = useState('Dashboard'); return <div className="admin-shell"><aside><button className="brand"><span className="brand-mark">G</span><span>Grafista <b>Digital</b></span></button><div className="admin-label">MENU UTAMA</div>{['Dashboard', 'Produk', 'Banner', 'Order'].map((item) => <button className={tab === item ? 'side-active' : ''} onClick={() => setTab(item)} key={item}><span>{item === 'Dashboard' ? '⌂' : item === 'Produk' ? '▦' : item === 'Banner' ? '▤' : '▣'}</span>{item}</button>)}<div className="admin-label">PENGATURAN</div><button><span>⚙</span>Pengaturan akun</button><div className="admin-bottom"><div className="avatar">AD</div><div><b>Admin Grafista</b><small>admin@grafista.id</small></div><button onClick={onBack}>↪</button></div></aside><main className="admin-main"><header className="admin-header"><div><div className="eyebrow">SELAMAT DATANG KEMBALI</div><h1>{tab}</h1></div><button className="admin-preview" onClick={onBack}>Lihat website ↗</button></header>{tab === 'Dashboard' ? <><div className="metrics"><Metric label="Order hari ini" value="24" delta="+12.5%" icon="▣" /><Metric label="Menunggu pembayaran" value="8" delta="Perlu perhatian" icon="◷" warn /><Metric label="Order dibayar" value="16" delta="+8.2%" icon="✓" /><Metric label="Omzet hari ini" value="Rp 2.850.000" delta="+18.4%" icon="◈" /></div><div className="admin-grid"><section className="panel chart"><div className="panel-title"><div><h2>Ringkasan omzet</h2><small>7 hari terakhir</small></div><select><option>7 hari terakhir</option></select></div><div className="chart-area"><div className="y-labels"><span>4 jt</span><span>3 jt</span><span>2 jt</span><span>1 jt</span><span>0</span></div><svg viewBox="0 0 600 220" preserveAspectRatio="none"><defs><linearGradient id="fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#4169e1" stopOpacity=".23" /><stop offset="1" stopColor="#4169e1" stopOpacity="0" /></linearGradient></defs><path d="M0 170 C70 150 75 180 130 125 S210 145 260 92 S350 125 390 68 S470 98 520 45 S570 70 600 22 V220 H0Z" fill="url(#fill)" /><path d="M0 170 C70 150 75 180 130 125 S210 145 260 92 S350 125 390 68 S470 98 520 45 S570 70 600 22" fill="none" stroke="#4169e1" strokeWidth="3" /></svg></div><div className="x-labels"><span>Sen</span><span>Sel</span><span>Rab</span><span>Kam</span><span>Jum</span><span>Sab</span><span>Min</span></div></section><section className="panel recent"><div className="panel-title"><div><h2>Order terbaru</h2><small>Aktivitas order terbaru</small></div><button className="link-button">Lihat semua →</button></div>{[['#GD-240824-001','Aulia Rahman','Rp 125.000','Dibayar'],['#GD-240824-002','Budi Santoso','Rp 75.000','Diproses'],['#GD-240824-003','Citra Lestari','Rp 50.000','Menunggu']].map((o) => <div className="order-row" key={o[0]}><div className="order-dot">{o[1][0]}</div><div><b>{o[0]}</b><small>{o[1]}</small></div><strong>{o[2]}</strong><span className={`status ${o[3] === 'Dibayar' ? 'green' : o[3] === 'Diproses' ? 'blue' : 'yellow'}`}>{o[3]}</span></div>)}</section></div></> : <section className="panel empty-admin"><div className="product-icon">{tab === 'Produk' ? '▦' : '▤'}</div><h2>Kelola {tab.toLowerCase()}</h2><p>Data {tab.toLowerCase()} akan terhubung ke backend Laravel.</p><button className="primary">Tambah {tab}</button></section>}</main></div> }
function Metric({ label, value, delta, icon, warn = false }: { label: string; value: string; delta: string; icon: string; warn?: boolean }) { return <div className="metric"><div className={`metric-icon ${warn ? 'warn' : ''}`}>{icon}</div><small>{label}</small><strong>{value}</strong><span className={warn ? 'warning-text' : ''}>{warn ? '● ' : '↗ '}{delta}</span></div> }
export default App
