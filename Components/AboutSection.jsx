'use client';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-32 bg-beige-light">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Images */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="img-hover-zoom h-72 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80"
                    alt="Pizza"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="img-hover-zoom h-64 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&q=80"
                    alt="Pasta"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="img-hover-zoom h-64 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1595295333158-4742f28fbd85?w=600&q=80"
                    alt="Interior"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="img-hover-zoom h-72 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=600&q=80"
                    alt="Food"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="font-sans text-sm uppercase tracking-widest text-accent font-semibold">
              About Us
            </span>
            <h2 className="font-display text-5xl lg:text-6xl font-bold text-olive-dark mt-4 mb-6 leading-tight">
              Where Tradition Meets Passion
            </h2>
            <div className="divider-line !ml-0"></div>

            <p className="font-sans text-lg text-olive leading-relaxed mb-6">
              BIGA is Kalyan's authentic Italian destination, where every dish tells a story of craftsmanship and tradition. Our wood-fired pizzas and handmade pasta are created with the finest ingredients and decades of Italian cooking heritage.
            </p>

            <p className="font-sans text-base text-olive/80 leading-relaxed mb-8">
              We're not about fast food – we're about real food, real flavors, and creating memorable dining experiences in a vibrant, modern setting that honors Italian authenticity.
            </p>

            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="font-display text-4xl font-bold text-accent mb-2">100%</div>
                <div className="font-sans text-sm text-olive uppercase tracking-wide">Authentic</div>
              </div>
              <div className="text-center">
                <div className="font-display text-4xl font-bold text-accent mb-2">Fresh</div>
                <div className="font-sans text-sm text-olive uppercase tracking-wide">Daily</div>
              </div>
              <div className="text-center">
                <div className="font-display text-4xl font-bold text-accent mb-2">Local</div>
                <div className="font-sans text-sm text-olive uppercase tracking-wide">Favorite</div>
              </div>
            </div>

            <button className="btn-primary">
              Our Story
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}