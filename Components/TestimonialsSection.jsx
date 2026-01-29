'use client';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi';

export default function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Food Blogger',
      text: 'BIGA is an absolute gem! The wood-fired pizzas are perfection, and the pasta is so authentic. The 26% discount made our first visit even more special.',
      rating: 5,
      image: 'https://i.pravatar.cc/150?img=5'
    },
    {
      name: 'Rahul Mehta',
      role: 'Local Foodie',
      text: 'Finally, authentic Italian food in Kalyan! The attention to detail in every dish is remarkable. The ambiance is perfect for a special evening.',
      rating: 5,
      image: 'https://i.pravatar.cc/150?img=12'
    },
    {
      name: 'Sneha Patel',
      role: 'Instagram Influencer',
      text: 'The most Instagram-worthy Italian restaurant in town! But beyond the aesthetics, the food is genuinely outstanding. Highly recommended!',
      rating: 5,
      image: 'https://i.pravatar.cc/150?img=9'
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="relative py-24 lg:py-32 bg-cream overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-terracotta-50/30 to-transparent"></div>
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-terracotta-500 font-sans font-semibold tracking-widest uppercase text-sm mb-4">
            Testimonials
          </span>
          <h2 className="font-display text-5xl lg:text-6xl font-bold text-charcoal mb-6">
            What Our Guests Say
          </h2>
          <div className="section-divider"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative bg-white shadow-2xl p-12 lg:p-16">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="flex justify-center mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <FiStar key={i} className="w-6 h-6 text-gold fill-gold" />
                ))}
              </div>

              <p className="font-serif text-xl lg:text-2xl text-charcoal/80 italic leading-relaxed mb-8">
                "{testimonials[currentIndex].text}"
              </p>

              <div className="flex items-center justify-center space-x-4">
                <img
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  className="w-16 h-16 rounded-full object-cover border-4 border-terracotta-500"
                />
                <div className="text-left">
                  <div className="font-sans font-bold text-charcoal text-lg">
                    {testimonials[currentIndex].name}
                  </div>
                  <div className="font-sans text-sm text-charcoal/60">
                    {testimonials[currentIndex].role}
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="flex justify-center items-center space-x-4 mt-12">
              <button
                onClick={prevTestimonial}
                className="p-3 bg-terracotta-500 text-white hover:bg-terracotta-600 transition-colors"
              >
                <FiChevronLeft className="w-6 h-6" />
              </button>
              
              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentIndex ? 'bg-terracotta-500 w-8' : 'bg-charcoal/30'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="p-3 bg-terracotta-500 text-white hover:bg-terracotta-600 transition-colors"
              >
                <FiChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}