"use client"
import { motion } from 'framer-motion'

const stats = [
  { num: '2021', label: 'Berdiri' },
  { num: '500+', label: 'Item Dikurasi' },
  { num: '200+', label: 'Pelanggan Puas' },
  { num: '4.9★', label: 'Rating Rata-rata' },
]

export default function BrandStory() {
  return (
    <section id="about" className="bg-rust py-24 px-6 lg:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: Quote */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-cream/60 uppercase tracking-[0.3em] text-xs font-semibold font-body mb-6">
              Cerita Kami
            </p>
            <blockquote className="font-display font-black text-cream text-2xl sm:text-3xl lg:text-5xl uppercase leading-[1.1]">
              &ldquo;Setiap item punya cerita. Kami hanya menemukan{' '}
              <span className="text-stroke-cream">babak baru.</span>&rdquo;
            </blockquote>
          </motion.div>

          {/* Right: Text + Stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <p className="text-cream/75 font-body text-lg leading-relaxed mb-10">
              Beruang Thrift lahir dari kecintaan terhadap fashion yang tidak merusak bumi
              — secara harfiah maupun finansial. Kami berburu, mengkurasi, dan menghadirkan
              item pre-loved terbaik dari seluruh Jakarta. Tanpa fast fashion, tanpa palsu, tanpa kompromi.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="border-t border-cream/30 pt-6">
                  <span className="font-display font-black text-3xl text-cream block">
                    {stat.num}
                  </span>
                  <span className="text-cream/50 text-xs uppercase tracking-widest font-body mt-1 block">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
