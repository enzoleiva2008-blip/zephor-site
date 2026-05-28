'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useCart } from '@/context/CartContext'
import ProductCard from '@/components/ProductCard'

export default function ProductDetail({ product, related }) {
  const [photo, setPhoto] = useState(0)
  const [size, setSize] = useState(null)
  const [added, setAdded] = useState(false)
  const { addItem } = useCart()

  const realPhotos = product.images?.filter(img => img && !img.startsWith('null')) || []

  const handleAdd = () => {
    if (!size) return
    addItem({ id: product.id, name: product.name, price: product.price, image: realPhotos[0] || null, size, slug: product.slug })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="min-h-screen bg-black pt-16">
      {/* Breadcrumb */}
      <div className="max-w-[1440px] mx-auto px-5 lg:px-10 pt-8 pb-4">
        <div className="flex items-center gap-2 text-white/30 text-sm">
          <Link href="/" className="hover:text-white transition-colors no-underline">Home</Link>
          <span>/</span>
          <Link href={`/categoria/${product.category}`} className="hover:text-white transition-colors no-underline">{product.categoryLabel}</Link>
          <span>/</span>
          <span className="text-white/60 truncate">{product.name}</span>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-[1440px] mx-auto px-5 lg:px-10 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">

          {/* LEFT — Images */}
          <div>
            {/* Main image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative bg-[#0f0f0f] rounded-2xl overflow-hidden mb-3"
              style={{ aspectRatio: '1/1' }}
            >
              {realPhotos.length > 0 ? (
                <Image
                  key={photo}
                  src={realPhotos[photo] || realPhotos[0]}
                  alt={product.name}
                  fill
                  className="object-contain p-10"
                  priority
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white/10 font-black" style={{ fontSize: 160 }}>{product.name[0]}</span>
                </div>
              )}

              {/* Badge */}
              {product.badge && (
                <div className="absolute top-4 left-4">
                  <span className={`badge badge-${product.badgeColor || 'white'}`}>{product.badge}</span>
                </div>
              )}

              {/* Arrow nav */}
              {realPhotos.length > 1 && (
                <>
                  <button onClick={() => setPhoto(p => (p - 1 + realPhotos.length) % realPhotos.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/60 backdrop-blur rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-black/80 transition-all">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/></svg>
                  </button>
                  <button onClick={() => setPhoto(p => (p + 1) % realPhotos.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/60 backdrop-blur rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-black/80 transition-all">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/></svg>
                  </button>
                </>
              )}
            </motion.div>

            {/* Thumbnails */}
            {realPhotos.length > 1 && (
              <div className="flex gap-2">
                {realPhotos.map((src, i) => (
                  <button key={i} onClick={() => setPhoto(i)}
                    className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${i === photo ? 'border-white scale-105' : 'border-white/[0.1] opacity-50 hover:opacity-80'}`}>
                    <Image src={src} alt="" fill className="object-contain p-1" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT — Info */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:pt-4"
          >
            {/* Brand + category */}
            <div className="flex items-center gap-3 mb-3">
              <span className="label-sm">{product.brand}</span>
              <span className="w-1 h-1 rounded-full bg-white/20" />
              <span className="label-sm">{product.categoryLabel}</span>
            </div>

            <h1 className="text-white font-black text-2xl lg:text-4xl tracking-tight leading-tight mb-2">
              {product.name}
            </h1>

            {/* Rating */}
            {product.rating && (
              <div className="flex items-center gap-2 mb-6">
                <div className="flex">
                  {[1,2,3,4,5].map(s => (
                    <svg key={s} className={`w-4 h-4 ${s <= Math.round(product.rating) ? 'text-yellow-400' : 'text-white/15'}`} fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                </div>
                <span className="text-white/40 text-sm">{product.rating} ({product.reviews?.toLocaleString('pt-BR')} avaliações)</span>
              </div>
            )}

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-8 pb-8 border-b border-white/[0.07]">
              <span className="text-white font-black text-4xl">R$ {product.price.toLocaleString('pt-BR')}</span>
              {product.originalPrice && (
                <span className="text-white/25 text-lg line-through">R$ {product.originalPrice.toLocaleString('pt-BR')}</span>
              )}
              {product.discount && (
                <span className="badge badge-green">-{product.discount}%</span>
              )}
            </div>

            {/* Sizes */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <p className="text-white font-semibold text-sm">
                  Selecionar Tamanho {product.category === 'tenis' && '(EUA)'}
                </p>
                <button className="text-white/30 text-xs underline hover:text-white/60 transition-colors">
                  Guia de tamanhos
                </button>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {product.sizes.map(s => (
                  <button key={s} onClick={() => setSize(s)}
                    className={`size-btn ${size === s ? 'active' : ''}`}>
                    {s}
                  </button>
                ))}
              </div>
              {!size && (
                <p className="text-white/25 text-xs mt-2">Selecione um tamanho para continuar</p>
              )}
            </div>

            {/* Actions */}
            <div className="space-y-3 mb-8">
              <button onClick={handleAdd} disabled={!size}
                className={`btn-primary w-full justify-center py-5 text-[15px] transition-all ${!size ? 'opacity-30 cursor-not-allowed' : ''}`}
                style={{ borderRadius: 14 }}>
                {added ? '✓ Adicionado ao Carrinho!' : size ? 'Adicionar ao Carrinho' : 'Selecione um Tamanho'}
              </button>
              <button className="btn-secondary w-full justify-center py-4 text-[14px]" style={{ borderRadius: 14 }}>
                ♡ Adicionar aos Favoritos
              </button>
            </div>

            {/* Benefits */}
            <div className="space-y-3 mb-8 pb-8 border-b border-white/[0.07]">
              {[
                ['🚚', 'Frete grátis acima de R$ 599'],
                ['🔄', 'Troca e devolução grátis em 30 dias'],
                ['✓', 'Produto autêntico garantido'],
                ['🔒', 'Pagamento 100% seguro'],
              ].map(([icon, text]) => (
                <div key={text} className="flex items-center gap-3 text-sm text-white/40">
                  <span>{icon}</span><span>{text}</span>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="mb-6">
              <h3 className="text-white font-bold text-sm mb-3">Descrição</h3>
              <p className="text-white/40 text-sm leading-relaxed">{product.description}</p>
            </div>

            {/* Details */}
            {product.details && (
              <div>
                <h3 className="text-white font-bold text-sm mb-3">Detalhes</h3>
                <ul className="space-y-2">
                  {product.details.map(d => (
                    <li key={d} className="flex items-center gap-2 text-white/40 text-sm">
                      <div className="w-1 h-1 rounded-full bg-white/20 shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-24">
            <div className="mb-10">
              <p className="label-sm mb-2">Você também pode gostar</p>
              <h2 className="text-white font-black text-3xl">Produtos Relacionados</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
              {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
