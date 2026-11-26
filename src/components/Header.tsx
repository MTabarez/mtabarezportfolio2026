import React, { useState, useEffect } from 'react';
import { SiteMode } from '../types';
import { Sliders, Menu } from 'lucide-react';
import { BritishFlagIcon, LatamIcon } from './ModeIcons';
import { getTranslation } from '../data/translations';

interface HeaderProps {
  activeMode: SiteMode;
  onToggleMode: (mode: SiteMode) => void;
  onOpenAccessibility: () => void;
  onOpenMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeMode,
  onToggleMode,
  onOpenAccessibility,
  onOpenMenu,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const t = getTranslation(activeMode);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Detect current section on scroll
      const sections = ['contact', 'about', 'services', 'work'];
      const scrollPos = window.scrollY + 200;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'work', label: t.nav.work },
    { id: 'services', label: t.nav.services },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
  ];

  return (
    <header
      style={
        isScrolled
          ? {
              backgroundColor: 'var(--nav-scrolled-bg)',
              backdropFilter: 'blur(22px) saturate(165%)',
              WebkitBackdropFilter: 'blur(22px) saturate(165%)',
            }
          : undefined
      }
      className={`z-40 transition-all duration-300 ${
        isScrolled
          ? 'fixed top-3 inset-x-4 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-[92%] md:max-w-[960px] rounded-full shadow-[0_12px_36px_-10px_rgba(0,0,0,0.22)]'
          : 'sticky top-0 w-full bg-[var(--nav-bg)]'
      }`}
    >
      {/* Skip-to-content accessibility link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 z-50 px-4 py-2 bg-black text-white rounded-lg text-xs font-bold"
      >
        Skip to main content
      </a>

      <div
        className={`mx-auto flex items-center justify-between gap-2 transition-all duration-300 ${
          isScrolled
            ? 'p-2'
            : 'max-w-[1440px] px-4 sm:px-8 py-3.5 sm:py-4'
        }`}
      >
        {/* Zone 1: Brand Wordmark (exact h-10 circle MT on scroll) */}
        <a
          href="#"
          className="text-base sm:text-lg font-black tracking-tight text-[var(--text-primary)] hover:opacity-80 transition-all whitespace-nowrap flex items-center shrink-0"
        >
          {isScrolled ? (
            <span
              className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-black tracking-wider shadow-xs transition-colors duration-300 ${
                activeMode === 'latam'
                  ? 'bg-[#076818] text-[#F6D332]'
                  : 'bg-[#121212] text-white dark:bg-[#F6F4EE] dark:text-[#121212]'
              }`}
            >
              MT
            </span>
          ) : (
            'MARIANNE TABAREZ'
          )}
        </a>

        {/* Zone 2: Navigation Links centered equidistantly between Brand Wordmark and Language Toggle in both languages */}
        <div className="hidden md:flex flex-1 items-center justify-center min-w-0">
          <nav
            aria-label="Primary"
            className="flex items-center gap-1 lg:gap-1.5 h-10"
          >
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`h-10 py-0 px-3.5 lg:px-4 rounded-full inline-flex items-center justify-center whitespace-nowrap uppercase tracking-wider text-xs font-black transition-all duration-200 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-main)] ${
                    isActive
                      ? 'bg-[var(--text-primary)] text-[var(--bg-main)] shadow-xs'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Zone 3: Actions (Flag/Latam Mode Switch + Accessibility + Menu Trigger — all exact h-10) */}
        <div className="flex items-center gap-2 h-10 shrink-0">
          {/* INTL / LATAM Mode Switch (Desktop only, exact h-10 height with zero outer vertical padding) */}
          <div
            role="group"
            aria-label="Design system visual mode"
            className="hidden md:flex h-10 p-0 rounded-full bg-black/[0.06] dark:bg-white/10 items-center text-xs font-bold"
          >
            {/* INTL (British Flag Icon) */}
            <button
              type="button"
              onClick={() => onToggleMode('international')}
              aria-pressed={activeMode === 'international'}
              title="INTL: English language, editorial contrast, restrained palette"
              className={`h-10 py-0 px-3.5 rounded-full flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer whitespace-nowrap uppercase tracking-wider font-extrabold ${
                activeMode === 'international'
                  ? 'bg-[#121212] text-white dark:bg-[#F6F4EE] dark:text-[#121212] shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <BritishFlagIcon className="w-4 h-2.5" />
              <span>INTL</span>
            </button>

            {/* LATAM (Latin America Map Icon) */}
            <button
              type="button"
              onClick={() => onToggleMode('latam')}
              aria-pressed={activeMode === 'latam'}
              title="LATAM: Idioma Español, paleta cálida latinoamericana, bloques de color sólido"
              className={`h-10 py-0 px-3.5 rounded-full flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer whitespace-nowrap uppercase tracking-wider font-extrabold ${
                activeMode === 'latam'
                  ? 'bg-[#076818] text-white shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <LatamIcon className="w-4 h-4" />
              <span>LATAM</span>
            </button>
          </div>

          {/* Accessibility Preferences Trigger Button (Desktop only; exact w-10 h-10) */}
          <button
            onClick={onOpenAccessibility}
            aria-label="Open accessibility preferences"
            title="Accessibility settings"
            className="hidden md:flex w-10 h-10 rounded-full border border-[var(--card-border)] bg-[var(--card-surface)] hover:bg-black/5 dark:hover:bg-white/5 items-center justify-center text-[var(--text-primary)] transition-colors focus-visible:ring-2 focus-visible:ring-black cursor-pointer shadow-xs shrink-0"
          >
            <Sliders className="w-4 h-4" />
          </button>

          {/* Single Menu Trigger (exact w-10 h-10) */}
          <button
            onClick={onOpenMenu}
            aria-label="Open navigation menu"
            className="w-10 h-10 rounded-full bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:opacity-90 flex items-center justify-center transition-opacity focus-visible:ring-2 focus-visible:ring-black cursor-pointer shadow-xs shrink-0"
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
