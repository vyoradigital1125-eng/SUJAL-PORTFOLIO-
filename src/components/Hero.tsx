import React from 'react';
import { ArrowDown, Play, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden pt-24 pb-16">
      {/* Cinematic Background with Abstract Smoke Image & Gradients */}
      <div className="absolute inset-0 z-0 opacity-40 mix-blend-screen pointer-events-none">
        <img
          src="/src/assets/images/hero_smoke_abstract_1797349336593.jpg"
          alt="Abstract Smoke Visual"
          className="w-full h-full object-cover scale-105 animate-pulse duration-[10000ms]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black" />
      </div>

      {/* Grid overlay for editorial look */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full text-center md:text-left flex flex-col items-center md:items-start justify-center">
        {/* Sub-badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/15 bg-white/5 backdrop-blur-md mb-8">
          <Sparkles className="w-3.5 h-3.5 text-neutral-300" />
          <span className="text-xs font-mono tracking-widest text-neutral-300 uppercase">
            Video Editor · UI/UX & Graphic Designer · AI Developer
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white max-w-5xl leading-[1.08] mb-8">
          Turning Creative Ideas Into <span className="text-neutral-400 font-light italic">Digital Experiences.</span>
        </h1>

        {/* Supporting description */}
        <p className="text-lg md:text-xl text-neutral-400 max-w-2xl font-light leading-relaxed mb-12">
          Video editing, visual design and AI-powered development — bringing ideas to life through creativity and technology.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <a
            href="#work"
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-neutral-200 transition-all duration-300 shadow-xl group"
          >
            <span>EXPLORE MY WORK</span>
            <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-white font-semibold hover:bg-white/10 transition-all duration-300"
          >
            <span>LET'S CONNECT</span>
          </a>
        </div>

        {/* Floating Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 opacity-50 hover:opacity-100 transition-opacity">
          <span className="text-[10px] uppercase tracking-widest text-neutral-400 font-mono">Scroll</span>
          <div className="w-4 h-8 rounded-full border border-white/30 flex items-start justify-center p-1">
            <div className="w-1 h-2 bg-white rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
