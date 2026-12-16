import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { PORTFOLIO_PROJECTS, Project } from '../data/portfolioData';
import { Play, ArrowUpRight, Globe, Layers, Image as ImageIcon } from 'lucide-react';
import VideoPlayerModal from './VideoPlayerModal';
import { scrollToSection } from '../utils/scroll';

export default function PortfolioGallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [activeProject, setActiveProject] = useState<Project>(PORTFOLIO_PROJECTS[0]);

  const categories = [
    'All',
    'Posts / Graphic Design',
    'Reels',
    'Video Editing',
    'Website Development',
  ];

  const sortedProjects = useMemo(
    () => [...PORTFOLIO_PROJECTS].sort((a, b) => a.order - b.order),
    []
  );

  const playableProjects = useMemo(
    () => sortedProjects.filter((p) => p.mediaType !== 'website'),
    [sortedProjects]
  );

  const filteredProjects =
    selectedCategory === 'All'
      ? sortedProjects
      : sortedProjects.filter((p) => p.category === selectedCategory);

  const handleProjectClick = (project: Project) => {
    const targetUrl = project.websiteUrl || project.externalUrl;
    if (project.mediaType === 'website' && targetUrl) {
      window.open(targetUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setActiveProject(project);
    setModalOpen(true);
  };

  return (
    <section id="work" className="py-20 md:py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header + Filter Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6"
        >
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-400 block mb-2">
              Selected Work
            </span>
            <h2 className="text-3xl sm:text-5xl font-medium tracking-tight text-white">
              Featured Creations
            </h2>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-medium tracking-wide whitespace-nowrap shrink-0 transition-all duration-200 ${
                  selectedCategory === cat
                    ? 'bg-white text-black'
                    : 'bg-white/[0.04] text-neutral-400 hover:text-white border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Reference-Matched 3-Column Asymmetric Editorial Grid with Frosted Glass Bottom Bars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => {
            const isWebsite = project.mediaType === 'website';
            const isVideoOrReel = project.mediaType === 'video' || project.mediaType === 'reel';
            const hasWebsiteScreenshot = isWebsite && Boolean(project.thumbnailUrl);
            const isCenterFeature = idx % 3 === 1;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: (idx % 3) * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => handleProjectClick(project)}
                className={`group relative rounded-xl bg-neutral-950 border border-white/10 overflow-hidden cursor-pointer flex flex-col justify-end transition-colors duration-300 hover:border-white/30 ${
                  isCenterFeature ? 'aspect-[4/4.6]' : 'aspect-[4/4.2]'
                }`}
              >
                {isWebsite && !hasWebsiteScreenshot ? (
                  /* Clean minimal black-and-white fallback cover containing ONLY the website's actual name */
                  <div className="absolute inset-0 w-full h-full bg-[#070707] flex flex-col items-center justify-center p-8 text-center group-hover:bg-[#111111] transition-colors duration-300">
                    <Globe className="w-8 h-8 text-neutral-400 mb-3 stroke-[1.4]" />
                    <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-white">
                      {project.title}
                    </h3>
                  </div>
                ) : (
                  <div className="absolute inset-0 w-full h-full overflow-hidden">
                    <img
                      src={project.thumbnailUrl}
                      alt={project.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out opacity-90 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25 pointer-events-none" />
                  </div>
                )}

                {/* Play / Media Indicator at top-right for videos & reels */}
                {isVideoOrReel && (
                  <div className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-black/65 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-colors duration-200">
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                  </div>
                )}

                {/* Frosted Glass Bottom Bar matching Reference Video (00:10) */}
                {(!isWebsite || hasWebsiteScreenshot) && (
                  <div className="relative z-10 m-3 rounded-lg bg-white/[0.12] backdrop-blur-md border border-white/15 px-4 py-2.5 flex items-center justify-between gap-3 group-hover:bg-white/[0.18] transition-colors duration-200">
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-medium text-white truncate">
                        {project.title}
                      </p>
                      <p className="text-[11px] text-neutral-300 truncate">
                        {project.category}
                        {project.clientName ? ` · ${project.clientName}` : ''}
                      </p>
                    </div>
                    <span className="text-white shrink-0 flex items-center gap-1 text-xs">
                      {isVideoOrReel ? (
                        <Play className="w-3.5 h-3.5" />
                      ) : project.mediaType === 'gallery' ? (
                        <Layers className="w-3.5 h-3.5" />
                      ) : (
                        <ImageIcon className="w-3.5 h-3.5" />
                      )}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Centered Action Row matching Reference Video (00:11) */}
        <div className="mt-10 flex items-center justify-center gap-3">
          <button
            onClick={() => setSelectedCategory('All')}
            className="px-5 py-2.5 rounded-lg border border-white/15 bg-black text-xs sm:text-sm font-medium text-neutral-200 hover:border-white/40 hover:text-white transition-colors"
          >
            All Projects
          </button>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('contact');
            }}
            className="px-5 py-2.5 rounded-lg border border-white/25 bg-neutral-900 text-xs sm:text-sm font-medium text-white hover:bg-white hover:text-black transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
          >
            Let&apos;s Talk
          </a>
        </div>
      </div>

      {/* Video / Media Modal */}
      <VideoPlayerModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialProject={activeProject}
        allProjects={playableProjects}
      />
    </section>
  );
}
