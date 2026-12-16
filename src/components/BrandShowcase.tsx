import React from 'react';
import { Sparkles, Film, Layers, Cpu, Globe, Wand2, PenTool, Terminal } from 'lucide-react';
import { BRAND_SHOWCASE_ITEMS } from '../data/portfolioData';

const iconMap: Record<string, React.ReactNode> = {
  'Khadke & Company': <Sparkles className="w-4 h-4" />,
  'Crazy Cheesy Cafe': <Film className="w-4 h-4" />,
  GrowVentur: <Layers className="w-4 h-4" />,
  'F-Solution': <Globe className="w-4 h-4" />,
  'Marco AI': <Cpu className="w-4 h-4" />,
  'Premiere Pro': <Film className="w-4 h-4" />,
  'After Effects': <Wand2 className="w-4 h-4" />,
  Figma: <PenTool className="w-4 h-4" />,
  'Google Gemini': <Sparkles className="w-4 h-4" />,
  Framer: <Terminal className="w-4 h-4" />,
};

export default function BrandShowcase() {
  const repeatedItems = [...BRAND_SHOWCASE_ITEMS, ...BRAND_SHOWCASE_ITEMS];

  return (
    <section
      aria-label="Clients, Projects and Tools"
      className="bg-black py-8 overflow-hidden select-none"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="relative w-full overflow-hidden edge-fade-mask">
          <div className="animate-marquee flex items-center gap-12 sm:gap-16 pr-12 sm:pr-16">
            {repeatedItems.map((label, idx) => (
              <div
                key={`${label}-${idx}`}
                className="flex items-center gap-2.5 shrink-0 text-neutral-500 hover:text-neutral-200 transition-colors"
              >
                <span className="opacity-70">{iconMap[label] || <Sparkles className="w-4 h-4" />}</span>
                <span className="text-base sm:text-lg font-medium tracking-tight whitespace-nowrap">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
