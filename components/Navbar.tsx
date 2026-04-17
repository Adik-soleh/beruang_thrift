"use client"
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const navLinks = [
  { label: 'Koleksi', href: '#collections' },
  { label: 'Terbaru', href: '#new-arrivals' },
  { label: 'Tentang', href: '#about' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-cream shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between py-5">
        {/* Logo */}
        <a href="/" className="flex flex-col leading-none">
          <span className="font-display font-black text-2xl text-espresso uppercase tracking-tight">
            Beruang
          </span>
          <span className="font-display text-xs text-rust uppercase tracking-[0.4em] -mt-0.5">
            Thrift
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-espresso/60 hover:text-espresso font-body font-medium text-sm uppercase tracking-widest transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href="https://wa.me/62895360103563"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:block bg-rust text-cream px-5 py-2.5 font-display text-xs font-semibold uppercase tracking-widest hover:bg-espresso transition-colors duration-300"
        >
          Hubungi Kami
        </a>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
        >
          <span
            className={`w-6 h-0.5 bg-espresso transition-all duration-300 origin-center ${
              menuOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-espresso transition-all duration-300 ${
              menuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-espresso transition-all duration-300 origin-center ${
              menuOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-cream border-t border-espresso/10 px-6 py-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block text-espresso font-display font-bold text-lg uppercase tracking-widest py-3 border-b border-espresso/10"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/62895360103563"
            className="block mt-6 bg-rust text-cream text-center px-5 py-3 font-display text-sm font-semibold uppercase tracking-widest"
          >
            Hubungi Kami
          </a>
        </div>
      )}
    </motion.nav>
  )
}
