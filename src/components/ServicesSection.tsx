import React from 'react';
import { SERVICES_LIST } from '../data/portfolioData';
import { Sparkles, ArrowUpRight } from 'lucide-react';

export default function ServicesSection() {
  return (
    <section id="services" className="py-28 bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 text-neutral-400 mb-3 font-mono text-xs uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>What I Offer</span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white">
              Professional <span className="font-light italic text-neutral-400">Services.</span>
            </h2>
          </div>
          <p className="text-neutral-400 max-w-md text-sm font-light leading-relaxed">
            Delivering high-end creative production, motion graphics, UI/UX, and AI-driven web solutions tailored for modern brands.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_LIST.map((service) => (
            <div
              key={service.number}
              className="group rounded-3xl bg-neutral-950 border border-white/10 p-8 flex flex-col justify-between hover:border-white/40 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="text-2xl font-mono font-light text-neutral-500 group-hover:text-white transition-colors">
                    {service.number}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 group-hover:bg-white group-hover:text-black transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-neutral-200 transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-neutral-400 font-light leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="pt-8 mt-8 border-t border-white/10 flex items-center justify-between text-xs font-mono text-neutral-500">
                <span>DESIGNXSUJAL STUDIO</span>
                <span className="uppercase tracking-widest">Available</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
