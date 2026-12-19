import React from 'react';

export type BetsSidebarTab = 'all' | 'my';

interface BetsTabsProps {
  activeTab: BetsSidebarTab;
  onChangeTab: (tab: BetsSidebarTab) => void;
  myBetsCount: number;
}

export const BetsTabs: React.FC<BetsTabsProps> = ({
  activeTab,
  onChangeTab,
  myBetsCount,
}) => {
  return (
    <div
      role="tablist"
      aria-label="Bets list filter"
      className="grid grid-cols-2 p-1 rounded-full bg-[#141517] border border-[#2A2B2E]"
    >
      <button
        type="button"
        role="tab"
        aria-selected={activeTab === 'all'}
        onClick={() => onChangeTab('all')}
        className={`h-7 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
          activeTab === 'all'
            ? 'bg-[#2C2D31] text-white shadow-sm'
            : 'text-[#929292] hover:text-white'
        }`}
      >
        All Bets
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={activeTab === 'my'}
        onClick={() => onChangeTab('my')}
        className={`h-7 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap flex items-center justify-center gap-1.5 ${
          activeTab === 'my'
            ? 'bg-[#2C2D31] text-white shadow-sm'
            : 'text-[#929292] hover:text-white'
        }`}
      >
        <span>My Bet</span>
        {myBetsCount > 0 && (
          <span className="font-mono tabular-nums text-[10px] text-[#24B900] font-bold">
            ({myBetsCount})
          </span>
        )}
      </button>
    </div>
  );
};
