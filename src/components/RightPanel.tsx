import React, { useState } from 'react';
import { ChevronUp, ChevronDown, X, Trash2 } from 'lucide-react';
import type { BetSlipSelection } from '../utils/platformLogic';

interface RightPanelProps {
  selections: BetSlipSelection[];
  onRemoveSelection: (key: string) => void;
  onClearAllSelections: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const RightPanel: React.FC<RightPanelProps> = ({
  selections,
  onRemoveSelection,
  onClearAllSelections,
  mobileOpen,
  onCloseMobile,
}) => {
  const [activeTab, setActiveTab] = useState<'bet-slip' | 'open-bets'>('bet-slip');
  const [matchedExpanded, setMatchedExpanded] = useState(true);

  const selectionCount = selections.length;

  const panelBody = (isDrawer: boolean) => (
    <div className="bg-[#303030] border border-[#484848] rounded-md overflow-hidden flex flex-col min-h-[540px] lg:min-h-[680px]">
      {isDrawer && (
        <div className="px-4 py-2.5 bg-[#242424] border-b border-[#484848] flex items-center justify-between">
          <span className="font-heading text-sm font-bold text-white">Bet Slip Panel</span>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close bet slip panel"
            className="p-1.5 rounded text-[#C7C7C7] hover:text-white hover:bg-[#383838] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Top Two Tabs: Bet Slip / Open Bets */}
      <div role="tablist" aria-label="Bet Slip tabs" className="grid grid-cols-2 border-b border-[#484848] bg-[#262626]">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'bet-slip'}
          onClick={() => setActiveTab('bet-slip')}
          className={`py-3 text-sm font-heading font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-white ${
            activeTab === 'bet-slip'
              ? 'bg-[#4B9D6B] text-white'
              : 'bg-[#262626] text-[#C7C7C7] hover:text-white hover:bg-[#343434]'
          }`}
        >
          <span>Bet Slip</span>
          {selectionCount > 0 && (
            <span
              data-testid="bet-slip-count"
              className="text-xs font-mono tabular-nums font-extrabold px-1.5 py-0.5 rounded bg-black/25 text-white"
            >
              {selectionCount}
            </span>
          )}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'open-bets'}
          onClick={() => setActiveTab('open-bets')}
          className={`py-3 text-sm font-heading font-bold border-l border-[#484848] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-white ${
            activeTab === 'open-bets'
              ? 'bg-[#4B9D6B] text-white'
              : 'bg-[#262626] text-[#C7C7C7] hover:text-white hover:bg-[#343434]'
          }`}
        >
          Open Bets
        </button>
      </div>

      {/* Accordion Panel Content */}
      <div className="p-3 flex-1 flex flex-col gap-3">
        {/* Selected Sample Odds List (when active on Bet Slip tab and selections > 0) */}
        {activeTab === 'bet-slip' && selectionCount > 0 && (
          <div
            data-testid="bet-slip-selections"
            className="border border-[#454545] rounded-sm overflow-hidden bg-[#262626]"
          >
            <div className="px-3 py-2 bg-[#2B2B2B] border-b border-[#3E3E3E] flex items-center justify-between gap-2">
              <span className="text-xs font-heading font-bold text-white">
                Sample Selections ({selectionCount})
              </span>
              <button
                type="button"
                onClick={onClearAllSelections}
                className="text-[11px] font-semibold text-[#B5B5B5] hover:text-white transition-colors cursor-pointer"
              >
                Clear All
              </button>
            </div>

            <div className="divide-y divide-[#383838] max-h-[270px] overflow-y-auto wazir-scroll">
              {selections.map((sel) => (
                <div key={sel.key} className="p-2.5 space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white truncate">{sel.matchLabel}</p>
                      <p className="text-[11px] text-[#B5B5B5] truncate">
                        {['1', 'X', '2'].includes(sel.outcomeLabel)
                          ? `Outcome ${sel.outcomeLabel}`
                          : sel.outcomeLabel}{' '}
                        · {sel.side}
                        {sel.source ? ` · ${sel.source}` : ''}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveSelection(sel.key)}
                      aria-label={`Remove ${sel.matchLabel} outcome ${sel.outcomeLabel} ${sel.side}`}
                      className="p-1 rounded text-[#929292] hover:text-white hover:bg-[#383838] transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-[#929292]">Sample Odds</span>
                    <span
                      className={`px-2 py-0.5 rounded-xs font-bold tabular-nums-strict text-[#141414] ${
                        sel.side === 'Back' ? 'bg-[#A9D7F3]' : 'bg-[#F2C2D1]'
                      }`}
                    >
                      {sel.price}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="px-3 py-2 bg-[#1F1F1F] border-t border-[#383838] text-[11px] text-[#9E9E9E]">
              Sample selection preview only — real-money wagering is disabled.
            </div>
          </div>
        )}

        {/* Green Accordion Header: Matched Bets */}
        <div className="border border-[#484848] rounded-sm overflow-hidden bg-[#282828]">
          <button
            type="button"
            onClick={() => setMatchedExpanded((prev) => !prev)}
            aria-expanded={matchedExpanded}
            className="w-full px-3.5 py-2.5 bg-[#4B9D6B] hover:bg-[#398557] text-white flex items-center justify-between text-xs font-heading font-bold tracking-wide transition-colors cursor-pointer"
          >
            <span>{activeTab === 'bet-slip' ? 'Matched Bets' : 'Open Bets Summary'}</span>
            {matchedExpanded ? (
              <ChevronUp className="w-4 h-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          {matchedExpanded && (
            <div className="px-4 py-8 text-center border-t border-[#484848]">
              <p className="text-sm font-bold text-white">
                {activeTab === 'bet-slip'
                  ? 'You have no Matched Bets.'
                  : 'You have no Open Bets.'}
              </p>
              <p className="mt-1.5 text-xs text-[#929292]">
                {activeTab === 'bet-slip' && selectionCount === 0
                  ? 'Click any sample odds cell to preview selections here — wagering is disabled.'
                  : 'Static visual demonstration panel — wagering actions are disabled.'}
              </p>
            </div>
          )}
        </div>

        {/* Quiet bottom disclaimer inside panel */}
        <div className="mt-auto pt-3 border-t border-[#3E3E3E] text-[11px] text-[#929292] leading-relaxed">
          WazirWin Interface Prototype · Fictional sports figures for visual layout demonstration only.
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Right Sidebar */}
      <aside aria-label="Bet Slip Sidebar" className="hidden lg:block sticky top-3 self-start">
        {panelBody(false)}
      </aside>

      {/* Mobile / Tablet Collapsible Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-black/70"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 w-[340px] max-w-[90vw] h-full bg-[#222222] overflow-y-auto p-3 shadow-2xl">
            {panelBody(true)}
          </div>
        </div>
      )}
    </>
  );
};
