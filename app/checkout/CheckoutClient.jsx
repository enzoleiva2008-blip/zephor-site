'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '@/context/CartContext'

const STEPS = ['Dados', 'Entrega', 'Pagamento']

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
}

function Input({ label, placeholder, value, onChange, type = 'text', maxLength }) {
  return (
    <div>
      <label className="block text-white/50 text-xs font-medium mb-1.5 tracking-wide">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        maxLength={maxLength}
        className="field w-full text-sm"
      />
    </div>
  )
}

function Select({ label, value, onChange, options }) {
  return (
    <div>
      <label className="block text-white/50 text-xs font-medium mb-1.5 tracking-wide">{label}</label>
      <select
        value={value}
        onChange={onChange}
        className="field w-full text-sm bg-[#111] appearance-none"
      >
        <option value="">Selecione...</option>
        {options.map(o => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  )
}

const ESTADOS = [
  { value: 'AC', label: 'Acre' }, { value: 'AL', label: 'Alagoas' },
  { value: 'AP', label: 'Amapá' }, { value: 'AM', label: 'Amazonas' },
  { value: 'BA', label: 'Bahia' }, { value: 'CE', label: 'Ceará' },
  { value: 'DF', label: 'Distrito Federal' }, { value: 'ES', label: 'Espírito Santo' },
  { value: 'GO', label: 'Goiás' }, { value: 'MA', label: 'Maranhão' },
  { value: 'MT', label: 'Mato Grosso' }, { value: 'MS', label: 'Mato Grosso do Sul' },
  { value: 'MG', label: 'Minas Gerais' }, { value: 'PA', label: 'Pará' },
  { value: 'PB', label: 'Paraíba' }, { value: 'PR', label: 'Paraná' },
  { value: 'PE', label: 'Pernambuco' }, { value: 'PI', label: 'Piauí' },
  { value: 'RJ', label: 'Rio de Janeiro' }, { value: 'RN', label: 'Rio Grande do Norte' },
  { value: 'RS', label: 'Rio Grande do Sul' }, { value: 'RO', label: 'Rondônia' },
  { value: 'RR', label: 'Roraima' }, { value: 'SC', label: 'Santa Catarina' },
  { value: 'SP', label: 'São Paulo' }, { value: 'SE', label: 'Sergipe' },
  { value: 'TO', label: 'Tocantins' },
]

// Formata CPF: 000.000.000-00
function formatCPF(v) {
  return v.replace(/\D/g, '').slice(0, 11)
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2')
}

// Formata telefone: (11) 99999-9999
function formatPhone(v) {
  return v.replace(/\D/g, '').slice(0, 11)
    .replace(/(\d{2})(\d)/, '($1) $2')
    .replace(/(\d{5})(\d{1,4})$/, '$1-$2')
}

// Formata CEP: 00000-000
function formatCEP(v) {
  return v.replace(/\D/g, '').slice(0, 8).replace(/(\d{5})(\d)/, '$1-$2')
}

// Formata cartão: 0000 0000 0000 0000
function formatCard(v) {
  return v.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ')
}

// Formata validade: MM/AA
function formatExpiry(v) {
  return v.replace(/\D/g, '').slice(0, 4).replace(/(\d{2})(\d)/, '$1/$2')
}

export default function CheckoutClient() {
  const { items, total, clear } = useCart()
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)
  const [payMethod, setPayMethod] = useState('pix')
  const [loading, setLoading] = useState(false)

  // Step 1 — Dados pessoais
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [cpf, setCpf] = useState('')
  const [telefone, setTelefone] = useState('')

  // Step 2 — Endereço
  const [cep, setCep] = useState('')
  const [rua, setRua] = useState('')
  const [numero, setNumero] = useState('')
  const [complemento, setComplemento] = useState('')
  const [bairro, setBairro] = useState('')
  const [cidade, setCidade] = useState('')
  const [estado, setEstado] = useState('')
  const [cepLoading, setCepLoading] = useState(false)
  const [cepError, setCepError] = useState('')

  const buscarCEP = async (valor) => {
    const raw = valor.replace(/\D/g, '')
    if (raw.length !== 8) return
    setCepLoading(true)
    setCepError('')
    try {
      const res = await fetch(`https://viacep.com.br/ws/${raw}/json/`)
      const data = await res.json()
      if (data.erro) {
        setCepError('CEP não encontrado. Verifique e tente novamente.')
        setRua(''); setBairro(''); setCidade(''); setEstado('')
      } else {
        setRua(data.logradouro || '')
        setBairro(data.bairro || '')
        setCidade(data.localidade || '')
        setEstado(data.uf || '')
        setCepError('')
      }
    } catch {
      setCepError('Erro ao buscar CEP. Verifique sua conexão.')
    } finally {
      setCepLoading(false)
    }
  }

  // Step 3 — Cartão
  const [cardNum, setCardNum] = useState('')
  const [cardName, setCardName] = useState('')
  const [cardExpiry, setCardExpiry] = useState('')
  const [cardCVV, setCardCVV] = useState('')
  const [parcelas, setParcelas] = useState('1')

  const frete = total >= 599 ? 0 : 29.9
  const totalFinal = total + frete

  const canNext = [
    nome && email && cpf.length >= 14 && telefone.length >= 14,
    cep.length >= 9 && rua && numero && bairro && cidade && estado,
    payMethod === 'pix' || payMethod === 'boleto' || (cardNum.length >= 19 && cardName && cardExpiry.length >= 5 && cardCVV.length >= 3),
  ]

  const handleFinish = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setDone(true)
      clear()
    }, 2200)
  }

  // PIX key mock
  const pixKey = 'zephor@pagamento.com.br'

  if (done) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center px-5">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2, stiffness: 200 }}
            className="w-24 h-24 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mx-auto mb-8"
          >
            <svg className="w-10 h-10 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </motion.div>
          <h1 className="text-white font-black text-3xl mb-3">Pedido Confirmado!</h1>
          <p className="text-white/40 text-sm leading-relaxed mb-2">
            Obrigado, <span className="text-white/70 font-semibold">{nome}</span>! Seu pedido foi recebido com sucesso.
          </p>
          <p className="text-white/30 text-sm mb-8">Você receberá um e-mail de confirmação em <span className="text-white/50">{email}</span>.</p>

          <div className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-6 mb-8 text-left space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-white/40">Número do pedido</span>
              <span className="text-white font-bold">#ZPH-{Math.floor(10000 + Math.random() * 90000)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-white/40">Total pago</span>
              <span className="text-white font-bold">R$ {totalFinal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-white/40">Entrega estimada</span>
              <span className="text-white font-bold">5–8 dias úteis</span>
            </div>
          </div>

          <Link href="/" className="btn-primary w-full justify-center py-4">
            Voltar à Loja
          </Link>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black pt-16">
      {/* Header */}
      <div className="border-b border-white/[0.07] px-5 lg:px-10 py-4">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 no-underline">
            <div className="relative w-8 h-8 rounded-full overflow-hidden ring-1 ring-white/20">
              <Image src="/logo-zephor.png" alt="ZEPHOR" fill className="object-cover" />
            </div>
            <span className="text-white font-black text-[13px] tracking-[0.22em]">ZEPHOR</span>
          </Link>
          <div className="flex items-center gap-1 text-white/20 text-xs">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
            Pagamento 100% seguro
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-5 lg:px-10 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-10">

          {/* LEFT — Form */}
          <div>
            {/* Steps */}
            <div className="flex items-center gap-0 mb-10">
              {STEPS.map((s, i) => (
                <div key={s} className="flex items-center">
                  <div className={`flex items-center gap-2 ${i <= step ? 'text-white' : 'text-white/25'}`}>
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black transition-all ${
                      i < step ? 'bg-white text-black' : i === step ? 'bg-white text-black' : 'bg-white/[0.08] text-white/30'
                    }`}>
                      {i < step ? (
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>
                      ) : i + 1}
                    </div>
                    <span className="text-sm font-semibold hidden sm:block">{s}</span>
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className={`w-12 sm:w-20 h-px mx-3 transition-all ${i < step ? 'bg-white/40' : 'bg-white/[0.08]'}`} />
                  )}
                </div>
              ))}
            </div>

            {/* Step content */}
            <AnimatePresence mode="wait">
              {/* STEP 0 — Dados pessoais */}
              {step === 0 && (
                <motion.div key="step0" variants={fadeUp} initial="hidden" animate="show" exit={{ opacity: 0, y: -8 }}>
                  <h2 className="text-white font-black text-xl mb-6">Seus dados</h2>
                  <div className="space-y-4">
                    <Input label="Nome completo" placeholder="João da Silva" value={nome} onChange={e => setNome(e.target.value)} />
                    <Input label="E-mail" placeholder="joao@email.com" type="email" value={email} onChange={e => setEmail(e.target.value)} />
                    <div className="grid grid-cols-2 gap-4">
                      <Input label="CPF" placeholder="000.000.000-00" value={cpf} onChange={e => setCpf(formatCPF(e.target.value))} maxLength={14} />
                      <Input label="Telefone / WhatsApp" placeholder="(11) 99999-9999" value={telefone} onChange={e => setTelefone(formatPhone(e.target.value))} maxLength={15} />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STEP 1 — Endereço */}
              {step === 1 && (
                <motion.div key="step1" variants={fadeUp} initial="hidden" animate="show" exit={{ opacity: 0, y: -8 }}>
                  <h2 className="text-white font-black text-xl mb-6">Endereço de entrega</h2>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      {/* CEP com busca automática */}
                      <div>
                        <label className="block text-white/50 text-xs font-medium mb-1.5 tracking-wide">CEP</label>
                        <div className="relative">
                          <input
                            type="text"
                            placeholder="00000-000"
                            value={cep}
                            maxLength={9}
                            onChange={e => {
                              const formatted = formatCEP(e.target.value)
                              setCep(formatted)
                              buscarCEP(formatted)
                            }}
                            className={`field w-full text-sm pr-10 ${cepError ? 'border-red-500/50' : ''}`}
                          />
                          <div className="absolute right-3 top-1/2 -translate-y-1/2">
                            {cepLoading && (
                              <svg className="w-4 h-4 animate-spin text-white/40" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                              </svg>
                            )}
                            {!cepLoading && rua && !cepError && (
                              <svg className="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
                              </svg>
                            )}
                          </div>
                        </div>
                        {cepError && <p className="text-red-400 text-xs mt-1">{cepError}</p>}
                        {!cepError && !cepLoading && cep.length < 9 && (
                          <p className="text-white/20 text-xs mt-1">Digite o CEP para preencher o endereço</p>
                        )}
                      </div>
                      <Input label="Número" placeholder="123" value={numero} onChange={e => setNumero(e.target.value)} />
                    </div>
                    {/* Rua preenchida pelo CEP mas editável */}
                    <div>
                      <label className="block text-white/50 text-xs font-medium mb-1.5 tracking-wide">
                        Rua / Avenida
                        {rua && !cepLoading && <span className="text-green-400/60 text-[10px] ml-2">✓ preenchido pelo CEP</span>}
                      </label>
                      <input
                        type="text"
                        placeholder="Av. Paulista"
                        value={rua}
                        onChange={e => setRua(e.target.value)}
                        className="field w-full text-sm"
                      />
                    </div>
                    <Input label="Complemento (opcional)" placeholder="Apto 42, Bloco B" value={complemento} onChange={e => setComplemento(e.target.value)} />
                    <div>
                      <label className="block text-white/50 text-xs font-medium mb-1.5 tracking-wide">
                        Bairro
                        {bairro && !cepLoading && <span className="text-green-400/60 text-[10px] ml-2">✓ preenchido pelo CEP</span>}
                      </label>
                      <input type="text" placeholder="Centro" value={bairro} onChange={e => setBairro(e.target.value)} className="field w-full text-sm" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/50 text-xs font-medium mb-1.5 tracking-wide">
                          Cidade
                          {cidade && !cepLoading && <span className="text-green-400/60 text-[10px] ml-2">✓</span>}
                        </label>
                        <input type="text" placeholder="São Paulo" value={cidade} onChange={e => setCidade(e.target.value)} className="field w-full text-sm" />
                      </div>
                      <div>
                        <label className="block text-white/50 text-xs font-medium mb-1.5 tracking-wide">
                          Estado
                          {estado && !cepLoading && <span className="text-green-400/60 text-[10px] ml-2">✓</span>}
                        </label>
                        <select value={estado} onChange={e => setEstado(e.target.value)} className="field w-full text-sm bg-[#111] appearance-none">
                          <option value="">Selecione...</option>
                          {ESTADOS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Shipping estimate */}
                  <div className="mt-6 p-4 bg-white/[0.03] border border-white/[0.07] rounded-xl flex items-center gap-3">
                    <svg className="w-5 h-5 text-white/30 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"/>
                    </svg>
                    <div>
                      <p className="text-white/70 text-sm font-semibold">Entrega estimada: 5–8 dias úteis</p>
                      <p className="text-white/30 text-xs">{frete === 0 ? 'Frete grátis incluído!' : `Frete: R$ ${frete.toFixed(2).replace('.', ',')}`}</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STEP 2 — Pagamento */}
              {step === 2 && (
                <motion.div key="step2" variants={fadeUp} initial="hidden" animate="show" exit={{ opacity: 0, y: -8 }}>
                  <h2 className="text-white font-black text-xl mb-6">Forma de pagamento</h2>

                  {/* Method selector */}
                  <div className="grid grid-cols-3 gap-3 mb-8">
                    {[
                      { id: 'pix', label: 'Pix', icon: (
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M11.168 4.688a1.167 1.167 0 011.664 0l6.48 6.48a1.167 1.167 0 010 1.664l-6.48 6.48a1.167 1.167 0 01-1.664 0l-6.48-6.48a1.167 1.167 0 010-1.664l6.48-6.48zm-4.9 7.312l4.9-4.9 4.9 4.9-4.9 4.9-4.9-4.9z"/></svg>
                      )},
                      { id: 'cartao', label: 'Cartão', icon: (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><rect x="2" y="5" width="20" height="14" rx="2"/><path strokeLinecap="round" d="M2 10h20"/></svg>
                      )},
                      { id: 'boleto', label: 'Boleto', icon: (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                      )},
                    ].map(m => (
                      <button key={m.id} onClick={() => setPayMethod(m.id)}
                        className={`flex flex-col items-center gap-2 py-4 rounded-xl border transition-all ${
                          payMethod === m.id
                            ? 'border-white bg-white/[0.06] text-white'
                            : 'border-white/[0.1] bg-white/[0.02] text-white/40 hover:text-white/70 hover:border-white/25'
                        }`}>
                        {m.icon}
                        <span className="text-xs font-bold tracking-wide">{m.label}</span>
                      </button>
                    ))}
                  </div>

                  {/* PIX */}
                  <AnimatePresence mode="wait">
                    {payMethod === 'pix' && (
                      <motion.div key="pix" variants={fadeUp} initial="hidden" animate="show">
                        <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-6 text-center">
                          {/* QR Code mock */}
                          <div className="w-40 h-40 mx-auto mb-5 bg-white rounded-xl flex items-center justify-center p-3">
                            <svg viewBox="0 0 100 100" className="w-full h-full">
                              {/* QR code pattern mock */}
                              <rect x="5" y="5" width="35" height="35" fill="none" stroke="black" strokeWidth="4"/>
                              <rect x="12" y="12" width="21" height="21" fill="black"/>
                              <rect x="60" y="5" width="35" height="35" fill="none" stroke="black" strokeWidth="4"/>
                              <rect x="67" y="12" width="21" height="21" fill="black"/>
                              <rect x="5" y="60" width="35" height="35" fill="none" stroke="black" strokeWidth="4"/>
                              <rect x="12" y="67" width="21" height="21" fill="black"/>
                              {/* Data cells */}
                              <rect x="50" y="50" width="7" height="7" fill="black"/>
                              <rect x="60" y="50" width="7" height="7" fill="black"/>
                              <rect x="70" y="50" width="7" height="7" fill="black"/>
                              <rect x="80" y="50" width="7" height="7" fill="black"/>
                              <rect x="50" y="60" width="7" height="7" fill="black"/>
                              <rect x="70" y="60" width="7" height="7" fill="black"/>
                              <rect x="50" y="70" width="7" height="7" fill="black"/>
                              <rect x="60" y="70" width="7" height="7" fill="black"/>
                              <rect x="80" y="70" width="7" height="7" fill="black"/>
                              <rect x="60" y="80" width="7" height="7" fill="black"/>
                              <rect x="70" y="80" width="7" height="7" fill="black"/>
                              <rect x="80" y="80" width="7" height="7" fill="black"/>
                              <rect x="50" y="80" width="7" height="7" fill="black"/>
                            </svg>
                          </div>
                          <p className="text-white/50 text-xs mb-3">Ou copie a chave Pix:</p>
                          <div className="flex items-center gap-2 bg-white/[0.06] border border-white/[0.1] rounded-xl px-4 py-3 max-w-xs mx-auto">
                            <span className="text-white/60 text-sm font-mono flex-1 truncate">{pixKey}</span>
                            <button
                              onClick={() => navigator.clipboard?.writeText(pixKey)}
                              className="text-white/40 hover:text-white transition-colors shrink-0">
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>
                            </button>
                          </div>
                          <p className="text-green-400 text-xs mt-4 font-medium">✓ Aprovação instantânea</p>
                        </div>
                      </motion.div>
                    )}

                    {/* CARTÃO */}
                    {payMethod === 'cartao' && (
                      <motion.div key="cartao" variants={fadeUp} initial="hidden" animate="show" className="space-y-4">
                        <Input label="Número do cartão" placeholder="0000 0000 0000 0000" value={cardNum} onChange={e => setCardNum(formatCard(e.target.value))} maxLength={19} />
                        <Input label="Nome no cartão" placeholder="JOÃO DA SILVA" value={cardName} onChange={e => setCardName(e.target.value.toUpperCase())} />
                        <div className="grid grid-cols-2 gap-4">
                          <Input label="Validade" placeholder="MM/AA" value={cardExpiry} onChange={e => setCardExpiry(formatExpiry(e.target.value))} maxLength={5} />
                          <Input label="CVV" placeholder="123" value={cardCVV} onChange={e => setCardCVV(e.target.value.replace(/\D/g, '').slice(0, 4))} maxLength={4} />
                        </div>
                        <div>
                          <label className="block text-white/50 text-xs font-medium mb-1.5 tracking-wide">Parcelas</label>
                          <select value={parcelas} onChange={e => setParcelas(e.target.value)} className="field w-full text-sm bg-[#111]">
                            {[1,2,3,4,5,6,8,10,12].map(n => {
                              const valor = totalFinal / n
                              return (
                                <option key={n} value={n}>
                                  {n}x de R$ {valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                  {n === 1 ? ' (sem juros)' : n <= 3 ? ' (sem juros)' : ''}
                                </option>
                              )
                            })}
                          </select>
                        </div>
                        {/* Card logos */}
                        <div className="flex items-center gap-2 pt-1">
                          <span className="text-white/20 text-xs">Aceitamos:</span>
                          {['VISA', 'MASTER', 'ELO', 'AMEX'].map(b => (
                            <span key={b} className="text-[10px] font-bold text-white/30 border border-white/[0.1] rounded px-2 py-0.5">{b}</span>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* BOLETO */}
                    {payMethod === 'boleto' && (
                      <motion.div key="boleto" variants={fadeUp} initial="hidden" animate="show">
                        <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-6">
                          <div className="flex items-start gap-4 mb-5">
                            <div className="w-10 h-10 rounded-full bg-white/[0.06] flex items-center justify-center shrink-0">
                              <svg className="w-5 h-5 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                            </div>
                            <div>
                              <p className="text-white font-semibold text-sm mb-1">Boleto Bancário</p>
                              <p className="text-white/40 text-xs leading-relaxed">O boleto será gerado após a confirmação do pedido. Prazo de vencimento: <strong className="text-white/60">3 dias úteis</strong>.</p>
                            </div>
                          </div>
                          <div className="space-y-2 text-xs text-white/30">
                            <div className="flex items-center gap-2">
                              <svg className="w-3.5 h-3.5 text-yellow-400/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
                              Aprovação em até 2 dias úteis após o pagamento
                            </div>
                            <div className="flex items-center gap-2">
                              <svg className="w-3.5 h-3.5 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>
                              Pode ser pago em qualquer banco ou lotérica
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation buttons */}
            <div className="flex gap-3 mt-8">
              {step > 0 && (
                <button onClick={() => setStep(s => s - 1)}
                  className="btn-secondary px-8 py-3.5 text-sm">
                  ← Voltar
                </button>
              )}
              {step < 2 ? (
                <button
                  onClick={() => setStep(s => s + 1)}
                  disabled={!canNext[step]}
                  className={`btn-primary flex-1 justify-center py-4 text-sm transition-all ${!canNext[step] ? 'opacity-30 cursor-not-allowed' : ''}`}>
                  Continuar →
                </button>
              ) : (
                <button
                  onClick={handleFinish}
                  disabled={!canNext[2] || loading}
                  className={`btn-primary flex-1 justify-center py-4 text-sm transition-all ${(!canNext[2] || loading) ? 'opacity-50 cursor-not-allowed' : ''}`}>
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                      Processando...
                    </span>
                  ) : 'Confirmar Pedido ✓'}
                </button>
              )}
            </div>

            {/* Security badges */}
            <div className="flex items-center justify-center gap-6 mt-8 pt-6 border-t border-white/[0.06]">
              {[
                ['🔒', 'SSL Seguro'],
                ['✓', 'Dados Protegidos'],
                ['🚚', 'Entrega Garantida'],
              ].map(([icon, text]) => (
                <div key={text} className="flex items-center gap-1.5 text-white/20 text-xs">
                  <span>{icon}</span><span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Order Summary */}
          <div className="lg:sticky lg:top-24 self-start">
            <div className="bg-[#0d0d0d] border border-white/[0.08] rounded-2xl p-6">
              <h3 className="text-white font-bold text-sm mb-5">Resumo do pedido</h3>

              {/* Items */}
              {items.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-white/30 text-sm">Carrinho vazio</p>
                  <Link href="/" className="text-white/50 text-xs underline mt-2 inline-block">Voltar à loja</Link>
                </div>
              ) : (
                <div className="space-y-4 mb-6">
                  {items.map(item => (
                    <div key={`${item.id}-${item.size}`} className="flex gap-3">
                      <div className="w-16 h-16 rounded-xl bg-white/[0.04] border border-white/[0.06] flex-shrink-0 overflow-hidden">
                        {item.image && !item.image.startsWith('null') ? (
                          <Image src={item.image} alt={item.name} width={64} height={64} className="w-full h-full object-contain p-1.5" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-white/10 font-black text-xl">{item.name?.[0]}</div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm font-semibold leading-tight truncate">{item.name}</p>
                        <p className="text-white/30 text-xs mt-0.5">Tam: {item.size} · Qtd: {item.qty}</p>
                        <p className="text-white font-bold text-sm mt-1">R$ {(item.price * item.qty).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Coupon */}
              <div className="flex gap-2 mb-6">
                <input placeholder="Cupom de desconto" className="field flex-1 text-xs py-2.5" />
                <button className="btn-secondary text-xs px-4 py-2.5 shrink-0">Aplicar</button>
              </div>

              {/* Totals */}
              <div className="space-y-2.5 pt-4 border-t border-white/[0.07]">
                <div className="flex justify-between text-sm text-white/40">
                  <span>Subtotal</span>
                  <span>R$ {total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between text-sm text-white/40">
                  <span>Frete</span>
                  <span className={frete === 0 ? 'text-green-400' : ''}>
                    {frete === 0 ? 'Grátis' : `R$ ${frete.toFixed(2).replace('.', ',')}`}
                  </span>
                </div>
                <div className="flex justify-between text-white font-black text-lg pt-2 border-t border-white/[0.07]">
                  <span>Total</span>
                  <span>R$ {totalFinal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                </div>
                {payMethod === 'cartao' && (
                  <p className="text-white/25 text-xs">
                    ou {parcelas}x de R$ {(totalFinal / parseInt(parcelas)).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
