import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  GraduationCap,
  Briefcase,
  Code2,
  TrendingUp,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const HIGHLIGHT_ICONS = [GraduationCap, Briefcase, Code2, TrendingUp, Sparkles];

export const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-glass-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-20 sm:py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="about-glass-reveal max-w-3xl mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#FF304F] mb-2 font-mono">
            About Me
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-display tracking-tight text-balance">
            Combining <span className="keyword-glow-gradient">Full Stack Engineering</span> with
            Creative Digital Strategy.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Narrative Bio Glass Panel */}
          <div className="about-glass-reveal lg:col-span-6 glass-navy-panel rounded-3xl p-7 sm:p-9 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <h3 className="text-xl font-bold text-white font-display">
                My Story &amp; Focus
              </h3>
              <p className="text-base text-[#D5E4FA] leading-relaxed">
                I&apos;m <span className="text-white font-semibold">Sowmiyaa E.</span>, a Computer
                Science Engineering graduate and Co-Founder of{' '}
                <span className="text-[#4DA6FF] font-semibold">SoRa Innovative Solution</span>. I
                have hands-on experience in{' '}
                <span className="text-[#FF304F] font-semibold">Web Development</span>,{' '}
                <span className="text-[#4DA6FF] font-semibold">MERN Stack Developer</span>{' '}
                workflows,{' '}
                <span className="text-[#FF304F] font-semibold">Digital Marketing</span>, UI/UX
                design, branding, and digital solutions.
              </p>
              <p className="text-base text-[#D5E4FA] leading-relaxed">
                {PERSONAL_INFO.aboutText[1]}
              </p>
            </div>

            <div className="pt-5 border-t border-[#0066FF]/25 flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm text-[#B8CBE8]">
              <span className="inline-flex items-center gap-2 text-white">
                <CheckCircle2 className="w-4 h-4 text-[#FF304F]" />
                <span>{PERSONAL_INFO.location}</span>
              </span>
              <span className="inline-flex items-center gap-2 text-white">
                <CheckCircle2 className="w-4 h-4 text-[#0066FF]" />
                <span>React.js · Node.js · MongoDB · Express.js</span>
              </span>
            </div>
          </div>

          {/* 5 Core Highlights Glass Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PERSONAL_INFO.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              const isFullSpan = idx === PERSONAL_INFO.highlights.length - 1;
              return (
                <div
                  key={idx}
                  className={`about-glass-reveal glass-navy-panel rounded-2xl p-5 card-3d-hover flex items-start gap-3.5 ${
                    isFullSpan ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-[#123B8A]/60 border border-[#0066FF]/40 flex items-center justify-center shrink-0 text-[#FF304F]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-bold text-white leading-snug">
                      {item.label}
                    </h4>
                    <p className="text-xs text-[#B8CBE8] mt-1 font-mono">{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
