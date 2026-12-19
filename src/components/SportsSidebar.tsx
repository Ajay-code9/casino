import React from 'react';
import { ChevronRight, X } from 'lucide-react';
import { LEFT_SIDEBAR_SPORTS, type SportId } from '../data/sports';
import { SportIcon } from './SportIcon';

interface SportsSidebarProps {
  activeSport: SportId;
  onSelectSport: (sportId: SportId) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const SportsSidebar: React.FC<SportsSidebarProps> = ({
  activeSport,
  onSelectSport,
  mobileOpen,
  onCloseMobile,
}) => {
  const renderList = (isMobileDrawer: boolean) => (
    <nav
      aria-label={isMobileDrawer ? 'Mobile sports sidebar' : 'Sports sidebar navigation'}
      className="bg-[#303030] border border-[#484848] rounded-sm overflow-hidden"
    >
      <div className="px-5 py-3 bg-[#262626] border-b border-[#484848] flex items-center justify-between">
        <span className="font-heading text-xs font-bold tracking-wider text-[#C7C7C7] uppercase">
          All Sports
        </span>
        {isMobileDrawer && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sports menu"
            className="p-1.5 rounded text-[#C7C7C7] hover:text-white hover:bg-[#3A3A3A] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>
      <ul>
        {LEFT_SIDEBAR_SPORTS.map((sport) => {
          const isActive = activeSport === sport.id;
          return (
            <li key={sport.id} className="border-b border-[#484848] last:border-b-0">
              <button
                type="button"
                onClick={() => {
                  onSelectSport(sport.id);
                  if (isMobileDrawer) onCloseMobile();
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full h-[67px] px-5 flex items-center justify-between text-left transition-colors cursor-pointer group focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#4B9D6B] ${
                  isActive
                    ? 'bg-[#1D4633] text-white'
                    : 'bg-[#303030] text-white hover:bg-[#273E32]'
                }`}
              >
                <span className="flex items-center gap-3.5 min-w-0">
                  <span
                    className={`flex items-center justify-center w-9 h-9 rounded-lg shrink-0 transition-all border ${
                      isActive
                        ? 'bg-[#123826] border-[#5FD08B]/70 shadow-sm'
                        : 'bg-[#242424] border-[#3C3C3C] group-hover:bg-[#193A2A] group-hover:border-[#4B9D6B]/60'
                    }`}
                  >
                    <SportIcon sportId={sport.id} className="w-5 h-5" />
                  </span>
                  <span className="font-heading text-[15px] font-bold truncate">
                    {sport.label}
                  </span>
                </span>
                <span className="flex items-center gap-1.5 shrink-0">
                  {typeof sport.matchCount === 'number' && (
                    <span className="text-xs text-[#9E9E9E] tabular-nums-strict">
                      {sport.matchCount}
                    </span>
                  )}
                  <ChevronRight
                    className={`w-4 h-4 transition-transform group-hover:translate-x-0.5 ${
                      isActive ? 'text-[#5FD08B]' : 'text-[#787878] group-hover:text-[#5FD08B]'
                    }`}
                    aria-hidden="true"
                  />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block sticky top-3 self-start">
        {renderList(false)}
      </aside>

      {/* Mobile / Tablet Collapsible Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/70"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 w-[290px] max-w-[85vw] h-full bg-[#262626] overflow-y-auto p-3 shadow-2xl">
            {renderList(true)}
          </div>
        </div>
      )}
    </>
  );
};
