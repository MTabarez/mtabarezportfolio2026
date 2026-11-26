import React, { useState } from 'react';
import { SiteMode } from '../types';
import { getTranslation } from '../data/translations';

interface WordHoverEffectProps {
  mode: SiteMode;
}

export const WordHoverEffect: React.FC<WordHoverEffectProps> = ({ mode }) => {
  const [hoveredWord, setHoveredWord] = useState<string | null>(null);
  const t = getTranslation(mode);

  const words = mode === 'latam' ? [
    { text: 'Diseño', intlColor: 'var(--text-primary)', latamColor: '#1a401d' },
    { text: 'Experiencia', intlColor: '#484744', latamColor: '#E85338' },
    { text: 'Interfaz', intlColor: 'var(--text-primary)', latamColor: '#1E4BB8' },
    { text: 'Interacción', intlColor: '#6B6A66', latamColor: '#EE9E18' },
    { text: 'Sistemas', intlColor: 'var(--text-primary)', latamColor: '#F6D332' },
  ] : [
    { text: 'Design', intlColor: 'var(--text-primary)', latamColor: '#1a401d' },
    { text: 'Experience', intlColor: '#484744', latamColor: '#E85338' },
    { text: 'Interface', intlColor: 'var(--text-primary)', latamColor: '#1E4BB8' },
    { text: 'Interaction', intlColor: '#6B6A66', latamColor: '#EE9E18' },
    { text: 'Systems', intlColor: 'var(--text-primary)', latamColor: '#F6D332' },
  ];

  return (
    <section className="py-16 sm:py-24 border-y border-[var(--card-border)] bg-[var(--card-surface)] transition-colors duration-300">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 text-center">
        <div className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.2] text-[var(--text-primary)] max-w-5xl mx-auto">
          {t.words.lead}{' '}
          {words.map((item, index) => {
            const isHovered = hoveredWord === item.text;
            const targetColor = mode === 'latam' ? item.latamColor : item.intlColor;
            const hoveredTextColor =
              targetColor === 'var(--text-primary)'
                ? 'var(--bg-main)'
                : targetColor === '#F6D332' || targetColor === '#EE9E18'
                  ? '#121212'
                  : '#FFFFFF';

            return (
              <React.Fragment key={item.text}>
                <span
                  onMouseEnter={() => setHoveredWord(item.text)}
                  onMouseLeave={() => setHoveredWord(null)}
                  style={{
                    backgroundColor: isHovered ? targetColor : 'transparent',
                    color: isHovered ? hoveredTextColor : 'inherit',
                  }}
                  className="inline-block px-2 sm:px-3 py-0.5 rounded-xl cursor-default transition-all duration-200 select-none underline decoration-[var(--card-border)] decoration-2 underline-offset-8 hover:decoration-transparent"
                >
                  {item.text}
                </span>
                {index < words.length - 1 ? (index === words.length - 2 ? (mode === 'latam' ? ' y ' : ', and ') : ', ') : '.'}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
};
