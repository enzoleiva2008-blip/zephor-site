import { useEffect, useRef } from 'react'

const posts = [
  { id: 1, likes: '2.4K', label: 'Shadow Collection 🖤', large: true },
  { id: 2, likes: '1.8K', label: 'Oversized culture.' },
  { id: 3, likes: '3.1K', label: 'Beyond ordinary.' },
  { id: 4, likes: '987',  label: 'Heavy Hoodie — White' },
  { id: 5, likes: '2.2K', label: 'EST. 2025' },
  { id: 6, likes: '4.5K', label: 'Drop 001 — Limited', large: false },
]

/* Distinct dark graphic per post */
const PostBg = ({ id }) => {
  const patterns = {
    1: <div className="insta-bg w-full h-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#0f0f0f,#1a1a1a)' }}>
         <span className="font-black text-white/[0.06] select-none" style={{ fontSize: 96, letterSpacing: '-2px' }}>Z</span>
       </div>,
    2: <div className="insta-bg w-full h-full" style={{ background: '#111', backgroundImage: 'repeating-linear-gradient(45deg,rgba(255,255,255,0.025) 0,rgba(255,255,255,0.025) 1px,transparent 0,transparent 50%)', backgroundSize: '24px 24px' }}>
         <div className="absolute inset-0 flex items-center justify-center">
           <span className="text-white/[0.07] font-black tracking-[0.5em] text-lg">ZEPHOR</span>
         </div>
       </div>,
    3: <div className="insta-bg w-full h-full flex items-center justify-center" style={{ background: '#0e0e0e' }}>
         <div className="w-24 h-24 rounded-full border border-white/08 flex items-center justify-center">
           <div className="w-12 h-12 rounded-full border border-white/08 flex items-center justify-center">
             <span className="text-white/10 font-bold text-xs tracking-widest">ZPH</span>
           </div>
         </div>
       </div>,
    4: <div className="insta-bg w-full h-full flex flex-col items-center justify-center gap-4" style={{ background: '#121212' }}>
         {[...Array(5)].map((_,i) => <div key={i} className="w-3/4 h-px bg-white/[0.06]" />)}
         <div className="absolute inset-0 flex items-center justify-center">
           <span className="text-white/[0.05] font-black tracking-[0.4em] text-xl">BEYOND</span>
         </div>
       </div>,
    5: <div className="insta-bg w-full h-full flex items-end p-5" style={{ background: 'linear-gradient(to top right,#0a0a0a,#171717)' }}>
         <span className="text-white/[0.07] font-black text-5xl leading-none select-none">001</span>
       </div>,
    6: <div className="insta-bg w-full h-full" style={{ background: '#0d0d0d', backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.03) 1px,transparent 1px)', backgroundSize: '32px 32px' }}>
         <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
           <span className="text-white/[0.06] font-black tracking-[0.6em] text-base">ZEPHOR</span>
           <div className="w-8 h-px bg-white/10" />
           <span className="text-white/[0.04] tracking-[0.4em] text-[10px]">BEYOND ORDINARY</span>
         </div>
       </div>,
  }
  return <div className="relative w-full h-full overflow-hidden">{patterns[id]}</div>
}

function PostCard({ post, index }) {
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setTimeout(() => { ref.current?.classList.remove('anim-hidden'); ref.current?.classList.add('animate-fadeInUp') }, index * 70)
        obs.disconnect()
      }
    }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [index])

  return (
    <div ref={ref} className={`anim-hidden insta-item ${post.large ? 'row-span-2' : ''}`}>
      <div className={`relative ${post.large ? 'h-full min-h-[300px]' : 'aspect-square'} overflow-hidden rounded-xl`}>
        <PostBg id={post.id} />
        <div className="insta-overlay rounded-xl">
          <div className="flex items-center gap-1.5 text-white font-semibold text-sm">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
            {post.likes}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Instagram() {
  const headerRef = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        headerRef.current?.querySelectorAll('.anim-hidden').forEach((el, i) => {
          setTimeout(() => { el.classList.remove('anim-hidden'); el.classList.add('animate-fadeInUp') }, i * 120)
        })
        obs.disconnect()
      }
    }, { threshold: 0.1 })
    if (headerRef.current) obs.observe(headerRef.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section className="py-24 px-6 bg-[#080808]">
      <div className="max-w-6xl mx-auto">

        <div ref={headerRef} className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="anim-hidden section-label mb-3">Instagram</p>
            <h2 className="anim-hidden text-white font-black text-4xl md:text-5xl tracking-tight">@zephor.__</h2>
          </div>
          <a href="https://instagram.com/zephor.__" target="_blank" rel="noopener noreferrer"
            className="anim-hidden btn-outline text-sm px-6 py-3 self-start">
            Seguir
          </a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-3 grid-rows-2 gap-2 md:gap-3" style={{ height: '520px' }}>
          <div className="row-span-2 col-span-1">
            <PostCard post={posts[0]} index={0} />
          </div>
          {posts.slice(1, 3).map((p, i) => (
            <div key={p.id} className="col-span-1">
              <PostCard post={p} index={i + 1} />
            </div>
          ))}
          {posts.slice(3, 6).map((p, i) => (
            <div key={p.id} className="col-span-1">
              <PostCard post={p} index={i + 3} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
