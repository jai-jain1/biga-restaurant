'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiMenu, FiX, FiInstagram } from 'react-icons/fi';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['About', 'Menu', 'Gallery', 'Contact'];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-beige-light/95 backdrop-blur-md shadow-lg py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 lg:px-16">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#"
            className="relative"
            whileHover={{ scale: 1.05 }}
          >
            <h1 className={`font-display text-4xl lg:text-5xl font-bold tracking-tight transition-colors ${
              scrolled ? 'text-olive-dark' : 'text-beige-light'
            }`}>
              BIGA
            </h1>
            <div className={`absolute -bottom-1 left-0 right-0 h-0.5 ${
              scrolled ? 'bg-olive-dark' : 'bg-beige-light'
            }`}></div>
          </motion.a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-12">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`font-sans font-medium tracking-wider uppercase text-sm transition-colors relative group ${
                  scrolled ? 'text-olive-dark hover:text-accent' : 'text-beige-light hover:text-accent'
                }`}
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </nav>

          {/* Right Section */}
          <div className="hidden lg:flex items-center space-x-6">
            <a
              href="https://instagram.com"
              target="_blank"
              className={`transition-colors ${
                scrolled ? 'text-olive-dark hover:text-accent' : 'text-beige-light hover:text-accent'
              }`}
            >
              <FiInstagram className="w-6 h-6" />
            </a>
            <button className={scrolled ? 'btn-primary' : 'btn-outline'}>
              Reserve
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden transition-colors ${
              scrolled ? 'text-olive-dark' : 'text-beige-light'
            }`}
          >
            {mobileMenuOpen ? <FiX className="w-7 h-7" /> : <FiMenu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="lg:hidden bg-beige-light border-t border-olive/20"
        >
          <div className="container mx-auto px-6 py-6 space-y-4">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block font-sans font-medium text-xl text-olive-dark hover:text-accent transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}