'use client'

import { useRef } from 'react'
import { motion } from 'framer-motion'

const slides = [
  { id: 1, label: 'Street Look', sub: 'Urban Collection', color: '#0f0f0f', pattern: 'diagonal' },
  { id: 2, label: 'Sneaker Drop', sub: 'Air Force 1 — Triple White', color: '#111827', pattern: 'grid' },
  { id: 3, label: 'Lifestyle', sub: 'São Paulo Vibes', color: '#0a0a0a', pattern: 'dots' },
  { id: 4, label: 'Streetwear', sub: 'Drop 001 Collection', color: '#111', pattern: 'cross' },
  { id: 5, label: 'Limited Edition', sub: 'Beyond Ordinary', color: '#0d0d0d', pattern: 'lines' },
  { id: 6, label: 'Premium', sub: 'Heavy Weight Series', color: '#0f0f0f', pattern: 'diagonal' },
]

function SlideCard({ slide }) {
  const patternStyle = {
    diagonal: { backgroundImage: 'repeating-linear-gradient(45deg,rgba(255,255,255,0.03) 0,rgba(255,255,255,0.03) 1px,transparent 0,transparent 20px)' },
    grid: { backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.03) 1px,transparent 1px)', backgroundSize: '32px 32px' },
    dots: { backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)', backgroundSize: '18px 18px' },
    cross: { backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.03) 1px,transparent 1px)', backgroundSize: '48px 48px' },
    lines: { backgroundImage: 'repeating-linear-gradient(90deg,rgba(255,255,255,0.03) 0,rgba(255,255,255,0.03) 1px,transparent 0,transparent 28px)' },
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className="shrink-0 relative rounded-2xl overflow-hidden cursor-pointer group"
      style={{ width: 280, height: 380, background: slide.color }}
    >
      <div className="absolute inset-0" style={patternStyle[slide.pattern]} />

      {/* Watermark */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-white/[0.04] font-black select-none" style={{ fontSize: 160 }}>Z</span>
      </div>

      {/* Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-6">
        <span className="label-sm mb-2">{slide.sub}</span>
        <h3 className="text-white font-black text-xl mb-4">{slide.label}</h3>
        <motion.button
          initial={{ opacity: 0, y: 8 }}
          whileHover={{ opacity: 1, y: 0 }}
          className="btn-secondary text-[12px] py-2.5 px-5 opacity-0 group-hover:opacity-100 transition-opacity self-start"
        >
          Ver looks
        </motion.button>
      </div>
    </motion.div>
  )
}

export default function StyleCarousel() {
  const trackRef = useRef(null)
  const slides2 = [...slides, ...slides] // duplicate for infinite feel

  return (
    <section className="py-20 lg:py-28 bg-[#040404] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 lg:px-10 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="label-sm mb-3">Estilo</p>
          <div className="flex items-end justify-between">
            <h2 className="text-white font-black text-3xl lg:text-5xl tracking-tight">Inspire-se</h2>
            <button className="text-white/30 hover:text-white text-sm font-semibold transition-colors hidden sm:block">
              Ver galeria →
            </button>
          </div>
        </motion.div>
      </div>

      {/* Auto-scrolling track */}
      <div className="relative overflow-hidden">
        <div className="flex gap-4 py-2"
          style={{
            animation: 'scroll-carousel 40s linear infinite',
            width: 'max-content',
          }}>
          {slides2.map((s, i) => <SlideCard key={i} slide={s} />)}
        </div>
      </div>

      <style>{`
        @keyframes scroll-carousel {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>

      {/* Second row reverse */}
      <div className="relative overflow-hidden mt-4">
        <div className="flex gap-4 py-2"
          style={{
            animation: 'scroll-carousel-reverse 35s linear infinite',
            width: 'max-content',
          }}>
          {[...slides].reverse().concat([...slides].reverse()).map((s, i) => <SlideCard key={i} slide={s} />)}
        </div>
      </div>

      <style>{`
        @keyframes scroll-carousel-reverse {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </section>
  )
}
