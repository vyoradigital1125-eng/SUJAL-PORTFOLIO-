import React from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';

export default function About() {
  const highlights = [
    'Multidisciplinary Video & Motion Specialist',
    'UI/UX Interface & Brand Graphic Designer',
    'AI-Powered Web & Agent Developer',
    'End-to-End Creative Direction',
  ];

  return (
    <section id="about" className="py-28 bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Visual / Portrait representation */}
          <div className="relative rounded-3xl overflow-hidden aspect-[4/5] bg-neutral-950 border border-white/10 shadow-2xl group">
            <img
              src="/public/assets/aistudio/image_1_d15bdc06.png"
              alt="Sujal Soni - designxsujal"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
                PORTFOLIO FOUNDER
              </span>
              <h3 className="text-3xl font-bold text-white mt-1">Sujal Soni</h3>
              <p className="text-sm text-neutral-300 font-light mt-1">
                designxsujal
              </p>
            </div>
          </div>

          {/* Right Column: Editorial Text */}
          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-2 text-neutral-400 mb-4 font-mono text-xs uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>About Me</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-8">
              Meet <span className="font-light italic text-neutral-400">Sujal.</span>
            </h2>

            <p className="text-neutral-300 text-base md:text-lg font-light leading-relaxed mb-6">
              I'm a multidisciplinary creative professional working across video editing, UI/UX design, graphic design and AI-powered development.
            </p>

            <p className="text-neutral-400 text-sm md:text-base font-light leading-relaxed mb-8">
              I enjoy transforming ideas into meaningful visual experiences, creating engaging videos, designing digital interfaces, building websites using AI-powered tools, and developing AI agents that make digital workflows smarter. My approach combines creativity, technology and problem-solving to deliver complete digital experiences.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-white/10">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-neutral-400 shrink-0" />
                  <span className="text-xs text-neutral-300 font-medium tracking-wide">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
