import { useEffect, useRef } from 'react'

export default function Hero() {
  const ref = useRef(null)

  useEffect(() => {
    const els = ref.current?.querySelectorAll('.anim-hidden')
    els?.forEach((el, i) => {
      setTimeout(() => {
        el.classList.remove('anim-hidden')
        el.classList.add('animate-fadeInUp')
      }, 80 + i * 130)
    })
  }, [])

  const goto = (href) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 bg-black overflow-hidden">

      {/* Subtle radial glow center */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 60%, rgba(255,255,255,0.04) 0%, transparent 70%)' }} />

      <div ref={ref} className="relative z-10 flex flex-col items-center gap-6 max-w-3xl">

        {/* Brand name */}
        <h1 className="anim-hidden text-white font-black tracking-[0.12em] uppercase leading-none select-none"
          style={{ fontSize: 'clamp(72px, 15vw, 160px)' }}>
          ZEPHOR
        </h1>

        {/* Slogan */}
        <p className="anim-hidden text-white/55 font-medium tracking-[0.25em] uppercase text-sm md:text-base">
          BEYOND ORDINARY
        </p>

        {/* Description */}
        <p className="anim-hidden text-white/40 text-base md:text-lg leading-relaxed max-w-lg font-normal">
          Streetwear premium criada para quem quer se destacar. Estilo moderno, identidade forte e peças minimalistas.
        </p>

        {/* CTA */}
        <div className="anim-hidden flex flex-col sm:flex-row gap-3 mt-2">
          <button onClick={() => goto('#produtos')} className="btn-pill text-base px-10 py-4">
            Comprar Agora
          </button>
          <button onClick={() => goto('#drops')} className="btn-outline text-base px-10 py-4">
            Ver Drops
          </button>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
        <div className="w-px h-10 bg-white/50" />
      </div>
    </section>
  )
}
