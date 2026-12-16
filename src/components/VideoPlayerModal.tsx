import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { Project } from '../data/portfolioData';

interface VideoPlayerModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProject: Project;
  allProjects: Project[];
}

export default function VideoPlayerModal({
  isOpen,
  onClose,
  initialProject,
  allProjects,
}: VideoPlayerModalProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(1);
  const [progress, setProgress] = useState<number>(0);
  const [galleryIndex, setGalleryIndex] = useState<number>(0);
  const [videoError, setVideoError] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  const playableProjects = allProjects.filter((p) => p.mediaType !== 'website');
  const currentProject = playableProjects[currentIndex] || initialProject;

  const isVideoProject =
    currentProject.mediaType === 'video' || currentProject.mediaType === 'reel';
  const activeVideoSrc = currentProject.videoUrl || currentProject.mediaUrl;

  useEffect(() => {
    const idx = playableProjects.findIndex((p) => p.id === initialProject.id);
    if (idx !== -1) {
      setCurrentIndex(idx);
    }
    setGalleryIndex(0);
    setVideoError(false);
    setProgress(0);
  }, [initialProject, allProjects]);

  useEffect(() => {
    setIsPlaying(true);
    setGalleryIndex(0);
    setVideoError(false);
    setProgress(0);
    if (isVideoProject) {
      setIsLoading(true);
    } else {
      setIsLoading(false);
    }
  }, [currentIndex, isVideoProject]);

  useEffect(() => {
    if (!isOpen && videoRef.current) {
      videoRef.current.pause();
    }
  }, [isOpen]);

  const handleNext = () => {
    if (playableProjects.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % playableProjects.length);
  };

  const handlePrev = () => {
    if (playableProjects.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + playableProjects.length) % playableProjects.length);
  };

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const nextMuted = !isMuted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextVol = parseFloat(e.target.value);
    setVolume(nextVol);
    if (videoRef.current) {
      videoRef.current.volume = nextVol;
      videoRef.current.muted = nextVol === 0;
      setIsMuted(nextVol === 0);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!videoRef.current || !videoRef.current.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    videoRef.current.currentTime = ratio * videoRef.current.duration;
    setProgress(ratio * 100);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current || !videoRef.current.duration) return;
    const current = videoRef.current.currentTime;
    const duration = videoRef.current.duration;
    setProgress((current / duration) * 100);
  };

  const handleVideoEnded = () => {
    // Automatically advance to the next video/reel in the playlist
    const videoPlaylist = playableProjects.filter(
      (p) => p.mediaType === 'video' || p.mediaType === 'reel'
    );
    if (videoPlaylist.length > 1) {
      const nextVideoIdx = playableProjects.findIndex(
        (p, idx) => idx > currentIndex && (p.mediaType === 'video' || p.mediaType === 'reel')
      );
      if (nextVideoIdx !== -1) {
        setCurrentIndex(nextVideoIdx);
        return;
      }
      const firstVideoIdx = playableProjects.findIndex(
        (p) => p.mediaType === 'video' || p.mediaType === 'reel'
      );
      if (firstVideoIdx !== -1) {
        setCurrentIndex(firstVideoIdx);
        return;
      }
    }
    handleNext();
  };

  const handleFullscreen = () => {
    if (videoRef.current?.requestFullscreen) {
      videoRef.current.requestFullscreen();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-2xl p-4 md:p-8 animate-fadeIn">
      {/* Top Bar */}
      <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-20">
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 bg-white/10 px-3 py-1 rounded-full">
            {currentProject.category}
          </span>
          <span className="text-sm text-neutral-300 font-medium hidden sm:inline">
            Item {currentIndex + 1} of {playableProjects.length}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handlePrev}
            className="p-2.5 rounded-full bg-white/10 text-white hover:bg-white hover:text-black transition-colors"
            title="Previous"
            aria-label="Previous project"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="p-2.5 rounded-full bg-white/10 text-white hover:bg-white hover:text-black transition-colors"
            title="Next"
            aria-label="Next project"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-white/10 text-white hover:bg-white hover:text-black transition-colors ml-4"
            title="Close"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Main Content Modal Area */}
      <div className="w-full max-w-6xl max-h-[85vh] grid grid-cols-1 lg:grid-cols-3 gap-8 items-center bg-neutral-950/80 border border-white/10 rounded-3xl p-6 md:p-8 overflow-y-auto">
        {/* Media Viewer */}
        <div className="lg:col-span-2 relative flex flex-col items-center justify-center bg-black rounded-2xl overflow-hidden h-[55vh] md:h-[68vh] w-full border border-white/10 shadow-2xl">
          {isVideoProject && activeVideoSrc ? (
            <>
              {isLoading && !videoError && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/50 pointer-events-none">
                  <Loader2 className="w-8 h-8 text-white animate-spin" />
                </div>
              )}

              {videoError ? (
                <div className="flex flex-col items-center justify-center p-8 text-center text-neutral-400">
                  <AlertCircle className="w-12 h-12 text-yellow-500 mb-4" />
                  <p className="text-sm font-medium mb-2">
                    Video playback failed or requires direct permissions.
                  </p>
                  <p className="text-xs text-neutral-500 max-w-md mb-6">
                    Verify the video asset exists at {activeVideoSrc} or has public playback access.
                  </p>
                  {currentProject.clientUrl && (
                    <a
                      href={currentProject.clientUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-semibold text-xs"
                    >
                      <span>Visit Client Profile</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              ) : (
                <video
                  key={currentProject.id}
                  ref={videoRef}
                  src={activeVideoSrc}
                  poster={currentProject.thumbnailUrl || undefined}
                  preload="metadata"
                  className="w-full h-full object-contain"
                  autoPlay
                  playsInline
                  onLoadStart={() => setIsLoading(true)}
                  onWaiting={() => setIsLoading(true)}
                  onCanPlay={() => setIsLoading(false)}
                  onLoadedData={() => setIsLoading(false)}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onTimeUpdate={handleTimeUpdate}
                  onEnded={handleVideoEnded}
                  onError={() => {
                    setIsLoading(false);
                    setVideoError(true);
                  }}
                  onClick={togglePlay}
                />
              )}

              {/* Video Controls Overlay */}
              {!videoError && (
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col gap-2.5">
                  <div
                    onClick={handleSeek}
                    className="w-full bg-white/20 h-1.5 rounded-full overflow-hidden cursor-pointer"
                  >
                    <div
                      className="bg-white h-full transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-white">
                    <div className="flex items-center gap-4">
                      <button
                        onClick={togglePlay}
                        className="hover:text-neutral-300"
                        aria-label={isPlaying ? 'Pause' : 'Play'}
                      >
                        {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                      </button>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={toggleMute}
                          className="hover:text-neutral-300"
                          aria-label={isMuted ? 'Unmute' : 'Mute'}
                        >
                          {isMuted ? (
                            <VolumeX className="w-5 h-5" />
                          ) : (
                            <Volume2 className="w-5 h-5" />
                          )}
                        </button>
                        <input
                          type="range"
                          min={0}
                          max={1}
                          step={0.05}
                          value={isMuted ? 0 : volume}
                          onChange={handleVolumeChange}
                          aria-label="Volume"
                          className="w-16 accent-white cursor-pointer hidden sm:block"
                        />
                      </div>
                    </div>
                    <button
                      onClick={handleFullscreen}
                      className="hover:text-neutral-300"
                      aria-label="Fullscreen"
                    >
                      <Maximize className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : currentProject.mediaType === 'gallery' && currentProject.galleryImages ? (
            <div className="relative w-full h-full flex items-center justify-center">
              <img
                src={currentProject.galleryImages[galleryIndex]}
                alt={currentProject.title}
                className="w-full h-full object-contain"
              />
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-black/80 px-4 py-2 rounded-full border border-white/20">
                <button
                  onClick={() =>
                    setGalleryIndex((prev) =>
                      prev > 0 ? prev - 1 : currentProject.galleryImages!.length - 1
                    )
                  }
                  className="text-white hover:text-neutral-300 text-xs font-mono"
                >
                  Prev
                </button>
                <span className="text-xs font-mono text-neutral-300">
                  Slide {galleryIndex + 1} / {currentProject.galleryImages.length}
                </span>
                <button
                  onClick={() =>
                    setGalleryIndex((prev) =>
                      prev < currentProject.galleryImages!.length - 1 ? prev + 1 : 0
                    )
                  }
                  className="text-white hover:text-neutral-300 text-xs font-mono"
                >
                  Next
                </button>
              </div>
            </div>
          ) : (
            <div className="relative w-full h-full flex items-center justify-center">
              <img
                src={currentProject.mediaUrl || currentProject.thumbnailUrl}
                alt={currentProject.title}
                className="w-full h-full object-contain"
              />
            </div>
          )}
        </div>

        {/* Project Information */}
        <div className="flex flex-col justify-between h-full space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <span className="text-xs uppercase tracking-widest text-neutral-400 font-mono">
                {currentProject.category}
              </span>
              {currentProject.clientName && (
                <>
                  <span className="text-neutral-600">•</span>
                  {currentProject.clientUrl ? (
                    <a
                      href={currentProject.clientUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs uppercase tracking-widest text-white hover:underline font-semibold flex items-center gap-1"
                    >
                      <span>{currentProject.clientName}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-xs uppercase tracking-widest text-white font-semibold">
                      {currentProject.clientName}
                    </span>
                  )}
                </>
              )}
            </div>

            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              {currentProject.title}
            </h2>

            <p className="text-neutral-400 text-sm leading-relaxed mb-6 font-light">
              {currentProject.description}
            </p>
          </div>

          <div className="space-y-4 pt-6 border-t border-white/10">
            {currentProject.clientUrl && (
              <a
                href={currentProject.clientUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-white text-black font-semibold text-xs uppercase tracking-wider hover:bg-neutral-200 transition-colors"
              >
                <span>Visit Client Profile</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}

            <div className="flex items-center justify-between text-xs font-mono text-neutral-500">
              <span>DESIGNXSUJAL ARCHIVE</span>
              <span>2026 EDITION</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
