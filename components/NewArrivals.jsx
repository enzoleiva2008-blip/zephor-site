'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import ProductCard from './ProductCard'
import { products } from '@/data/products'

const filters = ['Todos', 'Tênis', 'Camisetas', 'Moletons', 'Shorts']

export default function NewArrivals() {
  const [active, setActive] = useState('Todos')

  const filtered = active === 'Todos'
    ? products
    : products.filter(p => p.categoryLabel === active)

  return (
    <section id="lancamentos" className="py-20 lg:py-28 px-5 lg:px-10 bg-black">
      <div className="max-w-[1440px] mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="label-sm mb-3">Coleção 2025</p>
            <h2 className="text-white font-black text-3xl lg:text-5xl tracking-tight">Lançamentos</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <Link href="/categoria/todos" className="text-white/40 hover:text-white text-sm font-semibold transition-colors no-underline">
              Ver todos →
            </Link>
          </motion.div>
        </div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {filters.map(f => (
            <button key={f} onClick={() => setActive(f)}
              className={`px-5 py-2 rounded-full text-[13px] font-semibold transition-all border ${
                active === f
                  ? 'bg-white text-black border-white'
                  : 'bg-transparent text-white/40 border-white/[0.12] hover:border-white/30 hover:text-white/70'
              }`}>
              {f}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
