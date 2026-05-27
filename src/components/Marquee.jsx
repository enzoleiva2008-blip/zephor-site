const items = [
  'BEYOND ORDINARY', '·', 'DROP 001', '·', 'LIMITED EDITION', '·',
  'EST. 2025', '·', 'STREETWEAR PREMIUM', '·', 'ZEPHOR', '·',
  'BEYOND ORDINARY', '·', 'DROP 001', '·', 'LIMITED EDITION', '·',
  'EST. 2025', '·', 'STREETWEAR PREMIUM', '·', 'ZEPHOR', '·',
]

export default function Marquee() {
  return (
    <div className="border-y border-white/[0.07] py-3.5 overflow-hidden bg-black/50">
      <div className="flex gap-10 animate-marquee whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <span key={i}
            className={`text-xs font-medium tracking-[0.2em] ${
              item === '·' ? 'text-white/15' : 'text-white/25'
            }`}>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
