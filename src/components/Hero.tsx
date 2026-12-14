import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Instagram,
  Code2,
  UserCheck,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [imgError, setImgError] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-kpi-card', {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.25,
      });

      gsap.to('.hero-glass-parallax', {
        y: -14,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleScrollToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('projects');
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 78;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative pt-28 sm:pt-32 pb-16 sm:pb-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main 2-Column Hero Split inside Layered Transparent Navy Glass */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Primary Glass Intro Panel */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-7 glass-navy-panel rounded-3xl p-7 sm:p-10 flex flex-col justify-between gap-6"
          >
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-medium text-[#B8CBE8]">
                <span className="inline-flex items-center gap-2 text-white font-semibold">
                  <Code2 className="w-4 h-4 text-[#FF304F]" />
                  <span>Hi, I&apos;m {PERSONAL_INFO.name}</span>
                </span>
                <span aria-hidden="true" className="text-[#0066FF]">·</span>
                <span className="text-[#4DA6FF]">{PERSONAL_INFO.availability}</span>
              </div>

              {/* Selected Headline Element Updated as Requested */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[3.3rem] font-extrabold text-white leading-[1.12] font-display text-balance">
                <span className="keyword-glow-gradient">MERN Stack Developer</span>,{' '}
                <span className="text-white">Web Developer</span>,{' '}
                <span className="neon-red-glow">Digital Marketer</span>
              </h1>

              <p className="text-base sm:text-lg text-[#D5E4FA] leading-relaxed max-w-2xl">
                I&apos;m a Computer Science Engineering graduate,{' '}
                <span className="text-white font-semibold">Full Stack Developer</span>, and
                Co-Founder of SoRa Innovative Solution. I architect modern{' '}
                <span className="electric-blue-glow font-semibold">Web Development</span>{' '}
                solutions using{' '}
                <span className="text-[#FF304F] font-semibold">React.js</span> and{' '}
                <span className="text-[#4DA6FF] font-semibold">Node.js</span>, paired with
                data-driven{' '}
                <span className="text-[#FF304F] font-semibold">Digital Marketing</span>.
              </p>

              {/* Primary & Secondary Actions */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  onClick={handleScrollToProjects}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-bold text-white bg-[#FF304F] hover:bg-[#0066FF] rounded-xl shadow-[0_12px_32px_-8px_rgba(255,48,79,0.6)] hover:shadow-[0_12px_32px_-8px_rgba(0,102,255,0.65)] transition-all duration-200 group"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#123B8A]/45 hover:bg-[#123B8A]/80 border border-[#0066FF]/45 hover:border-[#FF304F]/60 rounded-xl transition-all duration-200 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-[#FF304F]" />
                  <span>Download Resume</span>
                </button>
              </div>
            </div>

            {/* Social Channels & Location Footer */}
            <div className="pt-5 border-t border-[#0066FF]/25 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.socials.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 rounded-xl glass-navy-subpanel hover:border-[#FF304F] flex items-center justify-center text-white hover:text-[#FF304F] transition-all card-3d-hover"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.socials.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-xl glass-navy-subpanel hover:border-[#0066FF] flex items-center justify-center text-white hover:text-[#4DA6FF] transition-all card-3d-hover"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.socials.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-10 h-10 rounded-xl glass-navy-subpanel hover:border-[#FF304F] flex items-center justify-center text-white hover:text-[#FF304F] transition-all card-3d-hover"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              </div>

              <span className="text-xs font-mono text-[#B8CBE8]">
                {PERSONAL_INFO.location} · Co-Founder, SoRa Innovative Solution
              </span>
            </div>
          </motion.div>

          {/* Right Column: Layered Glass Portrait Frame (Authentic Photo Preserved) */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5 hero-glass-parallax flex items-stretch"
          >
            <div className="relative w-full glass-navy-panel rounded-3xl p-3 flex flex-col card-3d-hover">
              <div className="relative flex-1 rounded-2xl overflow-hidden bg-[#071330] border border-[#0066FF]/35 min-h-[340px] lg:min-h-full group">
                {!imgError ? (
                  <img
                    src="/assets/sowmiyaa-about.jpg"
                    alt="Sowmiyaa E. — MERN Stack Developer, Web Developer, and Digital Marketer"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-white">
                    <UserCheck className="w-12 h-12 text-[#FF304F] mb-3" />
                    <p className="font-display font-bold text-lg">{PERSONAL_INFO.name}</p>
                    <p className="text-xs text-[#B8CBE8] mt-1">
                      MERN Stack Developer · Web Developer · Digital Marketer
                    </p>
                  </div>
                )}

                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050B18]/90 via-[#050B18]/45 to-transparent"
                  aria-hidden="true"
                />

                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
                  <div>
                    <p className="text-base font-bold text-white font-display">
                      {PERSONAL_INFO.name}
                    </p>
                    <p className="text-xs text-[#4DA6FF] font-medium">
                      Co-Founder · SoRa Innovative Solution
                    </p>
                  </div>
                  <span className="text-xs font-mono text-[#FF304F] font-semibold">
                    B.E. CSE
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Credibility Metrics Strip */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {PERSONAL_INFO.stats.map((stat, idx) => (
            <div
              key={idx}
              className="hero-kpi-card glass-navy-panel rounded-2xl p-5 card-3d-hover"
            >
              <p className="text-2xl sm:text-3xl font-extrabold font-display tabular-nums text-[#FF304F]">
                {stat.value}
              </p>
              <p className="text-sm font-semibold text-white mt-1">{stat.label}</p>
              <p className="text-xs text-[#B8CBE8] mt-0.5 font-mono">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
