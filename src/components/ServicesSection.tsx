import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Film,
  Sparkles,
  Bot,
  PenTool,
  Globe,
  Cpu,
  Layers,
  ChevronDown,
  Wand2,
} from 'lucide-react';
import { SERVICES_LIST, CREATIVE_TOOLS, AI_DEV_TOOLS } from '../data/portfolioData';
import { scrollToSection } from '../utils/scroll';

const serviceIcons: Record<string, React.ReactNode> = {
  '01': <Film className="w-5 h-5" />,
  '02': <Wand2 className="w-5 h-5" />,
  '03': <Sparkles className="w-5 h-5" />,
  '04': <PenTool className="w-5 h-5" />,
  '05': <Globe className="w-5 h-5" />,
  '06': <Bot className="w-5 h-5" />,
  '07': <Layers className="w-5 h-5" />,
};

export default function ServicesSection() {
  const [expandedService, setExpandedService] = useState<string>('01');

  const topTags = [
    'Video Editing',
    'Motion Graphics',
    'AI Video Creation',
    'UI/UX & Graphic Design',
    'AI Websites',
    'AI Agents',
  ];

  const marqueeRowOne = [
    ...CREATIVE_TOOLS.map((t) => t.name),
    'Video Editing',
    'Motion Graphics',
    ...CREATIVE_TOOLS.map((t) => t.name),
    'Video Editing',
    'Motion Graphics',
  ];

  const marqueeRowTwo = [
    ...AI_DEV_TOOLS.map((t) => t.name),
    'AI Video Creation',
    'AI Agent Workflows',
    'UI/UX Design',
    ...AI_DEV_TOOLS.map((t) => t.name),
    'AI Video Creation',
    'AI Agent Workflows',
    'UI/UX Design',
  ];

  return (
    <section id="services" className="py-24 md:py-28 bg-black border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Top Split Image-Based Presentation matching Reference (00:19) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/15 bg-white/[0.04] text-xs text-neutral-300 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-white/75" aria-hidden="true" />
              <span>Creative services</span>
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-white mb-4">
              Services
            </h2>

            <p className="text-neutral-400 text-sm sm:text-base font-normal leading-relaxed max-w-lg mb-6">
              Helping brands and creators stand out with video editing, visual design, AI-powered websites and intelligent workflows.
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {topTags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-md bg-white/[0.04] border border-white/10 text-xs text-neutral-300"
                >
                  {tag}
                </span>
              ))}
            </div>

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

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative rounded-xl overflow-hidden aspect-[16/10] bg-neutral-950 border border-white/10"
          >
            <img
              src="/assets/thumbnails/workspace-services.jpg"
              alt="Monochrome Creative Editing and Design Workstation"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center opacity-90 hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none" />
          </motion.div>
        </div>

        {/* 2-Column Expandable Service Cards Grid matching Reference (00:20) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
          {SERVICES_LIST.map((service, idx) => {
            const isOpen = expandedService === service.number;
            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: (idx % 2) * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`rounded-xl border transition-colors duration-200 ${
                  idx === SERVICES_LIST.length - 1 ? 'md:col-span-2' : ''
                } ${
                  isOpen
                    ? 'bg-[#0b0b0b] border-white/25'
                    : 'bg-[#070707] border-white/10 hover:border-white/20'
                }`}
              >
                <button
                  onClick={() => setExpandedService(isOpen ? '' : service.number)}
                  aria-expanded={isOpen}
                  className="w-full p-6 text-left flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="text-neutral-300">
                      {serviceIcons[service.number] || <Cpu className="w-5 h-5" />}
                    </span>
                    <h3 className="text-lg sm:text-xl font-medium text-white tracking-tight">
                      <span className="text-neutral-500 font-mono text-sm mr-2.5 tabular-nums">
                        {service.number}
                      </span>
                      {service.title}
                    </h3>
                  </div>

                  <ChevronDown
                    className={`w-4 h-4 text-neutral-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-white' : ''
                    }`}
                  />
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
                      <p className="px-6 pb-6 text-sm text-neutral-400 font-normal leading-relaxed max-w-3xl">
                        {service.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Dual Counter-Scrolling Tool & Capability Marquee Rows matching Reference (00:21-00:26) */}
        <div className="space-y-3 edge-fade-mask overflow-hidden py-2 select-none">
          <div className="animate-marquee flex items-center gap-3 pr-3">
            {marqueeRowOne.map((item, idx) => (
              <span
                key={`r1-${idx}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#090909] border border-white/10 text-xs sm:text-sm text-neutral-300 whitespace-nowrap"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white/40" aria-hidden="true" />
                <span>{item}</span>
              </span>
            ))}
          </div>

          <div className="animate-marquee-reverse flex items-center gap-3 pr-3">
            {marqueeRowTwo.map((item, idx) => (
              <span
                key={`r2-${idx}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#090909] border border-white/10 text-xs sm:text-sm text-neutral-300 whitespace-nowrap"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white/40" aria-hidden="true" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
