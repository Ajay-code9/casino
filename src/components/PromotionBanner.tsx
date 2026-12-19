import React from 'react';
import { ChevronRight } from 'lucide-react';

interface PromotionBannerProps {
  onClickBanner: () => void;
}

export const PromotionBanner: React.FC<PromotionBannerProps> = ({ onClickBanner }) => {
  return (
    <section aria-label="Promotion and Bonuses">
      <button
        type="button"
        onClick={onClickBanner}
        className="w-full h-[90px] rounded-lg overflow-hidden relative bg-gradient-to-r from-[#EA580C] via-[#F59E0B] to-[#FACC15] border border-[#FDE047]/40 px-5 sm:px-7 flex items-center justify-between text-left shadow-md group cursor-pointer transition-all hover:brightness-105 focus-visible:outline-2 focus-visible:outline-white"
      >
        {/* Subtle diagonal light sweep */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_85%_50%,rgba(255,255,255,0.28),transparent_55%)] pointer-events-none"
        />

        <div className="relative z-10 min-w-0 pr-3">
          <div className="flex items-center gap-2">
            <h2 className="font-heading text-lg sm:text-[22px] font-extrabold text-[#1C1204] tracking-tight truncate">
              Promotion and Bonuses
            </h2>
            <ChevronRight
              className="w-5 h-5 text-[#1C1204] shrink-0 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </div>
          <p className="text-xs sm:text-[13px] font-medium text-[#3D2404] truncate mt-0.5">
            Explore seasonal showcase highlights and platform event announcements
          </p>
        </div>

        {/* Decorative Gift Box Illustration on the Right */}
        <div className="relative z-10 shrink-0 transition-transform duration-200 group-hover:scale-105">
          <svg viewBox="0 0 88 76" className="w-[74px] sm:w-[86px] h-[66px] sm:h-[74px]" fill="none" aria-hidden="true">
            {/* Soft shadow */}
            <ellipse cx="44" cy="68" rx="28" ry="5" fill="#7C2D12" fillOpacity="0.28" />
            {/* Gift box base */}
            <rect x="18" y="30" width="52" height="36" rx="5" fill="#B91C1C" stroke="#FEF08A" strokeWidth="2" />
            {/* Gift box lid */}
            <rect x="13" y="21" width="62" height="13" rx="4" fill="#DC2626" stroke="#FEF08A" strokeWidth="2" />
            {/* Vertical gold ribbon */}
            <rect x="39" y="21" width="10" height="45" fill="#FDE047" />
            {/* Horizontal gold ribbon */}
            <rect x="18" y="45" width="52" height="7" fill="#FDE047" fillOpacity="0.9" />
            {/* Bow loops */}
            <path d="M44 21 C36 8 22 10 26 20 C29 24 38 22 44 21 Z" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.5" />
            <path d="M44 21 C52 8 66 10 62 20 C59 24 50 22 44 21 Z" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.5" />
            <circle cx="44" cy="21" r="4.5" fill="#F59E0B" stroke="#FEF08A" strokeWidth="1.5" />
            {/* Sparkles */}
            <path d="M10 14 L12 10 L14 14 L18 16 L14 18 L12 22 L10 18 L6 16 Z" fill="#FFFBEB" />
            <path d="M75 11 L76.5 8 L78 11 L81 12.5 L78 14 L76.5 17 L75 14 L72 12.5 Z" fill="#FFFBEB" />
          </svg>
        </div>
      </button>
    </section>
  );
};
