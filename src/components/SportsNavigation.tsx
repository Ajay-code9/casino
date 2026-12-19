import React from 'react';
import { HORIZONTAL_SPORTS_NAV, type SportId } from '../data/sports';
import { SportIcon } from './SportIcon';

interface SportsNavigationProps {
  activeSport: SportId;
  onSelectSport: (sportId: SportId) => void;
}

export const SportsNavigation: React.FC<SportsNavigationProps> = ({
  activeSport,
  onSelectSport,
}) => {
  return (
    <nav
      aria-label="Primary sports categories"
      className="w-full bg-[#2B2B2B] border-b border-[#484848]"
    >
      <div className="max-w-[1840px] mx-auto px-2 sm:px-4">
        <div className="flex items-center gap-1 overflow-x-auto wazir-scroll py-1.5">
          {HORIZONTAL_SPORTS_NAV.map((item) => {
            const isActive = activeSport === item.id;

            if (item.isHighlighted) {
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectSport(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative flex items-center gap-1.5 px-3 py-2 rounded text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                    isActive
                      ? 'bg-[#047857] text-white ring-1 ring-[#6EE7B7]/60'
                      : 'bg-[#1D3B2C] text-[#6EE7B7] border border-[#34D399]/35 hover:bg-[#234836] hover:text-white'
                  }`}
                >
                  <SportIcon sportId={item.id} className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSport(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center gap-1.5 px-3 py-2 rounded text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#34D399] ${
                  isActive
                    ? 'bg-[#059669] text-white shadow-xs'
                    : 'text-[#D6D6D6] hover:bg-[#383838] hover:text-white'
                }`}
              >
                <SportIcon
                  sportId={item.id}
                  className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-[#E5E7EB]'}`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
