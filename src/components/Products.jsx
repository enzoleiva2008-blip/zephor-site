import { useEffect, useRef, useState } from 'react'

const SHOE_SIZES = [36, 36.5, 37.5, 38, 38.5, 39, 40, 40.5, 41, 42, 42.5, 43, 44, 44.5, 45]

const products = [
  {
    id: 7,
    name: "Tênis Nike Air Force 1 '07",
    sub: 'Triple White',
    category: 'Tênis',
    price: 699,
    tag: 'Destaque',
    bgColor: '#181818',
    shape: 'af1',
    sizes: SHOE_SIZES,
    featured: true,
  },
  { id: 1, name: 'Oversized Tee', sub: 'Preto', category: 'Camisetas', price: 189, tag: 'Mais vendido', bgColor: '#141414', shape: 'tee' },
  { id: 2, name: 'Heavy Hoodie', sub: 'Branco', category: 'Hoodies', price: 349, tag: 'Novo', bgColor: '#161616', shape: 'hoodie' },
  { id: 3, name: 'Tech Short', sub: 'Grafite', category: 'Shorts', price: 229, tag: 'Limitado', bgColor: '#121212', shape: 'short' },
  { id: 4, name: 'Oversized Tee', sub: 'Cinza', category: 'Camisetas', price: 189, tag: 'Essentials', bgColor: '#151515', shape: 'tee' },
  { id: 5, name: 'Zip Hoodie', sub: 'Preto', category: 'Hoodies', price: 389, tag: 'Drop 001', bgColor: '#141414', shape: 'hoodie' },
  { id: 6, name: 'Cargo Short', sub: 'Olive', category: 'Shorts', price: 259, tag: 'Novo', bgColor: '#131310', shape: 'short' },
]

const filters = ['Todos', 'Tênis', 'Camisetas', 'Hoodies', 'Shorts']

/* ── Air Force 1 SVG (side view) ─────────────────────── */
function AF1() {
  return (
    <svg viewBox="0 0 340 220" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
      {/* shadow */}
      <ellipse cx="170" cy="185" rx="125" ry="12" fill="rgba(255,255,255,0.04)"/>
      {/* outer sole */}
      <path d="M38 170 Q40 185 60 187 L284 187 Q308 187 308 172 L306 165 Q265 175 170 175 Q80 175 38 168 Z"
        fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
      {/* midsole */}
      <path d="M36 158 L36 170 Q90 177 170 177 Q255 177 306 167 L306 156 Q260 164 170 164 Q82 164 36 158 Z"
        fill="rgba(255,255,255,0.20)" stroke="rgba(255,255,255,0.26)" strokeWidth="0.8"/>
      <text x="255" y="168" fill="rgba(0,0,0,0.3)" fontFamily="Arial" fontWeight="900" fontSize="7" letterSpacing="1">AIR</text>
      {/* upper body */}
      <path d="M38 158 L46 126 L62 106 L92 88 L132 74 L178 70 L222 72 L258 82 L280 94 L296 110 L304 130 L306 156 Q260 164 170 164 Q82 164 38 158 Z"
        fill="rgba(255,255,255,0.09)" stroke="rgba(255,255,255,0.18)" strokeWidth="1.2"/>
      {/* toe box */}
      <path d="M38 158 L42 144 L52 124 L70 106 L92 92 L108 86 L112 126 L90 146 Q65 154 38 158 Z"
        fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.13)" strokeWidth="1"/>
      {/* perforations */}
      <circle cx="60" cy="128" r="2" fill="rgba(255,255,255,0.13)"/>
      <circle cx="72" cy="128" r="2" fill="rgba(255,255,255,0.13)"/>
      <circle cx="84" cy="128" r="2" fill="rgba(255,255,255,0.13)"/>
      <circle cx="60" cy="140" r="2" fill="rgba(255,255,255,0.13)"/>
      <circle cx="72" cy="140" r="2" fill="rgba(255,255,255,0.13)"/>
      <circle cx="84" cy="140" r="2" fill="rgba(255,255,255,0.13)"/>
      <circle cx="66" cy="116" r="2" fill="rgba(255,255,255,0.10)"/>
      <circle cx="78" cy="116" r="2" fill="rgba(255,255,255,0.10)"/>
      {/* quarter panel */}
      <path d="M108 86 L132 74 L178 70 L222 72 L258 82 L280 94 L296 110 L304 130 L306 156 L238 160 L160 158 L112 154 L112 126 Z"
        fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.11)" strokeWidth="1"/>
      {/* seam */}
      <path d="M112 126 L114 104 L132 88 L158 78 L192 74"
        fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth="1.2" strokeDasharray="3 3"/>
      {/* SWOOSH */}
      <path d="M168 136 C182 115 216 100 252 106 C263 108 270 113 265 119 C257 128 222 124 192 134 C178 139 165 144 168 136 Z"
        fill="rgba(255,255,255,0.22)" stroke="rgba(255,255,255,0.38)" strokeWidth="1"/>
      {/* lace area */}
      <path d="M114 104 L117 76 L158 68 L202 68 L238 74 L262 84 L280 94 L296 110 L296 128 L238 126 L190 124 L146 126 L114 126 Z"
        fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.09)" strokeWidth="1"/>
      {/* tongue */}
      <path d="M168 70 L172 46 L188 44 L198 46 L196 70 L182 72 Z"
        fill="rgba(255,255,255,0.13)" stroke="rgba(255,255,255,0.18)" strokeWidth="1"/>
      {/* laces (simplified) */}
      <line x1="128" y1="104" x2="182" y2="100" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="136" y1="98"  x2="182" y2="94"  stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="144" y1="92"  x2="182" y2="88"  stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="153" y1="87"  x2="182" y2="83"  stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="162" y1="82"  x2="182" y2="79"  stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="172" y1="78"  x2="182" y2="75"  stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" strokeLinecap="round"/>
      {/* heel tab */}
      <path d="M283 94 L296 88 L304 92 L304 130 L292 130 L278 116 Z"
        fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.12)" strokeWidth="1"/>
      {/* lace dubrae (metal clip) */}
      <rect x="176" y="114" width="11" height="6" rx="2"
        fill="rgba(200,200,200,0.45)" stroke="rgba(255,255,255,0.35)" strokeWidth="0.8"/>
    </svg>
  )
}

/* ── Existing mockups ────────────────────────────────── */
function Tee() {
  return (
    <svg viewBox="0 0 300 340" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
      <ellipse cx="150" cy="200" rx="90" ry="80" fill="rgba(255,255,255,0.025)"/>
      <path d="M70 80 L30 148 L78 166 L78 290 L222 290 L222 166 L270 148 L230 80 L200 98 C200 98 178 112 150 112 C122 112 100 98 100 98 Z"
        fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.13)" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M100 98 C116 116 133 122 150 122 C167 122 184 116 200 98 C186 84 170 78 150 78 C130 78 114 84 100 98 Z"
        fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="1.2"/>
      <text x="150" y="210" textAnchor="middle" fill="rgba(255,255,255,0.09)"
        fontFamily="sans-serif" fontWeight="900" fontSize="20" letterSpacing="7">ZEPHOR</text>
      <line x1="78" y1="166" x2="78" y2="290" stroke="rgba(255,255,255,0.04)" strokeWidth="1" strokeDasharray="4 8"/>
      <line x1="222" y1="166" x2="222" y2="290" stroke="rgba(255,255,255,0.04)" strokeWidth="1" strokeDasharray="4 8"/>
    </svg>
  )
}
function Hoodie() {
  return (
    <svg viewBox="0 0 300 340" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
      <ellipse cx="150" cy="210" rx="95" ry="85" fill="rgba(255,255,255,0.02)"/>
      <path d="M96 72 C96 44 204 44 204 72 L220 104 C196 112 174 120 150 120 C126 120 104 112 80 104 Z"
        fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.11)" strokeWidth="1.5"/>
      <path d="M50 140 L42 290 L258 290 L250 140 L220 108 L80 108 Z"
        fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5"/>
      <path d="M50 140 L18 236 L60 248 L80 156 Z"
        fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5"/>
      <path d="M250 140 L282 236 L240 248 L220 156 Z"
        fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5"/>
      <rect x="108" y="200" width="84" height="56" rx="4"
        fill="rgba(0,0,0,0.25)" stroke="rgba(255,255,255,0.06)" strokeWidth="1"/>
      <line x1="130" y1="120" x2="122" y2="288" stroke="rgba(255,255,255,0.06)" strokeWidth="2"/>
      <line x1="170" y1="120" x2="178" y2="288" stroke="rgba(255,255,255,0.06)" strokeWidth="2"/>
      <circle cx="122" cy="290" r="4" fill="rgba(255,255,255,0.12)"/>
      <circle cx="178" cy="290" r="4" fill="rgba(255,255,255,0.12)"/>
    </svg>
  )
}
function Short() {
  return (
    <svg viewBox="0 0 300 320" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
      <ellipse cx="150" cy="200" rx="80" ry="60" fill="rgba(255,255,255,0.02)"/>
      <rect x="68" y="90" width="164" height="30" rx="4"
        fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.13)" strokeWidth="1.5"/>
      <path d="M68 120 L80 270 L140 270 L150 196 L160 270 L220 270 L232 120 Z"
        fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5"/>
      <line x1="150" y1="120" x2="150" y2="196" stroke="rgba(255,255,255,0.07)" strokeWidth="1.5"/>
      <line x1="118" y1="104" x2="110" y2="124" stroke="rgba(255,255,255,0.2)" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="182" y1="104" x2="190" y2="124" stroke="rgba(255,255,255,0.2)" strokeWidth="2.5" strokeLinecap="round"/>
      <circle cx="118" cy="103" r="4" fill="rgba(255,255,255,0.25)"/>
      <circle cx="182" cy="103" r="4" fill="rgba(255,255,255,0.25)"/>
      <path d="M72 150 L104 150 L110 210 L72 210 Z"
        fill="rgba(0,0,0,0.2)" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
      <text x="150" y="250" textAnchor="middle" fill="rgba(255,255,255,0.06)"
        fontFamily="sans-serif" fontWeight="900" fontSize="14" letterSpacing="5">ZPH</text>
    </svg>
  )
}

const AF1_PHOTOS = [
  '/images/af1-1.webp',
  '/images/af1-2.webp',
  '/images/af1-3.webp',
  '/images/af1-4.webp',
  '/images/af1-5.webp',
]

/* ── Featured sneaker card (full-width) ─────────────── */
function FeaturedCard({ p }) {
  const [size, setSize] = useState(null)
  const [photo, setPhoto] = useState(0)
  const [imgError, setImgError] = useState({})
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        ref.current?.classList.remove('anim-hidden')
        ref.current?.classList.add('animate-fadeInUp')
        obs.disconnect()
      }
    }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  const allImgsError = AF1_PHOTOS.every((_, i) => imgError[i])

  return (
    <div ref={ref} className="anim-hidden col-span-2 md:col-span-3 product-card group cursor-pointer">
      <div className="grid md:grid-cols-2 gap-0">

        {/* Image side */}
        <div className="relative overflow-hidden" style={{ background: '#1a1a1a', minHeight: '360px' }}>

          {/* Main photo */}
          <div className="absolute inset-0 flex items-center justify-center">
            {!imgError[photo] ? (
              <img
                key={photo}
                src={AF1_PHOTOS[photo]}
                alt={`Nike Air Force 1 - foto ${photo + 1}`}
                className="w-full h-full object-cover transition-opacity duration-300"
                onError={() => setImgError(prev => ({ ...prev, [photo]: true }))}
              />
            ) : (
              /* fallback SVG if image not found */
              <div className="flex flex-col items-center gap-3 text-white/20">
                <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p className="text-xs text-center leading-relaxed px-6">
                  Adicione <strong className="text-white/40">af1-{photo+1}.jpg</strong><br/>
                  em <strong className="text-white/40">public/images/</strong>
                </p>
              </div>
            )}
          </div>

          {/* Tags */}
          <span className="absolute top-4 left-4 text-[10px] font-semibold tracking-wide px-3 py-1 rounded-full bg-white text-black z-10">
            {p.tag}
          </span>
          <span className="absolute top-4 right-4 text-[10px] font-semibold tracking-wide px-3 py-1 rounded-full bg-black/50 text-white/80 z-10 backdrop-blur-sm border border-white/10">
            Masculino Casual
          </span>

          {/* Thumbnail strip */}
          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/70 to-transparent z-10">
            <div className="flex gap-2 justify-center">
              {AF1_PHOTOS.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setPhoto(i)}
                  className={`w-12 h-12 rounded-lg overflow-hidden border-2 transition-all duration-200 flex-shrink-0 ${
                    photo === i ? 'border-white scale-105' : 'border-white/20 hover:border-white/50'
                  }`}
                  style={{ background: '#222' }}
                >
                  {!imgError[i] ? (
                    <img
                      src={src}
                      alt={`miniatura ${i + 1}`}
                      className="w-full h-full object-cover"
                      onError={() => setImgError(prev => ({ ...prev, [i]: true }))}
                    />
                  ) : (
                    <span className="w-full h-full flex items-center justify-center text-white/20 text-[9px] font-bold">{i+1}</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Prev / Next arrows */}
          <button
            onClick={() => setPhoto(i => (i - 1 + AF1_PHOTOS.length) % AF1_PHOTOS.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-black/70 transition-all"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/>
            </svg>
          </button>
          <button
            onClick={() => setPhoto(i => (i + 1) % AF1_PHOTOS.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-black/70 transition-all"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/>
            </svg>
          </button>
        </div>

        {/* Info side */}
        <div className="p-7 flex flex-col justify-between bg-[#141414]">
          <div>
            <p className="section-label mb-2">Tênis</p>
            <h3 className="text-white font-black text-2xl md:text-3xl leading-tight mb-1">
              Tênis Nike Air Force 1 '07
            </h3>
            <p className="text-white/40 text-sm mb-1">Triple White · Masculino Casual</p>
            <p className="text-white font-black text-3xl mt-4 mb-6">R$ {p.price}</p>

            {/* Size selector */}
            <div className="mb-6">
              <p className="section-label mb-3">
                Tamanho (EUA){size ? <span className="text-white/60 ml-2 normal-case font-semibold">{size}</span> : ''}
              </p>
              <div className="flex flex-wrap gap-2">
                {p.sizes.map(s => (
                  <button key={s} onClick={() => setSize(s)}
                    className={`w-12 h-10 text-xs font-bold rounded-lg border transition-all duration-150 ${
                      size === s
                        ? 'bg-white text-black border-white'
                        : 'bg-white/[0.05] text-white/50 border-white/10 hover:border-white/30 hover:text-white/80'
                    }`}>
                    {s}
                  </button>
                ))}
              </div>
              {!size && (
                <p className="text-white/25 text-xs mt-2">Selecione um tamanho</p>
              )}
            </div>
          </div>

          <button
            disabled={!size}
            className={`btn-pill w-full py-4 text-sm font-bold transition-all duration-200 ${
              !size ? 'opacity-40 cursor-not-allowed' : ''
            }`}>
            {size ? 'Adicionar ao carrinho' : 'Selecione o tamanho'}
          </button>
        </div>
      </div>
    </div>
  )
}

/* ── Regular product card ───────────────────────────── */
function ProductCard({ p, index }) {
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setTimeout(() => {
          ref.current?.classList.remove('anim-hidden')
          ref.current?.classList.add('animate-fadeInUp')
        }, index * 80)
        obs.disconnect()
      }
    }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [index])

  return (
    <div ref={ref} className="anim-hidden product-card group cursor-pointer">
      <div className="relative overflow-hidden" style={{ background: p.bgColor, aspectRatio: '3/4' }}>
        <div className="prod-img absolute inset-0 flex items-center justify-center p-6">
          {p.shape === 'tee' && <Tee />}
          {p.shape === 'hoodie' && <Hoodie />}
          {p.shape === 'short' && <Short />}
        </div>
        <span className="absolute top-3 left-3 text-[10px] font-semibold tracking-wide px-3 py-1 rounded-full bg-white/10 text-white/70 backdrop-blur-sm z-10">
          {p.tag}
        </span>
        <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-10">
          <button className="prod-btn w-full btn-pill py-3 text-sm font-semibold">
            Adicionar ao carrinho
          </button>
        </div>
      </div>
      <div className="p-4 flex items-center justify-between">
        <div>
          <p className="text-white font-semibold text-sm">{p.name} <span className="text-white/40 font-normal">— {p.sub}</span></p>
          <p className="text-white/35 text-xs mt-0.5">{p.category}</p>
        </div>
        <p className="text-white font-bold text-sm">R$ {p.price}</p>
      </div>
    </div>
  )
}

export default function Products() {
  const [active, setActive] = useState('Todos')
  const headerRef = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        headerRef.current?.querySelectorAll('.anim-hidden').forEach((el, i) => {
          setTimeout(() => { el.classList.remove('anim-hidden'); el.classList.add('animate-fadeInUp') }, i * 120)
        })
        obs.disconnect()
      }
    }, { threshold: 0.1 })
    if (headerRef.current) obs.observe(headerRef.current)
    return () => obs.disconnect()
  }, [])

  const featured = products.filter(p => p.featured)
  const regular  = products.filter(p => !p.featured)
  const list = active === 'Todos'
    ? regular
    : active === 'Tênis'
    ? []
    : regular.filter(p => p.category === active)

  const showFeatured = active === 'Todos' || active === 'Tênis'

  return (
    <section id="produtos" className="py-24 px-6 bg-black">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div ref={headerRef} className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="anim-hidden section-label mb-3">Coleção</p>
            <h2 className="anim-hidden text-white font-black text-4xl md:text-5xl tracking-tight">Nossos produtos</h2>
          </div>
          <div className="anim-hidden flex gap-2 flex-wrap">
            {filters.map(f => (
              <button key={f} onClick={() => setActive(f)}
                className={`text-xs font-semibold tracking-wide px-5 py-2.5 rounded-full transition-all duration-200 ${
                  active === f
                    ? 'bg-white text-black'
                    : 'bg-white/[0.06] text-white/50 hover:bg-white/10 hover:text-white/80'
                }`}>
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {showFeatured && featured.map(p => <FeaturedCard key={p.id} p={p} />)}
          {list.map((p, i) => <ProductCard key={p.id} p={p} index={i} />)}
        </div>

        <div className="mt-10 text-center">
          <button className="btn-outline px-10 py-3.5 text-sm">Ver todos os produtos</button>
        </div>
      </div>
    </section>
  )
}
