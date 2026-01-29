'use client';
import { motion } from 'framer-motion';
import { FiInstagram, FiMapPin, FiPhone, FiClock } from 'react-icons/fi';

export default function InstagramSection() {
  return (
    <section className="py-24 bg-olive-800 relative overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-neon-orange opacity-20 blob"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-beige opacity-20 blob"></div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-funky text-6xl md:text-8xl font-bold text-cream mb-8">
              VISIT US
            </h2>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4 bg-cream/10 p-6 backdrop-blur-sm border-4 border-cream/30">
                <FiMapPin className="w-8 h-8 text-neon-orange flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-display text-xl font-bold text-cream mb-2">Location</h3>
                  <p className="font-body text-beige">
                    BIGA Italian Restaurant<br />
                    Kalyan, Maharashtra, India
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 bg-cream/10 p-6 backdrop-blur-sm border-4 border-cream/30">
                <FiClock className="w-8 h-8 text-neon-orange flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-display text-xl font-bold text-cream mb-2">Hours</h3>
                  <p className="font-body text-beige">
                    Every Day<br />
                    2:00 PM - 11:00 PM
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 bg-cream/10 p-6 backdrop-blur-sm border-4 border-cream/30">
                <FiPhone className="w-8 h-8 text-neon-orange flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-display text-xl font-bold text-cream mb-2">Phone</h3>
                  <p className="font-body text-beige">
                    +91 98765 43210
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Instagram CTA */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="inline-block mb-8"
            >
              <FiInstagram className="w-32 h-32 text-cream" />
            </motion.div>

            <h3 className="font-funky text-5xl font-bold text-cream mb-6">
              FOLLOW THE VIBE
            </h3>
            <p className="font-body text-xl text-beige mb-8">
              Tag us in your food pics for a chance to be featured! 📸
            </p>

            <motion.a
              href="https://instagram.com"
              target="_blank"
              whileHover={{ scale: 1.1, rotate: -3 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block btn-vibey text-2xl px-12 py-5"
            >
              @BIGA.KALYAN
            </motion.a>

            <div className="mt-12 bg-neon-orange text-white p-8 transform rotate-3 shadow-2xl">
              <p className="font-funky text-3xl font-bold mb-2">
                26% OFF! 🎉
              </p>
              <p className="font-body text-lg">
                On your first visit - just show this!
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}