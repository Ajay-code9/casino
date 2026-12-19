import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { GAME_TABS, type GameTabId } from '../data/games';

interface GameCategoryTabsProps {
  activeTab: GameTabId;
  onChangeTab: (tab: GameTabId) => void;
  canScrollLeft: boolean;
  canScrollRight: boolean;
  onScrollLeft: () => void;
  onScrollRight: () => void;
}

export const GameCategoryTabs: React.FC<GameCategoryTabsProps> = ({
  activeTab,
  onChangeTab,
  canScrollLeft,
  canScrollRight,
  onScrollLeft,
  onScrollRight,
}) => {
  return (
    <div className="flex items-center justify-between gap-1.5 sm:gap-2 border border-[#484848] bg-[#242424] px-2 sm:px-2.5 pt-1 rounded-t-md">
      {/* Category Tab List */}
      <div
        role="tablist"
        aria-label="Game categories"
        className="flex items-center gap-0.5 sm:gap-2.5 overflow-x-auto wazir-scroll"
      >
        {GAME_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChangeTab(tab.id)}
              className={`relative min-h-[40px] px-2 sm:px-3 py-2.5 text-[11px] sm:text-sm font-heading font-bold whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#55B985] ${
                isActive ? 'text-[#55B985]' : 'text-white hover:text-[#D1D5DB]'
              }`}
            >
              <span>{tab.label}</span>
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 bottom-0 h-[3px] rounded-t transition-all duration-200 ${
                  isActive
                    ? 'bg-[#55B985] opacity-100 scale-x-100'
                    : 'bg-transparent opacity-0 scale-x-50'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Top-Right Dynamic Carousel Navigation Arrows */}
      <div className="flex items-center gap-1.5 pb-1 shrink-0">
        <button
          type="button"
          onClick={onScrollLeft}
          disabled={!canScrollLeft}
          aria-label="Scroll games left"
          data-testid="carousel-prev-btn"
          className={`w-8 h-8 sm:w-7 sm:h-7 rounded border flex items-center justify-center transition-colors ${
            canScrollLeft
              ? 'bg-[#333333] hover:bg-[#55B985] hover:border-[#55B985] border-[#484848] text-white cursor-pointer'
              : 'bg-[#262626] border-[#383838] text-[#5C5C5C] opacity-50 cursor-not-allowed'
          }`}
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onScrollRight}
          disabled={!canScrollRight}
          aria-label="Scroll games right"
          data-testid="carousel-next-btn"
          className={`w-8 h-8 sm:w-7 sm:h-7 rounded border flex items-center justify-center transition-colors ${
            canScrollRight
              ? 'bg-[#333333] hover:bg-[#55B985] hover:border-[#55B985] border-[#484848] text-white cursor-pointer'
              : 'bg-[#262626] border-[#383838] text-[#5C5C5C] opacity-50 cursor-not-allowed'
          }`}
        >
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
