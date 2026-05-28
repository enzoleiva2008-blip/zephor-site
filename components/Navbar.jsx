'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '@/context/CartContext'

const links = [
  { label: 'Home', href: '/' },
  { label: 'Masculino', href: '/categoria/masculino' },
  { label: 'Feminino', href: '/categoria/feminino' },
  { label: 'Tênis', href: '/categoria/tenis' },
  { label: 'Lançamentos', href: '/lancamentos' },
  { label: 'Coleções', href: '/colecoes' },
  { label: 'Contato', href: '/contato' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const { count, setIsOpen } = useCart()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-black/95 backdrop-blur-md border-b border-white/[0.06]' : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 lg:px-10 h-16 flex items-center justify-between gap-6">

          {/* Logo */}
          <Link href="/" className="shrink-0 no-underline flex items-center gap-2.5">
            <div className="relative w-9 h-9 rounded-full overflow-hidden ring-1 ring-white/15 hover:ring-white/35 transition-all duration-300">
              <Image src="/logo-zephor.png" alt="ZEPHOR" fill className="object-cover" />
            </div>
            <span className="text-white font-black text-[13px] tracking-[0.22em] hidden sm:block">ZEPHOR</span>
          </Link>

          {/* Desktop links */}
          <nav className="hidden lg:flex items-center gap-6">
            {links.map(l => (
              <Link key={l.label} href={l.href}
                className="text-[13px] font-medium text-white/60 hover:text-white transition-colors no-underline">
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-1 shrink-0">
            {/* Search */}
            <button onClick={() => setSearchOpen(true)}
              className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-white/[0.08] transition-colors text-white/60 hover:text-white">
              <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <circle cx="11" cy="11" r="7.5"/><path strokeLinecap="round" d="M20 20l-3.8-3.8"/>
              </svg>
            </button>

            {/* Profile */}
            <Link href="/perfil"
              className="hidden sm:flex w-9 h-9 items-center justify-center rounded-full hover:bg-white/[0.08] transition-colors text-white/60 hover:text-white">
              <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
              </svg>
            </Link>

            {/* Cart */}
            <button onClick={() => setIsOpen(true)}
              className="relative w-9 h-9 flex items-center justify-center rounded-full hover:bg-white/[0.08] transition-colors text-white/60 hover:text-white">
              <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
              </svg>
              {count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 bg-white text-black text-[9px] font-black rounded-full flex items-center justify-center px-1">
                  {count}
                </span>
              )}
            </button>

            {/* Hamburger */}
            <button onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-9 h-9 flex items-center justify-center rounded-full hover:bg-white/[0.08] transition-colors text-white ml-1">
              {mobileOpen
                ? <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
                : <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
              }
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-40 bg-black pt-16 overflow-y-auto"
          >
            <div className="px-6 py-8">
              <div className="flex items-center gap-3 mb-8 pb-6 border-b border-white/[0.07]">
                <div className="relative w-12 h-12 rounded-full overflow-hidden ring-1 ring-white/20">
                  <Image src="/logo-zephor.png" alt="ZEPHOR" fill className="object-cover" />
                </div>
                <div>
                  <p className="text-white font-black text-sm tracking-[0.2em]">ZEPHOR</p>
                  <p className="text-white/30 text-xs tracking-widest">BEYOND ORDINARY</p>
                </div>
              </div>
              {links.map((l, i) => (
                <motion.div key={l.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}>
                  <Link href={l.href} onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-4 border-b border-white/[0.07] text-xl font-bold text-white no-underline">
                    {l.label}
                    <svg className="w-4 h-4 text-white/25" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/></svg>
                  </Link>
                </motion.div>
              ))}
              <div className="pt-8 space-y-2">
                <p className="label-sm mb-3">Siga-nos</p>
                <p className="text-white/40 text-sm">Instagram — @zephor.__</p>
                <p className="text-white/40 text-sm">mlzephor@gmail.com</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-start justify-center pt-24 px-6"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="w-full max-w-2xl"
              onClick={e => e.stopPropagation()}
            >
              <p className="label-sm mb-4 text-center">O que você procura?</p>
              <div className="relative">
                <input
                  autoFocus
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Buscar produtos..."
                  className="field text-lg py-5 pr-14"
                />
                <button onClick={() => setSearchOpen(false)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
                </button>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {['Nike Air Force 1', 'Oversized Tee', 'Hoodie', 'Drop 001'].map(s => (
                  <button key={s} onClick={() => setSearchQuery(s)}
                    className="px-4 py-2 rounded-full border border-white/[0.12] text-white/50 hover:text-white hover:border-white/30 text-sm transition-all">
                    {s}
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
