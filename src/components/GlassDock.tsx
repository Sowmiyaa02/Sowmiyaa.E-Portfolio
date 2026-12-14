import React from 'react';
import { Home, FolderKanban, UserCheck, BarChart2, MessageCircle } from 'lucide-react';

export type ScreenId = 'home' | 'projects' | 'about' | 'capabilities' | 'contact';

export interface DockItem {
  id: ScreenId;
  label: string;
  shortLabel: string;
  icon: React.FC<{ className?: string }>;
}

export const SCREEN_ITEMS: DockItem[] = [
  { id: 'home', label: 'Home', shortLabel: 'Home', icon: Home },
  { id: 'projects', label: 'Projects Slideshow', shortLabel: 'Projects', icon: FolderKanban },
  { id: 'about', label: 'About & Journey', shortLabel: 'About', icon: UserCheck },
  { id: 'capabilities', label: 'Skills & Services', shortLabel: 'Skills', icon: BarChart2 },
  { id: 'contact', label: 'Contact Me', shortLabel: 'Contact', icon: MessageCircle },
];

interface GlassDockProps {
  activeScreen: ScreenId;
  onSelectScreen: (screen: ScreenId) => void;
}

export const GlassDock: React.FC<GlassDockProps> = ({ activeScreen, onSelectScreen }) => {
  return (
    <>
      {/* Desktop Floating Left Vertical Glass Pill Dock */}
      <aside
        className="hidden lg:flex flex-col items-center justify-center gap-4 px-3 py-6 rounded-full cobalt-glass-dock shrink-0 z-30"
        aria-label="Portfolio screen navigation"
      >
        {SCREEN_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeScreen === item.id;
          return (
            <div key={item.id} className="relative group">
              <button
                type="button"
                onClick={() => onSelectScreen(item.id)}
                aria-label={item.label}
                aria-current={isActive ? 'page' : undefined}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-white/25 border border-white/45 text-white shadow-[0_6px_18px_rgba(3,30,78,0.35)] scale-105'
                    : 'text-white/80 hover:text-white hover:bg-white/15 border border-transparent'
                }`}
              >
                <Icon className="w-5 h-5 stroke-[1.8]" />
              </button>

              {/* Floating Hover Label */}
              <span
                className="pointer-events-none opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-2 transition-all duration-150 absolute left-full top-1/2 -translate-y-1/2 ml-2 px-3 py-1.5 rounded-lg bg-[#042D6E]/95 border border-white/25 text-xs font-medium text-white whitespace-nowrap shadow-xl z-50"
                role="tooltip"
              >
                {item.label}
              </span>
            </div>
          );
        })}
      </aside>

      {/* Mobile & Tablet Floating Bottom Glass Dock (compact <= 60px) */}
      <nav
        className="lg:hidden fixed bottom-3 left-3 right-3 z-40 h-14 px-2 rounded-2xl cobalt-glass-dock flex items-center justify-around"
        aria-label="Mobile screen navigation"
      >
        {SCREEN_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeScreen === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectScreen(item.id)}
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 px-3 py-1.5 rounded-xl transition-all cursor-pointer min-w-[54px] ${
                isActive
                  ? 'bg-white/25 text-white border border-white/35'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4 stroke-[1.9]" />
              <span className="text-[10px] font-medium leading-none whitespace-nowrap">
                {item.shortLabel}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
