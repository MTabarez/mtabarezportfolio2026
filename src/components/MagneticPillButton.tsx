import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface MagneticPillButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'accent' | 'latam' | 'latam-accent';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  size?: 'sm' | 'md' | 'lg';
}

export const MagneticPillButton: React.FC<MagneticPillButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
  size = 'md',
}) => {
  const [isHovered, setIsHovered] = useState(false);

  // Sober monochrome for INTL (primary/accent/secondary), expressive green for LATAM
  const variantStyles = {
    primary: {
      bg: 'bg-[#121212] group-hover:bg-[#2a2a28] dark:bg-[#F6F4EE] dark:group-hover:bg-white',
      text: 'text-white dark:text-[#121212]',
      secondary: '',
    },
    secondary: {
      bg: '',
      text: '',
      secondary:
        'border border-[var(--card-border)] bg-transparent text-[var(--text-primary)] hover:border-[var(--accent-main)] hover:bg-[var(--accent-main)]/10',
    },
    accent: {
      bg: 'bg-[#F6F4EE] group-hover:bg-white',
      text: 'text-[#121212]',
      secondary: '',
    },
    latam: {
      bg: 'bg-[#9faf23] group-hover:bg-[#a9bc27]',
      text: 'text-[#121212]',
      secondary: '',
    },
    'latam-accent': {
      bg: 'bg-[#9faf23] group-hover:bg-[#a9bc27]',
      text: 'text-[#121212]',
      secondary: '',
    },
  }[variant];

  // Exact geometry:
  // - Default state: ONE unified pill spanning the ENTIRE outer width [0, W_total] (0px dead space),
  //   with text + arrow optically centered together and separated by a crisp 8–10px gap.
  // - Hover state: pill splits cleanly in place into [Symmetrical Text Pill] + 6px gap + [100% round H×H Circle],
  //   occupying the EXACT same outer width [0, W_total] and height H.
  const sizeConfig = {
    sm: {
      pillLayout: 'h-9 px-3.5 text-xs font-semibold',
      secondaryLayout: 'h-9 px-4 text-xs font-semibold',
      circleSize: 'w-9 h-9',
      icon: 'w-3.5 h-3.5',
      gapPx: 6,
      extendPx: 42, // gapPx (6) + H (36)
      textRestOffsetPx: 10, // centers [text + 8px + arrow] inside unified pill
      arrowRestOffsetPx: 13,
    },
    md: {
      pillLayout: 'h-[42px] px-4 text-xs sm:text-sm font-semibold',
      secondaryLayout: 'h-[42px] px-5 text-xs sm:text-sm font-semibold',
      circleSize: 'w-[42px] h-[42px]',
      icon: 'w-4 h-4',
      gapPx: 6,
      extendPx: 48, // gapPx (6) + H (42)
      textRestOffsetPx: 11, // centers [text + 10px + arrow] inside unified pill
      arrowRestOffsetPx: 14,
    },
    lg: {
      pillLayout: 'h-12 px-5 text-sm sm:text-base font-semibold',
      secondaryLayout: 'h-12 px-6 text-sm sm:text-base font-semibold',
      circleSize: 'w-12 h-12',
      icon: 'w-[18px] h-[18px]',
      gapPx: 6,
      extendPx: 54, // gapPx (6) + H (48)
      textRestOffsetPx: 13, // centers [text + 10px + arrow] inside unified pill
      arrowRestOffsetPx: 18,
    },
  }[size];

  // Primary, accent, and latam have the detachable arrow; secondary NEVER has an arrow
  const hasArrow = variant !== 'secondary';

  if (!hasArrow) {
    return (
      <button
        type={type}
        onClick={onClick}
        className={
          'inline-flex items-center justify-center rounded-full whitespace-nowrap cursor-pointer select-none outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[var(--accent-main)] focus-visible:ring-offset-2 ' +
          sizeConfig.secondaryLayout +
          ' ' +
          variantStyles.secondary +
          ' ' +
          className
        }
      >
        <span className="leading-none tracking-normal first-letter:uppercase lowercase inline-block">
          {children}
        </span>
      </button>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={
        'group relative isolate inline-flex items-center cursor-pointer select-none outline-none rounded-full ' +
        className
      }
    >
      {/* 1. Text Pill (fixed layout dimensions; outer width never changes) */}
      <span
        className={
          'relative inline-flex items-center justify-center whitespace-nowrap ' +
          sizeConfig.pillLayout
        }
      >
        {/* Main pill background:
            - Default: extends to right: -extendPx so it fills 100% of the button width as ONE unified pill (0 dead space).
            - Hover: retracts cleanly to right: 0px to separate from the round arrow circle on the right. */}
        <span
          aria-hidden="true"
          style={{
            right: isHovered ? '0px' : `-${sizeConfig.extendPx}px`,
            transition:
              'right 320ms cubic-bezier(0.22, 1, 0.36, 1), background-color 200ms ease',
          }}
          className={
            'absolute inset-y-0 left-0 z-0 rounded-full pointer-events-none group-focus-visible:ring-2 group-focus-visible:ring-[var(--accent-main)] group-focus-visible:ring-offset-2 ' +
            variantStyles.bg
          }
        />

        {/* Button label text: centered beside the arrow at rest, glides smoothly into its own pill center on hover */}
        <span
          style={{
            transform: isHovered
              ? 'translate3d(0px, 0, 0)'
              : `translate3d(${sizeConfig.textRestOffsetPx}px, 0, 0)`,
            transition: 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className={
            'relative z-20 leading-none tracking-normal first-letter:uppercase lowercase inline-block will-change-transform ' +
            variantStyles.text
          }
        >
          {children}
        </span>
      </span>

      {/* 2. Arrow Circle Slot (exact H×H circle anchored at the button's right edge — same total width in default and hover) */}
      <span
        aria-hidden="true"
        style={{ marginLeft: `${sizeConfig.gapPx}px` }}
        className={
          'relative z-10 inline-flex items-center justify-center shrink-0 rounded-full aspect-square ' +
          sizeConfig.circleSize +
          ' ' +
          variantStyles.text
        }
      >
        {/* Circle's own round background:
            - Default: opacity 0 (seamless inside the single unified pill, zero double-edge anti-aliasing).
            - Hover: immediately solid 100% round circle matching the exact button height as the pill splits away. */}
        <span
          style={{
            opacity: isHovered ? 1 : 0,
            transition: isHovered
              ? 'opacity 40ms ease-out, background-color 200ms ease'
              : 'opacity 60ms ease-in 240ms, background-color 200ms ease',
          }}
          className={
            'absolute inset-0 rounded-full pointer-events-none ' +
            variantStyles.bg
          }
        />

        {/* Arrow icon: sits tightly beside text at rest (↗), glides to circle center and straightens (→) on hover */}
        <ArrowRight
          style={{
            transform: isHovered
              ? 'translate3d(0px, 0, 0) rotate(0deg)'
              : `translate3d(-${sizeConfig.arrowRestOffsetPx}px, 0, 0) rotate(-45deg)`,
            transition: 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className={'relative z-10 stroke-[2.5] will-change-transform ' + sizeConfig.icon}
        />
      </span>
    </button>
  );
};
