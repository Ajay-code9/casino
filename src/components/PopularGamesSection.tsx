import React, { useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Spade } from 'lucide-react';
import { POPULAR_GAMES, type PopularGame, type PopularGameCategory } from '../data/popularGames';
import type { FeaturedGame } from '../data/games';
import { getCarouselWindow } from '../utils/platformLogic';
import { GameCoverArtwork } from './GameCoverArtwork';

interface PopularGamesSectionProps {
  onSelectGame: (game: FeaturedGame) => void;
}

export const PopularGamesSection: React.FC<PopularGamesSectionProps> = ({ onSelectGame }) => {
  const [offset, setOffset] = useState(0);
  const [seeAllOpen, setSeeAllOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<'all' | PopularGameCategory>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const mobileTrackRef = useRef<HTMLDivElement>(null);

  const filteredGames = useMemo(() => {
    if (!seeAllOpen || categoryFilter === 'all') {
      return POPULAR_GAMES;
    }
    return POPULAR_GAMES.filter((g) => g.popularCategory === categoryFilter);
  }, [seeAllOpen, categoryFilter]);

  // Desktop displays 2 rows x 5 columns (10 cards); Prev/Next cycles rows cleanly by 5
  const desktopGames = useMemo(() => {
    if (seeAllOpen) return filteredGames;
    return getCarouselWindow(POPULAR_GAMES, offset, 10);
  }, [offset, seeAllOpen, filteredGames]);

  const handlePrev = () => {
    if (mobileTrackRef.current && window.innerWidth < 768) {
      mobileTrackRef.current.scrollBy({ left: -300, behavior: 'smooth' });
      return;
    }
    setSeeAllOpen(false);
    setOffset((prev) => prev - 5);
  };

  const handleNext = () => {
    if (mobileTrackRef.current && window.innerWidth < 768) {
      mobileTrackRef.current.scrollBy({ left: 300, behavior: 'smooth' });
      return;
    }
    setSeeAllOpen(false);
    setOffset((prev) => prev + 5);
  };

  const renderCard = (game: PopularGame, isMobileCard: boolean) => {
    const showRaster = Boolean(game.image) && !failedImages[game.id];

    return (
      <button
        key={game.id}
        type="button"
        onClick={() => onSelectGame(game)}
        aria-label={`Open ${game.title} by ${game.provider}`}
        className={`group relative overflow-hidden rounded-lg border border-[#454545] hover:border-[#55B985] bg-[#1E1E1E] text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_22px_rgba(0,0,0,0.5)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#55B985] ${
          isMobileCard
            ? 'shrink-0 w-[148px] sm:w-[168px] snap-start'
            : 'w-full'
        }`}
      >
        <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#181818]">
          {showRaster ? (
            <img
              src={game.image}
              alt={`${game.title} — ${game.provider}`}
              loading="lazy"
              draggable={false}
              referrerPolicy="no-referrer"
              onError={() =>
                setFailedImages((prev) => ({ ...prev, [game.id]: true }))
              }
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 select-none"
            />
          ) : (
            <div className="w-full h-full transition-transform duration-300 group-hover:scale-105">
              <GameCoverArtwork
                variant={game.artVariant}
                title={game.title}
                accentHex={game.accentHex}
              />
            </div>
          )}

          {/* Subtle Bottom Gradient Overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[56%] bg-gradient-to-t from-black/95 via-black/60 to-transparent pointer-events-none"
          />

          {/* Game Title & Provider inside artwork */}
          <div className="absolute inset-x-0 bottom-0 p-2.5 pointer-events-none">
            <h3 className="font-heading text-[12.5px] sm:text-[13px] font-extrabold text-white leading-tight drop-shadow-xs line-clamp-2">
              {game.title}
            </h3>
            <p className="text-[10px] font-medium text-[#B5B5B5] truncate mt-0.5">
              {game.provider}
            </p>
          </div>
        </div>
      </button>
    );
  };

  return (
    <section
      id="popular-games-section"
      aria-label="Popular Games"
      data-testid="popular-games-section"
      className="rounded-md border border-[#454545] bg-[#242424] overflow-hidden shadow-md"
    >
      {/* Header Row: Green Spade Icon, Popular Games, See All, Prev/Next Arrows */}
      <div className="px-3 py-2.5 bg-[#2B2B2B] border-b border-[#454545] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-7 h-7 rounded bg-[#1D4B34] border border-[#4B9868]/60 flex items-center justify-center text-[#55B985] shrink-0">
            <Spade className="w-4 h-4 fill-[#55B985]" aria-hidden="true" />
          </span>
          <h2 className="font-heading text-base sm:text-lg font-extrabold text-white tracking-tight truncate">
            Popular Games
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setSeeAllOpen((prev) => !prev);
              setCategoryFilter('all');
            }}
            data-testid="popular-see-all-btn"
            className="min-h-[36px] text-xs font-semibold text-[#55B985] hover:text-white transition-colors px-2 py-1 cursor-pointer whitespace-nowrap"
          >
            {seeAllOpen ? 'Compact View' : 'See All'}
          </button>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous Popular Games"
              data-testid="popular-prev-btn"
              className="w-8 h-8 sm:w-7 sm:h-7 rounded bg-[#303030] hover:bg-[#4B9868] border border-[#454545] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next Popular Games"
              data-testid="popular-next-btn"
              className="w-8 h-8 sm:w-7 sm:h-7 rounded bg-[#303030] hover:bg-[#4B9868] border border-[#454545] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Filter Toolbar when "See All" is active */}
      {seeAllOpen && (
        <div className="px-3 py-2 bg-[#282828] border-b border-[#3F3F3F] flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: `All (${POPULAR_GAMES.length})` },
                { id: 'roulette', label: 'Roulette Tables' },
                { id: 'cards', label: 'Teen Patti & Poker' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategoryFilter(tab.id)}
                className={`min-h-[36px] sm:min-h-[30px] px-2.5 py-1 rounded text-xs font-bold transition-colors cursor-pointer ${
                  categoryFilter === tab.id
                    ? 'bg-[#4B9868] text-white'
                    : 'bg-[#303030] text-[#B5B5B5] border border-[#454545] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <span className="text-[11px] text-[#B5B5B5]">
            Click any title to launch its interactive virtual demo
          </span>
        </div>
      )}

      {/* Desktop & Tablet: 5 cards per row x 2 rows = 10 cards */}
      <div className="hidden md:grid md:grid-cols-5 gap-2.5 p-3">
        {desktopGames.map((game) => renderCard(game, false))}
      </div>

      {/* Mobile: Horizontal scrollable carousel (or 2-column grid when See All is expanded) */}
      <div className="md:hidden p-2.5">
        {seeAllOpen ? (
          <div className="grid grid-cols-2 gap-2.5">
            {filteredGames.map((game) => renderCard(game, false))}
          </div>
        ) : (
          <div
            ref={mobileTrackRef}
            className="flex gap-2.5 overflow-x-auto snap-x snap-mandatory pb-1.5 wazir-scroll"
          >
            {POPULAR_GAMES.map((game) => renderCard(game, true))}
          </div>
        )}
      </div>
    </section>
  );
};
