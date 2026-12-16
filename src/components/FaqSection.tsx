import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/portfolioData';

export default function FaqSection() {
  const [openId, setOpenId] = useState<string>('faq-services');

  return (
    <section id="faq" className="py-24 md:py-28 bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Heading, Supporting Text & Studio Visual */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/15 bg-white/[0.04] text-xs text-neutral-300 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-white/75" aria-hidden="true" />
                <span>FAQ</span>
              </div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-white mb-4">
                Answers
              </h2>
              <p className="text-neutral-400 text-sm sm:text-base font-normal leading-relaxed max-w-md">
                Clear details about creative production, video editing, AI-powered websites, and starting a project together.
              </p>
            </div>

            <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-neutral-950 border border-white/10">
              <img
                src="/assets/thumbnails/workspace-studio.jpg"
                alt="designxsujal Studio Workspace"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            </div>
          </motion.div>

          {/* Right Column: Expandable FAQ Accordion */}
          <div className="lg:col-span-7 space-y-3">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-xl border transition-colors duration-200 ${
                    isOpen
                      ? 'bg-[#0b0b0b] border-white/25'
                      : 'bg-[#070707] border-white/10 hover:border-white/20'
                  }`}
                >
                  <button
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left group"
                  >
                    <span className="text-base sm:text-lg font-medium text-white group-hover:text-neutral-300 transition-colors">
                      {item.question}
                    </span>
                    <span className="w-8 h-8 rounded-lg border border-white/15 flex items-center justify-center text-neutral-300 group-hover:border-white group-hover:text-white transition-colors shrink-0">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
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
                        <p className="px-6 pb-5 pr-10 text-sm text-neutral-400 font-normal leading-relaxed">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
