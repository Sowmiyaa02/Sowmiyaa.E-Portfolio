import React, { useState } from 'react';
import { ArrowRight, Github, Linkedin, Instagram, FileText, UserCheck } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

interface HomeScreenProps {
  onExploreProjects: () => void;
  onOpenResume: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onExploreProjects,
  onOpenResume,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 h-full items-stretch">
      {/* Left Column: Inner Glass Card + Circular Social Controls */}
      <div className="lg:col-span-7 flex flex-col justify-between gap-6">
        {/* Inner Frosted Bordered Box matching Reference Layout */}
        <div className="cobalt-inner-panel rounded-[22px] p-6 sm:p-8 lg:p-10 flex flex-col justify-center flex-1">
          <h1 className="text-3xl sm:text-4xl xl:text-[2.75rem] font-extrabold text-white leading-[1.15] font-display text-balance">
            <span className="text-[#43E6A8]">Full Stack</span> Dev &amp; Design:{' '}
            <br className="hidden sm:block" />
            Fueling Creativity with Technical Expertise
          </h1>

          <p className="text-sm sm:text-base text-[#E6F1FF] leading-relaxed mt-5 max-w-xl">
            I&apos;m{' '}
            <span className="text-[#43E6A8] font-semibold">{PERSONAL_INFO.name}</span>, an{' '}
            {PERSONAL_INFO.role} and Co-Founder of SoRa Innovative Solution based in{' '}
            {PERSONAL_INFO.location}. I build modern, responsive websites and meaningful
            digital experiences.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreProjects}
              className="mint-cta-btn px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold tracking-wider text-white uppercase inline-flex items-center gap-2.5 cursor-pointer whitespace-nowrap"
            >
              <span>Explore My Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="px-5 py-3 rounded-full border border-white/25 hover:border-[#43E6A8] bg-white/[0.06] hover:bg-white/[0.14] text-xs sm:text-sm font-semibold text-white inline-flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap"
            >
              <FileText className="w-4 h-4 text-[#43E6A8]" />
              <span>View Resume</span>
            </button>
          </div>
        </div>

        {/* Bottom Circular Frosted Glass Social Buttons + Unboxed Metadata */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-1">
          <div className="flex items-center gap-3.5">
            <a
              href={PERSONAL_INFO.socials.github.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="w-12 h-12 rounded-full cobalt-circle-btn flex items-center justify-center text-white"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={PERSONAL_INFO.socials.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="w-12 h-12 rounded-full cobalt-circle-btn flex items-center justify-center text-white"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={PERSONAL_INFO.socials.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Profile"
              className="w-12 h-12 rounded-full cobalt-circle-btn flex items-center justify-center text-white"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              aria-label="Download Resume"
              className="w-12 h-12 rounded-full cobalt-circle-btn flex items-center justify-center text-white cursor-pointer"
            >
              <FileText className="w-5 h-5" />
            </button>
          </div>

          <p className="text-xs text-[#DCEBFF]/85 font-medium hidden sm:block">
            8+ Live Projects <span aria-hidden="true">·</span> B.E. Computer Science Engineering
          </p>
        </div>
      </div>

      {/* Right Column: Tall Rounded Portrait Card (Single Authentic Photo in App) */}
      <div className="lg:col-span-5 flex items-stretch">
        <div className="relative w-full rounded-[22px] overflow-hidden border border-white/25 bg-[#2A72C8]/45 shadow-2xl min-h-[320px] sm:min-h-[380px] lg:min-h-full group">
          {!imgError ? (
            <img
              src="/assets/sowmiyaa-about.jpg"
              alt="Sowmiyaa E. — Full Stack Developer and Co-Founder of SoRa Innovative Solution"
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-white">
              <UserCheck className="w-12 h-12 text-[#43E6A8] mb-3" />
              <p className="font-display font-bold text-lg">{PERSONAL_INFO.name}</p>
              <p className="text-xs text-[#DCEBFF] mt-1">{PERSONAL_INFO.role}</p>
            </div>
          )}

          {/* Measured Bottom Contrast Scrim */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#032357]/85 via-[#032357]/40 to-transparent"
            aria-hidden="true"
          />

          <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-2">
            <div>
              <p className="text-sm font-bold text-white font-display">{PERSONAL_INFO.name}</p>
              <p className="text-xs text-[#43E6A8] font-medium">
                Co-Founder · SoRa Innovative Solution
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
