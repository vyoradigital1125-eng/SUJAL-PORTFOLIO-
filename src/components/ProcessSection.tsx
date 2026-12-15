import React from 'react';
import { PROCESS_STAGES } from '../data/portfolioData';
import { Sparkles } from 'lucide-react';

export default function ProcessSection() {
  return (
    <section id="process" className="py-28 bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 text-neutral-400 mb-3 font-mono text-xs uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Workflow & Methodology</span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white">
              My Creative <span className="font-light italic text-neutral-400">Process.</span>
            </h2>
          </div>
          <p className="text-neutral-400 max-w-md text-sm font-light leading-relaxed">
            A structured 4-stage journey designed to transform conceptual ideas into polished, high-performing digital realities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STAGES.map((stage) => (
            <div
              key={stage.step}
              className="group rounded-3xl bg-neutral-950 border border-white/10 p-8 flex flex-col justify-between hover:border-white/40 transition-all duration-300"
            >
              <div>
                <span className="text-4xl font-mono font-bold text-neutral-600 group-hover:text-white transition-colors block mb-6">
                  {stage.step}
                </span>
                <h3 className="text-xl font-bold text-white mb-3 tracking-wide">
                  {stage.title}
                </h3>
                <p className="text-sm text-neutral-400 font-light leading-relaxed">
                  {stage.description}
                </p>
              </div>

              <div className="pt-8 mt-8 border-t border-white/10 flex items-center justify-between text-xs font-mono text-neutral-500">
                <span>STAGE {stage.step} OF 04</span>
                <span className="text-white">●</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
