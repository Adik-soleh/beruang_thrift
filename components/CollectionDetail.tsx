"use client"
import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import Link from 'next/link'
import type { Collection } from '@/data/collections'
import type { Product } from '@/data/products'

const conditionStyle: Record<string, string> = {
  Excellent: 'bg-forest text-cream',
  'Very Good': 'bg-rust text-cream',
  Good: 'bg-espresso/80 text-cream',
}

const filters = ['Semua', 'Excellent', 'Very Good', 'Good']

function formatPrice(price: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(price)
}

interface Props {
  collection: Collection
  products: Product[]
}

export default function CollectionDetail({ collection, products }: Props) {
  const [activeFilter, setActiveFilter] = useState('Semua')

  const filtered =
    activeFilter === 'Semua'
      ? products
      : products.filter((p) => p.condition === activeFilter)

  return (
    <>
      {/* Hero */}
      <section
        className="min-h-[55vh] flex flex-col justify-end pb-10 sm:pb-12 pt-24 sm:pt-32 px-6 lg:px-12 relative overflow-hidden"
        style={{ backgroundColor: collection.heroBg }}
      >
        {/* Decorative bg number */}
        <span className="absolute right-4 top-1/2 -translate-y-1/2 font-display font-black text-[20vw] text-white/5 leading-none select-none pointer-events-none uppercase">
          {collection.title}
        </span>

        <div className="max-w-7xl mx-auto w-full relative z-10">
          <Link
            href="/#collections"
            className="inline-flex items-center gap-2 text-white/40 hover:text-white/80 font-body text-xs uppercase tracking-widest transition-colors duration-200 mb-10"
          >
            ← Kembali
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-white/40 uppercase tracking-[0.3em] text-xs font-semibold font-body mb-4">
              Koleksi
            </p>
            <h1
              className="font-display font-black text-cream uppercase leading-none mb-6"
              style={{ fontSize: 'clamp(1.8rem, 8vw, 8rem)' }}
            >
              {collection.title}
            </h1>
            <p className="text-white/60 font-body text-base sm:text-lg max-w-xl leading-relaxed">
              {collection.heroDescription}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <div className="w-8 h-px bg-white/30" />
              <span className="text-white/40 font-body text-xs uppercase tracking-widest">
                {products.length} item tersedia
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Products */}
      <section className="bg-cream py-16 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Filter bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-12"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-espresso/40 font-body text-xs uppercase tracking-widest">
                Filter
              </span>
              <span className="text-espresso/30 font-body text-xs">
                {filtered.length} item
              </span>
            </div>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-3 sm:px-4 py-2 font-display font-semibold text-xs uppercase tracking-widest transition-colors duration-200 ${
                    activeFilter === f
                      ? 'bg-espresso text-cream'
                      : 'border border-espresso/20 text-espresso/50 hover:border-espresso/60 hover:text-espresso'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="py-24 text-center">
              <p className="text-espresso/30 font-display font-black text-2xl uppercase">
                Tidak ada item
              </p>
              <p className="text-espresso/20 font-body text-sm mt-2">
                Coba filter lain
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {filtered.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  className="group cursor-pointer"
                >
                  <div className="aspect-[3/4] w-full relative overflow-hidden bg-espresso/10">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    {product.isNew && (
                      <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10">
                        <span className="bg-rust text-cream text-[10px] sm:text-xs font-display font-semibold uppercase tracking-widest px-2 py-1 sm:px-3 sm:py-1.5">
                          Baru
                        </span>
                      </div>
                    )}
                    <div className={`absolute z-10 ${product.isNew ? 'top-3 right-3 sm:top-4 sm:right-4' : 'top-3 left-3 sm:top-4 sm:left-4'}`}>
                      <span className={`text-[10px] sm:text-xs font-body font-semibold uppercase tracking-wider px-2 py-1 sm:px-2.5 sm:py-1.5 ${conditionStyle[product.condition]}`}>
                        {product.condition}
                      </span>
                    </div>

                    <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/50 transition-all duration-300 flex items-end justify-center pb-4 sm:pb-6 opacity-0 group-hover:opacity-100 z-10">
                      <a
                        href="https://wa.me/62895360103563"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-cream text-espresso px-4 sm:px-6 py-2 sm:py-2.5 font-display font-semibold uppercase tracking-widest text-xs hover:bg-rust hover:text-cream transition-colors duration-200"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Pesan via DM
                      </a>
                    </div>
                  </div>

                  <div className="mt-3 sm:mt-4 flex justify-between items-start gap-2">
                    <div className="min-w-0">
                      <h3 className="font-display font-bold text-espresso text-sm sm:text-lg leading-tight truncate">
                        {product.name}
                      </h3>
                      <p className="text-espresso/40 text-xs font-body mt-0.5">
                        Size {product.size}
                      </p>
                    </div>
                    <span className="font-display font-black text-rust text-sm sm:text-lg leading-tight shrink-0">
                      {formatPrice(product.price)}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section
        className="py-16 sm:py-20 px-6 lg:px-12 text-center"
        style={{ backgroundColor: collection.heroBg }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-white/40 uppercase tracking-[0.3em] text-xs font-semibold font-body mb-4">
            Tidak menemukan yang kamu cari?
          </p>
          <h2 className="font-display font-black text-cream text-2xl sm:text-4xl uppercase mb-6 leading-tight">
            Tanya langsung ke kami
          </h2>
          <a
            href="https://wa.me/62895360103563"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-rust text-cream px-8 sm:px-10 py-3 sm:py-4 font-display font-semibold uppercase tracking-widest text-sm hover:bg-cream hover:text-espresso transition-colors duration-300"
          >
            Hubungi WhatsApp →
          </a>
        </motion.div>
      </section>
    </>
  )
}
