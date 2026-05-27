import { useEffect, useRef } from 'react'

const drops = [
  {
    id: '001',
    name: 'Shadow Collection',
    desc: 'A primeira coleção da ZEPHOR. Escuridão controlada, minimalismo absoluto. Peças que definem o que vem depois.',
    date: 'Mai 2025',
    status: 'Disponível',
    active: true,
    items: 6,
  },
  {
    id: '002',
    name: 'Void Series',
    desc: 'A segunda coleção em desenvolvimento. O espaço entre o que existe e o que ainda vai existir.',
    date: 'Ago 2025',
    status: 'Em breve',
    active: false,
    items: null,
  },
]

function DropCard({ drop, index }) {
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setTimeout(() => {
          ref.current?.classList.remove('anim-hidden')
          ref.current?.classList.add('animate-fadeInUp')
        }, index * 150)
        obs.disconnect()
      }
    }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [index])

  return (
    <div ref={ref} className="anim-hidden card rounded-3xl p-8 md:p-10 relative overflow-hidden group">
      {/* Big number bg */}
      <div className="absolute top-4 right-6 font-black text-white/[0.03] select-none pointer-events-none leading-none"
        style={{ fontSize: 'clamp(80px, 14vw, 140px)' }}>
        {drop.id}
      </div>

      {/* Status pill */}
      <div className={`inline-flex items-center gap-2 text-xs font-semibold px-4 py-1.5 rounded-full mb-6 ${
        drop.active ? 'bg-white/10 text-white/70' : 'bg-white/[0.04] text-white/25'
      }`}>
        {drop.active && <span className="w-1.5 h-1.5 rounded-full bg-white/60 animate-pulse" />}
        {drop.active ? 'Drop Ativo' : 'Em breve'}
      </div>

      <p className="section-label mb-2">Drop {drop.id}</p>
      <h3 className="text-white font-black text-3xl md:text-4xl tracking-tight mb-4">{drop.name}</h3>
      <p className="text-white/35 text-sm leading-relaxed mb-8 max-w-md">{drop.desc}</p>

      {/* Meta row */}
      <div className="flex items-center gap-6 mb-8 flex-wrap">
        <div>
          <p className="section-label mb-1">Data</p>
          <p className={`text-sm font-semibold ${drop.active ? 'text-white/60' : 'text-white/25'}`}>{drop.date}</p>
        </div>
        <div className="w-px h-8 bg-white/08" />
        <div>
          <p className="section-label mb-1">Status</p>
          <p className={`text-sm font-semibold ${drop.active ? 'text-white/60' : 'text-white/25'}`}>{drop.status}</p>
        </div>
        {drop.items && <>
          <div className="w-px h-8 bg-white/08" />
          <div>
            <p className="section-label mb-1">Peças</p>
            <p className="text-sm font-semibold text-white/60">{drop.items} itens</p>
          </div>
        </>}
      </div>

      {drop.active
        ? <button className="btn-pill text-sm px-8 py-3.5">Ver coleção →</button>
        : <button className="btn-outline text-sm px-8 py-3.5 opacity-40 cursor-not-allowed" disabled>Em breve</button>
      }
    </div>
  )
}

export default function Drops() {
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

  return (
    <section id="drops" className="py-24 px-6 bg-black">
      <div className="max-w-6xl mx-auto">

        <div ref={headerRef} className="mb-12">
          <p className="anim-hidden section-label mb-3">Coleções</p>
          <h2 className="anim-hidden text-white font-black text-4xl md:text-5xl tracking-tight">Drops</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {drops.map((d, i) => <DropCard key={d.id} drop={d} index={i} />)}
        </div>

        {/* Notify */}
        <div className="mt-6 card rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-white font-semibold mb-1">Seja o primeiro a saber</p>
            <p className="text-white/35 text-sm">Cadastre seu email para receber notificações dos próximos drops.</p>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <input type="email" placeholder="seu@email.com" className="field flex-1 md:w-60 rounded-full px-5" />
            <button className="btn-pill text-sm px-6 py-3.5 whitespace-nowrap">Entrar</button>
          </div>
        </div>
      </div>
    </section>
  )
}
