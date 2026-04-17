"use client"
import { motion } from 'framer-motion'
import Link from 'next/link'

const collections = [
  {
    id: 1,
    slug: 'streetwear',
    title: 'Streetwear',
    subtitle: 'Pilihan urban untuk yang berani dan percaya diri.',
    count: '40+ item',
    bg: 'bg-espresso',
    text: 'text-cream',
    accent: 'text-rust',
  },
  {
    id: 2,
    slug: 'vintage',
    title: 'Vintage',
    subtitle: 'Item timeless yang hidup kembali.',
    count: '60+ item',
    bg: 'bg-rust',
    text: 'text-cream',
    accent: 'text-cream/80',
  },
  {
    id: 3,
    slug: 'y2k-era',
    title: 'Y2K Era',
    subtitle: 'Nostalgia awal 2000-an, dihadirkan dengan tepat.',
    count: '30+ item',
    bg: 'bg-forest',
    text: 'text-cream',
    accent: 'text-cream/80',
  },
]

export default function Collections() {
  return (
    <section id="collections" className="bg-cream py-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="text-rust uppercase tracking-[0.3em] text-xs font-semibold font-body mb-3">
            Yang Kami Jual
          </p>
          <h2 className="font-display font-black text-espresso text-3xl sm:text-5xl lg:text-6xl uppercase leading-none">
            Koleksi
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {collections.map((col, i) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
            >
            <Link
              href={`/koleksi/${col.slug}`}
              className={`${col.bg} ${col.text} p-6 sm:p-8 lg:p-10 cursor-pointer group relative overflow-hidden block`}
            >
              {/* Decorative background number */}
              <span className="absolute top-4 right-6 font-display font-black text-[7rem] opacity-10 leading-none select-none">
                0{col.id}
              </span>

              <div className="relative z-10 flex flex-col min-h-[200px] sm:min-h-[240px] justify-between">
                <div>
                  <span className={`${col.accent} text-xs uppercase tracking-widest font-body font-semibold`}>
                    {col.count}
                  </span>
                  <h3 className="font-display font-black text-2xl sm:text-3xl md:text-4xl uppercase mt-2 leading-none">
                    {col.title}
                  </h3>
                  <p className="mt-3 text-sm opacity-60 font-body leading-relaxed max-w-[180px] sm:max-w-[200px]">
                    {col.subtitle}
                  </p>
                </div>

                <div className="flex items-center gap-2 group-hover:gap-5 transition-all duration-300 mt-8">
                  <span className="text-xs uppercase tracking-widest font-display font-semibold">
                    Jelajahi
                  </span>
                  <span className="font-display text-lg leading-none">→</span>
                </div>
              </div>
            </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
