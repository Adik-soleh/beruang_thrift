"use client"
import { motion } from 'framer-motion'

const steps = [
  {
    num: '01',
    title: 'Lihat Drop-nya',
    desc: 'Cek drop terbaru kami di Instagram atau scroll situs ini. Setiap item hanya ada satu.',
  },
  {
    num: '02',
    title: 'DM atau WhatsApp',
    desc: 'Suka sesuatu? Hubungi kami via WhatsApp atau DM Instagram. Kami balas cepat.',
  },
  {
    num: '03',
    title: 'Jadi Milikmu',
    desc: 'Transfer pembayaran, konfirmasi alamat, dan item favoritmu langsung dikirim ke kamu.',
  },
]

export default function HowItWorks() {
  return (
    <section className="bg-espresso py-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-rust uppercase tracking-[0.3em] text-xs font-semibold font-body mb-3">
            Prosesnya
          </p>
          <h2 className="font-display font-black text-cream text-3xl sm:text-5xl lg:text-6xl uppercase leading-none">
            Cara Kerja
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 md:divide-x md:divide-cream/10">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="border-t border-cream/20 pt-8 pb-8 md:px-10 first:pl-0 last:pr-0"
            >
              <span className="font-display font-black text-7xl text-rust/25 leading-none block mb-6">
                {step.num}
              </span>
              <h3 className="font-display font-black text-cream text-2xl uppercase leading-tight mb-4">
                {step.title}
              </h3>
              <p className="text-cream/50 font-body text-sm leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-16 flex justify-center"
        >
          <a
            href="https://wa.me/62895360103563"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-rust text-cream px-10 py-4 font-display font-semibold uppercase tracking-widest text-sm hover:bg-cream hover:text-espresso transition-colors duration-300"
          >
            Mulai Belanja →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
