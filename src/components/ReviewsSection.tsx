import React from 'react';
import { motion } from 'motion/react';
import { Quote } from 'lucide-react';
import { CLIENT_REVIEW_SLOTS } from '../data/portfolioData';
import { scrollToSection } from '../utils/scroll';

export default function ReviewsSection() {
  return (
    <section id="reviews" className="py-24 md:py-28 bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Top Split Header matching Reference Video (00:22) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative rounded-xl overflow-hidden aspect-[16/10] bg-neutral-950 border border-white/10"
          >
            <img
              src="/assets/thumbnails/workspace-studio.jpg"
              alt="Monochrome Creative Production Studio"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/15 bg-white/[0.04] text-xs text-neutral-300 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-white/75" aria-hidden="true" />
              <span>Reviews</span>
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-white mb-4">
              Client Reviews
            </h2>

            <p className="text-neutral-400 text-sm sm:text-base font-normal leading-relaxed max-w-lg mb-7">
              Editable client testimonial slots prepared for verified feedback from collaborations and creative projects.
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
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('services');
                }}
                className="px-5 py-2.5 rounded-lg border border-white/15 bg-black text-xs sm:text-sm font-medium text-neutral-300 hover:border-white/40 hover:text-white transition-colors"
              >
                See Services
              </a>
            </div>
          </motion.div>
        </div>

        {/* Editable Testimonial Placeholder Cards Below (No Fake 5-Star Ratings) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CLIENT_REVIEW_SLOTS.map((slot, idx) => (
            <motion.div
              key={slot.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-xl bg-[#070707] border border-dashed border-white/20 p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <Quote className="w-5 h-5 text-neutral-500" />
                  <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-500">
                    {slot.slotLabel} · Editable Placeholder
                  </span>
                </div>
                <p className="text-sm sm:text-base text-neutral-300 font-normal leading-relaxed mb-7">
                  {slot.quote}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10">
                <p className="text-sm font-medium text-white">{slot.clientName}</p>
                <p className="text-xs text-neutral-500 font-mono mt-1">{slot.clientRole}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
