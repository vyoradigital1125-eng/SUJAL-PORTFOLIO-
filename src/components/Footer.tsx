import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-black py-16 border-t border-white/10 text-neutral-500">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <a href="#home" className="text-xl font-bold tracking-tight text-white block mb-2">
            designxsujal<span className="text-neutral-500">.</span>
          </a>
          <p className="text-xs font-mono text-neutral-400">
            Designed with creativity. Built with technology.
          </p>
        </div>

        <div className="flex items-center gap-8 text-xs font-medium uppercase tracking-widest text-neutral-400">
          <a href="#home" className="hover:text-white transition-colors">Home</a>
          <a href="#work" className="hover:text-white transition-colors">Work</a>
          <a href="#collaborations" className="hover:text-white transition-colors">Collaborations</a>
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>

        <div className="text-xs font-mono text-neutral-500">
          © {new Date().getFullYear()} Sujal Soni.
        </div>
      </div>
    </footer>
  );
}
