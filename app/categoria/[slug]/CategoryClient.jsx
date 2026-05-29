'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import ProductCard from '@/components/ProductCard'

const categoryLinks = [
  { label: 'Tênis', slug: 'tenis' },
  { label: 'Camisetas', slug: 'camisetas' },
  { label: 'Moletons', slug: 'moletons' },
  { label: 'Shorts', slug: 'shorts' },
]

export default function CategoryClient({ products, label, slug }) {
  return (
    <main className="min-h-screen bg-black pt-24 pb-20">
      <div className="max-w-[1440px] mx-auto px-5 lg:px-10">

        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 mb-10"
        >
          <Link href="/" className="text-white/30 text-sm hover:text-white/60 transition-colors no-underline">
            Home
          </Link>
          <span className="text-white/20 text-sm">/</span>
          <span className="text-white/60 text-sm">{label}</span>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10"
        >
          <h1 className="text-white font-black text-4xl lg:text-6xl tracking-tight mb-2">{label}</h1>
          <p className="text-white/30 text-sm">{products.length} {products.length === 1 ? 'produto' : 'produtos'}</p>
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex gap-2 mb-12 flex-wrap"
        >
          {categoryLinks.map((cat) => (
            <Link
              key={cat.slug}
              href={`/categoria/${cat.slug}`}
              className={`no-underline px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                slug === cat.slug
                  ? 'bg-white text-black'
                  : 'bg-white/[0.07] text-white/50 hover:bg-white/[0.12] hover:text-white'
              }`}
            >
              {cat.label}
            </Link>
          ))}
        </motion.div>

        {/* Products */}
        {products.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-28"
          >
            <p className="text-white/20 text-5xl font-black mb-4">:(</p>
            <p className="text-white/40 text-lg font-semibold mb-2">Nenhum produto encontrado</p>
            <p className="text-white/25 text-sm mb-8">Em breve novidades nessa categoria</p>
            <Link href="/" className="btn-secondary no-underline">
              Voltar ao início
            </Link>
          </motion.div>
        ) : (
          <motion.div
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6"
          >
            {products.map((product) => (
              <motion.div
                key={product.id}
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
                }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </main>
  )
}
