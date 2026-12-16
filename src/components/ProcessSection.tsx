import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Layers, Sparkles, Rocket, ChevronDown } from 'lucide-react';
import { PROCESS_STAGES } from '../data/portfolioData';
import { scrollToSection } from '../utils/scroll';

const stageIcons = [
  <Compass className="w-5 h-5" />,
  <Layers className="w-5 h-5" />,
  <Sparkles className="w-5 h-5" />,
  <Rocket className="w-5 h-5" />,
];

export default function ProcessSection() {
  const [openStep, setOpenStep] = useState<string>('01');

  return (
    <section id="process" className="py-24 md:py-28 bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Side: Tall Monochrome Workspace Photo matching Reference Video (00:15-00:18) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-24 relative rounded-xl overflow-hidden aspect-[4/4.6] bg-neutral-950 border border-white/10"
          >
            <img
              src="/assets/thumbnails/workspace-process.jpg"
              alt="Creative Director Desk Workspace"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center opacity-90 hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
          </motion.div>

          {/* Right Side: Header + Stacked Dark Accordion Cards */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="pb-4"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/15 bg-white/[0.04] text-xs text-neutral-300 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-white/75" aria-hidden="true" />
                <span>Creative process</span>
              </div>

              <h2 className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-white mb-4">
                Process
              </h2>

              <p className="text-neutral-400 text-sm sm:text-base font-normal leading-relaxed max-w-lg mb-7">
                Crafting bold visuals, edits and AI-powered experiences with a structured creative workflow.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('contact');
                  }}
                  className="px-5 py-2.5 rounded-lg border border-white/25 bg-neutral-900 text-xs sm:text-sm font-medium text-white hover:bg-white hover:text-black transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                >
                  Let&apos;s Talk
                </a>
                <a
                  href="#work"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('work');
                  }}
                  className="px-5 py-2.5 rounded-lg border border-white/15 bg-black text-xs sm:text-sm font-medium text-neutral-300 hover:border-white/40 hover:text-white transition-colors"
                >
                  See Projects
                </a>
              </div>
            </motion.div>

            {/* Stacked Interactive Accordion Panels matching Reference (00:15-00:18) */}
            <div className="space-y-4">
              {PROCESS_STAGES.map((stage, idx) => {
                const isOpen = openStep === stage.step;
                return (
                  <motion.div
                    key={stage.step}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    className={`rounded-xl border transition-colors duration-200 ${
                      isOpen
                        ? 'bg-[#0b0b0b] border-white/25'
                        : 'bg-[#070707] border-white/10 hover:border-white/20'
                    }`}
                  >
                    <button
                      onClick={() => setOpenStep(isOpen ? '' : stage.step)}
                      aria-expanded={isOpen}
                      className="w-full p-6 text-left flex flex-col gap-4"
                    >
                      <div className="w-full flex items-center justify-between text-neutral-400">
                        <span className="text-neutral-300">{stageIcons[idx]}</span>
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-mono tabular-nums text-neutral-500">
                            {idx + 1}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-neutral-400 transition-transform duration-300 ${
                              isOpen ? 'rotate-180 text-white' : ''
                            }`}
                          />
                        </div>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-medium text-white tracking-tight">
                        {stage.step} — {stage.title}
                      </h3>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 pb-6 text-sm text-neutral-400 font-normal leading-relaxed">
                            {stage.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
