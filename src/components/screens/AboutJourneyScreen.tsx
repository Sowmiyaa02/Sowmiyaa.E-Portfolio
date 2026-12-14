import React, { useState } from 'react';
import {
  GraduationCap,
  Briefcase,
  Code2,
  TrendingUp,
  Sparkles,
  Award,
  CheckCircle2,
  FileText,
} from 'lucide-react';
import { PERSONAL_INFO, EXPERIENCES } from '../../data/portfolioData';

interface AboutJourneyScreenProps {
  onOpenResume: () => void;
}

const HIGHLIGHT_ICONS = [GraduationCap, Briefcase, Code2, TrendingUp, Sparkles];

export const AboutJourneyScreen: React.FC<AboutJourneyScreenProps> = ({ onOpenResume }) => {
  const [tab, setTab] = useState<'profile' | 'experience'>('profile');

  return (
    <div className="flex flex-col h-full gap-4">
      {/* Screen Header + Segmented Switch */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white font-display">
            <span className="text-[#43E6A8]">About</span> &amp; Engineering Journey
          </h2>
          <p className="text-xs text-[#DCEBFF]/85 mt-0.5">
            Computer Science Engineering Graduate · Co-Founder, SoRa Innovative Solution
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="flex items-center p-1 rounded-xl bg-white/10 border border-white/20">
            <button
              type="button"
              onClick={() => setTab('profile')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'profile' ? 'bg-white/25 text-white shadow-sm' : 'text-white/75 hover:text-white'
              }`}
            >
              Profile &amp; Credentials
            </button>
            <button
              type="button"
              onClick={() => setTab('experience')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'experience' ? 'bg-white/25 text-white shadow-sm' : 'text-white/75 hover:text-white'
              }`}
            >
              Experience ({EXPERIENCES.length})
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#43E6A8]/60 bg-[#43E6A8]/15 hover:bg-[#43E6A8]/25 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <FileText className="w-3.5 h-3.5 text-[#43E6A8]" />
            <span>Resume</span>
          </button>
        </div>
      </div>

      {tab === 'profile' ? (
        <div className="flex flex-col gap-5 overflow-y-auto glass-scroll pr-1 flex-1">
          {/* Bio & Stats Split (No duplicate portrait) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-7 cobalt-inner-panel rounded-[20px] p-6 space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <p className="text-xs font-semibold text-[#43E6A8] uppercase tracking-wider">
                  Professional Summary
                </p>
                {PERSONAL_INFO.aboutText.map((paragraph, i) => (
                  <p key={i} className="text-sm sm:text-base text-[#E6F1FF] leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="pt-3 border-t border-white/15 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#DCEBFF]">
                <span>{PERSONAL_INFO.location}</span>
                <span aria-hidden="true">·</span>
                <span>{PERSONAL_INFO.email}</span>
                <span aria-hidden="true">·</span>
                <span>{PERSONAL_INFO.availability}</span>
              </div>
            </div>

            {/* 4 Key Stats Grid */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
              {PERSONAL_INFO.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="cobalt-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between"
                >
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#43E6A8] font-display tabular-nums">
                    {stat.value}
                  </p>
                  <div className="mt-3">
                    <p className="text-sm font-bold text-white leading-snug">{stat.label}</p>
                    <p className="text-xs text-[#DCEBFF]/80 mt-0.5">{stat.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 5 Core Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {PERSONAL_INFO.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              return (
                <div key={idx} className="cobalt-card rounded-2xl p-4 flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0 text-[#43E6A8]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white leading-snug">{item.label}</p>
                    <p className="text-xs text-[#DCEBFF]/85 mt-1">{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Experience & Education Timeline Inside Glass Stage */
        <div className="space-y-4 overflow-y-auto glass-scroll pr-1 flex-1">
          {EXPERIENCES.map((item) => {
            const isEducation = item.id === 'college';
            const isLeadership = item.id === 'sora';
            const Icon = isEducation ? GraduationCap : isLeadership ? Award : Briefcase;

            return (
              <div key={item.id} className="cobalt-card rounded-2xl p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center text-[#43E6A8] shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white font-display">{item.role}</h3>
                      <p className="text-xs font-medium text-[#43E6A8]">{item.organization}</p>
                    </div>
                  </div>
                  <p className="text-xs font-mono text-[#DCEBFF] self-start sm:self-center">
                    {item.badge} · {item.period}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-[#E6F1FF] leading-relaxed mb-3">
                  {item.desc}
                </p>

                <ul className="space-y-1.5">
                  {item.achievements.map((ach, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-[#DCEBFF]/90">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#43E6A8] shrink-0 mt-0.5" />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
