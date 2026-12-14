import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Layout,
  Server,
  Database,
  Terminal,
  Palette,
  Wrench,
  TrendingUp,
} from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Layout,
  Server,
  Database,
  Terminal,
  Palette,
  Wrench,
  TrendingUp,
};

const FEATURED_TECH = new Set([
  'React.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Digital Marketing',
  'JavaScript (ES6+)',
]);

export const Skills: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.skill-glass-card', {
        y: 26,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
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
    <section id="skills" ref={sectionRef} className="py-20 sm:py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#FF304F] mb-2 font-mono">
            Technical Stack
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-display tracking-tight text-balance">
            Core Technologies &amp; <span className="keyword-glow-gradient">MERN Capabilities</span>.
          </h2>
          <p className="text-base sm:text-lg text-[#D5E4FA] mt-4 leading-relaxed">
            Built across the full web stack—from interactive{' '}
            <span className="text-[#4DA6FF] font-semibold">React.js</span> frontends and{' '}
            <span className="text-[#FF304F] font-semibold">Node.js</span> APIs to modern databases,
            UI/UX tooling, and{' '}
            <span className="text-[#FF304F] font-semibold">Digital Marketing</span>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_GROUPS.map((group) => {
            const Icon = ICON_MAP[group.icon] || Terminal;
            return (
              <div
                key={group.category}
                className="skill-glass-card glass-navy-panel rounded-2xl p-6 card-3d-hover flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3.5 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-[#123B8A]/65 border border-[#0066FF]/45 flex items-center justify-center text-[#4DA6FF]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white font-display">
                        {group.category}
                      </h3>
                      <p className="text-xs font-mono text-[#B8CBE8]">
                        {group.skills.length} Technologies
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => {
                      const isFeatured = FEATURED_TECH.has(skill);
                      return (
                        <span
                          key={skill}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                            isFeatured
                              ? 'bg-[#FF304F]/15 border-[#FF304F]/50 text-white shadow-[0_0_16px_-6px_rgba(255,48,79,0.65)]'
                              : 'glass-navy-subpanel text-[#D5E4FA] hover:border-[#0066FF] hover:text-white'
                          }`}
                        >
                          {skill}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
