'use client';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiMapPin, FiPhone, FiMail, FiClock, FiInstagram } from 'react-icons/fi';

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="contact" className="py-32 bg-beige-light">
      <div className="container mx-auto px-6 lg:px-16">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="font-sans text-sm uppercase tracking-widest text-accent font-semibold">
            Visit Us
          </span>
          <h2 className="font-display text-5xl lg:text-6xl font-bold text-olive-dark mt-4 mb-6">
            Experience BIGA
          </h2>
          <div className="divider-line"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="space-y-8"
          >
            <div className="flex items-start space-x-6 p-8 bg-white border-l-4 border-accent hover:shadow-xl transition-shadow duration-300">
              <div className="bg-olive-dark p-4 mt-1">
                <FiMapPin className="w-6 h-6 text-beige-light" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-olive-dark mb-2">Location</h3>
                <p className="font-sans text-olive leading-relaxed">
                  BIGA Italian Restaurant<br />
                  Kalyan, Maharashtra<br />
                  India
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-6 p-8 bg-white border-l-4 border-accent hover:shadow-xl transition-shadow duration-300">
              <div className="bg-olive-dark p-4 mt-1">
                <FiClock className="w-6 h-6 text-beige-light" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-olive-dark mb-2">Hours</h3>
                <p className="font-sans text-olive leading-relaxed">
                  Monday - Sunday<br />
                  2:00 PM - 11:00 PM
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-6 p-8 bg-white border-l-4 border-accent hover:shadow-xl transition-shadow duration-300">
              <div className="bg-olive-dark p-4 mt-1">
                <FiPhone className="w-6 h-6 text-beige-light" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-olive-dark mb-2">Contact</h3>
                <p className="font-sans text-olive leading-relaxed">
                  +91 98765 43210<br />
                  hello@bigarestaurant.com
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-6 p-8 bg-accent hover:bg-accent/90 transition-colors duration-300">
              <div className="bg-white p-4 mt-1">
                <FiInstagram className="w-6 h-6 text-olive-dark" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-white mb-2">Follow Us</h3>
                <p className="font-sans text-white/90 leading-relaxed">
                  @biga.kalyan<br />
                  Tag us in your food pics!
                </p>
              </div>
            </div>

            <div className="bg-olive-dark p-8 text-center">
              <p className="font-display text-3xl font-bold text-beige-light mb-3">
                26% OFF
              </p>
              <p className="font-sans text-lg text-beige-light/80">
                First-time visitors - just show this!
              </p>
            </div>
          </motion.div>

          {/* Right - Reservation Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.5 }}
            className="bg-white p-12 border-t-4 border-accent"
          >
            <h3 className="font-display text-3xl font-bold text-olive-dark mb-8">
              Reserve a Table
            </h3>

            <form className="space-y-6">
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-6 py-4 bg-beige-light border-b-2 border-olive/20 focus:border-accent outline-none transition-colors font-sans"
                />
              </div>

              <div>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-6 py-4 bg-beige-light border-b-2 border-olive/20 focus:border-accent outline-none transition-colors font-sans"
                />
              </div>

              <div>
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full px-6 py-4 bg-beige-light border-b-2 border-olive/20 focus:border-accent outline-none transition-colors font-sans"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <input
                  type="date"
                  className="w-full px-6 py-4 bg-beige-light border-b-2 border-olive/20 focus:border-accent outline-none transition-colors font-sans"
                />
                <input
                  type="time"
                  className="w-full px-6 py-4 bg-beige-light border-b-2 border-olive/20 focus:border-accent outline-none transition-colors font-sans"
                />
              </div>

              <div>
                <select className="w-full px-6 py-4 bg-beige-light border-b-2 border-olive/20 focus:border-accent outline-none transition-colors font-sans">
                  <option>Number of Guests</option>
                  <option>1-2 People</option>
                  <option>3-4 People</option>
                  <option>5-6 People</option>
                  <option>7+ People</option>
                </select>
              </div>

              <div>
                <textarea
                  rows="4"
                  placeholder="Special Requests (Optional)"
                  className="w-full px-6 py-4 bg-beige-light border-b-2 border-olive/20 focus:border-accent outline-none transition-colors font-sans resize-none"
                ></textarea>
              </div>

              <button type="submit" className="btn-primary w-full py-5 text-base">
                Confirm Reservation
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}