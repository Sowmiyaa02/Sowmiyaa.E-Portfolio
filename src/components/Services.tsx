import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Globe,
  Layout,
  Layers,
  Palette,
  TrendingUp,
  FileText,
  Sparkles,
  Share2,
  ArrowUpRight,
  Check,
} from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Globe,
  Layout,
  Layers,
  Palette,
  TrendingUp,
  FileText,
  Sparkles,
  Share2,
};

interface ServicesProps {
  onSelectService?: (serviceTitle: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.service-glass-card', {
        y: 26,
        opacity: 0,
        duration: 0.6,
        stagger: 0.07,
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
    <section id="services" ref={sectionRef} className="py-20 sm:py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#FF304F] mb-2 font-mono">
            Services &amp; Capabilities
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-display tracking-tight text-balance">
            End-to-End <span className="keyword-glow-gradient">Web Development</span> &amp;{' '}
            <span className="neon-red-glow">Digital Marketing</span>.
          </h2>
          <p className="text-base sm:text-lg text-[#D5E4FA] mt-4 leading-relaxed">
            Delivering complete client solutions across{' '}
            <span className="text-[#4DA6FF] font-semibold">Full Stack Development</span>, UI/UX
            prototyping, and growth-focused brand campaigns.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.icon] || Globe;
            return (
              <div
                key={service.id}
                className="service-glass-card glass-navy-panel rounded-2xl p-6 card-3d-hover flex flex-col justify-between group"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#123B8A]/65 border border-[#0066FF]/45 flex items-center justify-center text-[#4DA6FF] mb-5 group-hover:bg-[#FF304F] group-hover:border-[#FF304F] group-hover:text-white transition-all">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="text-lg font-bold text-white font-display mb-2.5 group-hover:text-[#4DA6FF] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#D5E4FA] leading-relaxed mb-5">
                    {service.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {service.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-[#B8CBE8]">
                        <Check className="w-3.5 h-3.5 text-[#FF304F] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectService?.(`Service Inquiry: ${service.title}`)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-white hover:text-[#FF304F] transition-colors pt-3.5 border-t border-[#0066FF]/20 cursor-pointer self-start"
                >
                  <span>Discuss Service</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#FF304F]" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
