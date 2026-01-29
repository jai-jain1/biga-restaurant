'use client';
import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden wavy-bg">
      {/* Floating blobs */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-olive-300 opacity-30 blob"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-neon-orange opacity-20 blob"></div>
      <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-beige opacity-40 blob"></div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <motion.h1
            className="font-funky text-8xl md:text-9xl lg:text-[12rem] font-bold text-dark-olive mb-6 leading-none"
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
          >
            BIGA
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-display text-2xl md:text-4xl text-olive-800 mb-4 tracking-wide"
          >
            Italian Food. Unreal Vibes.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="font-body text-lg md:text-xl text-olive-700 mb-12 max-w-2xl mx-auto"
          >
            Wood-fired pizzas 🍕 | Fresh pasta 🍝 | Kalyan's coolest Italian spot
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <motion.button
              whileHover={{ scale: 1.1, rotate: -3 }}
              whileTap={{ scale: 0.95 }}
              className="btn-vibey text-xl px-12 py-5"
            >
              VIEW MENU
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 3 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary text-xl px-12 py-5"
            >
              BOOK TABLE
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-16"
          >
            <div className="inline-block bg-olive-800 text-cream px-8 py-4 transform -rotate-3 font-funky text-2xl shadow-2xl">
              26% OFF FIRST VISIT! 🎉
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-4 border-dark-olive rounded-full flex items-start justify-center p-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1.5 h-1.5 bg-dark-olive rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}