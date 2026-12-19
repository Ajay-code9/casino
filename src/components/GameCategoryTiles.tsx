import React from 'react';
import { CATEGORY_TILES, type CategoryTile, type GameTabId } from '../data/games';

interface GameCategoryTilesProps {
  onSelectCategory: (tab: GameTabId, label: string) => void;
}

const TileBadgeIcon: React.FC<{ type: CategoryTile['iconType'] }> = ({ type }) => {
  switch (type) {
    case 'slots':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="3" fill="#FEF08A" />
          <rect x="5" y="7" width="4" height="10" rx="1" fill="#991B1B" />
          <rect x="10" y="7" width="4" height="10" rx="1" fill="#991B1B" />
          <rect x="15" y="7" width="4" height="10" rx="1" fill="#991B1B" />
          <circle cx="7" cy="12" r="1.2" fill="#FDE047" />
          <circle cx="12" cy="12" r="1.2" fill="#FDE047" />
          <circle cx="17" cy="12" r="1.2" fill="#FDE047" />
        </svg>
      );
    case 'crash':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
          <path d="M3 19C8 18 13 14 19 6" stroke="#67E8F9" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M14 5h6v6l-2.2-2.2-3.8 3.8-1.8-1.8 3.8-3.8L14 5z" fill="#FFFFFF" />
        </svg>
      );
    case 'evolution':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
          <path d="M3.5 17L5 8l4.5 4L12 6l2.5 6L19 8l1.5 9H3.5z" fill="#FEF08A" />
          <rect x="4" y="18.2" width="16" height="2" rx="1" fill="#86EFAC" />
        </svg>
      );
    case 'table':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
          <path d="M12 3.2C8.5 7.4 5 10.2 5 13.5a3.7 3.7 0 006.2 2.7l-.9 3.6h3.4l-.9-3.6A3.7 3.7 0 0019 13.5c0-3.3-3.5-6.1-7-10.3z" fill="#FFFFFF" />
        </svg>
      );
    case 'show':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" fill="#FEF08A" />
          <circle cx="12" cy="12" r="6.3" fill="#1D4ED8" />
          <path d="M12 5.7V18.3M5.7 12H18.3M7.5 7.5l9 9M16.5 7.5l-9 9" stroke="#93C5FD" strokeWidth="1.2" />
          <circle cx="12" cy="12" r="2.1" fill="#FFFFFF" />
        </svg>
      );
    case 'aviator':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
          <path d="M21 5.5L8.2 10l4 2.2 1.8 4.4 1.6-3.7 4-1.8 1.4-5.6z" fill="#FFFFFF" />
          <path d="M3 19c4.5-.8 8-2.6 11.2-5.6" stroke="#FDA4AF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
};

const TileRightArtwork: React.FC<{ type: CategoryTile['iconType']; accent: string }> = ({
  type,
  accent,
}) => {
  const svgSize = 'w-8 h-7 sm:w-16 sm:h-12';
  switch (type) {
    case 'slots':
      return (
        <svg viewBox="0 0 72 48" className={svgSize} fill="none" aria-hidden="true">
          <rect x="8" y="6" width="56" height="36" rx="6" fill="#450A0A" fillOpacity="0.5" stroke="#FDE047" strokeWidth="1.5" />
          <rect x="12" y="10" width="14" height="28" rx="3" fill="#FFFFFF" fillOpacity="0.92" />
          <rect x="29" y="10" width="14" height="28" rx="3" fill="#FEF08A" />
          <rect x="46" y="10" width="14" height="28" rx="3" fill="#FFFFFF" fillOpacity="0.92" />
          <text x="19" y="30" textAnchor="middle" fill="#DC2626" fontSize="16" fontWeight="900">7</text>
          <text x="36" y="30" textAnchor="middle" fill="#B91C1C" fontSize="16" fontWeight="900">7</text>
          <text x="53" y="30" textAnchor="middle" fill="#DC2626" fontSize="16" fontWeight="900">7</text>
        </svg>
      );
    case 'crash':
      return (
        <svg viewBox="0 0 72 48" className={svgSize} fill="none" aria-hidden="true">
          <path d="M8 42 Q32 36 58 8 L64 42 Z" fill={accent} fillOpacity="0.22" />
          <path d="M8 40 Q32 34 58 9" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <circle cx="58" cy="9" r="4" fill="#FEF08A" />
          <path d="M48 9h10v10" stroke={accent} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'evolution':
      return (
        <svg viewBox="0 0 72 48" className={svgSize} fill="none" aria-hidden="true">
          <circle cx="42" cy="24" r="19" fill="#052E16" fillOpacity="0.65" stroke="#FDE047" strokeWidth="2" />
          <circle cx="42" cy="24" r="13" fill="#15803D" stroke="#86EFAC" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="42" cy="24" r="6" fill="#FDE047" />
          <circle cx="42" cy="24" r="2.2" fill="#052E16" />
        </svg>
      );
    case 'table':
      return (
        <svg viewBox="0 0 72 48" className={svgSize} fill="none" aria-hidden="true">
          <rect x="18" y="8" width="22" height="32" rx="4" transform="rotate(-12 18 8)" fill="#FDF4FF" stroke="#E879F9" strokeWidth="1.5" />
          <rect x="34" y="6" width="22" height="32" rx="4" transform="rotate(10 34 6)" fill="#FFFFFF" stroke="#FDE047" strokeWidth="1.6" />
          <path d="M44 16l4 6-4 6-4-6 4-6z" fill="#DC2626" />
          <text x="24" y="21" fill="#1E1B4B" fontSize="9" fontWeight="900">A</text>
        </svg>
      );
    case 'show':
      return (
        <svg viewBox="0 0 72 48" className={svgSize} fill="none" aria-hidden="true">
          <circle cx="42" cy="24" r="18" fill="#1E3A8A" stroke="#FDE047" strokeWidth="2.2" />
          <path d="M42 6v36M24 24h36M29 11l26 26M55 11L29 37" stroke="#93C5FD" strokeWidth="1.4" />
          <circle cx="42" cy="24" r="5" fill="#FDE047" stroke="#FFFFFF" strokeWidth="1.5" />
          <polygon points="42,3 46,9 38,9" fill="#EF4444" />
        </svg>
      );
    case 'aviator':
      return (
        <svg viewBox="0 0 72 48" className={svgSize} fill="none" aria-hidden="true">
          <path d="M6 40 C26 37 42 26 60 11" stroke="#FDA4AF" strokeWidth="3" strokeLinecap="round" />
          <path d="M65 8 L45 15 L52 20 L48 29 L65 8 Z" fill="#FFFFFF" />
          <path d="M65 8 L52 20 L56 22 L65 8 Z" fill="#FECDD3" />
        </svg>
      );
  }
};

export const GameCategoryTiles: React.FC<GameCategoryTilesProps> = ({ onSelectCategory }) => {
  return (
    <section aria-label="Game categories" className="grid grid-cols-2 sm:grid-cols-3 gap-2">
      {CATEGORY_TILES.map((tile) => (
        <button
          key={tile.id}
          type="button"
          onClick={() => onSelectCategory(tile.targetTab, tile.label)}
          className={`relative h-[50px] sm:h-[48px] rounded-md overflow-hidden bg-gradient-to-r ${tile.gradientClass} border border-white/15 px-2.5 sm:px-3 flex items-center justify-between gap-1 text-left group transition-transform duration-150 hover:brightness-110 active:scale-[0.99] cursor-pointer focus-visible:outline-2 focus-visible:outline-white`}
        >
          <span className="relative z-10 flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1">
            <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-md bg-black/30 border border-white/15 flex items-center justify-center shrink-0 shadow-inner">
              <TileBadgeIcon type={tile.iconType} />
            </span>
            <span className="font-heading text-[12px] sm:text-[13px] font-extrabold text-white truncate drop-shadow-xs">
              {tile.label}
            </span>
          </span>
          <span className="relative z-10 shrink-0 -mr-0.5 sm:-mr-1.5 transition-transform duration-200 group-hover:scale-105">
            <TileRightArtwork type={tile.iconType} accent={tile.accentColor} />
          </span>
        </button>
      ))}
    </section>
  );
};
