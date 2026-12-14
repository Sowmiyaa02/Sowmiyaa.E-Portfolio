import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Github,
  Linkedin,
  Instagram,
  Mail,
  Phone,
  MapPin,
  ArrowUp,
  ArrowRight,
  ChevronRight,
  Copy,
  Check,
  Briefcase,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const FOOTER_NAV = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Services', id: 'services' },
  { label: 'Experience', id: 'experience' },
  { label: 'Contact', id: 'contact' },
];

export const Footer: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !footerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.footer-sheet-animate', {
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 86%',
          once: true,
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 78;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <footer ref={footerRef} className="relative z-10 pt-10 pb-16 sm:pt-14 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Spacious Outer Transparent Glass Sheet matching reference glass window */}
        <div className="footer-sheet-animate footer-glass-sheet rounded-[28px] overflow-hidden relative">
          {/* Diagonal Light Reflection Glare Overlay */}
          <div
            className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.14)_0%,rgba(0,102,255,0.08)_45%,transparent_70%)]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-28 right-10 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(255,48,79,0.12)_0%,rgba(18,59,138,0.14)_45%,transparent_72%)]"
            aria-hidden="true"
          />

          {/* Top Glass Sheet Header Bar */}
          <div className="relative flex flex-wrap items-center justify-between gap-4 px-6 sm:px-10 py-4 border-b border-white/15 bg-white/[0.04]">
            <div className="flex items-center gap-3">
              <a
                href="#home"
                onClick={(e) => handleNavClick(e, 'home')}
                className="text-xl sm:text-2xl font-bold text-white font-display tracking-tight"
              >
                Sowmiyaa<span className="text-[#FF304F]">.E</span>
              </a>
              <span className="text-white/30 hidden sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="text-xs sm:text-sm text-[#DCEBFF]/90 hidden sm:inline">
                {PERSONAL_INFO.availability}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, 'contact')}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/25 hover:border-[#FF304F] bg-white/[0.06] hover:bg-[#FF304F]/20 text-xs font-medium text-white transition-all"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#FF304F]" />
              </a>

              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-white/25 hover:border-[#0066FF] bg-white/[0.06] hover:bg-[#123B8A]/50 text-xs font-medium text-white transition-all cursor-pointer"
              >
                <span>Top</span>
                <ArrowUp className="w-3.5 h-3.5 text-[#4DA6FF]" />
              </button>
            </div>
          </div>

          {/* Spacious Glass Sheet Main Content */}
          <div className="relative p-6 sm:p-10 lg:p-12 space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Left Panel: Closing Message, Identity & Social Circles */}
              <div className="lg:col-span-5 footer-glass-inner rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-7">
                <div className="space-y-4">
                  <p className="text-xs font-mono uppercase tracking-widest text-[#FF304F] font-semibold">
                    Closing Note
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display leading-snug text-balance">
                    Let&apos;s Engineer Your Next{' '}
                    <span className="keyword-glow-gradient">Digital Experience</span>.
                  </h2>
                  <p className="text-sm sm:text-base text-[#D5E4FA] leading-relaxed">
                    Thank you for visiting my portfolio. As a{' '}
                    <span className="text-white font-semibold">MERN Stack Developer</span>,{' '}
                    <span className="text-[#4DA6FF] font-semibold">Web Developer</span>, and{' '}
                    <span className="text-[#FF304F] font-semibold">Digital Marketer</span>, I
                    love collaborating with startups, brands, and teams to craft responsive,
                    scalable, and memorable web products.
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-white/15">
                  <p className="text-xs font-mono text-[#B8CBE8]">Connect on Social Platforms</p>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={PERSONAL_INFO.socials.linkedin.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="w-11 h-11 rounded-full bg-white/15 hover:bg-[#0066FF]/40 border border-white/25 hover:border-[#0066FF] flex items-center justify-center text-white transition-all card-3d-hover"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a
                      href={PERSONAL_INFO.socials.github.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="w-11 h-11 rounded-full bg-white/15 hover:bg-[#FF304F]/35 border border-white/25 hover:border-[#FF304F] flex items-center justify-center text-white transition-all card-3d-hover"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    <a
                      href={PERSONAL_INFO.socials.instagram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="w-11 h-11 rounded-full bg-white/15 hover:bg-[#FF304F]/35 border border-white/25 hover:border-[#FF304F] flex items-center justify-center text-white transition-all card-3d-hover"
                    >
                      <Instagram className="w-4 h-4" />
                    </a>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      aria-label="Direct Email"
                      className="w-11 h-11 rounded-full bg-white/15 hover:bg-[#0066FF]/40 border border-white/25 hover:border-[#0066FF] flex items-center justify-center text-white transition-all card-3d-hover"
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Middle Column: Navigation Links & Focus Areas */}
              <div className="lg:col-span-3 footer-glass-inner rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6">
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-widest text-[#4DA6FF] font-semibold mb-4">
                    Quick Navigation
                  </h3>
                  <ul className="grid grid-cols-2 lg:grid-cols-1 gap-2.5">
                    {FOOTER_NAV.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          onClick={(e) => handleNavClick(e, item.id)}
                          className="inline-flex items-center gap-2 text-sm text-[#D5E4FA] hover:text-white transition-colors group"
                        >
                          <ChevronRight className="w-3.5 h-3.5 text-[#0066FF] group-hover:text-[#FF304F] group-hover:translate-x-0.5 transition-all" />
                          <span>{item.label}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/15">
                  <p className="text-xs font-mono text-[#B8CBE8] mb-1">Agency &amp; Leadership</p>
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <Briefcase className="w-4 h-4 text-[#FF304F] shrink-0" />
                    <span>Co-Founder, SoRa Innovative Solution</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Full Contact Details */}
              <div className="lg:col-span-4 footer-glass-inner rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div className="space-y-5">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-[#FF304F] font-semibold">
                    Direct Contact Details
                  </h3>

                  {/* Email with Copy */}
                  <div className="flex items-start justify-between gap-3 pb-4 border-b border-white/15">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#123B8A]/60 border border-[#0066FF]/40 flex items-center justify-center text-[#FF304F] shrink-0">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[11px] font-mono text-[#B8CBE8]">Email Address</p>
                        <a
                          href={`mailto:${PERSONAL_INFO.email}`}
                          className="text-sm font-semibold text-white hover:text-[#4DA6FF] transition-colors break-all"
                        >
                          {PERSONAL_INFO.email}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="p-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-colors cursor-pointer shrink-0"
                    >
                      {copiedEmail ? (
                        <Check className="w-3.5 h-3.5 text-[#FF304F]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-3 pb-4 border-b border-white/15">
                    <div className="w-9 h-9 rounded-xl bg-[#123B8A]/60 border border-[#0066FF]/40 flex items-center justify-center text-[#4DA6FF] shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[11px] font-mono text-[#B8CBE8]">Phone &amp; WhatsApp</p>
                      <a
                        href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                        className="text-sm font-semibold text-white hover:text-[#4DA6FF] transition-colors"
                      >
                        {PERSONAL_INFO.phone}
                      </a>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#123B8A]/60 border border-[#0066FF]/40 flex items-center justify-center text-[#FF304F] shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[11px] font-mono text-[#B8CBE8]">Location</p>
                      <p className="text-sm font-semibold text-white">{PERSONAL_INFO.location}</p>
                    </div>
                  </div>
                </div>

                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, 'contact')}
                  className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-[#FF304F] hover:bg-[#0066FF] text-xs font-bold uppercase tracking-wider text-white shadow-[0_10px_28px_-8px_rgba(255,48,79,0.55)] transition-all"
                >
                  <span>Send a Message</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Bottom Copyright & Metadata Bar inside Glass Sheet */}
            <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B8CBE8]">
              <p className="text-center sm:text-left">
                © {new Date().getFullYear()} <span className="text-white font-semibold">{PERSONAL_INFO.name}</span> · MERN Stack Developer, Web Developer &amp; Digital Marketer.
              </p>
              <p className="font-mono text-white/80">
                B.E. Computer Science · M.A.M. College of Engineering
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
