import React from 'react';
import { FEATURED_WEB_PROJECTS } from '../data/portfolioData';
import { ExternalLink, Sparkles, Globe } from 'lucide-react';

export default function WebProjectsSection() {
  return (
    <section className="py-28 bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 text-neutral-400 mb-3 font-mono text-xs uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Digital Applications</span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white">
              Featured Web <span className="font-light italic text-neutral-400">Projects.</span>
            </h2>
          </div>
          <p className="text-neutral-400 max-w-md text-sm font-light leading-relaxed">
            Fully functional web platforms and AI workspaces engineered and deployed by designxsujal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {FEATURED_WEB_PROJECTS.map((proj) => (
            <a
              key={proj.id}
              href={proj.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-3xl bg-neutral-950 border border-white/10 p-8 md:p-10 flex flex-col justify-between hover:border-white/40 transition-all duration-300 relative overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-neutral-300 uppercase tracking-widest">
                    {proj.tag}
                  </span>
                  <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all">
                    <ExternalLink className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-neutral-200 transition-colors">
                  {proj.title}
                </h3>
                <p className="text-neutral-400 text-sm md:text-base font-light leading-relaxed mb-8">
                  {proj.description}
                </p>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest font-semibold text-white group-hover:underline flex items-center gap-2">
                  <span>VIEW LIVE PROJECT</span>
                  <ExternalLink className="w-4 h-4" />
                </span>
                <Globe className="w-5 h-5 text-neutral-500 group-hover:text-white transition-colors" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
