import React, { useRef, useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { PORTFOLIO_PROJECTS, Project } from '../data/portfolioData';
import VideoPlayerModal from './VideoPlayerModal';

export default function RecentWorksCarousel() {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<Project>(PORTFOLIO_PROJECTS[0]);

  const mediaProjects = useMemo(
    () =>
      [...PORTFOLIO_PROJECTS]
        .filter((p) => p.mediaType !== 'website' && Boolean(p.thumbnailUrl))
        .sort((a, b) => a.order - b.order),
    []
  );

  const handleScroll = (direction: 'prev' | 'next') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.75, 420);
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  const handleOpenProject = (project: Project) => {
    setActiveProject(project);
    setModalOpen(true);
  };

  return (
    <section className="py-16 md:py-20 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Reference-matched Header: "Recent Works ↓" + Prev/Next controls */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-between mb-6 gap-4"
        >
          <div className="flex items-center gap-2.5 text-sm sm:text-base font-medium text-neutral-200">
            <span>Recent Works</span>
            <span className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center text-neutral-300">
              <ArrowDown className="w-3.5 h-3.5" />
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleScroll('prev')}
              aria-label="Previous recent work"
              className="w-9 h-9 rounded-lg border border-white/15 bg-white/[0.04] text-white hover:bg-white hover:text-black transition-colors flex items-center justify-center"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleScroll('next')}
              aria-label="Next recent work"
              className="w-9 h-9 rounded-lg border border-white/15 bg-white/[0.04] text-white hover:bg-white hover:text-black transition-colors flex items-center justify-center"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* Horizontal Swipeable Cards with Frosted Glass Bar */}
        <div
          ref={scrollContainerRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-2 scrollbar-none"
        >
          {mediaProjects.map((project, idx) => {
            const isVideoOrReel = project.mediaType === 'video' || project.mediaType === 'reel';
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => handleOpenProject(project)}
                className="group relative snap-start shrink-0 w-[80vw] sm:w-[340px] md:w-[360px] aspect-[4/3.6] rounded-xl bg-neutral-950 border border-white/10 overflow-hidden cursor-pointer flex flex-col justify-end hover:border-white/30 transition-colors"
              >
                <img
                  src={project.thumbnailUrl}
                  alt={project.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />

                {isVideoOrReel && (
                  <div className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/65 backdrop-blur-md border border-white/20 flex items-center justify-center text-white">
                    <Play className="w-3 h-3 fill-current ml-0.5" />
                  </div>
                )}

                <div className="relative z-10 m-2.5 rounded-lg bg-white/[0.12] backdrop-blur-md border border-white/15 px-3.5 py-2 flex items-center justify-between gap-2 group-hover:bg-white/[0.18] transition-colors">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-white truncate">{project.title}</p>
                    <p className="text-[11px] text-neutral-300 truncate">{project.category}</p>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-white shrink-0" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <VideoPlayerModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialProject={activeProject}
        allProjects={mediaProjects}
      />
    </section>
  );
}
