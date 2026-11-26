import React from 'react';
import { SiteMode } from '../types';

interface TrustedBySectionProps {
  mode: SiteMode;
}

interface BrandItem {
  id: string;
  name: string;
  image?: {
    src: string;
    altEs: string;
    altEn: string;
    width: number;
    height: number;
    className: string;
  };
  svg?: React.ReactNode;
}

export const TrustedBySection: React.FC<TrustedBySectionProps> = ({ mode }) => {
  const isLatam = mode === 'latam';

  // Row 1 Brands (real monochrome dark-gray client logos + vector platform/brand marks)
  const row1: BrandItem[] = [
    {
      id: 'uva',
      name: 'University of Virginia',
      image: {
        src: '/assets/logos/university-of-virginia-mono.png',
        altEs: 'Logotipo de University of Virginia — cliente de diseño UX/UI y e-commerce de Marianne Tabarez',
        altEn: 'University of Virginia logo — UX/UI and e-commerce design client of Marianne Tabarez',
        width: 293,
        height: 180,
        className: 'h-10 sm:h-12 w-auto max-w-[135px] object-contain',
      },
    },
    {
      id: 'watkins',
      name: 'Watkins 1868',
      image: {
        src: '/assets/logos/watkins-mono.png',
        altEs: 'Logotipo de Watkins 1868 — cliente de diseño UX/UI y tienda online de Marianne Tabarez',
        altEn: 'Watkins 1868 logo — UX/UI and e-commerce design client of Marianne Tabarez',
        width: 384,
        height: 160,
        className: 'h-10 sm:h-12 w-auto max-w-[145px] object-contain',
      },
    },
    {
      id: 'sunshine',
      name: 'Sunshine Supply',
      image: {
        src: '/assets/logos/sunshine-supply-mono.png',
        altEs: 'Logotipo de Sunshine Supply Company Incorporated — cliente de arquitectura B2B SuiteCommerce de Marianne Tabarez',
        altEn: 'Sunshine Supply Company Incorporated logo — B2B SuiteCommerce UX/UI client of Marianne Tabarez',
        width: 540,
        height: 140,
        className: 'h-8 sm:h-10 w-auto max-w-[175px] object-contain',
      },
    },
    {
      id: 'april-cornell',
      name: 'April Cornell',
      image: {
        src: '/assets/logos/april-cornell-mono.png',
        altEs: 'Logotipo de April Cornell — cliente de rediseño e-commerce y sistema de diseño de Marianne Tabarez',
        altEn: 'April Cornell logo — e-commerce redesign and design system client of Marianne Tabarez',
        width: 472,
        height: 160,
        className: 'h-9 sm:h-11 w-auto max-w-[155px] object-contain',
      },
    },
    {
      id: 'thermal-scientific',
      name: 'Thermal Scientific',
      image: {
        src: '/assets/logos/thermal-scientific-mono.png',
        altEs: 'Logotipo de Thermal Scientific — cliente de diseño UX/UI y e-commerce de Marianne Tabarez',
        altEn: 'Thermal Scientific logo — UX/UI and e-commerce design client of Marianne Tabarez',
        width: 293,
        height: 140,
        className: 'h-9 sm:h-11 w-auto max-w-[140px] object-contain',
      },
    },
    {
      id: 'trane',
      name: 'Trane Supply',
      image: {
        src: '/assets/logos/trane-supply-mono.png',
        altEs: 'Logotipo de Trane Supply — cliente de diseño UX/UI y e-commerce B2B de Marianne Tabarez',
        altEn: 'Trane Supply logo — B2B UX/UI and e-commerce design client of Marianne Tabarez',
        width: 600,
        height: 130,
        className: 'h-7 sm:h-9 w-auto max-w-[175px] object-contain',
      },
    },
    {
      id: 'hydro-blind',
      name: 'Hydro Blind Solutions',
      svg: (
        <svg viewBox="0 0 140 32" className="h-7 sm:h-8 w-auto fill-current" aria-hidden="true">
          <g transform="translate(2, 4)">
            <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <circle cx="12" cy="12" r="4" />
          </g>
          <text x="32" y="17" fontFamily="sans-serif" fontSize="12" fontWeight="800" letterSpacing="0.8">
            HYDRO BLIND
          </text>
          <text x="32" y="25" fontFamily="sans-serif" fontSize="6.5" fontWeight="700" letterSpacing="1.5" opacity="0.75">
            SOLUTIONS
          </text>
        </svg>
      ),
    },
  ];

  // Row 2 Brands
  const row2: BrandItem[] = [
    {
      id: 'numo',
      name: 'Numo MFG',
      image: {
        src: '/assets/logos/numo-mfg-mono.png',
        altEs: 'Logotipo de Numo MFG — cliente de diseño web y experiencia digital de Marianne Tabarez',
        altEn: 'Numo MFG logo — web design and digital experience client of Marianne Tabarez',
        width: 288,
        height: 140,
        className: 'h-7 sm:h-9 w-auto max-w-[125px] object-contain',
      },
    },
    {
      id: 'tavano',
      name: 'Tavano Team Global',
      svg: (
        <svg viewBox="0 0 135 32" className="h-7 sm:h-8 w-auto fill-current" aria-hidden="true">
          <g transform="translate(2, 4)">
            <rect width="24" height="24" rx="6" fill="currentColor" fillOpacity="0.12" />
            <path d="M6 8h12M12 8v11" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </g>
          <text x="34" y="17" fontFamily="sans-serif" fontSize="11.5" fontWeight="900" letterSpacing="1">
            TAVANO
          </text>
          <text x="34" y="25" fontFamily="sans-serif" fontSize="7.5" fontWeight="700" letterSpacing="1.8" opacity="0.8">
            TEAM
          </text>
        </svg>
      ),
    },
    {
      id: 'netsuite',
      name: 'Oracle NetSuite',
      svg: (
        <svg viewBox="0 0 145 32" className="h-7 sm:h-8 w-auto fill-current" aria-hidden="true">
          <g transform="translate(2, 6)">
            <rect x="0" y="0" width="8" height="8" rx="1.5" />
            <rect x="12" y="0" width="8" height="8" rx="1.5" />
            <rect x="6" y="11" width="8" height="8" rx="1.5" />
          </g>
          <text x="30" y="16" fontFamily="sans-serif" fontSize="8" fontWeight="700" letterSpacing="1.8" opacity="0.75">
            ORACLE
          </text>
          <text x="30" y="26" fontFamily="sans-serif" fontSize="12" fontWeight="900" letterSpacing="0.8">
            NETSUITE
          </text>
        </svg>
      ),
    },
    {
      id: 'bigcommerce',
      name: 'BigCommerce',
      svg: (
        <svg viewBox="0 0 140 32" className="h-7 sm:h-8 w-auto fill-current" aria-hidden="true">
          <g transform="translate(2, 4)">
            <path d="M2 3h10a6 6 0 0 1 5 9 6.5 6.5 0 0 1-5 10H2V3z" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <path d="M7 11h4M7 16h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </g>
          <text x="28" y="21" fontFamily="sans-serif" fontSize="12" fontWeight="800" letterSpacing="0.8">
            BIGCOMMERCE
          </text>
        </svg>
      ),
    },
    {
      id: 'virginia-athletics',
      name: 'Virginia Athletics',
      svg: (
        <svg viewBox="0 0 130 32" className="h-7 sm:h-8 w-auto fill-current" aria-hidden="true">
          <path d="M6 4h7l6 14 6-14h7L20 28h-3L6 4z" />
          <path d="M2 24l30-4M2 20l30 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <text x="40" y="21" fontFamily="sans-serif" fontSize="10.5" fontWeight="900" letterSpacing="1.2">
            CAVALIERS
          </text>
        </svg>
      ),
    },
    {
      id: 'winona',
      name: 'Winona Heritage',
      svg: (
        <svg viewBox="0 0 135 32" className="h-7 sm:h-8 w-auto fill-current" aria-hidden="true">
          <circle cx="12" cy="16" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
          <text x="8" y="19" fontFamily="serif" fontSize="9" fontWeight="900">
            W
          </text>
          <text x="30" y="17" fontFamily="serif" fontSize="12" fontWeight="800" letterSpacing="1">
            WINONA
          </text>
          <text x="30" y="25" fontFamily="sans-serif" fontSize="6.5" fontWeight="700" letterSpacing="1.8" opacity="0.75">
            HERITAGE
          </text>
        </svg>
      ),
    },
  ];

  const renderBrandCard = (brand: BrandItem, key: string, isDuplicate: boolean) => (
    <div
      key={key}
      title={brand.name}
      aria-hidden={isDuplicate ? 'true' : undefined}
      aria-label={!isDuplicate && !brand.image ? brand.name : undefined}
      role={!isDuplicate && !brand.image ? 'img' : undefined}
      className="h-16 sm:h-20 px-7 sm:px-9 rounded-2xl border border-[var(--card-border)] bg-[var(--card-surface)] flex items-center justify-center shrink-0 shadow-xs text-[#2E2D2A] dark:text-[#E5E3DD] opacity-85 hover:opacity-100 hover:border-black/25 dark:hover:border-white/25 transition-all"
    >
      {brand.image ? (
        <img
          src={brand.image.src}
          alt={isDuplicate ? '' : isLatam ? brand.image.altEs : brand.image.altEn}
          width={brand.image.width}
          height={brand.image.height}
          loading="eager"
          decoding="async"
          draggable={false}
          className={`${brand.image.className} dark:invert dark:brightness-110 transition-all select-none`}
        />
      ) : (
        brand.svg
      )}
    </div>
  );

  return (
    <section
      id="clients"
      aria-label={isLatam ? 'Clientes que confiaron en mí' : 'Clients who trusted in me'}
      className="py-20 sm:py-28 relative overflow-hidden bg-[var(--bg-main)] border-y border-[var(--card-border)] select-none"
    >
      {/* Section Header */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 mb-10 sm:mb-14 w-full">
        <h2 className="heading-1 text-[var(--text-primary)] w-full">
          {isLatam ? 'Clientes que confiaron en mí' : 'Clients who trusted in me'}
        </h2>
      </div>

      {/* Row 1: Seamless Endless Left Marquee (~80px/s matching previous pace) */}
      <div className="w-full overflow-hidden py-2.5">
        <div className="flex w-max animate-[marquee_42s_linear_infinite] motion-reduce:animate-none will-change-transform">
          {[0, 1].map((halfIdx) => (
            <div
              key={`r1-half-${halfIdx}`}
              aria-hidden={halfIdx === 1 ? 'true' : undefined}
              className="flex shrink-0 items-center gap-5 sm:gap-6 pr-5 sm:pr-6"
            >
              {[0, 1].map((repIdx) =>
                row1.map((brand) =>
                  renderBrandCard(
                    brand,
                    `r1-${halfIdx}-${repIdx}-${brand.id}`,
                    halfIdx > 0 || repIdx > 0
                  )
                )
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Seamless Endless Right Marquee (~72px/s matching previous pace) */}
      <div className="w-full overflow-hidden py-2.5 mt-3 sm:mt-4">
        <div className="flex w-max animate-[marquee-reverse_38s_linear_infinite] motion-reduce:animate-none will-change-transform">
          {[0, 1].map((halfIdx) => (
            <div
              key={`r2-half-${halfIdx}`}
              aria-hidden={halfIdx === 1 ? 'true' : undefined}
              className="flex shrink-0 items-center gap-5 sm:gap-6 pr-5 sm:pr-6"
            >
              {[0, 1].map((repIdx) =>
                row2.map((brand) =>
                  renderBrandCard(
                    brand,
                    `r2-${halfIdx}-${repIdx}-${brand.id}`,
                    halfIdx > 0 || repIdx > 0
                  )
                )
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
