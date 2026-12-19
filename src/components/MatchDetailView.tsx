import React, { useMemo, useState } from 'react';
import { ArrowLeft, ChevronDown, ChevronRight, ChevronUp } from 'lucide-react';
import type { DemoMatch } from '../data/matches';
import {
  buildMatchDetailMarkets,
  toggleExpandedId,
  type BetSlipSelection,
} from '../utils/platformLogic';
import { SportIcon } from './SportIcon';

interface MatchDetailViewProps {
  match: DemoMatch;
  backLabel: string;
  onBack: () => void;
  onBackHome: () => void;
  selectedCellKeys: Set<string>;
  onSelectOddsCell: (selection: BetSlipSelection) => void;
}

export const MatchDetailView: React.FC<MatchDetailViewProps> = ({
  match,
  backLabel,
  onBack,
  onBackHome,
  selectedCellKeys,
  onSelectOddsCell,
}) => {
  const marketGroups = useMemo(() => buildMatchDetailMarkets(match), [match]);
  const [collapsedMarkets, setCollapsedMarkets] = useState<string[]>([]);

  const matchLabel = `${match.teamA} v ${match.teamB}`;

  return (
    <div
      data-testid="match-detail-view"
      aria-label={`Match Details — ${matchLabel}`}
      className="space-y-4"
    >
      {/* Top Match Scoreboard Header */}
      <section className="rounded-md overflow-hidden border border-[#454545] bg-[#2A2A2A]">
        <div className="bg-gradient-to-r from-[#174D35] via-[#206545] to-[#174D35] px-3 sm:px-4 py-3 border-b border-[#347C59]">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <button
              type="button"
              onClick={onBack}
              data-testid="match-detail-back-btn"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] rounded bg-[#123B29] hover:bg-[#0D2D1F] border border-[#4B9868]/70 text-xs font-bold text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              Back to {backLabel}
            </button>

            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[11px] text-[#C7E6D5] min-w-0 max-w-full">
              <button
                type="button"
                onClick={onBackHome}
                className="hover:text-white hover:underline cursor-pointer font-semibold shrink-0"
              >
                Home
              </button>
              <ChevronRight className="w-3 h-3 text-[#7AC498] shrink-0" aria-hidden="true" />
              <button
                type="button"
                onClick={onBack}
                className="hover:text-white hover:underline cursor-pointer font-semibold shrink-0"
              >
                {match.sportName}
              </button>
              <ChevronRight className="w-3 h-3 text-[#7AC498] shrink-0" aria-hidden="true" />
              <span className="text-white font-bold truncate max-w-[140px] sm:max-w-[260px]">
                {matchLabel}
              </span>
            </nav>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-10 h-10 rounded-md bg-[#123B29] border border-[#4B9868]/70 flex items-center justify-center shrink-0">
                <SportIcon sportId={match.sportId} className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <h1 className="font-heading text-base sm:text-lg font-black text-white tracking-tight">
                  {match.teamA} <span className="text-[#9FD8B7] font-normal">v</span> {match.teamB}
                </h1>
                <p className="text-xs text-[#C7E6D5] mt-0.5">
                  {match.competition} · {match.statusLabel} · {match.timeLabel}
                </p>
              </div>
            </div>

            {match.scoreSummary && (
              <div className="px-3.5 py-2 rounded bg-[#123B29] border border-[#4B9868]/80 text-right shrink-0">
                <span className="block text-[10px] font-bold text-[#9FD8B7] uppercase tracking-wider">
                  Sample Score
                </span>
                <span className="font-mono text-base font-black text-white tabular-nums-strict">
                  {match.scoreSummary}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="px-3 sm:px-4 py-2 bg-[#232323] text-[11px] text-[#B5B5B5] flex flex-wrap items-center justify-between gap-2">
          <span>
            Tap any blue ({marketGroups[0]?.backHeader ?? 'Back'}) or pink ({marketGroups[0]?.layHeader ?? 'Lay'}) cell to preview it in the Bet Slip.
          </span>
          <span className="text-[#8E8E8E]">Fictional sample markets</span>
        </div>
      </section>

      {/* Market Groups */}
      <div className="space-y-3">
        {marketGroups.map((group) => {
          const isExpanded = !collapsedMarkets.includes(group.id);
          return (
            <section
              key={group.id}
              data-testid={`detail-market-${group.id}`}
              className="rounded-md overflow-hidden border border-[#454545] bg-[#2C2C2C]"
            >
              <div className="px-3 sm:px-3.5 py-2.5 bg-[#343434] border-b border-[#454545] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setCollapsedMarkets((prev) => toggleExpandedId(prev, group.id))}
                  aria-expanded={isExpanded}
                  className="flex items-center gap-2 text-left cursor-pointer group min-w-0"
                >
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-[#55B985] shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#B5B5B5] shrink-0" aria-hidden="true" />
                  )}
                  <h2 className="font-heading text-sm font-extrabold text-white group-hover:text-[#55B985] transition-colors truncate">
                    {group.title}
                  </h2>
                  <span className="text-[11px] font-semibold text-[#9FD8B7] shrink-0">· {group.tag}</span>
                </button>

                <div className="hidden sm:grid grid-cols-2 gap-1.5 w-[164px] text-center shrink-0">
                  <span className="text-[11px] font-heading font-extrabold text-[#A9D7F3]">
                    {group.backHeader}
                  </span>
                  <span className="text-[11px] font-heading font-extrabold text-[#F2C2D1]">
                    {group.layHeader}
                  </span>
                </div>
              </div>

              {isExpanded && (
                <div className="divide-y divide-[#404040]">
                  {group.rows.map((row, idx) => {
                    const backKey = `${row.id}-back`;
                    const layKey = `${row.id}-lay`;
                    const isBackSelected = selectedCellKeys.has(backKey);
                    const isLaySelected = selectedCellKeys.has(layKey);

                    return (
                      <div
                        key={row.id}
                        className={`px-3 sm:px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3 transition-colors hover:bg-[#353535] ${
                          idx % 2 === 0 ? 'bg-[#2C2C2C]' : 'bg-[#282828]'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-[13px] font-bold text-white leading-snug">
                            {row.runnerLabel}
                          </p>
                          {row.subLabel && (
                            <p className="text-[11px] text-[#9E9E9E] mt-0.5">
                              {row.subLabel}
                            </p>
                          )}
                        </div>

                        <div className="grid grid-cols-2 gap-1.5 w-full sm:w-[164px] shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              onSelectOddsCell({
                                key: backKey,
                                matchLabel,
                                outcomeLabel: row.runnerLabel,
                                side: 'Back',
                                price: row.backPrice,
                                source: group.title,
                              })
                            }
                            aria-pressed={isBackSelected}
                            className={`h-[44px] sm:h-[40px] rounded-[3px] bg-[#A9D7F3] hover:bg-[#8EC9EC] flex flex-col items-center justify-center leading-tight transition-colors cursor-pointer ${
                              isBackSelected ? 'ring-2 ring-[#55B985]' : ''
                            }`}
                          >
                            <span className="text-[12px] font-extrabold text-[#111827] tabular-nums-strict">
                              {row.backPrice}
                            </span>
                            <span className="text-[9px] font-semibold text-[#2A3A47] tabular-nums-strict">
                              {group.backHeader} · {row.backVol}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              onSelectOddsCell({
                                key: layKey,
                                matchLabel,
                                outcomeLabel: row.runnerLabel,
                                side: 'Lay',
                                price: row.layPrice,
                                source: group.title,
                              })
                            }
                            aria-pressed={isLaySelected}
                            className={`h-[44px] sm:h-[40px] rounded-[3px] bg-[#F2C2D1] hover:bg-[#E9AABF] flex flex-col items-center justify-center leading-tight transition-colors cursor-pointer ${
                              isLaySelected ? 'ring-2 ring-[#55B985]' : ''
                            }`}
                          >
                            <span className="text-[12px] font-extrabold text-[#111827] tabular-nums-strict">
                              {row.layPrice}
                            </span>
                            <span className="text-[9px] font-semibold text-[#472934] tabular-nums-strict">
                              {group.layHeader} · {row.layVol}
                            </span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
};
