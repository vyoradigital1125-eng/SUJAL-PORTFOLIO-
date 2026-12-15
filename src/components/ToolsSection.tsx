import React from 'react';
import { CREATIVE_TOOLS, AI_DEV_TOOLS } from '../data/portfolioData';
import { Sparkles, Terminal, Cpu } from 'lucide-react';

export default function ToolsSection() {
  return (
    <section className="py-28 bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 text-neutral-400 mb-3 font-mono text-xs uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Technology Stack</span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white">
              Tools & <span className="font-light italic text-neutral-400">Technologies.</span>
            </h2>
          </div>
          <p className="text-neutral-400 max-w-md text-sm font-light leading-relaxed">
            The industry-standard software and cutting-edge AI platforms I use to build exceptional digital experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Design & Creative Tools */}
          <div className="rounded-3xl bg-neutral-950 border border-white/10 p-8 md:p-10">
            <div className="flex items-center gap-3 mb-8">
              <span className="p-3 rounded-2xl bg-white/5 border border-white/10 text-white">
                <Cpu className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-xl font-bold text-white">Design & Creative Tools</h3>
                <p className="text-xs text-neutral-400 font-mono">Visual design, video & motion suites</p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {CREATIVE_TOOLS.map((tool, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-black/60 border border-white/10 flex flex-col justify-between hover:border-white/30 transition-colors"
                >
                  <span className="text-xs font-mono text-neutral-500 mb-2">{tool.category}</span>
                  <span className="text-sm font-semibold text-white">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* AI & Development Tools */}
          <div className="rounded-3xl bg-neutral-950 border border-white/10 p-8 md:p-10">
            <div className="flex items-center gap-3 mb-8">
              <span className="p-3 rounded-2xl bg-white/5 border border-white/10 text-white">
                <Terminal className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-xl font-bold text-white">AI & Development Tools</h3>
                <p className="text-xs text-neutral-400 font-mono">AI agents, LLMs & web frameworks</p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {AI_DEV_TOOLS.map((tool, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-black/60 border border-white/10 flex flex-col justify-between hover:border-white/30 transition-colors"
                >
                  <span className="text-xs font-mono text-neutral-500 mb-2">{tool.category}</span>
                  <span className="text-sm font-semibold text-white">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
