import React from 'react';
import { motion } from 'motion/react';

export default function About() {
  const skills = [
    'Video Editing',
    'Motion Graphics',
    'AI Video Creation',
    'UI/UX Design',
    'Graphic Design',
    'AI Website Development',
    'AI Agent Development',
  ];

  const focusRows = [
    {
      role: 'Video Editor & Motion',
      partner: 'Crazy Cheesy Cafe · Brands',
      scope: 'Reels & Campaigns',
    },
    {
      role: 'UI/UX & Graphic Designer',
      partner: 'GrowVentur · Khadke & Co.',
      scope: 'Visual Identity & Posts',
    },
    {
      role: 'AI & Web Developer',
      partner: 'Marco AI · F-Solution',
      scope: 'Websites & AI Agents',
    },
  ];

  return (
    <section id="about" className="py-24 md:py-28 bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Column: Meet Sujal, Bio, Skill Tags & Focus Table (matching reference 00:12-00:13) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-white mb-6">
              Meet Sujal.
            </h2>

            <p className="text-neutral-300 text-sm sm:text-base font-normal leading-relaxed mb-4">
              I&apos;m a multidisciplinary creative professional working across video editing, UI/UX design, graphic design and AI-powered development.
            </p>

            <p className="text-neutral-400 text-sm sm:text-base font-normal leading-relaxed mb-8">
              I enjoy transforming ideas into meaningful visual experiences, creating engaging videos, designing digital interfaces, building websites using AI-powered tools, and developing AI agents that make digital workflows smarter.
            </p>

            {/* Compact Monochrome Discipline Tags */}
            <div className="flex flex-wrap gap-2 pb-8 border-b border-white/10">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-md bg-white/[0.04] border border-white/10 text-xs text-neutral-300 font-normal"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Clean 3-Column Experience / Discipline Table matching reference (00:13) */}
            <div className="divide-y divide-white/10 pt-2">
              {focusRows.map((row) => (
                <div
                  key={row.role}
                  className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 text-xs sm:text-sm items-center"
                >
                  <span className="text-neutral-200 font-medium">{row.role}</span>
                  <span className="text-neutral-400 sm:text-center">{row.partner}</span>
                  <span className="text-neutral-500 sm:text-right">{row.scope}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Large Actual Profile Photograph matching reference */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative rounded-xl overflow-hidden aspect-[4/4.6] lg:aspect-auto lg:min-h-[540px] bg-neutral-950 border border-white/10 group"
          >
            <img
              src="/assets/profile/sujal.png"
              alt="Sujal Soni - designxsujal"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.18em] text-neutral-400">
                  designxsujal
                </p>
                <p className="text-xl font-medium text-white mt-0.5">Sujal Soni</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
