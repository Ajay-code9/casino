import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Spade } from 'lucide-react';
import { INDIAN_CARD_GAMES, type IndianCardGame } from '../data/games';
import { getCarouselWindow } from '../utils/platformLogic';

interface IndianCardGamesProps {
  onSelectCardGame: (game: IndianCardGame) => void;
}

const BACKDROP_GRADIENTS: Record<IndianCardGame['backdropStyle'], string> = {
  'emerald-royal': 'from-[#0D3B26] via-[#17593B] to-[#0A2016]',
  'roulette-crimson': 'from-[#4C0D19] via-[#7F1D2C] to-[#1D080D]',
  'andar-gold': 'from-[#422006] via-[#78350F] to-[#1C1206]',
  'dragon-ruby': 'from-[#581C87] via-[#7E22CE] to-[#1E1032]',
  'lucky-sapphire': 'from-[#172554] via-[#1D4ED8] to-[#0B1433]',
  'cards-jade': 'from-[#064E3B] via-[#0F766E] to-[#04241E]',
};

export const IndianCardGames: React.FC<IndianCardGamesProps> = ({ onSelectCardGame }) => {
  const [offset, setOffset] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleGames = showAll
    ? INDIAN_CARD_GAMES
    : getCarouselWindow(INDIAN_CARD_GAMES, offset, 3);

  const handlePrev = () => {
    setShowAll(false);
    setOffset((prev) => prev - 1);
  };

  const handleNext = () => {
    setShowAll(false);
    setOffset((prev) => prev + 1);
  };

  return (
    <section id="indian-card-games" aria-label="Indian Card Games" className="space-y-3">
      {/* Header Row: Green spade icon, Indian Card Games, See All, Arrows */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded bg-[#1D4B34] border border-[#4B9D6B]/50 flex items-center justify-center text-[#5FD08B]">
            <Spade className="w-4 h-4 fill-[#5FD08B]" aria-hidden="true" />
          </span>
          <h2 className="font-heading text-base sm:text-lg font-extrabold text-white tracking-tight">
            Indian Card Games
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="text-xs font-semibold text-[#5FD08B] hover:text-white transition-colors px-2 py-1 cursor-pointer whitespace-nowrap"
          >
            {showAll ? 'Show Carousel' : 'See All'}
          </button>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous Indian Card Games"
              className="w-7 h-7 rounded bg-[#303030] hover:bg-[#4B9D6B] border border-[#484848] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next Indian Card Games"
              className="w-7 h-7 rounded bg-[#303030] hover:bg-[#4B9D6B] border border-[#484848] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Large Horizontal Image Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {visibleGames.map((game) => {
          const hasImage = Boolean(game.image) && !failedImages[game.id];
          return (
            <button
              key={game.id}
              type="button"
              onClick={() => onSelectCardGame(game)}
              className="group relative h-[178px] rounded-lg overflow-hidden border border-[#484848] hover:border-[#4B9D6B] text-left bg-[#242424] shadow-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#4B9D6B]"
            >
              {hasImage ? (
                <img
                  src={game.image}
                  alt={game.title}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [game.id]: true }))
                  }
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${BACKDROP_GRADIENTS[game.backdropStyle]} flex items-center justify-center transition-transform duration-300 group-hover:scale-105`}
                >
                  <svg viewBox="0 0 120 80" className="w-28 h-20 opacity-35" fill="none" aria-hidden="true">
                    <rect x="26" y="14" width="32" height="46" rx="4" transform="rotate(-12 26 14)" stroke="#FFFFFF" strokeWidth="2" />
                    <rect x="46" y="12" width="32" height="46" rx="4" stroke="#FDE047" strokeWidth="2" />
                    <rect x="66" y="16" width="32" height="46" rx="4" transform="rotate(12 66 16)" stroke="#FFFFFF" strokeWidth="2" />
                  </svg>
                </div>
              )}

              {/* Dark Overlay near bottom for crisp contrast */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/15"
              />

              {/* Bottom Title & Unboxed Provider · Category */}
              <div className="absolute inset-x-0 bottom-0 p-3">
                <h3 className="font-heading text-base font-black text-white tracking-tight uppercase leading-tight drop-shadow-xs">
                  {game.title}
                </h3>
                <p className="text-[11px] font-medium text-[#C7C7C7] mt-0.5 truncate">
                  {game.provider}
                  {game.categoryLabel ? ` · ${game.categoryLabel.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())}` : ''}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
