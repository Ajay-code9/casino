import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { FeaturedGame, GameTabId } from '../data/games';
import { GameCategoryTabs } from './GameCategoryTabs';
import { GameCard } from './GameCard';

interface GameCarouselProps {
  activeTab: GameTabId;
  games: FeaturedGame[];
  onChangeTab: (tab: GameTabId) => void;
  onSelectGame: (game: FeaturedGame) => void;
}

export const GameCarousel: React.FC<GameCarouselProps> = ({
  activeTab,
  games,
  onChangeTab,
  onSelectGame,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartXRef = useRef(0);
  const dragStartScrollLeftRef = useRef(0);
  const isPointerDownRef = useRef(false);
  const suppressClickRef = useRef(false);

  const updateArrowStates = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < maxScroll - 4);
  }, []);

  // Reset scroll to beginning when switching categories or changing search results
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: 0, behavior: 'auto' });
    // Re-measure after layout settles
    const raf = window.requestAnimationFrame(() => {
      updateArrowStates();
    });
    return () => window.cancelAnimationFrame(raf);
  }, [activeTab, games.length, updateArrowStates]);

  // Keep arrow states synced on resize (deferred via rAF to avoid ResizeObserver loop errors)
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    updateArrowStates();

    let rafId = 0;
    const observer = new ResizeObserver(() => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        updateArrowStates();
      });
    });
    observer.observe(el);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [updateArrowStates]);

  // Scroll ~2 cards per click smoothly
  const scrollByCards = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const gap = 10;
    const cardWidth = firstCard ? firstCard.getBoundingClientRect().width : el.clientWidth / 4;
    const distance = (cardWidth + gap) * 2 * direction;
    el.scrollBy({ left: distance, behavior: 'smooth' });
  };

  // Mouse drag-to-scroll on desktop without interfering with normal clicks
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    isPointerDownRef.current = true;
    suppressClickRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartScrollLeftRef.current = el.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isPointerDownRef.current) return;
    const el = trackRef.current;
    if (!el) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 6) {
      suppressClickRef.current = true;
      setIsDragging(true);
      el.scrollLeft = dragStartScrollLeftRef.current - dx;
    }
  };

  const endMouseDrag = () => {
    if (!isPointerDownRef.current) return;
    isPointerDownRef.current = false;
    setIsDragging(false);
    // Allow click suppression to clear right after mouseup click phase
    window.setTimeout(() => {
      suppressClickRef.current = false;
    }, 50);
  };

  return (
    <section
      id="featured-games-section"
      aria-label="Game Categories Carousel"
      data-testid="game-categories-section"
    >
      {/* Top Category Navigation Bar + Left/Right Arrow Controls */}
      <GameCategoryTabs
        activeTab={activeTab}
        onChangeTab={onChangeTab}
        canScrollLeft={canScrollLeft}
        canScrollRight={canScrollRight}
        onScrollLeft={() => scrollByCards(-1)}
        onScrollRight={() => scrollByCards(1)}
      />

      {/* Horizontal Carousel Container */}
      <div className="bg-[#242424] border border-t-0 border-[#484848] rounded-b-md p-2.5">
        {games.length === 0 ? (
          <div className="py-8 px-4 text-center">
            <p className="text-sm font-semibold text-white">No games match your search.</p>
            <p className="text-xs text-[#929292] mt-1">
              Try another title or clear the search field.
            </p>
          </div>
        ) : (
          <div
            ref={trackRef}
            data-testid="game-carousel-track"
            onScroll={updateArrowStates}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={endMouseDrag}
            onMouseLeave={endMouseDrag}
            className={`flex gap-[10px] overflow-x-auto wazir-scroll pb-1.5 ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            {games.map((game) => (
              <GameCard
                key={game.id}
                game={game}
                onSelect={onSelectGame}
                suppressClickRef={suppressClickRef}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
