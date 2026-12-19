import React from 'react';

interface AviatorLogoProps {
  className?: string;
}

export const AviatorLogo: React.FC<AviatorLogoProps> = ({ className = '' }) => {
  return (
    <div className={`inline-flex items-center select-none ${className}`} aria-label="Aviator">
      <svg
        viewBox="0 0 132 30"
        className="h-6 sm:h-[26px] w-auto"
        role="img"
        aria-label="Aviator"
      >
        <defs>
          <linearGradient id="aviatorWordGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF2E59" />
            <stop offset="55%" stopColor="#E91E48" />
            <stop offset="100%" stopColor="#D6133B" />
          </linearGradient>
        </defs>
        <text
          x="2"
          y="23"
          fill="url(#aviatorWordGrad)"
          fontFamily="'Plus Jakarta Sans', 'DM Sans', sans-serif"
          fontSize="25"
          fontWeight="800"
          fontStyle="italic"
          letterSpacing="-0.9"
        >
          Aviator
        </text>
      </svg>
    </div>
  );
};
