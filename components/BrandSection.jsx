'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const values = [
  { title: 'Movimento', desc: 'Cada peça é feita para acompanhar você em qualquer ritmo de vida.' },
  { title: 'Liberdade', desc: 'Design que respeita sua identidade e amplifica quem você é.' },
  { title: 'Autenticidade', desc: 'Materiais premium, acabamento impecável, zero compromisso.' },
]

export default function BrandSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <section ref={ref} id="sobre" className="relative py-24 lg:py-36 overflow-hidden bg-[#060606]">
      {/* Animated bg grid */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)', backgroundSize: '80px 80px', y: bgY }}
      />

      {/* Big Z watermark */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none">
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="text-white font-black"
          style={{ fontSize: 'clamp(200px, 35vw, 500px)', lineHeight: 1, opacity: 0.02 }}>
          Z
        </motion.span>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 lg:px-10">

        {/* Main statement */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mb-20"
        >
          <p className="label-sm mb-6">Nossa Essência</p>
          <h2 className="text-white font-black leading-[0.88] tracking-tight"
            style={{ fontSize: 'clamp(40px, 7vw, 88px)' }}>
            Zephor representa
            <br />
            <span className="text-white/20">movimento, liberdade</span>
            <br />
            e autenticidade.
          </h2>
        </motion.div>

        {/* Quote / tagline */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="border-l-2 border-white/20 pl-8 mb-20 max-w-2xl"
        >
          <p className="text-white/50 text-xl lg:text-2xl leading-relaxed font-light italic">
            "Uma marca criada para quem quer vestir atitude. Para quem quer existir além do comum."
          </p>
        </motion.div>

        {/* Values grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {values.map((v, i) => (
            <motion.div key={v.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-8 hover:bg-white/[0.05] transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-white/[0.08] flex items-center justify-center mb-6">
                <span className="text-white font-black text-sm">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="text-white font-black text-xl mb-3">{v.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-0 border border-white/[0.07] rounded-2xl overflow-hidden"
        >
          {[
            { n: '2025', l: 'Fundação' },
            { n: '4.000+', l: 'Clientes satisfeitos' },
            { n: '100%', l: 'Qualidade premium' },
            { n: 'SP', l: 'São Paulo, Brasil' },
          ].map((s, i) => (
            <div key={i} className={`px-8 py-10 ${i < 3 ? 'border-r border-white/[0.07]' : ''}`}>
              <p className="text-white font-black text-3xl mb-2">{s.n}</p>
              <p className="label-sm">{s.l}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
