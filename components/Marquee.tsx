const items = [
  'BERUANG THRIFT',
  'PRE-LOVED',
  'ITEM PILIHAN',
  'DROP JAKARTA',
  'BUDAYA THRIFT',
  'TEMUKAN GAYAMU',
  'BERUANG THRIFT',
  'PRE-LOVED',
  'ITEM PILIHAN',
  'DROP JAKARTA',
  'BUDAYA THRIFT',
  'TEMUKAN GAYAMU',
]

export default function Marquee() {
  return (
    <div className="bg-forest py-4 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {items.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-5 font-display font-black text-sm uppercase tracking-widest text-cream mx-5"
          >
            {item}
            <span className="text-rust text-base leading-none">•</span>
          </span>
        ))}
      </div>
    </div>
  )
}
