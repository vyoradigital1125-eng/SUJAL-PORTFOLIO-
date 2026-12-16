import React, { useState, useMemo } from 'react';
import { PORTFOLIO_PROJECTS, Project } from '../data/portfolioData';
import { Play, Sparkles, Layers, Globe, Image as ImageIcon } from 'lucide-react';
import VideoPlayerModal from './VideoPlayerModal';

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
    <section id="work" className="py-28 bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 text-neutral-400 mb-3 font-mono text-xs uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-neutral-400" />
              <span>Selected Works</span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white">
              Featured <span className="font-light italic text-neutral-400">Creations.</span>
            </h2>
          </div>
          <p className="text-neutral-400 max-w-md text-sm font-light leading-relaxed">
            Strictly separated portfolio sections: Graphic Design Posts, Instagram Reels, Video Editing, and Website Development.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-medium tracking-wider uppercase whitespace-nowrap transition-all duration-300 ${
                selectedCategory === cat
                  ? 'bg-white text-black shadow-lg'
                  : 'bg-white/5 text-neutral-400 hover:text-white hover:bg-white/10 border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => {
            const isWebsite = project.mediaType === 'website';
            const isVideoOrReel = project.mediaType === 'video' || project.mediaType === 'reel';
            const isFeaturedLarge = idx === 0 || idx === 3;
            const hasWebsiteScreenshot = isWebsite && Boolean(project.thumbnailUrl);

            return (
              <div
                key={project.id}
                onClick={() => handleProjectClick(project)}
                className={`group relative rounded-3xl bg-neutral-950 border border-white/10 overflow-hidden cursor-pointer flex flex-col justify-between transition-all duration-500 hover:border-white/40 hover:-translate-y-1 ${
                  isFeaturedLarge && !isWebsite ? 'md:col-span-2 lg:col-span-2 aspect-[16/10]' : 'aspect-[4/5]'
                }`}
              >
                {isWebsite && !hasWebsiteScreenshot ? (
                  /* Clean minimal black-and-white fallback cover containing ONLY the website's actual name */
                  <div className="absolute inset-0 w-full h-full bg-neutral-950 flex flex-col items-center justify-center p-8 text-center border border-white/10 group-hover:bg-neutral-900 transition-colors">
                    <Globe className="w-10 h-10 text-neutral-400 mb-4 stroke-[1.5]" />
                    <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
                      {project.title}
                    </h3>
                  </div>
                ) : (
                  /* Real Image / Video / Gallery / Website Screenshot Cover */
                  <div className="absolute inset-0 w-full h-full overflow-hidden">
                    <img
                      src={project.thumbnailUrl}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 group-hover:opacity-75 transition-opacity" />
                  </div>
                )}

                {/* Top Tags */}
                <div className="relative z-10 p-6 flex items-center justify-between pointer-events-none">
                  <span className="text-[11px] font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-black/80 backdrop-blur-md text-white border border-white/15">
                    {project.category}
                  </span>
                  {project.clientName && (
                    <span className="text-[11px] font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-neutral-300">
                      {project.clientName}
                    </span>
                  )}
                </div>

                {/* Bottom Content (for non-website items or websites with real screenshots) */}
                {(!isWebsite || hasWebsiteScreenshot) && (
                  <div className="relative z-10 p-6 md:p-8 flex flex-col justify-end pointer-events-none">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-neutral-200 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-sm text-neutral-400 font-light line-clamp-2 max-w-xl">
                          {project.description}
                        </p>
                      </div>
                      <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all duration-300 shrink-0">
                        {isVideoOrReel ? (
                          <Play className="w-5 h-5 fill-current" />
                        ) : project.mediaType === 'gallery' ? (
                          <Layers className="w-5 h-5" />
                        ) : (
                          <ImageIcon className="w-5 h-5" />
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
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
