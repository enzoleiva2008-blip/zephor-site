'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'

const words = ['MOVE', 'DIFFERENT']

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.4 } },
  }
  const wordAnim = {
    hidden: { y: 80, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  }
  const fadeUp = {
    hidden: { y: 24, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: 0.7, ease: 'easeOut' } },
  }

  return (
    <section ref={ref} className="relative min-h-screen bg-black overflow-hidden flex items-center">

      {/* Background: subtle grid */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '80px 80px'
        }}
      />

      {/* Radial glow left */}
      <div className="absolute top-1/3 left-[5%] w-[500px] h-[500px] rounded-full bg-white/[0.03] blur-[120px] pointer-events-none" />
      {/* Radial glow right */}
      <div className="absolute top-1/2 right-[15%] -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-white/[0.02] blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 lg:px-10 w-full pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center min-h-[calc(100vh-80px)]">

          {/* Left — text */}
          <motion.div style={{ y: textY, opacity }}>
            <motion.div variants={container} initial="hidden" animate="show">

              {/* Logo mark */}
              <motion.div variants={fadeUp} className="mb-8 flex items-center gap-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden ring-1 ring-white/20 shadow-[0_0_30px_rgba(255,255,255,0.08)]">
                  <Image src="/logo-zephor.png" alt="ZEPHOR" fill className="object-cover" />
                </div>
                <div>
                  <p className="text-white/80 font-black text-xs tracking-[0.3em] uppercase">Zephor</p>
                  <p className="text-white/30 text-[10px] tracking-[0.2em] uppercase">Beyond Ordinary</p>
                </div>
                <div className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent max-w-[120px]" />
              </motion.div>

              <div className="overflow-hidden">
                {words.map((word, i) => (
                  <div key={i} className="overflow-hidden">
                    <motion.h1 variants={wordAnim}
                      className="font-black leading-[0.85] tracking-[-0.02em] text-white"
                      style={{ fontSize: 'clamp(64px, 11vw, 140px)' }}>
                      {word}
                    </motion.h1>
                  </div>
                ))}
              </div>

              <motion.p variants={fadeUp}
                className="mt-8 text-white/45 text-lg leading-relaxed max-w-[420px]">
                Moda feita para quem nasceu para sair do comum.
              </motion.p>

              <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-3">
                <a href="#lancamentos" className="btn-primary">
                  Comprar Agora
                </a>
                <Link href="/checkout" className="btn-secondary">
                  Explorar Coleção
                </Link>
              </motion.div>

              {/* Stats */}
              <motion.div variants={fadeUp}
                className="mt-14 pt-8 border-t border-white/[0.07] flex gap-10">
                {[['4K+', 'Clientes'], ['001', 'Drop Ativo'], ['100%', 'Premium']].map(([n, l]) => (
                  <div key={n}>
                    <p className="text-white font-black text-2xl leading-none">{n}</p>
                    <p className="text-white/30 text-xs font-medium tracking-wider uppercase mt-1">{l}</p>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right — Logo */}
          <motion.div
            style={{ y: imgY }}
            initial={{ opacity: 0, scale: 0.85, x: 60 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center lg:justify-end relative"
          >
            {/* Outer glow ring */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[480px] h-[480px] rounded-full bg-white/[0.03] blur-[80px]" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[300px] h-[300px] rounded-full bg-white/[0.06] blur-[60px]" />
            </div>

            {/* Rotating ring decoration */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="absolute w-[520px] h-[520px] rounded-full border border-white/[0.05] pointer-events-none"
              style={{
                background: 'conic-gradient(from 0deg, transparent 0%, rgba(255,255,255,0.04) 20%, transparent 40%)'
              }}
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute w-[440px] h-[440px] rounded-full border border-white/[0.06] pointer-events-none"
            />

            {/* Logo */}
            <motion.div
              className="relative z-10"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div
                className="relative w-[380px] h-[380px] lg:w-[460px] lg:h-[460px] rounded-full overflow-hidden"
                style={{
                  boxShadow: '0 0 80px rgba(255,255,255,0.08), 0 0 160px rgba(255,255,255,0.04), inset 0 0 60px rgba(255,255,255,0.02)'
                }}
              >
                <Image
                  src="/logo-zephor.png"
                  alt="ZEPHOR — Beyond Ordinary"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          className="w-[1px] h-8 bg-gradient-to-b from-transparent via-white/30 to-transparent"
        />
        <p className="text-white/20 text-[10px] tracking-[0.2em] uppercase font-medium">Scroll</p>
      </motion.div>
    </section>
  )
}
