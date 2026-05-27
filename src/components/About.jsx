import { useEffect, useRef } from 'react'

const stats = [
  { value: '2025', label: 'Fundada' },
  { value: '001', label: 'Drops' },
  { value: '100%', label: 'Premium' },
  { value: 'SP', label: 'Brasil' },
]

export default function About() {
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        ref.current?.querySelectorAll('.anim-hidden').forEach((el, i) => {
          setTimeout(() => { el.classList.remove('anim-hidden'); el.classList.add('animate-fadeInUp') }, i * 120)
        })
        obs.disconnect()
      }
    }, { threshold: 0.15 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="sobre" className="py-24 px-6 bg-[#080808]">
      <div ref={ref} className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Visual card */}
          <div className="anim-hidden order-2 lg:order-1">
            <div className="card aspect-square flex items-center justify-center relative overflow-hidden"
              style={{ background: '#0f0f0f' }}>
              {/* Subtle grid */}
              <div className="absolute inset-0 opacity-[0.03]"
                style={{
                  backgroundImage: `linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)`,
                  backgroundSize: '48px 48px',
                }} />
              {/* Corner brackets */}
              <div className="absolute top-6 left-6 w-8 h-8 border-l-2 border-t-2 border-white/10 rounded-tl-sm" />
              <div className="absolute top-6 right-6 w-8 h-8 border-r-2 border-t-2 border-white/10 rounded-tr-sm" />
              <div className="absolute bottom-6 left-6 w-8 h-8 border-l-2 border-b-2 border-white/10 rounded-bl-sm" />
              <div className="absolute bottom-6 right-6 w-8 h-8 border-r-2 border-b-2 border-white/10 rounded-br-sm" />
              {/* Content */}
              <div className="relative z-10 text-center space-y-3">
                <p className="text-white/5 font-black" style={{ fontSize: 'clamp(80px, 16vw, 140px)', lineHeight: 1, letterSpacing: '-0.02em' }}>Z</p>
                <p className="text-white/20 font-bold tracking-[0.5em] text-lg -mt-4">ZEPHOR</p>
                <p className="text-white/10 tracking-[0.3em] text-xs">BEYOND ORDINARY</p>
              </div>
              {/* Status pill */}
              <div className="absolute bottom-5 right-5 flex items-center gap-2 bg-white/5 rounded-full px-4 py-2 border border-white/08">
                <span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-pulse" />
                <span className="text-white/50 text-xs font-medium">Drop Ativo</span>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="order-1 lg:order-2 space-y-8">
            <div>
              <p className="anim-hidden section-label mb-4">Nossa história</p>
              <h2 className="anim-hidden text-white font-black text-4xl md:text-5xl tracking-tight leading-tight">
                Sobre a<br />marca
              </h2>
            </div>

            <div className="anim-hidden space-y-4">
              <p className="text-white/50 leading-relaxed text-base">
                A ZEPHOR nasceu para representar atitude, exclusividade e o futuro da moda urbana.
                Inspirada no streetwear moderno, a marca combina design minimalista com identidade forte.
              </p>
              <p className="text-white/30 leading-relaxed text-sm">
                Cada peça é pensada com obsessão pelos detalhes — do corte ao tecido, da paleta ao acabamento. Não fazemos roupa. Fazemos declaração.
              </p>
            </div>

            {/* Stats */}
            <div className="anim-hidden grid grid-cols-2 gap-3">
              {stats.map(s => (
                <div key={s.label} className="card p-5 rounded-2xl">
                  <p className="text-white font-black text-3xl mb-1">{s.value}</p>
                  <p className="section-label">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
