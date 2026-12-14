import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  LayoutGrid,
  Play,
  Pause,
  Sparkles,
  MessageSquare,
} from 'lucide-react';
import { PROJECTS, Project } from '../../data/portfolioData';

interface ProjectsScreenProps {
  onDiscussProject: (topic: string) => void;
}

const SLIDE_INTERVAL_MS = 5500;

export const ProjectsScreen: React.FC<ProjectsScreenProps> = ({ onDiscussProject }) => {
  const [viewMode, setViewMode] = useState<'slideshow' | 'grid'>('slideshow');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const totalSlides = PROJECTS.length;
  const activeProject: Project = PROJECTS[currentIndex];

  const handleImgError = (id: string) => {
    setImgErrors((prev) => ({ ...prev, [id]: true }));
  };

  const goToSlide = useCallback(
    (idx: number, dir?: number) => {
      const target = ((idx % totalSlides) + totalSlides) % totalSlides;
      setDirection(dir ?? (target >= currentIndex ? 1 : -1));
      setCurrentIndex(target);
    },
    [currentIndex, totalSlides]
  );

  const handlePrev = useCallback(() => goToSlide(currentIndex - 1, -1), [currentIndex, goToSlide]);
  const handleNext = useCallback(() => goToSlide(currentIndex + 1, 1), [currentIndex, goToSlide]);

  useEffect(() => {
    if (viewMode !== 'slideshow' || !isPlaying || isHovered) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [viewMode, isPlaying, isHovered, totalSlides]);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 60 : -60,
      opacity: 0,
      rotateY: dir > 0 ? 8 : -8,
      scale: 0.97,
    }),
    center: {
      x: 0,
      opacity: 1,
      rotateY: 0,
      scale: 1,
      transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -60 : 60,
      opacity: 0,
      rotateY: dir > 0 ? -8 : 8,
      scale: 0.97,
      transition: { duration: 0.28, ease: 'easeIn' as const },
    }),
  };

  return (
    <div
      className="flex flex-col h-full gap-4"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top Toolbar inside Screen */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white font-display">
            <span className="text-[#43E6A8]">Projects</span> Glass Slideshow
          </h2>
          <p className="text-xs text-[#DCEBFF]/85 mt-0.5">
            {activeProject.category} · {activeProject.role}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Segmented Switch: Glass Slideshow vs Grid */}
          <div className="flex items-center p-1 rounded-xl bg-white/10 border border-white/20">
            <button
              type="button"
              onClick={() => setViewMode('slideshow')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === 'slideshow'
                  ? 'bg-white/25 text-white shadow-sm'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-[#43E6A8]" />
              <span>Slideshow</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === 'grid'
                  ? 'bg-white/25 text-white shadow-sm'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5 text-[#43E6A8]" />
              <span>All ({PROJECTS.length})</span>
            </button>
          </div>

          {viewMode === 'slideshow' && (
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-mono tabular-nums text-[#43E6A8] px-2.5 py-1.5 rounded-lg bg-white/10 border border-white/15">
                {String(currentIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'Pause autoplay' : 'Play autoplay'}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-colors cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5 text-[#43E6A8]" /> : <Play className="w-3.5 h-3.5 text-[#43E6A8]" />}
              </button>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous project"
                className="p-2 rounded-lg bg-white/10 hover:bg-white/25 border border-white/20 text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next project"
                className="p-2 rounded-lg bg-white/10 hover:bg-white/25 border border-white/20 text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mode 1: Interactive 3D Glass Slideshow */}
      {viewMode === 'slideshow' ? (
        <div className="flex flex-col justify-between gap-4 flex-1 min-h-0">
          <div className="perspective-stage flex-1 flex items-center">
            <div className="cobalt-inner-panel rounded-[22px] p-4 sm:p-6 w-full relative overflow-hidden">
              {isPlaying && !isHovered && (
                <motion.div
                  key={`bar-${currentIndex}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: SLIDE_INTERVAL_MS / 1000, ease: 'linear' }}
                  style={{ transformOrigin: 'left' }}
                  className="absolute top-0 left-0 right-0 h-[2px] bg-[#43E6A8]"
                />
              )}

              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeProject.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-center"
                >
                  {/* Project Preview Frame */}
                  <div className="lg:col-span-7">
                    <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-[#042A68] border border-white/25 shadow-xl group">
                      {!imgErrors[activeProject.id] ? (
                        <img
                          src={activeProject.thumbnail}
                          alt={activeProject.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          referrerPolicy="no-referrer"
                          onError={() => handleImgError(activeProject.id)}
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-white">
                          <Sparkles className="w-8 h-8 text-[#43E6A8] mb-2" />
                          <p className="font-display font-bold">{activeProject.title}</p>
                        </div>
                      )}
                      <div
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#032357]/80 to-transparent"
                        aria-hidden="true"
                      />
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white/95">
                        <span className="font-semibold">{activeProject.subtitle}</span>
                        <span className="font-mono text-[#43E6A8]">{activeProject.category}</span>
                      </div>
                    </div>
                  </div>

                  {/* Project Info & Actions */}
                  <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
                    <div>
                      <p className="text-xs font-medium text-[#43E6A8] mb-1">
                        {activeProject.role}
                      </p>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-white font-display leading-snug">
                        {activeProject.title}
                      </h3>
                      <p className="text-sm text-[#E6F1FF] mt-2.5 leading-relaxed">
                        {activeProject.desc}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/[0.07] border border-white/15">
                      <p className="text-[11px] font-mono text-[#43E6A8] mb-1">Key Deliverable</p>
                      <p className="text-xs text-white leading-relaxed">{activeProject.highlight}</p>
                    </div>

                    {/* Unboxed Clean Tech Stack Metadata */}
                    <p className="text-xs text-[#DCEBFF]/90 leading-relaxed">
                      {activeProject.tech.join(' · ')}
                    </p>

                    <div className="pt-1">
                      {activeProject.link ? (
                        <a
                          href={activeProject.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mint-cta-btn inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wide text-white whitespace-nowrap"
                        >
                          <span>Visit Live Website</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onDiscussProject(`Project Inquiry: ${activeProject.title}`)}
                          className="mint-cta-btn inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wide text-white cursor-pointer whitespace-nowrap"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Request Walkthrough</span>
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom 8-Slide Thumbnail Dock */}
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
            {PROJECTS.map((project, idx) => {
              const isSelected = idx === currentIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  className={`p-1.5 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-white/20 border-[#43E6A8] shadow-md'
                      : 'bg-white/[0.06] border-white/15 hover:border-white/40'
                  }`}
                >
                  <div className="aspect-[16/10] rounded-lg overflow-hidden bg-[#042A68] mb-1">
                    {!imgErrors[project.id] ? (
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        className={`w-full h-full object-cover ${
                          isSelected ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                        }`}
                        referrerPolicy="no-referrer"
                        onError={() => handleImgError(project.id)}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[10px] font-mono text-[#43E6A8]">
                        {idx + 1}
                      </div>
                    )}
                  </div>
                  <p className="text-[10px] font-medium text-white truncate">
                    {project.title.split('–')[0].trim()}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        /* Mode 2: Scrollable All 8 Projects Glass Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 overflow-y-auto glass-scroll pr-1 flex-1">
          {PROJECTS.map((project, idx) => (
            <div
              key={project.id}
              className="cobalt-card rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] bg-[#042A68] overflow-hidden border-b border-white/15 relative">
                  {!imgErrors[project.id] ? (
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                      onError={() => handleImgError(project.id)}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white text-xs p-3 text-center">
                      {project.title}
                    </div>
                  )}
                </div>
                <div className="p-4 space-y-1.5">
                  <p className="text-[11px] text-[#43E6A8] font-medium">
                    {project.category} · {project.role}
                  </p>
                  <h3 className="text-sm font-bold text-white font-display leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-xs text-[#DCEBFF]/85 line-clamp-2">{project.desc}</p>
                </div>
              </div>
              <div className="px-4 pb-4 pt-2 border-t border-white/10 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    goToSlide(idx);
                    setViewMode('slideshow');
                  }}
                  className="text-xs font-medium text-white/85 hover:text-[#43E6A8] cursor-pointer"
                >
                  Open Slide
                </button>
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#43E6A8] hover:underline"
                  >
                    <span>Visit</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onDiscussProject(`Project Inquiry: ${project.title}`)}
                    className="text-xs font-bold text-[#43E6A8] hover:underline cursor-pointer"
                  >
                    Inquire
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
