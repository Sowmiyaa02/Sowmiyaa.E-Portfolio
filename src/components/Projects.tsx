import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, MessageSquare, Sparkles } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface ProjectsProps {
  onDiscussProject?: (projectTitle: string) => void;
}

const FILTER_CATEGORIES = [
  'All',
  'Web Development',
  'Business Website',
  'Creative & Interactive',
  'UI/UX & Portfolio',
];

export const Projects: React.FC<ProjectsProps> = ({ onDiscussProject }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const sectionRef = useRef<HTMLElement>(null);

  const filteredProjects = PROJECTS.filter((project) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'UI/UX & Portfolio') {
      return (
        project.category === 'Portfolio Development' ||
        project.category === 'UI/UX & Web App' ||
        project.category === 'Web Design & Promo'
      );
    }
    return project.category === activeFilter;
  });

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.project-glass-card', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleImageError = (id: string) => {
    setImgErrors((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="projects" ref={sectionRef} className="py-20 sm:py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Interactive Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#FF304F] mb-2 font-mono">
              Selected Work
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-display tracking-tight text-balance">
              Delivered <span className="keyword-glow-gradient">Web Platforms</span> &amp; Client
              Solutions.
            </h2>
            <p className="text-base sm:text-lg text-[#D5E4FA] mt-4 leading-relaxed">
              Explore {PROJECTS.length} live client websites, interactive web platforms, and UI/UX
              builds crafted for businesses and brands.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl glass-navy-subpanel self-start lg:self-auto"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {FILTER_CATEGORIES.map((category) => {
              const isSelected = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(category)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#123B8A] text-white border border-[#FF304F]/60 shadow-[0_0_20px_-6px_rgba(255,48,79,0.55)]'
                      : 'text-[#B8CBE8] hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Continuous Scrolling Glass Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="project-glass-card glass-navy-panel rounded-2xl overflow-hidden card-3d-hover flex flex-col justify-between group"
            >
              <div>
                {/* Preview Thumbnail */}
                <div className="relative aspect-[16/10] bg-[#071330] overflow-hidden border-b border-[#0066FF]/25">
                  {!imgErrors[project.id] ? (
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(project.id)}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-white">
                      <Sparkles className="w-8 h-8 text-[#FF304F] mb-2" />
                      <span className="font-display font-bold text-sm">{project.title}</span>
                    </div>
                  )}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#050B18]/85 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs">
                    <span className="font-mono text-[#4DA6FF] font-semibold">
                      {project.category}
                    </span>
                    <span className="text-white/90 font-medium truncate ml-2">
                      {project.subtitle}
                    </span>
                  </div>
                </div>

                {/* Details Body */}
                <div className="p-6 space-y-3">
                  <p className="text-xs font-mono text-[#FF304F]">{project.role}</p>
                  <h3 className="text-lg font-bold text-white font-display group-hover:text-[#4DA6FF] transition-colors leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#D5E4FA] leading-relaxed">{project.desc}</p>

                  <div className="p-3.5 rounded-xl glass-navy-subpanel">
                    <p className="text-[11px] font-mono text-[#FF304F] mb-0.5">Highlight</p>
                    <p className="text-xs text-white leading-relaxed">{project.highlight}</p>
                  </div>

                  {/* Clean Unboxed Typographic Tech Metadata */}
                  <p className="text-xs text-[#B8CBE8] font-mono pt-1 leading-relaxed">
                    {project.tech.join(' · ')}
                  </p>
                </div>
              </div>

              {/* Card Action Footer */}
              <div className="px-6 pb-6 pt-3.5 border-t border-[#0066FF]/20 flex items-center justify-between">
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold text-white hover:text-[#FF304F] transition-colors"
                  >
                    <span>View Live Website</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#FF304F]" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onDiscussProject?.(`Project Inquiry: ${project.title}`)}
                    className="inline-flex items-center gap-2 text-xs font-bold text-white hover:text-[#FF304F] transition-colors cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-[#FF304F]" />
                    <span>Request Case Study</span>
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
