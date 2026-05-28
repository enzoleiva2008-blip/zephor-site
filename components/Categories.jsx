'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

const cats = [
  { name: 'Camisetas', slug: 'camisetas', count: 24, icon: '👕', pattern: 'diagonal' },
  { name: 'Moletons', slug: 'moletons', count: 18, icon: '🧥', pattern: 'grid' },
  { name: 'Tênis', slug: 'tenis', count: 12, icon: '👟', pattern: 'dots' },
  { name: 'Shorts', slug: 'shorts', count: 15, icon: '🩳', pattern: 'lines' },
  { name: 'Acessórios', slug: 'acessorios', count: 30, icon: '🧢', pattern: 'cross' },
]

const PatternBg = ({ pattern }) => {
  const styles = {
    diagonal: { backgroundImage: 'repeating-linear-gradient(45deg,rgba(255,255,255,0.04) 0,rgba(255,255,255,0.04) 1px,transparent 0,transparent 20px)' },
    grid: { backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.04) 1px,transparent 1px)', backgroundSize: '28px 28px' },
    dots: { backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)', backgroundSize: '20px 20px' },
    lines: { backgroundImage: 'repeating-linear-gradient(0deg,rgba(255,255,255,0.04) 0,rgba(255,255,255,0.04) 1px,transparent 0,transparent 24px)' },
    cross: { backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.04) 1px,transparent 1px)', backgroundSize: '40px 40px' },
  }
  return <div className="absolute inset-0 rounded-2xl" style={styles[pattern] || {}} />
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}
const item = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

export default function Categories() {
  return (
    <section className="py-20 lg:py-28 px-5 lg:px-10 bg-[#040404]">
      <div className="max-w-[1440px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <p className="label-sm mb-3">Explorar</p>
          <h2 className="text-white font-black text-3xl lg:text-5xl tracking-tight">Categorias</h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 lg:gap-4"
        >
          {cats.map((cat) => (
            <motion.div key={cat.slug} variants={item}>
              <Link href={`/categoria/${cat.slug}`} className="no-underline group block">
                <motion.div
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="relative bg-[#0f0f0f] border border-white/[0.07] rounded-2xl overflow-hidden cursor-pointer"
                  style={{ paddingBottom: '130%' }}
                >
                  <PatternBg pattern={cat.pattern} />

                  {/* Big watermark letter */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white/[0.03] font-black select-none"
                      style={{ fontSize: 120 }}>
                      {cat.name[0]}
                    </span>
                  </div>

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent rounded-2xl" />

                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col justify-end p-5">
                    <p className="text-white/30 text-[10px] font-bold tracking-widest uppercase mb-1">
                      {cat.count} produtos
                    </p>
                    <h3 className="text-white font-black text-lg leading-tight mb-3">
                      {cat.name}
                    </h3>
                    <div className="flex items-center gap-1.5 text-white/40 group-hover:text-white/70 transition-colors">
                      <span className="text-xs font-semibold">Ver todos</span>
                      <svg className="w-3 h-3 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/>
                      </svg>
                    </div>
                  </div>

                  {/* Hover shine */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                    style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, transparent 60%)' }} />
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
