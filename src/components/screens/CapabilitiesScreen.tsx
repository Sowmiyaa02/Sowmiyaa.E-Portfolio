import React, { useState } from 'react';
import {
  Globe,
  Layout,
  Layers,
  Palette,
  TrendingUp,
  FileText,
  Sparkles,
  Share2,
  Server,
  Database,
  Terminal,
  Wrench,
  ArrowUpRight,
  Check,
} from 'lucide-react';
import { SERVICES, SKILL_GROUPS } from '../../data/portfolioData';

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Globe,
  Layout,
  Layers,
  Palette,
  TrendingUp,
  FileText,
  Sparkles,
  Share2,
  Server,
  Database,
  Terminal,
  Wrench,
};

interface CapabilitiesScreenProps {
  onDiscussService: (topic: string) => void;
}

export const CapabilitiesScreen: React.FC<CapabilitiesScreenProps> = ({
  onDiscussService,
}) => {
  const [tab, setTab] = useState<'services' | 'skills'>('services');

  return (
    <div className="flex flex-col h-full gap-4">
      {/* Header + Segmented Control */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white font-display">
            <span className="text-[#43E6A8]">Skills</span> &amp; Services
          </h2>
          <p className="text-xs text-[#DCEBFF]/85 mt-0.5">
            Full-Stack Web Engineering · UI/UX Design · Digital Marketing &amp; Branding
          </p>
        </div>

        <div className="flex items-center p-1 rounded-xl bg-white/10 border border-white/20">
          <button
            type="button"
            onClick={() => setTab('services')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              tab === 'services' ? 'bg-white/25 text-white shadow-sm' : 'text-white/75 hover:text-white'
            }`}
          >
            Services ({SERVICES.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('skills')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              tab === 'skills' ? 'bg-white/25 text-white shadow-sm' : 'text-white/75 hover:text-white'
            }`}
          >
            Tech Stack ({SKILL_GROUPS.length})
          </button>
        </div>
      </div>

      {tab === 'services' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 overflow-y-auto glass-scroll pr-1 flex-1">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.icon] || Globe;
            return (
              <div
                key={service.id}
                className="cobalt-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center text-[#43E6A8] mb-3.5 group-hover:bg-[#43E6A8] group-hover:text-[#042D6E] transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white font-display mb-1.5">
                    {service.title}
                  </h3>
                  <p className="text-xs text-[#E6F1FF]/90 leading-relaxed mb-3.5">
                    {service.description}
                  </p>
                  <ul className="space-y-1.5 mb-4">
                    {service.deliverables.map((d, i) => (
                      <li key={i} className="flex items-start gap-1.5 text-[11px] text-[#DCEBFF]/85">
                        <Check className="w-3.5 h-3.5 text-[#43E6A8] shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onDiscussService(`Service Inquiry: ${service.title}`)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#43E6A8] hover:text-white pt-2.5 border-t border-white/15 cursor-pointer self-start"
                >
                  <span>Discuss Service</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 overflow-y-auto glass-scroll pr-1 flex-1">
          {SKILL_GROUPS.map((group) => {
            const Icon = ICON_MAP[group.icon] || Terminal;
            return (
              <div key={group.category} className="cobalt-card rounded-2xl p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center text-[#43E6A8]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white font-display">
                        {group.category}
                      </h3>
                      <p className="text-xs text-[#DCEBFF]/75">
                        {group.skills.length} Core Technologies
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded-lg bg-white/10 border border-white/15 text-xs font-medium text-white"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
