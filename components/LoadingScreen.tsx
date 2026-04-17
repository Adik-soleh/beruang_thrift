"use client"
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const letters = ['B', 'E', 'R', 'U', 'A', 'N', 'G']

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 2800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-espresso flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="w-12 h-px bg-rust origin-center mb-8"
          />

          {/* BERUANG letters */}
          <div className="flex overflow-hidden">
            {letters.map((letter, i) => (
              <motion.span
                key={i}
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.2 + i * 0.065,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="font-display font-black text-cream uppercase leading-none"
                style={{ fontSize: 'clamp(3.2rem, 13vw, 8.5rem)' }}
              >
                {letter}
              </motion.span>
            ))}
          </div>

          {/* THRIFT subtitle */}
          <motion.span
            initial={{ opacity: 0, letterSpacing: '0.05em' }}
            animate={{ opacity: 1, letterSpacing: '0.55em' }}
            transition={{ duration: 1.1, delay: 0.75, ease: 'easeOut' }}
            className="font-display font-semibold text-rust uppercase text-xs sm:text-sm mt-3 pr-[0.55em]"
          >
            THRIFT
          </motion.span>

          {/* Progress bar */}
          <div className="absolute bottom-10 w-28 h-px bg-cream/10">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 2.1, delay: 0.3, ease: 'linear' }}
              className="h-full bg-rust/70 origin-left"
            />
          </div>

          {/* Corner deco */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="absolute bottom-9 right-8 font-display text-cream/10 text-xs uppercase tracking-widest"
          >
            Jakarta
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
