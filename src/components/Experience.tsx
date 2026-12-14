import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, GraduationCap, Award, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export const Experience: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.timeline-glass-card', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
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

  return (
    <section id="experience" ref={sectionRef} className="py-20 sm:py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#FF304F] mb-2 font-mono">
            Journey &amp; Milestones
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-display tracking-tight text-balance">
            Experience &amp; <span className="keyword-glow-gradient">Education</span>.
          </h2>
          <p className="text-base sm:text-lg text-[#D5E4FA] mt-4 leading-relaxed">
            Academic training in Computer Science Engineering, specialized full-stack instruction,
            internships, and leadership at{' '}
            <span className="text-[#4DA6FF] font-semibold">SoRa Innovative Solution</span>.
          </p>
        </div>

        <div className="relative pl-6 sm:pl-10 border-l border-[#0066FF]/40 space-y-7">
          {EXPERIENCES.map((item) => {
            const isEducation = item.id === 'college';
            const isLeadership = item.id === 'sora';
            const Icon = isEducation ? GraduationCap : isLeadership ? Award : Briefcase;

            return (
              <div key={item.id} className="timeline-glass-card relative">
                {/* Timeline Node */}
                <span
                  className={`absolute -left-[33px] sm:-left-[49px] top-6 w-4 h-4 rounded-full bg-[#050B18] border-2 ${
                    isLeadership
                      ? 'border-[#FF304F] shadow-[0_0_14px_rgba(255,48,79,0.8)]'
                      : 'border-[#0066FF] shadow-[0_0_14px_rgba(0,102,255,0.75)]'
                  }`}
                  aria-hidden="true"
                />

                <div className="glass-navy-panel rounded-2xl p-6 sm:p-8 card-3d-hover">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-[#123B8A]/65 border border-[#0066FF]/45 flex items-center justify-center text-[#FF304F] shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-white font-display">
                          {item.role}
                        </h3>
                        <p className="text-sm font-semibold text-[#4DA6FF]">
                          {item.organization}
                        </p>
                      </div>
                    </div>

                    <p className="text-xs font-mono text-[#B8CBE8] self-start sm:self-center">
                      {item.badge} · <span className="text-[#FF304F] font-semibold">{item.period}</span>
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-[#D5E4FA] leading-relaxed mb-4">
                    {item.desc}
                  </p>

                  <ul className="space-y-2">
                    {item.achievements.map((ach, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#B8CBE8]">
                        <CheckCircle2 className="w-4 h-4 text-[#FF304F] shrink-0 mt-0.5" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
