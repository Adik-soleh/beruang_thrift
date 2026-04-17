"use client"
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="min-h-screen bg-cream relative overflow-hidden flex flex-col justify-center">
      {/* Background decorations */}
      <div className="absolute right-[-8%] top-1/2 -translate-y-1/2 w-[280px] h-[280px] sm:w-[520px] sm:h-[520px] rounded-full border-[30px] sm:border-[50px] border-rust/10 pointer-events-none" />
      <div className="absolute right-[8%] top-[55%] -translate-y-1/2 w-[160px] h-[160px] sm:w-[280px] sm:h-[280px] rounded-full bg-forest/5 pointer-events-none" />
      <div className="absolute left-[-5%] bottom-[10%] w-[120px] h-[120px] sm:w-[200px] sm:h-[200px] rounded-full border-[20px] sm:border-[30px] border-espresso/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full pt-28 pb-16 relative z-10">
        {/* Tag */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="w-8 h-px bg-rust" />
          <span className="text-rust uppercase tracking-[0.3em] text-xs font-semibold font-body">
            Thrift Terbaik Jakarta
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="font-display font-black text-espresso uppercase leading-[0.88] tracking-tight"
          style={{ fontSize: 'clamp(2.2rem, 9vw, 9rem)' }}
        >
          Pre-<span className="text-rust">loved.</span>
          <br />
          Berani.
          <br />
          <span className="text-stroke">Milikmu.</span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 text-espresso/60 text-lg max-w-md leading-relaxed font-body"
        >
          Pilihan thrift yang beda dari yang lain. Setiap item unik —
          temukan milikmu sebelum orang lain lebih dulu.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <a
            href="#new-arrivals"
            className="bg-rust text-cream px-8 py-4 font-display font-semibold uppercase tracking-widest text-sm hover:bg-espresso transition-colors duration-300"
          >
            Belanja Sekarang
          </a>
          <a
            href="#collections"
            className="border-2 border-espresso text-espresso px-8 py-4 font-display font-semibold uppercase tracking-widest text-sm hover:bg-espresso hover:text-cream transition-colors duration-300"
          >
            Lihat Koleksi
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-12 md:mt-20 flex flex-wrap gap-8 sm:gap-10"
        >
          {[
            { num: '500+', label: 'Item Terjual' },
            { num: '200+', label: 'Pelanggan Puas' },
            { num: '100%', label: 'Dijamin Asli' },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span className="font-display font-black text-4xl text-rust leading-none">
                {stat.num}
              </span>
              <span className="text-espresso/40 text-xs mt-2 uppercase tracking-[0.2em] font-body">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-espresso/30 text-xs uppercase tracking-widest font-body">Gulir</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-8 bg-espresso/20"
        />
      </motion.div>
    </section>
  )
}
