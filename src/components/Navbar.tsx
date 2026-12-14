import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const sections = NAV_LINKS.map((l) => l.href.substring(1));
      for (const section of [...sections].reverse()) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 170) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const id = href.substring(1);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -78;
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#050B18]/85 backdrop-blur-xl border-b border-[#0066FF]/30 py-3 shadow-[0_10px_35px_rgba(0,102,255,0.18)]'
          : 'bg-[#050B18]/45 backdrop-blur-md border-b border-[#0066FF]/15 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="text-xl sm:text-2xl font-bold tracking-tight text-white font-display whitespace-nowrap shrink-0"
          >
            Sowmiyaa<span className="text-[#FF304F]">.E</span>
          </a>

          {/* Zone 2: Clean Horizontal Navigation Links */}
          <nav
            className="hidden md:flex items-center gap-6 lg:gap-7"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 group ${
                    isActive ? 'text-white' : 'text-[#B8CBE8] hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full transition-all duration-200 ${
                      isActive
                        ? 'bg-gradient-to-r from-[#0066FF] to-[#FF304F] opacity-100 scale-x-100'
                        : 'bg-[#0066FF] opacity-0 scale-x-0 group-hover:opacity-80 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#123B8A] hover:bg-[#FF304F] border border-[#0066FF]/50 hover:border-[#FF304F] rounded-xl transition-all duration-200 shadow-[0_0_24px_-6px_rgba(0,102,255,0.5)] whitespace-nowrap shrink-0"
            >
              Let&apos;s Talk
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-xl bg-[#123B8A]/35 border border-[#0066FF]/35 text-white hover:border-[#FF304F] transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#050B18]/95 backdrop-blur-xl border-b border-[#0066FF]/30 px-4 pt-3 pb-5 space-y-1.5 shadow-2xl">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`block px-4 py-2.5 text-sm font-medium rounded-xl transition-colors ${
                  isActive
                    ? 'text-white bg-[#123B8A]/50 border border-[#FF304F]/50'
                    : 'text-[#B8CBE8] hover:text-white hover:bg-[#123B8A]/25'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="pt-2">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="flex items-center justify-center w-full px-5 py-3 text-sm font-semibold text-white bg-[#FF304F] hover:bg-[#123B8A] rounded-xl transition-colors"
            >
              Let&apos;s Talk
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
