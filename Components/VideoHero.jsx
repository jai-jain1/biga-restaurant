'use client';
import { motion } from 'framer-motion';
import { FiChevronDown, FiVolume2, FiVolumeX } from 'react-icons/fi';
import { useState, useRef } from 'react';

export default function VideoHero() {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section className="relative h-screen w-full overflow-hidden bg-olive-dark">
      {/* Video Container - Full Coverage */}
      <div className="absolute inset-0 w-full h-full">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="auto"
          onLoadedData={() => setVideoLoaded(true)}
          className={`absolute transition-opacity duration-1000 ${
            videoLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%) rotate(270deg)',
            minWidth: '100vh',
            minHeight: '100vw',
            width: '100vh',
            height: '100vw',
            objectFit: 'cover'
          }}
        >
          <source src="/video/biga-hero.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Fallback Image while video loads */}
      {!videoLoaded && (
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1920&q=80')`
          }}
        ></div>
      )}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-olive-dark/60 via-olive-dark/50 to-olive-dark/70 z-[1]"></div>

      {/* Mute/Unmute Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
        onClick={toggleMute}
        className="absolute top-28 right-6 z-20 bg-beige-light/20 backdrop-blur-sm p-4 hover:bg-beige-light/30 transition-all duration-300 group"
        aria-label={isMuted ? "Unmute video" : "Mute video"}
      >
        {isMuted ? (
          <FiVolumeX className="w-6 h-6 text-beige-light group-hover:text-accent transition-colors" />
        ) : (
          <FiVolume2 className="w-6 h-6 text-accent group-hover:text-beige-light transition-colors" />
        )}
      </motion.button>

      {/* Sound Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isMuted ? 0 : 1 }}
        className="absolute top-44 right-6 z-20 bg-accent/90 px-4 py-2 text-white text-xs font-sans font-semibold tracking-wider uppercase"
      >
        Sound On
      </motion.div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="max-w-5xl"
        >
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="font-display text-7xl md:text-8xl lg:text-9xl font-bold text-beige-light mb-6 leading-none"
          >
            BIGA
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: '120px' }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="h-1 bg-accent mx-auto mb-8"
          ></motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="font-sans text-xl md:text-2xl lg:text-3xl text-beige-light/90 mb-4 tracking-wide font-light"
          >
            Authentic Italian Cuisine
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="font-sans text-base md:text-lg text-beige-light/80 mb-12 max-w-2xl mx-auto"
          >
            Wood-fired perfection meets fresh ingredients in Kalyan's hidden gem
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <a href="#menu">
              <button className="btn-outline text-base px-10 py-4">
                Explore Menu
              </button>
            </a>
            <a href="#contact">
              <button className="btn-outline text-base px-10 py-4">
                Reserve Table
              </button>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="mt-16 inline-block"
          >
            <span className="inline-block bg-accent/90 text-white px-8 py-3 font-sans font-semibold tracking-widest text-sm uppercase">
              26% Off First Visit
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 2, repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center text-beige-light/80"
      >
        <span className="font-sans text-xs uppercase tracking-widest mb-2">Scroll</span>
        <FiChevronDown className="w-6 h-6" />
      </motion.div>
    </section>
  );
}