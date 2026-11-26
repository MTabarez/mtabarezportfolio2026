import React from 'react';

/**
 * Clean UK / British Flag Icon for INTERNATIONAL mode.
 * Shows crisp Union Jack colors and geometry.
 */
export const BritishFlagIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-3' }) => {
  return (
    <svg
      viewBox="0 0 60 30"
      className={`${className} rounded-xs shadow-2xs overflow-hidden shrink-0 inline-block`}
      aria-hidden="true"
    >
      <clipPath id="uk-clip">
        <path d="M0,0 v30 h60 v-30 z" />
      </clipPath>
      <clipPath id="uk-diag">
        <path d="M0,0 L60,30 M60,0 L0,30" />
      </clipPath>
      <g clipPath="url(#uk-clip)">
        {/* Navy background */}
        <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
        {/* White diagonals */}
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
        {/* Red diagonals */}
        <path
          d="M0,0 L60,30 M60,0 L0,30"
          clipPath="url(#uk-diag)"
          stroke="#C8102E"
          strokeWidth="4"
        />
        {/* White cross */}
        <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
        {/* Red cross */}
        <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
      </g>
    </svg>
  );
};

/**
 * Latin America continent vector icon for LATAM mode.
 * Recognizable silhouette spanning Mexico (Baja & Yucatan), Central America,
 * Caribbean (Cuba), and South America down to Patagonia.
 */
export const LatamIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`${className} shrink-0 inline-block`}
      aria-hidden="true"
    >
      {/* Mainland: Mexico -> Central America -> South America */}
      <path d="M1.3 2.1C2.9 1.9 4.7 2.0 5.9 2.3C6.6 2.5 7.3 3.3 7.2 4.1C7.1 4.6 6.8 5.0 7.1 5.1C7.7 5.2 8.2 4.6 8.8 4.7C9.3 4.8 9.5 5.3 9.2 5.9C9.0 6.2 9.4 6.4 9.8 6.7C10.2 7.0 10.1 7.6 10.5 8.1C10.8 8.4 11.3 8.5 11.6 8.3C12.0 7.9 12.6 7.4 13.5 7.4C14.7 7.4 15.9 7.8 17.0 8.5C18.2 9.2 19.6 10.0 20.8 10.9C21.6 11.5 22.1 12.2 21.8 13.1C21.4 14.1 20.5 15.1 19.5 16.0C18.5 16.9 17.4 17.7 16.5 18.7C15.7 19.7 15.2 21.0 14.5 22.1C14.1 22.7 13.6 23.1 13.1 23.0C12.6 22.9 12.4 22.3 12.4 21.5C12.4 20.0 12.4 18.2 12.1 16.6C11.9 15.5 11.2 14.8 10.5 14.0C9.8 13.2 9.4 12.2 9.5 11.3C9.6 10.5 10.3 9.9 10.2 9.5C10.1 9.2 9.5 9.2 9.0 8.8C8.3 8.3 7.7 7.6 6.8 7.2C5.8 6.7 4.7 6.3 3.9 5.5C3.5 5.1 3.3 4.6 3.1 4.6C2.9 4.6 2.8 5.2 2.4 5.2C1.9 5.2 1.5 4.4 1.3 3.6C1.1 3.0 1.0 2.2 1.3 2.1Z" />
      {/* Caribbean / Cuba */}
      <path d="M9.6 3.9C10.4 3.7 11.4 3.9 12.2 4.3C12.4 4.4 12.3 4.8 11.9 4.8C11.1 4.8 10.3 4.6 9.6 4.4C9.3 4.3 9.3 4.0 9.6 3.9Z" />
    </svg>
  );
};

// Backwards compatibility alias
export const LatamSunIcon = LatamIcon;
