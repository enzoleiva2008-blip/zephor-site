'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useCart } from '@/context/CartContext'

const BADGE_STYLE = {
  'Novo': 'badge badge-white',
  'Mais Vendido': 'badge badge-red',
  'Limitado': 'badge badge-purple',
  'Sale': 'badge badge-green',
}

function ProductVisual({ product, hovered }) {
  if (product.images?.[0] && !product.images[0].startsWith('null')) {
    return (
      <div className="absolute inset-0">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className={`object-contain p-6 transition-all duration-500 ${hovered ? 'opacity-0 scale-105' : 'opacity-100 scale-100'}`}
        />
        {product.images[1] && !product.images[1].startsWith('null') && (
          <Image
            src={product.images[1]}
            alt={product.name}
            fill
            className={`object-contain p-6 transition-all duration-500 absolute inset-0 ${hovered ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
          />
        )}
      </div>
    )
  }

  /* Placeholder visual for products without photos */
  const colors = { tenis: '#1a1a2e', camisetas: product.color || '#1a1a1a', moletons: product.color || '#e8e8e8', shorts: product.color || '#555' }
  const bg = colors[product.category] || '#111'

  return (
    <div className="absolute inset-0 flex items-center justify-center" style={{ background: bg }}>
      <span className="text-white/10 font-black select-none" style={{ fontSize: 80 }}>
        {product.name[0]}
      </span>
    </div>
  )
}

export default function ProductCard({ product, index = 0 }) {
  const [hovered, setHovered] = useState(false)
  const { addItem, setIsOpen } = useCart()

  const handleAdd = (e) => {
    e.preventDefault()
    const size = product.sizes?.[0]
    if (size) {
      addItem({ id: product.id, name: product.name, price: product.price, image: product.images?.[0], size, slug: product.slug })
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link href={`/produto/${product.slug}`} className="no-underline group block">
        <div
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="relative"
        >
          {/* Image container */}
          <div className="relative bg-[#111] rounded-2xl overflow-hidden mb-4" style={{ aspectRatio: '1/1' }}>
            <ProductVisual product={product} hovered={hovered} />

            {/* Badge */}
            {product.badge && (
              <div className="absolute top-3 left-3 z-10">
                <span className={BADGE_STYLE[product.badge] || 'badge badge-white'}>
                  {product.badge}
                </span>
              </div>
            )}

            {/* Quick add */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={hovered ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.2 }}
              className="absolute bottom-3 inset-x-3 z-10"
            >
              <button
                onClick={handleAdd}
                className="w-full bg-white text-black text-[12px] font-bold py-3 rounded-xl hover:bg-gray-100 transition-colors"
              >
                + Adicionar ao Carrinho
              </button>
            </motion.div>

            {/* Wishlist */}
            <motion.button
              initial={{ opacity: 0 }}
              animate={hovered ? { opacity: 1 } : { opacity: 0 }}
              onClick={e => e.preventDefault()}
              className="absolute top-3 right-3 z-10 w-8 h-8 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center text-white/70 hover:text-white transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
              </svg>
            </motion.button>
          </div>

          {/* Info */}
          <div className="px-1">
            <p className="text-white/30 text-[11px] font-semibold tracking-wider uppercase mb-1">{product.categoryLabel || product.category}</p>
            <h3 className="text-white font-semibold text-[15px] leading-tight mb-1 group-hover:text-white/80 transition-colors">{product.name}</h3>
            <div className="flex items-center gap-2">
              <span className="text-white font-bold text-[15px]">
                R$ {product.price.toLocaleString('pt-BR')}
              </span>
              {product.originalPrice && (
                <span className="text-white/30 text-[13px] line-through">
                  R$ {product.originalPrice.toLocaleString('pt-BR')}
                </span>
              )}
              {product.discount && (
                <span className="text-green-400 text-[11px] font-bold">-{product.discount}%</span>
              )}
            </div>
            {/* Rating */}
            {product.rating && (
              <div className="flex items-center gap-1.5 mt-1.5">
                <div className="flex">
                  {[1,2,3,4,5].map(s => (
                    <svg key={s} className={`w-3 h-3 ${s <= Math.round(product.rating) ? 'text-yellow-400' : 'text-white/15'}`} fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                </div>
                <span className="text-white/30 text-[11px]">({product.reviews?.toLocaleString('pt-BR')})</span>
              </div>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
