import React, { useState } from 'react';
import { Mail, Instagram, Linkedin, Globe, ArrowUpRight, Copy, Check, ArrowUp } from 'lucide-react';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const email = 'sonisujal342@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="contact" className="py-28 bg-black border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left Column: Headline */}
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 block mb-4">
              Get In Touch
            </span>
            <h2 className="text-4xl sm:text-6xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
              Have an Idea? <br />
              <span className="font-light italic text-neutral-400">Let's Create Something Extraordinary.</span>
            </h2>
            <p className="text-neutral-400 text-base md:text-lg font-light leading-relaxed max-w-lg mb-8">
              Whether it's a creative video, a digital experience, or an AI-powered project, let's bring your next idea to life.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-2 px-8 py-4 rounded-full bg-white text-black font-semibold text-sm hover:bg-neutral-200 transition-colors shadow-lg"
              >
                <Mail className="w-4 h-4" />
                <span>Email Me Directly</span>
              </a>
              <button
                onClick={handleCopyEmail}
                className="flex items-center gap-2 px-6 py-4 rounded-full bg-white/5 border border-white/20 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Email Copied!' : 'Copy Email'}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Links & Socials */}
          <div className="rounded-3xl bg-neutral-950 border border-white/10 p-8 md:p-10 flex flex-col gap-6">
            <h3 className="text-xl font-bold text-white mb-2">Connect & Socials</h3>

            <a
              href={`mailto:${email}`}
              className="flex items-center justify-between p-4 rounded-2xl bg-black/60 border border-white/10 hover:border-white/30 transition-all group"
            >
              <div className="flex items-center gap-4">
                <span className="p-3 rounded-xl bg-white/5 text-white">
                  <Mail className="w-5 h-5" />
                </span>
                <div>
                  <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest block">Email</span>
                  <span className="text-sm font-semibold text-white">{email}</span>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-neutral-500 group-hover:text-white transition-colors" />
            </a>

            <a
              href="https://www.instagram.com/SUJAL__SONI/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 rounded-2xl bg-black/60 border border-white/10 hover:border-white/30 transition-all group"
            >
              <div className="flex items-center gap-4">
                <span className="p-3 rounded-xl bg-white/5 text-white">
                  <Instagram className="w-5 h-5" />
                </span>
                <div>
                  <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest block">Instagram</span>
                  <span className="text-sm font-semibold text-white">SUJAL__SONI</span>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-neutral-500 group-hover:text-white transition-colors" />
            </a>

            <a
              href="https://www.linkedin.com/in/sujal-soni-248a70397/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 rounded-2xl bg-black/60 border border-white/10 hover:border-white/30 transition-all group"
            >
              <div className="flex items-center gap-4">
                <span className="p-3 rounded-xl bg-white/5 text-white">
                  <Linkedin className="w-5 h-5" />
                </span>
                <div>
                  <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest block">LinkedIn</span>
                  <span className="text-sm font-semibold text-white">Sujal Soni</span>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-neutral-500 group-hover:text-white transition-colors" />
            </a>

            <a
              href="https://marco-ai-4uc5.onrender.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 rounded-2xl bg-black/60 border border-white/10 hover:border-white/30 transition-all group"
            >
              <div className="flex items-center gap-4">
                <span className="p-3 rounded-xl bg-white/5 text-white">
                  <Globe className="w-5 h-5" />
                </span>
                <div>
                  <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest block">Featured Web App</span>
                  <span className="text-sm font-semibold text-white">MARCO AI Platform</span>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-neutral-500 group-hover:text-white transition-colors" />
            </a>
          </div>
        </div>

        {/* Back to top button bar */}
        <div className="mt-20 pt-8 border-t border-white/10 flex items-center justify-between">
          <span className="text-xs font-mono text-neutral-500">
            © {new Date().getFullYear()} designxsujal. All rights reserved.
          </span>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono uppercase tracking-widest text-white hover:bg-white hover:text-black transition-all"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
