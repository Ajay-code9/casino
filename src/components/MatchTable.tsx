import React from 'react';
import type { DemoMatch, OutcomePair } from '../data/matches';
import type { BetSlipSelection } from '../utils/platformLogic';

interface MatchTableProps {
  matches: DemoMatch[];
  source?: string;
  selectedCellKeys: Set<string>;
  onSelectOddsCell: (selection: BetSlipSelection) => void;
  onSelectMatch?: (match: DemoMatch) => void;
}

const OutcomeCellGroup: React.FC<{
  match: DemoMatch;
  source: string;
  outcomeLabel: '1' | 'X' | '2';
  pair: OutcomePair;
  selectedCellKeys: Set<string>;
  onSelectOddsCell: (selection: BetSlipSelection) => void;
}> = ({ match, source, outcomeLabel, pair, selectedCellKeys, onSelectOddsCell }) => {
  const matchLabel = `${match.teamA} v ${match.teamB}`;
  const backKey = `${match.id}-${outcomeLabel}-back`;
  const layKey = `${match.id}-${outcomeLabel}-lay`;
  const isBackSelected = selectedCellKeys.has(backKey);
  const isLaySelected = selectedCellKeys.has(layKey);

  return (
    <div className="flex flex-col gap-1 w-full md:w-[112px] shrink-0">
      <span className="md:hidden text-[10px] font-heading font-bold text-[#A8A8A8] text-center">
        {outcomeLabel}
      </span>
      <div className="grid grid-cols-2 gap-1 w-full">
        {/* Blue Back Cell (#A9D7F3) */}
        {pair.back ? (
          <button
            type="button"
            onClick={() =>
              onSelectOddsCell({
                key: backKey,
                matchLabel,
                outcomeLabel,
                side: 'Back',
                price: pair.back!.price,
                source,
              })
            }
            aria-pressed={isBackSelected}
            aria-label={`${matchLabel} outcome ${outcomeLabel} blue value ${pair.back.price}`}
            className={`h-[44px] md:h-[40px] rounded-[3px] bg-[#A9D7F3] hover:bg-[#8EC9EC] flex flex-col items-center justify-center leading-tight transition-colors cursor-pointer ${
              isBackSelected ? 'ring-2 ring-[#55B985] shadow-sm' : ''
            }`}
          >
            <span className="text-[12px] font-extrabold text-[#111827] tabular-nums-strict">
              {pair.back.price}
            </span>
            <span className="text-[9px] font-semibold text-[#2A3A47] tabular-nums-strict">
              {pair.back.volume}
            </span>
          </button>
        ) : (
          <div
            aria-hidden="true"
            className="h-[44px] md:h-[40px] rounded-[3px] bg-[#363636] border border-[#444444] flex items-center justify-center text-xs text-[#6E6E6E]"
          >
            -
          </div>
        )}

        {/* Pink Lay Cell (#F2C2D1) */}
        {pair.lay ? (
          <button
            type="button"
            onClick={() =>
              onSelectOddsCell({
                key: layKey,
                matchLabel,
                outcomeLabel,
                side: 'Lay',
                price: pair.lay!.price,
                source,
              })
            }
            aria-pressed={isLaySelected}
            aria-label={`${matchLabel} outcome ${outcomeLabel} pink value ${pair.lay.price}`}
            className={`h-[44px] md:h-[40px] rounded-[3px] bg-[#F2C2D1] hover:bg-[#E9AABF] flex flex-col items-center justify-center leading-tight transition-colors cursor-pointer ${
              isLaySelected ? 'ring-2 ring-[#55B985] shadow-sm' : ''
            }`}
          >
            <span className="text-[12px] font-extrabold text-[#111827] tabular-nums-strict">
              {pair.lay.price}
            </span>
            <span className="text-[9px] font-semibold text-[#472934] tabular-nums-strict">
              {pair.lay.volume}
            </span>
          </button>
        ) : (
          <div
            aria-hidden="true"
            className="h-[44px] md:h-[40px] rounded-[3px] bg-[#363636] border border-[#444444] flex items-center justify-center text-xs text-[#6E6E6E]"
          >
            -
          </div>
        )}
      </div>
    </div>
  );
};

export const MatchTable: React.FC<MatchTableProps> = ({
  matches,
  source = 'In Play',
  selectedCellKeys,
  onSelectOddsCell,
  onSelectMatch,
}) => {
  return (
    <div className="divide-y divide-[#424242]">
      {matches.map((match, idx) => (
        <div
          key={match.id}
          className={`flex flex-col md:flex-row md:items-center gap-2.5 md:gap-2 px-3 py-2.5 md:py-2 transition-colors hover:bg-[#353535] ${
            idx % 2 === 0 ? 'bg-[#2C2C2C]' : 'bg-[#282828]'
          }`}
        >
          {/* COLUMN 1 & 2: Match Status, Time, Team Names & Competition */}
          <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-2 flex-1 min-w-0">
            <div className="flex items-center md:flex-col md:items-start md:justify-center gap-2 md:gap-0 md:w-[96px] shrink-0">
              <span
                className={`text-[11px] font-bold leading-tight ${
                  match.isVirtual
                    ? 'text-[#67E8F9]'
                    : match.isLive
                    ? 'text-[#5CD68D]'
                    : 'text-[#C7C7C7]'
                }`}
              >
                {match.statusLabel}
              </span>
              <span className="text-[11px] text-[#9E9E9E] tabular-nums-strict md:mt-0.5">
                {match.timeLabel}
              </span>
            </div>

            <div className="flex-1 min-w-0 md:pr-2">
              <div className="flex items-center gap-2 min-w-0">
                {onSelectMatch ? (
                  <button
                    type="button"
                    onClick={() => onSelectMatch(match)}
                    data-testid={`match-link-${match.id}`}
                    className="text-left text-[13px] font-bold text-white hover:text-[#55B985] hover:underline md:truncate leading-snug transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#55B985] rounded-xs"
                  >
                    {match.teamA}{' '}
                    <span className="text-[#8E8E8E] font-normal">v</span>{' '}
                    {match.teamB}
                  </button>
                ) : (
                  <span className="text-[13px] font-bold text-white md:truncate leading-snug">
                    {match.teamA}{' '}
                    <span className="text-[#8E8E8E] font-normal">v</span>{' '}
                    {match.teamB}
                  </span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5 text-[11px] text-[#A8A8A8]">
                <span className="truncate max-w-full">{match.competition}</span>
                {match.scoreSummary && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#5CD68D] tabular-nums-strict shrink-0">
                      {match.scoreSummary}
                    </span>
                  </>
                )}
                {match.hasBookmaker && (
                  <span className="text-[10px] font-bold text-[#9AD6B1] shrink-0">BM</span>
                )}
                {match.hasFancy && (
                  <span className="text-[10px] font-bold text-[#F5C563] shrink-0">F</span>
                )}
              </div>
            </div>
          </div>

          {/* COLUMNS 3, 4, 5: Outcomes 1, X, 2 */}
          <div className="grid grid-cols-3 md:flex items-center gap-1.5 w-full md:w-auto shrink-0">
            <OutcomeCellGroup
              match={match}
              source={source}
              outcomeLabel="1"
              pair={match.outcome1}
              selectedCellKeys={selectedCellKeys}
              onSelectOddsCell={onSelectOddsCell}
            />
            <OutcomeCellGroup
              match={match}
              source={source}
              outcomeLabel="X"
              pair={match.outcomeX}
              selectedCellKeys={selectedCellKeys}
              onSelectOddsCell={onSelectOddsCell}
            />
            <OutcomeCellGroup
              match={match}
              source={source}
              outcomeLabel="2"
              pair={match.outcome2}
              selectedCellKeys={selectedCellKeys}
              onSelectOddsCell={onSelectOddsCell}
            />
          </div>
        </div>
      ))}
    </div>
  );
};
