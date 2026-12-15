import React from 'react';
import { CLIENT_COLLABORATIONS, PORTFOLIO_PROJECTS } from '../data/portfolioData';
import { ExternalLink, Instagram, Globe, ArrowUpRight } from 'lucide-react';

export default function Collaborations() {
  return (
    <section id="collaborations" className="py-28 bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 text-neutral-400 mb-3 font-mono text-xs uppercase tracking-widest">
              <span>Trusted Partnerships</span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white">
              Selected <span className="font-light italic text-neutral-400">Collaborations.</span>
            </h2>
          </div>
          <p className="text-neutral-400 max-w-md text-sm font-light leading-relaxed">
            Proudly partnering with forward-thinking brands, cafes, travel agencies, and digital enterprises to deliver exceptional creative work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CLIENT_COLLABORATIONS.map((client) => {
            const clientProjects = PORTFOLIO_PROJECTS.filter(
              (p) => p.clientName?.toLowerCase() === client.name.toLowerCase()
            );

            return (
              <div
                key={client.id}
                className="group rounded-3xl bg-neutral-950 border border-white/10 p-8 flex flex-col justify-between hover:border-white/40 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="p-3 rounded-2xl bg-white/5 border border-white/10 text-white">
                      {client.type === 'Instagram' ? (
                        <Instagram className="w-5 h-5" />
                      ) : (
                        <Globe className="w-5 h-5" />
                      )}
                    </span>
                    <a
                      href={client.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs uppercase tracking-widest text-neutral-400 hover:text-white flex items-center gap-1 font-mono transition-colors"
                    >
                      <span>{client.type}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-neutral-300 transition-colors">
                    {client.name}
                  </h3>
                  <p className="text-xs text-neutral-400 font-light mb-6 leading-relaxed">
                    {client.tagline}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/10 flex flex-col gap-3">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-500">
                    Associated Projects ({clientProjects.length})
                  </span>
                  {clientProjects.length > 0 ? (
                    <div className="flex flex-col gap-2">
                      {clientProjects.map((cp) => (
                        <a
                          key={cp.id}
                          href="#work"
                          className="text-xs text-neutral-300 hover:text-white font-medium flex items-center justify-between truncate"
                        >
                          <span className="truncate">{cp.title}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                        </a>
                      ))}
                    </div>
                  ) : (
                    <span className="text-xs text-neutral-600 italic">Custom production suite</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
