import { useState, useEffect } from 'react'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Coleção', href: '#produtos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goto = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/[0.06]' : 'bg-transparent'
      }`}>
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

          {/* Logo */}
          <a href="#home" onClick={(e) => goto(e, '#home')}
            className="text-white font-bold text-xl tracking-[0.22em] uppercase hover:opacity-70 transition-opacity select-none">
            ZEPHOR
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a key={l.label} href={l.href} onClick={(e) => goto(e, l.href)}
                className="nav-link text-sm text-white/60 hover:text-white transition-colors font-medium tracking-wide">
                {l.label}
              </a>
            ))}
          </div>

          {/* Mobile burger */}
          <button className="md:hidden flex flex-col justify-center gap-[5px] w-8 h-8"
            onClick={() => setMenuOpen(!menuOpen)}>
            <span className={`block h-[1.5px] bg-white rounded transition-all duration-300 origin-center ${menuOpen ? 'rotate-45 translate-y-[6.5px] w-6' : 'w-6'}`} />
            <span className={`block h-[1.5px] bg-white rounded transition-all duration-300 ${menuOpen ? 'opacity-0 w-4' : 'w-4'}`} />
            <span className={`block h-[1.5px] bg-white rounded transition-all duration-300 origin-center ${menuOpen ? '-rotate-45 -translate-y-[6.5px] w-6' : 'w-6'}`} />
          </button>
        </div>
      </nav>

      {/* Mobile full-screen menu */}
      <div className={`fixed inset-0 z-40 bg-black flex flex-col items-center justify-center transition-all duration-400 ${
        menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}>
        <div className="flex flex-col items-center gap-9">
          {links.map((l) => (
            <a key={l.label} href={l.href} onClick={(e) => goto(e, l.href)}
              className="text-4xl font-bold tracking-wide text-white/80 hover:text-white transition-colors">
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </>
  )
}
