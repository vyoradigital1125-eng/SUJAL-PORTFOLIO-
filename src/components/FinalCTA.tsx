import React from 'react';
import { motion } from 'motion/react';
import SmokeBackground from './SmokeBackground';
import { scrollToSection } from '../utils/scroll';

export default function FinalCTA() {
  return (
    <section className="relative py-32 md:py-40 bg-black border-t border-white/10 overflow-hidden">
      {/* Continuous Flowing Monochrome Smoke matching Hero */}
      <SmokeBackground variant="closing" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/15 bg-white/[0.04] text-xs text-neutral-300 mb-7"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-white/80" aria-hidden="true" />
          <span>Start a conversation</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-white leading-[1.1] mb-10 text-balance"
        >
          Curious about what we can create together?{' '}
          <span className="text-neutral-400">
            Let&apos;s bring something extraordinary to life.
          </span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3.5"
        >
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('contact');
            }}
            className="w-full sm:w-auto px-6 py-3 rounded-lg border border-white/25 bg-neutral-900/90 text-white font-medium text-xs sm:text-sm tracking-wide hover:bg-white hover:text-black transition-all duration-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] whitespace-nowrap shrink-0 text-center"
          >
            LET&apos;S TALK
          </a>
          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('work');
            }}
            className="w-full sm:w-auto px-6 py-3 rounded-lg border border-white/15 bg-black/60 backdrop-blur-md text-neutral-200 font-medium text-xs sm:text-sm tracking-wide hover:border-white/40 hover:text-white transition-all duration-200 whitespace-nowrap shrink-0 text-center"
          >
            SEE MY WORK
          </a>
        </motion.div>
      </div>
    </section>
  );
}
