import React from 'react';
import { motion } from 'motion/react';
import SmokeBackground from './SmokeBackground';
import { scrollToSection } from '../utils/scroll';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between bg-black overflow-hidden pt-28 pb-10"
    >
      {/* Continuous Luminous Monochrome Flowing Smoke */}
      <SmokeBackground variant="hero" />

      {/* Main Centered Hero Composition */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center max-w-5xl mx-auto px-6 md:px-12 text-center py-12">
        {/* Minimal Kicker Tag matching reference video */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-white/80" aria-hidden="true" />
          <span className="text-xs font-medium tracking-wide text-neutral-300">
            Video Editor · UI/UX &amp; Graphic Designer · AI Developer
          </span>
        </motion.div>

        {/* Large Centered Headline matching reference typography */}
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-[5rem] font-medium tracking-[-0.03em] text-neutral-100 leading-[1.06] mb-7 text-balance"
        >
          Turning Creative Ideas Into{' '}
          <span className="text-neutral-400">Digital Experiences.</span>
        </motion.h1>

        {/* Supporting description */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="text-sm sm:text-base md:text-lg text-neutral-400 max-w-xl font-normal leading-relaxed mb-10"
        >
          Combining video editing, visual design and AI-powered development to transform ideas into meaningful digital experiences.
        </motion.p>

        {/* Sleek Rectangular CTA Buttons matching reference video */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto"
        >
          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('work');
            }}
            className="w-full sm:w-auto px-6 py-3 rounded-lg border border-white/25 bg-neutral-900/90 text-white font-medium text-xs sm:text-sm tracking-wide hover:bg-white hover:text-black transition-all duration-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] whitespace-nowrap shrink-0 text-center"
          >
            EXPLORE MY WORK
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('contact');
            }}
            className="w-full sm:w-auto px-6 py-3 rounded-lg border border-white/15 bg-black/60 backdrop-blur-md text-neutral-200 font-medium text-xs sm:text-sm tracking-wide hover:border-white/40 hover:text-white transition-all duration-200 whitespace-nowrap shrink-0 text-center"
          >
            LET&apos;S CONNECT
          </a>
        </motion.div>
      </div>

      {/* Reference-Video Signature Scroll Bar: "Scroll down —— [mouse] —— to see projects" */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.45 }}
        className="relative z-10 max-w-3xl mx-auto w-full px-6 flex items-center justify-center gap-4 sm:gap-6 text-xs text-neutral-400"
      >
        <span className="whitespace-nowrap">Scroll down</span>
        <span className="h-px flex-1 max-w-[120px] bg-white/15" aria-hidden="true" />
        <button
          onClick={() => scrollToSection('work')}
          aria-label="Scroll down to see projects"
          className="w-5 h-8 rounded-full border border-white/30 flex items-start justify-center p-1 hover:border-white transition-colors shrink-0"
        >
          <motion.span
            animate={{ y: [0, 9, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1 h-2 bg-white/80 rounded-full block"
          />
        </button>
        <span className="h-px flex-1 max-w-[120px] bg-white/15" aria-hidden="true" />
        <span className="whitespace-nowrap">to see projects</span>
      </motion.div>
    </section>
  );
}
