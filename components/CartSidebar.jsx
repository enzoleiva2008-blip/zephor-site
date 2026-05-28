'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '@/context/CartContext'

export default function CartSidebar() {
  const { items, isOpen, setIsOpen, removeItem, updateQty, total, clear } = useCart()
  const router = useRouter()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-[420px] bg-[#0a0a0a] border-l border-white/[0.07] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.07]">
              <div>
                <h2 className="text-white font-black text-lg">Carrinho</h2>
                <p className="text-white/30 text-xs mt-0.5">{items.length} {items.length === 1 ? 'item' : 'itens'}</p>
              </div>
              <button onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full bg-white/[0.07] flex items-center justify-center text-white/50 hover:text-white hover:bg-white/[0.12] transition-all">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-20">
                  <div className="w-16 h-16 rounded-full bg-white/[0.05] flex items-center justify-center mb-4">
                    <svg className="w-7 h-7 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
                    </svg>
                  </div>
                  <p className="text-white/30 font-semibold mb-1">Carrinho vazio</p>
                  <p className="text-white/20 text-sm">Adicione produtos para continuar</p>
                  <button onClick={() => setIsOpen(false)} className="btn-secondary mt-6 text-sm py-2.5 px-6">
                    Explorar Coleção
                  </button>
                </div>
              ) : (
                <AnimatePresence>
                  {items.map((item) => (
                    <motion.div
                      key={`${item.id}-${item.size}`}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex gap-4 bg-white/[0.03] border border-white/[0.06] rounded-2xl p-4"
                    >
                      {/* Image */}
                      <div className="w-20 h-20 rounded-xl bg-[#111] flex-shrink-0 overflow-hidden">
                        {item.image && !item.image.startsWith('null') ? (
                          <Image src={item.image} alt={item.name} width={80} height={80} className="w-full h-full object-contain p-2" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-white/10 font-black text-2xl">
                            {item.name?.[0]}
                          </div>
                        )}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <p className="text-white font-semibold text-sm leading-tight truncate mb-0.5">{item.name}</p>
                        <p className="text-white/30 text-xs mb-3">Tam: {item.size}</p>

                        <div className="flex items-center justify-between">
                          {/* Qty */}
                          <div className="flex items-center gap-2 bg-white/[0.06] rounded-lg p-1">
                            <button onClick={() => updateQty(item.id, item.size, item.qty - 1)}
                              className="w-6 h-6 flex items-center justify-center text-white/50 hover:text-white transition-colors">
                              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4"/></svg>
                            </button>
                            <span className="text-white text-sm font-bold w-5 text-center">{item.qty}</span>
                            <button onClick={() => updateQty(item.id, item.size, item.qty + 1)}
                              className="w-6 h-6 flex items-center justify-center text-white/50 hover:text-white transition-colors">
                              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"/></svg>
                            </button>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="text-white font-bold text-sm">R$ {(item.price * item.qty).toLocaleString('pt-BR')}</span>
                            <button onClick={() => removeItem(item.id, item.size)}
                              className="text-white/20 hover:text-red-400 transition-colors">
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-white/[0.07] px-6 py-6 space-y-4">
                {/* Shipping notice */}
                <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-xl px-4 py-3">
                  <svg className="w-4 h-4 text-green-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>
                  <p className="text-green-400 text-xs font-medium">
                    {total >= 599 ? 'Frete grátis incluído!' : `Faltam R$ ${(599 - total).toFixed(0)} para frete grátis`}
                  </p>
                </div>

                {/* Total */}
                <div className="flex items-center justify-between">
                  <span className="text-white/50 text-sm font-medium">Total</span>
                  <span className="text-white font-black text-xl">R$ {total.toLocaleString('pt-BR')}</span>
                </div>

                <button
                  onClick={() => { setIsOpen(false); router.push('/checkout') }}
                  className="btn-primary w-full justify-center py-4 text-[15px]" style={{ borderRadius: 14 }}>
                  Finalizar Compra →
                </button>
                <button onClick={() => setIsOpen(false)} className="btn-secondary w-full justify-center py-3 text-[13px]" style={{ borderRadius: 14 }}>
                  Continuar comprando
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
