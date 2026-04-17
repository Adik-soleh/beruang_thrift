"use client"
import { motion } from 'framer-motion'
import { products } from '@/data/products'

const conditionStyle: Record<string, string> = {
  Excellent: 'bg-forest text-cream',
  'Very Good': 'bg-rust text-cream',
  Good: 'bg-espresso/80 text-cream',
}

function formatPrice(price: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(price)
}

export default function NewArrivals() {
  return (
    <section id="new-arrivals" className="bg-cream py-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6"
        >
          <div>
            <p className="text-rust uppercase tracking-[0.3em] text-xs font-semibold font-body mb-3">
              Drop Terbaru
            </p>
            <h2 className="font-display font-black text-espresso text-3xl sm:text-5xl lg:text-6xl uppercase leading-none">
              Terbaru
            </h2>
          </div>
          <a
            href="#"
            className="text-espresso/50 hover:text-espresso font-display font-semibold uppercase tracking-widest text-sm border-b border-espresso/20 pb-1 self-start md:self-auto transition-colors"
          >
            Lihat Semua →
          </a>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group cursor-pointer"
            >
              {/* Product image placeholder */}
              <div
                className="aspect-[3/4] w-full relative overflow-hidden"
                style={{ backgroundColor: product.bg }}
              >
                <div className="absolute top-4 left-4">
                  <span className="bg-cream text-espresso text-xs font-display font-semibold uppercase tracking-widest px-3 py-1.5">
                    {product.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className={`text-xs font-body font-semibold uppercase tracking-wider px-2.5 py-1.5 ${conditionStyle[product.condition]}`}>
                    {product.condition}
                  </span>
                </div>

                {/* Decorative watermark text */}
                <div className="absolute inset-0 flex items-center justify-center px-6">
                  <span className="font-display font-black text-7xl uppercase opacity-[0.12] leading-none text-center text-cream">
                    {product.category}
                  </span>
                </div>

                {/* Hover CTA */}
                <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/40 transition-all duration-300 flex items-end justify-center pb-6 opacity-0 group-hover:opacity-100">
                  <a
                    href="https://wa.me/6281234567890"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-cream text-espresso px-6 py-2.5 font-display font-semibold uppercase tracking-widest text-xs hover:bg-rust hover:text-cream transition-colors duration-200"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Pesan via DM
                  </a>
                </div>
              </div>

              {/* Product info */}
              <div className="mt-4 flex justify-between items-start gap-2">
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-espresso text-base sm:text-lg leading-tight truncate">
                    {product.name}
                  </h3>
                  <p className="text-espresso/40 text-sm font-body mt-0.5">Size {product.size}</p>
                </div>
                <span className="font-display font-black text-rust text-lg leading-tight">
                  {formatPrice(product.price)}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
