'use client';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function GallerySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const images = [
    { src: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80', title: 'Wood-Fired Pizza' },
    { src: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80', title: 'Margherita Classic' },
    { src: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80', title: 'Fresh Pasta' },
    { src: 'https://images.unsplash.com/photo-1595295333158-4742f28fbd85?w=800&q=80', title: 'Italian Cuisine' },
    { src: 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=800&q=80', title: 'Spaghetti' },
    { src: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=800&q=80', title: 'Tiramisu' },
    { src: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80', title: 'Burrata' },
    { src: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80', title: 'Authentic Italian' },
  ];

  return (
    <section id="gallery" className="py-32 bg-olive-dark relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(45deg, #d4a574 25%, transparent 25%), 
                           linear-gradient(-45deg, #d4a574 25%, transparent 25%), 
                           linear-gradient(45deg, transparent 75%, #d4a574 75%), 
                           linear-gradient(-45deg, transparent 75%, #d4a574 75%)`,
          backgroundSize: '20px 20px',
          backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px'
        }}></div>
      </div>

      <div className="container mx-auto px-6 lg:px-16 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="font-sans text-sm uppercase tracking-widest text-accent font-semibold">
            Gallery
          </span>
          <h2 className="font-display text-5xl lg:text-6xl font-bold text-beige-light mt-4 mb-6">
            Visual Feast
          </h2>
          <div className="divider-line !bg-gradient-to-r !from-accent !to-beige-light"></div>
          <p className="font-sans text-lg text-beige-light/80 max-w-2xl mx-auto mt-6">
            A glimpse into our culinary creations and vibrant atmosphere
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.1 * index, duration: 0.5 }}
              className="img-hover-zoom relative overflow-hidden group cursor-pointer"
              style={{ height: index % 3 === 0 ? '400px' : '300px' }}
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-olive-dark/90 via-olive-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                <h3 className="font-display text-2xl font-bold text-beige-light transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  {image.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <button className="btn-outline">
            View More
          </button>
        </motion.div>
      </div>
    </section>
  );
}