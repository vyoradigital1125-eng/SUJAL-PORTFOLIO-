import React from 'react';
import { scrollToSection } from '../utils/scroll';

export default function Footer() {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <footer className="bg-black py-16 border-t border-white/10 text-neutral-500">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <a
            href="#home"
            onClick={(e) => handleLink(e, 'home')}
            className="text-xl font-bold tracking-tight text-white block mb-2"
          >
            designxsujal<span className="text-neutral-500">.</span>
          </a>
          <p className="text-xs font-mono text-neutral-400">
            Designed with creativity. Built with technology.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8 text-xs font-medium uppercase tracking-widest text-neutral-400">
          <a href="#home" onClick={(e) => handleLink(e, 'home')} className="hover:text-white transition-colors">
            Home
          </a>
          <a href="#work" onClick={(e) => handleLink(e, 'work')} className="hover:text-white transition-colors">
            Work
          </a>
          <a href="#about" onClick={(e) => handleLink(e, 'about')} className="hover:text-white transition-colors">
            About
          </a>
          <a href="#services" onClick={(e) => handleLink(e, 'services')} className="hover:text-white transition-colors">
            Services
          </a>
          <a href="#contact" onClick={(e) => handleLink(e, 'contact')} className="hover:text-white transition-colors">
            Contact
          </a>
        </div>

        <div className="text-xs font-mono text-neutral-500">
          © {new Date().getFullYear()} designxsujal.
        </div>
      </div>
    </footer>
  );
}
