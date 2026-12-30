import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ArrowRight, ChevronDown, X } from 'lucide-react';

interface HeroProps {
  onOpenBooking?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  const [isShowreelOpen, setIsShowreelOpen] = useState(false);
  const [isIframeLoaded, setIsIframeLoaded] = useState(false);
  const [mounted, setMounted] = useState(false);

  const showreelUrl = "https://www.youtube.com/embed/LjIgZi8yz1s?autoplay=1&start=17343";

  const clientList = [
    'PAN-ATLANTIC UNIVERSITY',
    'LAGOS BUSINESS SCHOOL',
    'THE ELEVATION CHURCH',
    'SCHOOL OF MEDIA & COMMUNICATION (SMC)',
    'WHITESANDS SCHOOL',
    'CITY 105.1 FM',
  ];

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleOpenShowreel = useCallback(() => {
    setIsShowreelOpen(true);
    requestAnimationFrame(() => {
      setTimeout(() => {
        setIsIframeLoaded(true);
      }, 50);
    });
  }, []);

  const handleCloseShowreel = useCallback(() => {
    setIsIframeLoaded(false);
    requestAnimationFrame(() => {
      setIsShowreelOpen(false);
    });
  }, []);

  useEffect(() => {
    document.body.style.overflow = isShowreelOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isShowreelOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleCloseShowreel();
    };
    if (isShowreelOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isShowreelOpen, handleCloseShowreel]);

  const scrollToAbout = () => {
    const section = document.getElementById('about');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-[92vh] bg-black text-white flex flex-col justify-between pt-20 overflow-hidden">
      {/* Looping Background Showreel Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="/hero-loop.mp4" type="video/mp4" />
      </video>

      {/* Solid Dark Scrim for Clean Text Contrast (No Gradients) */}
      <div className="absolute inset-0 bg-black/70 pointer-events-none z-0" />

      {/* Main Left-Aligned Editorial Container */}
      <div className="relative max-w-7xl mx-auto px-6 w-full flex-1 flex flex-col justify-center items-start text-left z-10 py-16">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="font-mono text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase text-sky-400 mb-5"
        >
          LAGOS, NIGERIA // LIVE BROADCAST &amp; DIGITAL CINEMA
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.04] max-w-4xl text-white mb-6"
        >
          Multi-Camera Broadcasts &amp;{' '}
          <span className="text-sky-400">Commercial Cinema.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-zinc-300 text-base sm:text-lg max-w-2xl font-normal leading-relaxed mb-10"
        >
          Live vision mixing, signal routing, and commercial video production in Lagos. Built for conferences, ceremonies, and brands that can’t afford a failed feed.
        </motion.p>

        {/* Crisp Rectangular CTA Buttons */}
        <div className="relative z-30 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
          <button
            type="button"
            onClick={handleOpenShowreel}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded bg-white text-black font-bold text-xs tracking-widest uppercase hover:bg-sky-400 transition-colors duration-200 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-black" />
            Watch Showreel
          </button>

          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded bg-black/80 border border-zinc-600 text-white font-bold text-xs tracking-widest uppercase hover:bg-zinc-900 hover:border-white transition-colors duration-200 cursor-pointer"
          >
            Request Production Quote
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Scroll Prompt */}
        <button
          type="button"
          onClick={scrollToAbout}
          className="mt-14 inline-flex items-center gap-2 text-zinc-400 hover:text-white text-[11px] font-mono uppercase tracking-widest transition-colors cursor-pointer"
        >
          <ChevronDown className="w-4 h-4" />
          <span>Scroll to explore</span>
        </button>
      </div>

      {/* Selected Clients & Institutions Ticker */}
      <div className="relative w-full border-t border-zinc-800 bg-black py-4 overflow-hidden z-10">
        <div className="max-w-7xl mx-auto px-6 mb-2.5">
          <p className="text-[10px] font-mono tracking-[0.2em] text-zinc-500 uppercase font-semibold">
            Selected Clients &amp; Institutions
          </p>
        </div>

        <div className="flex overflow-hidden select-none whitespace-nowrap">
          <div className="flex shrink-0 animate-marquee items-center justify-around gap-12 sm:gap-20 text-xs sm:text-sm font-bold tracking-widest text-zinc-400">
            {clientList.concat(clientList).map((client, idx) => (
              <span
                key={idx}
                className="hover:text-white transition-colors duration-200 cursor-default flex items-center gap-3"
              >
                <span className="w-1.5 h-1.5 bg-sky-500" />
                {client}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* REACT PORTAL MODAL */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {isShowreelOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 p-4 sm:p-6 md:p-10"
                onClick={handleCloseShowreel}
              >
                <button
                  type="button"
                  onClick={handleCloseShowreel}
                  className="absolute top-6 right-6 z-[10000] w-12 h-12 rounded bg-zinc-900 border border-zinc-700 text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors duration-150 cursor-pointer"
                  title="Close Showreel (Esc)"
                >
                  <X className="w-6 h-6 pointer-events-none" />
                </button>

                <div
                  className="relative w-full max-w-5xl aspect-video bg-zinc-950 rounded-lg overflow-hidden border border-zinc-800 flex items-center justify-center"
                  onClick={(e) => e.stopPropagation()}
                >
                  {isIframeLoaded ? (
                    <iframe
                      src={showreelUrl}
                      title="Tonyshotit Studios Showreel"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  ) : (
                    <div className="text-zinc-500 text-xs font-mono tracking-widest uppercase">
                      Preparing Showreel Stream...
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
};

export default Hero;