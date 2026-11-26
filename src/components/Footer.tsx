import React, { useState, useEffect, useRef } from 'react';
import { SiteMode } from '../types';
import { ArrowUpRight, Mail, Linkedin, FileText, ArrowUp, Phone, Heart } from 'lucide-react';
import { ContactForm } from './ContactForm';
import { getTranslation } from '../data/translations';

interface FooterProps {
  mode: SiteMode;
  onOpenCV: () => void;
  onReopenIntro?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ mode, onOpenCV }) => {
  const [isHappy, setIsHappy] = useState(false);
  const [interactionCount, setInteractionCount] = useState(0);
  const [speechPhrase, setSpeechPhrase] = useState<string | null>(null);
  const footerRef = useRef<HTMLElement>(null);
  const streamTimeoutRef = useRef<number | null>(null);
  const t = getTranslation(mode);

  const phrases = [
    '¡Wooo! 🚀',
    '¡Hagamos magia! ✨',
    'Ready to design! 🎨',
    '¡Hablemos de UX! 💬',
    '¡Mucho gusto! ✦',
  ];

  // Trigger happy status change and speech without layout jumps
  const triggerHappy = () => {
    setIsHappy(true);
    setInteractionCount((c) => c + 1);
    setSpeechPhrase(phrases[interactionCount % phrases.length]);

    if (streamTimeoutRef.current) clearTimeout(streamTimeoutRef.current);
    streamTimeoutRef.current = window.setTimeout(() => {
      setIsHappy(false);
      setSpeechPhrase(null);
    }, 2200);
  };

  const handleStreamEnd = () => {
    if (streamTimeoutRef.current) clearTimeout(streamTimeoutRef.current);
    setIsHappy(false);
    setSpeechPhrase(null);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // If user presses Spacebar and isn't typing in an input/textarea
      if (
        e.code === 'Space' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        triggerHappy();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (streamTimeoutRef.current) clearTimeout(streamTimeoutRef.current);
    };
  }, [isHappy, interactionCount]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isLatam = mode === 'latam';
  const showHappyAvatar = isHappy || Boolean(speechPhrase);
  const currentYear = new Date().getFullYear();
  const marqueeItems = [0, 1, 2, 3];

  return (
    <footer
      ref={footerRef}
      id="contact"
      style={{
        backgroundColor: 'var(--footer-bg)',
        color: 'var(--footer-text)',
      }}
      className="pt-20 sm:pt-28 pb-16 sm:pb-20 rounded-t-[40px] sm:rounded-t-[56px] transition-colors duration-300 relative overflow-hidden"
    >
      {/* 1. GIGANTIC CIRCULATING MARQUEE: Slow, serene editorial drift with dynamic current year */}
      <div className="w-full overflow-hidden py-4 border-b border-white/10 select-none opacity-85 hover:opacity-100 transition-opacity">
        <div className="flex w-max whitespace-nowrap animate-[marquee_95s_linear_infinite] motion-reduce:animate-none will-change-transform">
          <div className="flex items-center shrink-0">
            {marqueeItems.map((i) => (
              <span
                key={'mq-a-' + i}
                className="text-6xl sm:text-8xl md:text-9xl font-black tracking-tighter text-white/20 uppercase px-8 select-none transition-colors hover:text-white/35"
              >
                MARIANNE TABAREZ &nbsp;✦&nbsp; {currentYear} &nbsp;✦&nbsp;
              </span>
            ))}
          </div>
          <div className="flex items-center shrink-0" aria-hidden="true">
            {marqueeItems.map((i) => (
              <span
                key={'mq-b-' + i}
                className="text-6xl sm:text-8xl md:text-9xl font-black tracking-tighter text-white/20 uppercase px-8 select-none transition-colors hover:text-white/35"
              >
                MARIANNE TABAREZ &nbsp;✦&nbsp; {currentYear} &nbsp;✦&nbsp;
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 mt-12 sm:mt-16">
        {/* Playful Top Callout with Interactive Happy Avatar */}
        <div className="pb-12 sm:pb-16 border-b border-white/15">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
            <span className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-white/90">
              {t.footer.kicker}
            </span>
            <span className="text-[11px] font-semibold text-white/70 tracking-wider">
              {t.footer.spacePrompt}
            </span>
          </div>

          <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-6">
            {/* Title: Fluid typographical reaction with playful stretched stream on Space / click */}
            <div
              onClick={triggerHappy}
              className="relative w-full md:flex-1 min-w-0 overflow-hidden flex items-end min-h-[56px] sm:min-h-[72px] md:min-h-[88px] cursor-pointer"
            >
              {isHappy ? (
                <h2
                  key={interactionCount}
                  onAnimationEnd={handleStreamEnd}
                  className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none text-white whitespace-nowrap select-none animate-[streamTextOnce_2.1s_linear_forwards] motion-reduce:animate-none will-change-transform"
                >
                  {isLatam ? 'Hableeeeeeeeeeeeeeemos!!' : 'Let’s taaaaaaaaaaaaaalk!!'}
                </h2>
              ) : (
                <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none text-white transition-opacity duration-200 select-none">
                  {t.footer.letsTalk}
                </h2>
              )}
            </div>

            {/* Interactive Character: 100% aligned to the base, rock solid with no layout jumps */}
            <div className="relative shrink-0 z-30 self-end">
              {/* Dynamic Speech Bubble: Pure CSS smooth entrance */}
              <div
                style={{
                  opacity: speechPhrase ? 1 : 0,
                  transform: speechPhrase ? 'translateY(0) scale(1)' : 'translateY(6px) scale(0.95)',
                  pointerEvents: speechPhrase ? 'auto' : 'none',
                  transition: 'opacity 220ms ease, transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className={`absolute -top-12 sm:-top-14 right-2 sm:right-4 px-3.5 py-1.5 rounded-2xl font-black text-xs shadow-xl whitespace-nowrap z-40 ${
                  isLatam ? 'bg-[#F6D332] text-[#1a401d]' : 'bg-[#F6F4EE] text-[#121212]'
                }`}
              >
                {speechPhrase || ''}
                <div
                  className={`absolute top-full right-6 border-4 border-transparent ${
                    isLatam ? 'border-t-[#F6D332]' : 'border-t-[#F6F4EE]'
                  }`}
                />
              </div>

              <button
                type="button"
                onClick={triggerHappy}
                aria-label="Haz clic para saludar a Marianne"
                className="relative cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-2xl p-0 select-none block"
              >
                {/* Fixed-position box: both aligned images stay anchored with zero movement */}
                <div className="relative w-28 h-28 sm:w-32 sm:h-32">
                  {/* Normal State: always solid underneath so silhouette never flickers or shifts */}
                  <img
                    src="/assets/aistudio/marianne_normal_transparent.png?v=2"
                    alt="Marianne Tabarez Avatar Normal"
                    className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                    draggable={false}
                  />

                  {/* Happy State: pixel-aligned expression morph blooming smoothly from center of face */}
                  <img
                    src="/assets/aistudio/marianne_happy_transparent.png?v=2"
                    alt="Marianne Tabarez Avatar Feliz"
                    style={{
                      opacity: showHappyAvatar ? 1 : 0,
                      clipPath: showHappyAvatar
                        ? 'circle(75% at 50% 52%)'
                        : 'circle(0% at 50% 52%)',
                      transition:
                        'opacity 280ms cubic-bezier(0.22, 1, 0.36, 1), clip-path 380ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                    className="absolute inset-0 w-full h-full object-contain pointer-events-none will-change-[opacity,clip-path]"
                    draggable={false}
                  />
                </div>
              </button>
            </div>
          </div>

          <p className="text-base sm:text-lg text-white/80 max-w-lg mt-4 leading-relaxed">
            {isLatam
              ? 'Disponible para roles de diseño de producto, sistemas de diseño enterprise y colaboraciones globales.'
              : 'Available for product design roles, enterprise design systems, and select global engagements.'}
          </p>
        </div>

        {/* Striking Interactive Contact Form (Takes full available width) */}
        <ContactForm mode={mode} />

        {/* Contact Links & Information Grid */}
        <div className="py-14 sm:py-18 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 border-b border-white/15">
          {/* Col 1: Direct Email & Phone */}
          <div>
            <span className="text-xs font-semibold text-white/70 block mb-2">
              {t.footer.directContact}
            </span>
            <a
              href="mailto:say-hi@mtabarez.com"
              className="text-lg sm:text-xl font-bold text-white hover:text-white/75 focus-visible:ring-white transition-colors flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 rounded-md"
            >
              <span>say-hi@mtabarez.com</span>
              <ArrowUpRight className="w-4 h-4 text-white" />
            </a>
            <a
              href="tel:+56981878086"
              className="text-sm font-semibold text-white/80 hover:text-white transition-colors flex items-center gap-1.5 mt-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-md"
            >
              <Phone className="w-3.5 h-3.5 opacity-70" />
              <span>+56981878086</span>
            </a>
          </div>

          {/* Col 2: Social & Profiles ("También estoy en") */}
          <div>
            <span className="text-xs font-semibold text-white/70 block mb-2">
              {t.footer.profiles}
            </span>
            <div className="space-y-2.5 text-sm font-semibold">
              <div>
                <a
                  href="https://linkedin.com/in/mtabareza"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/90 hover:text-white/70 focus-visible:ring-white flex items-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 rounded-md"
                >
                  <Linkedin className="w-4 h-4 shrink-0" />
                  <span>LinkedIn / mtabareza</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                </a>
              </div>
              <div>
                <a
                  href="https://dribbble.com/mtabarez"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/90 hover:text-white/70 focus-visible:ring-white flex items-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 rounded-md"
                >
                  <span
                    className={`w-4 h-4 rounded-full font-black text-[10px] flex items-center justify-center shrink-0 ${
                      isLatam ? 'bg-pink-500/20 text-pink-400' : 'bg-white/15 text-white'
                    }`}
                  >
                    Db
                  </span>
                  <span>Dribbble / mtabarez</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                </a>
              </div>
              <div>
                <a
                  href="https://behance.net/tabarez"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/90 hover:text-white/70 focus-visible:ring-white flex items-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 rounded-md"
                >
                  <span
                    className={`w-4 h-4 rounded-full font-black text-[10px] flex items-center justify-center shrink-0 ${
                      isLatam ? 'bg-blue-500/20 text-blue-400' : 'bg-white/15 text-white'
                    }`}
                  >
                    Bē
                  </span>
                  <span>Behance / tabarez</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                </a>
              </div>
              <div>
                <a
                  href="https://medium.com/@mtabarez"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/90 hover:text-white/70 focus-visible:ring-white flex items-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 rounded-md"
                >
                  <span className="w-4 h-4 rounded-full font-black text-[10px] flex items-center justify-center shrink-0 bg-white/15 text-white">
                    M
                  </span>
                  <span>Medium / @mtabarez</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                </a>
              </div>
            </div>
          </div>

          {/* Col 3: Location */}
          <div>
            <span className="text-xs font-semibold text-white/70 block mb-2">
              {t.footer.locationHeading}
            </span>
            <div className="text-sm font-semibold text-white/90">
              {t.footer.locationSub}
            </div>
            <div className="text-xs text-white/70 mt-1">
              {t.footer.availabilitySub}
            </div>
          </div>

          {/* Col 4: Professional Profile & CV (High-Contrast Link) */}
          <div>
            <span className="text-xs font-semibold text-white/70 block mb-2">
              {t.footer.docsHeading}
            </span>
            <div className="space-y-2">
              <button
                onClick={onOpenCV}
                className="text-sm font-bold underline underline-offset-4 flex items-center gap-1.5 cursor-pointer text-white hover:text-white/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-md"
              >
                <FileText className="w-4 h-4" />
                <span>{t.footer.viewCV}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar: 100% responsive on mobile and desktop */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/70 w-full text-center sm:text-left">
          <div className="w-full sm:w-auto">
            <span>{t.footer.copyright}</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-end gap-3 sm:gap-6 w-full sm:w-auto shrink-0">
            <span className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0">
              <span>{t.footer.crafted}</span>
              <Heart
                className={`w-3.5 h-3.5 inline-block shrink-0 ${
                  isLatam ? 'text-rose-500 fill-rose-500' : 'text-white/80 fill-white/80'
                }`}
                aria-hidden="true"
              />
            </span>

            <button
              onClick={scrollToTop}
              className="hover:text-white inline-flex items-center justify-center gap-1 font-bold cursor-pointer transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-md"
            >
              <span>{t.footer.backToTop}</span>
              <ArrowUp className="w-3.5 h-3.5 shrink-0 text-white" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
