import { useEffect, useRef } from 'react'

const socials = [
  {
    name: 'Instagram', handle: '@zephor.__', url: 'https://instagram.com/zephor.__',
    icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>,
  },
  {
    name: 'TikTok', handle: '@zephor.__', url: 'https://tiktok.com/@zephor.__',
    icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.13 8.13 0 004.79 1.52V6.76a4.85 4.85 0 01-1.03-.07z"/></svg>,
  },
  {
    name: 'WhatsApp', handle: '+55 (11) 9xxxx-xxxx', url: 'https://wa.me/5511900000000',
    icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>,
  },
  {
    name: 'Email', handle: 'mlzephor@gmail.com', url: 'mailto:mlzephor@gmail.com',
    icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>,
  },
]

export default function Contact() {
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        ref.current?.querySelectorAll('.anim-hidden').forEach((el, i) => {
          setTimeout(() => { el.classList.remove('anim-hidden'); el.classList.add('animate-fadeInUp') }, i * 110)
        })
        obs.disconnect()
      }
    }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="contato" className="py-24 px-6 bg-[#080808]">
      <div ref={ref} className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">

          {/* Left */}
          <div>
            <p className="anim-hidden section-label mb-4">Contato</p>
            <h2 className="anim-hidden text-white font-black text-4xl md:text-5xl tracking-tight mb-6">
              Fale com<br />a gente
            </h2>
            <p className="anim-hidden text-white/35 text-base leading-relaxed mb-10">
              Dúvidas sobre produtos, pedidos ou quer fazer uma colaboração? Estamos sempre disponíveis.
            </p>

            <div className="anim-hidden grid grid-cols-1 sm:grid-cols-2 gap-3">
              {socials.map(s => (
                <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="social-card">
                  <div className="text-white/40 shrink-0">{s.icon}</div>
                  <div className="min-w-0">
                    <p className="section-label mb-0.5">{s.name}</p>
                    <p className="text-white/60 text-sm font-medium truncate">{s.handle}</p>
                  </div>
                  <svg className="w-4 h-4 text-white/20 ml-auto shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/>
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div className="anim-hidden">
            <div className="card rounded-3xl p-8">
              <h3 className="text-white font-bold text-xl mb-6">Envie uma mensagem</h3>
              <form className="space-y-4" onSubmit={e => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="section-label block mb-2">Nome</label>
                    <input type="text" placeholder="Seu nome" className="field" />
                  </div>
                  <div>
                    <label className="section-label block mb-2">Email</label>
                    <input type="email" placeholder="seu@email.com" className="field" />
                  </div>
                </div>
                <div>
                  <label className="section-label block mb-2">Assunto</label>
                  <select className="field" style={{ background: '#111', color: 'rgba(255,255,255,0.6)' }}>
                    <option value="">Selecione um assunto</option>
                    <option>Sobre um pedido</option>
                    <option>Dúvida sobre produto</option>
                    <option>Colaboração / Parceria</option>
                    <option>Outro</option>
                  </select>
                </div>
                <div>
                  <label className="section-label block mb-2">Mensagem</label>
                  <textarea rows={5} placeholder="Escreva sua mensagem..." className="field resize-none" />
                </div>
                <button type="submit" className="btn-pill w-full py-4 text-sm">
                  Enviar mensagem →
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
