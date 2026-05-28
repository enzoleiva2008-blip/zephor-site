'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) { setSent(true); setEmail('') }
  }

  return (
    <section className="py-20 lg:py-28 px-5 lg:px-10 bg-black border-t border-white/[0.06]">
      <div className="max-w-[1440px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #0f0f0f 0%, #141414 100%)', border: '1px solid rgba(255,255,255,0.07)' }}
        >
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-[0.04]"
            style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,1) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

          {/* Glow */}
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-white/[0.04] blur-3xl" />

          <div className="relative z-10 px-8 lg:px-16 py-16 lg:py-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">

              {/* Left */}
              <div>
                <p className="label-sm mb-4">Newsletter</p>
                <h2 className="text-white font-black text-3xl lg:text-5xl tracking-tight leading-tight mb-4">
                  Entre para o<br />universo <span className="text-white/40">Zephor</span>
                </h2>
                <p className="text-white/40 text-base leading-relaxed max-w-md">
                  Seja o primeiro a saber sobre drops exclusivos, promoções e novidades direto na sua caixa de entrada.
                </p>

                {/* Benefits */}
                <div className="mt-8 space-y-3">
                  {['Acesso antecipado a drops', 'Ofertas exclusivas para membros', 'Conteúdo de estilo premium'].map((b, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center">
                        <svg className="w-3 h-3 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
                        </svg>
                      </div>
                      <span className="text-white/50 text-sm">{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right — form */}
              <div>
                {sent ? (
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 rounded-full bg-white/[0.08] flex items-center justify-center mx-auto mb-4">
                      <svg className="w-7 h-7 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
                      </svg>
                    </div>
                    <h3 className="text-white font-black text-2xl mb-2">Bem-vindo!</h3>
                    <p className="text-white/40">Você entrou para o universo Zephor.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="label-sm block mb-2">Seu email</label>
                      <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="seu@email.com"
                        className="field"
                        required
                      />
                    </div>
                    <button type="submit" className="btn-primary w-full justify-center py-4 text-[15px]" style={{ borderRadius: 14 }}>
                      Quero receber novidades →
                    </button>
                    <p className="text-white/20 text-[12px] text-center leading-relaxed">
                      Sem spam. Cancele quando quiser. Seus dados estão seguros.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
