'use client';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function VibeSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const vibes = [
    { emoji: '🍕', text: 'Wood-Fired Perfection' },
    { emoji: '🎨', text: 'Instagram Worthy' },
    { emoji: '🌿', text: 'Fresh Ingredients' },
    { emoji: '🎉', text: 'Good Vibes Only' },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-cream via-beige to-cream relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `repeating-linear-gradient(45deg, #3d4a36 0, #3d4a36 1px, transparent 0, transparent 50%)`,
          backgroundSize: '10px 10px'
        }}></div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-funky text-6xl md:text-8xl font-bold text-dark-olive mb-6">
            THE VIBE
          </h2>
          <p className="font-body text-xl md:text-2xl text-olive-700 max-w-3xl mx-auto">
            We're not just serving food – we're serving an experience. Casual dining meets Italian authenticity in Kalyan's trendiest spot.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {vibes.map((vibe, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 * index, duration: 0.6 }}
              whileHover={{ scale: 1.05, rotate: index % 2 === 0 ? 5 : -5 }}
              className="card-vibey text-center group"
            >
              <div className="text-7xl mb-4 group-hover:animate-bounce">{vibe.emoji}</div>
              <h3 className="font-display text-2xl font-bold text-dark-olive">
                {vibe.text}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}