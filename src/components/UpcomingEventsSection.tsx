import React, { useState } from 'react';
import { AlertCircle, ChevronDown, ChevronUp } from 'lucide-react';
import type { DemoMatch } from '../data/matches';
import { groupMatchesBySport, toggleExpandedId, type BetSlipSelection } from '../utils/platformLogic';
import { SportIcon } from './SportIcon';
import { MatchTable } from './MatchTable';

interface UpcomingEventsSectionProps {
  matches: DemoMatch[];
  liveOnly: boolean;
  virtualOnly: boolean;
  onToggleLive: () => void;
  onToggleVirtual: () => void;
  onResetFilters: () => void;
  selectedCellKeys: Set<string>;
  onSelectOddsCell: (selection: BetSlipSelection) => void;
  onSelectMatch?: (match: DemoMatch) => void;
}

export const UpcomingEventsSection: React.FC<UpcomingEventsSectionProps> = ({
  matches,
  liveOnly,
  virtualOnly,
  onToggleLive,
  onToggleVirtual,
  onResetFilters,
  selectedCellKeys,
  onSelectOddsCell,
  onSelectMatch,
}) => {
  const grouped = groupMatchesBySport(matches);
  const [collapsedSports, setCollapsedSports] = useState<string[]>([]);

  const handleToggleSportGroup = (sportId: string) => {
    setCollapsedSports((prev) => toggleExpandedId(prev, sportId));
  };

  return (
    <section
      id="upcoming-events-section"
      aria-label="Upcoming Events Schedule"
      data-testid="upcoming-events-section"
      className="rounded-md overflow-hidden border border-[#454545] bg-[#2C2C2C] shadow-md"
    >
      {/* Green Gradient Header with Warning/Info Icon & Bold White "Upcoming events" */}
      <div className="bg-gradient-to-r from-[#174D35] via-[#226B49] to-[#174D35] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-[#347C59]">
        <div className="flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-full bg-[#4B9868] border border-white/25 flex items-center justify-center shrink-0 shadow-xs">
            <AlertCircle className="w-4 h-4 text-white" aria-hidden="true" />
          </span>
          <h2 className="font-heading text-base sm:text-lg font-extrabold text-white tracking-tight">
            Upcoming events
          </h2>
        </div>

        <div className="flex items-center gap-2.5 text-xs text-[#C7E6D5]">
          <span className="font-medium">Sample Data</span>
          <span aria-hidden="true" className="text-[#55B985]">·</span>
          <span className="tabular-nums-strict font-semibold text-white">
            {matches.length} {matches.length === 1 ? 'Event' : 'Events'}
          </span>
        </div>
      </div>

      {/* Filter Bar when no matches remain or always accessible quick filter controls */}
      {grouped.length === 0 ? (
        <div className="py-9 px-4 text-center bg-[#2A2A2A]">
          <p className="text-sm font-bold text-white">No upcoming sample events match these filters.</p>
          <p className="text-xs text-[#929292] mt-1">
            Toggle +Live or +Virtual off to view the full upcoming demonstration fixtures.
          </p>
          <div className="mt-3.5 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={onResetFilters}
              className="px-4 py-1.5 rounded bg-[#4B9868] hover:bg-[#398557] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              Reset Upcoming Filters
            </button>
          </div>
        </div>
      ) : (
        <div>
          {grouped.map((group, groupIndex) => {
            const isExpanded = !collapsedSports.includes(group.sportId);
            return (
              <div key={group.sportId} className={groupIndex > 0 ? 'border-t border-[#454545]' : ''}>
                {/* Expandable Sport Category Header */}
                <div className="bg-[#343434] px-3 py-2 border-b border-[#454545] flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 flex-1 min-w-0">
                    <button
                      type="button"
                      onClick={() => handleToggleSportGroup(group.sportId)}
                      aria-expanded={isExpanded}
                      aria-label={`Toggle ${group.sportName} upcoming events`}
                      className="flex items-center gap-2 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#55B985] rounded min-h-[34px] md:min-h-0"
                    >
                      <span className="w-7 h-7 rounded-md bg-[#222222] border border-[#454545] flex items-center justify-center shrink-0">
                        <SportIcon sportId={group.sportId} className="w-4 h-4" />
                      </span>
                      <h3 className="font-heading text-sm font-extrabold text-white group-hover:text-[#55B985] transition-colors whitespace-nowrap">
                        {group.sportName}
                      </h3>
                      <span className="text-[11px] font-semibold text-[#B5B5B5] tabular-nums-strict">
                        ({group.items.length})
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5 text-[#B5B5B5]" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5 text-[#B5B5B5]" aria-hidden="true" />
                      )}
                    </button>

                    {/* +Live and +Virtual filter buttons on primary category row */}
                    {groupIndex === 0 && (
                      <div className="flex items-center gap-1.5 ml-auto md:ml-2">
                        <button
                          type="button"
                          onClick={onToggleLive}
                          aria-pressed={liveOnly}
                          data-testid="upcoming-live-filter"
                          className={`px-2.5 py-1.5 md:py-1 min-h-[34px] md:min-h-0 rounded-xs text-[11px] font-bold transition-colors whitespace-nowrap cursor-pointer ${
                            liveOnly
                              ? 'bg-[#4B9868] text-white'
                              : 'bg-[#262626] text-[#C7C7C7] border border-[#454545] hover:border-[#55B985] hover:text-white'
                          }`}
                        >
                          + Live
                        </button>
                        <button
                          type="button"
                          onClick={onToggleVirtual}
                          aria-pressed={virtualOnly}
                          data-testid="upcoming-virtual-filter"
                          className={`px-2.5 py-1.5 md:py-1 min-h-[34px] md:min-h-0 rounded-xs text-[11px] font-bold transition-colors whitespace-nowrap cursor-pointer ${
                            virtualOnly
                              ? 'bg-[#0E7490] text-white'
                              : 'bg-[#262626] text-[#C7C7C7] border border-[#454545] hover:border-[#38BDF8] hover:text-white'
                          }`}
                        >
                          + Virtual
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Market Column Headers: 1, X, 2 (Desktop/Tablet md+) */}
                  <div className="hidden md:flex items-center gap-1.5 shrink-0 text-center">
                    <span className="w-[112px] text-xs font-heading font-extrabold text-[#E5E5E5]">
                      1
                    </span>
                    <span className="w-[112px] text-xs font-heading font-extrabold text-[#E5E5E5]">
                      X
                    </span>
                    <span className="w-[112px] text-xs font-heading font-extrabold text-[#E5E5E5]">
                      2
                    </span>
                  </div>
                </div>

                {/* Collapsible Match Rows */}
                {isExpanded && (
                  <MatchTable
                    matches={group.items}
                    source="Upcoming"
                    selectedCellKeys={selectedCellKeys}
                    onSelectOddsCell={onSelectOddsCell}
                    onSelectMatch={onSelectMatch}
                  />
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
