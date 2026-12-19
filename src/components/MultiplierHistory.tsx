import React, { useState, useRef, useEffect } from 'react';
import { MoreHorizontal, Clock, X } from 'lucide-react';
import { formatMultiplier, getMultiplierTier } from '../engine/demoRoundGenerator';

interface MultiplierHistoryProps {
  results: number[];
}

function getTierTextClass(value: number): string {
  const tier = getMultiplierTier(value);
  if (tier === 'magenta') return 'text-[#D834C8]';
  if (tier === 'purple') return 'text-[#9B59E8]';
  return 'text-[#21A9EF]';
}

export const MultiplierHistory: React.FC<MultiplierHistoryProps> = ({ results }) => {
  const [expanded, setExpanded] = useState(false);
  const popoverRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!expanded) return;
    const handleOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setExpanded(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [expanded]);

  return (
    <div
      ref={popoverRef}
      className="relative w-full h-[42px] sm:h-[45px] flex items-center gap-2 shrink-0"
    >
      {/* Horizontally scrollable history pills */}
      <div
        data-testid="multiplier-history-strip"
        className="flex-1 min-w-0 flex items-center gap-1.5 overflow-x-auto wazir-scroll py-1 pr-2"
        aria-label="Recent round multipliers"
      >
        {results.map((mult, idx) => (
          <span
            key={`${idx}-${mult}`}
            className={`inline-flex items-center justify-center px-2 h-[26px] rounded-[5px] bg-[#1C1D1F] border border-[#2C2D31] font-mono tabular-nums text-[12px] font-bold whitespace-nowrap shrink-0 ${getTierTextClass(
              mult
            )} ${idx === 0 ? 'ring-1 ring-[#3A3C42]' : ''}`}
          >
            {formatMultiplier(mult)}
          </span>
        ))}
      </div>

      {/* Three-dot history drawer toggle button on the right */}
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        aria-label="Show full round history"
        className={`h-[30px] px-2.5 rounded-[6px] border flex items-center justify-center gap-1 text-xs transition-colors cursor-pointer shrink-0 ${
          expanded
            ? 'bg-[#2A2C30] border-[#4A4D55] text-white'
            : 'bg-[#1C1D1F] hover:bg-[#242527] border-[#303134] text-[#929292] hover:text-white'
        }`}
      >
        <Clock className="w-3.5 h-3.5 hidden sm:block" aria-hidden="true" />
        <MoreHorizontal className="w-4 h-4" aria-hidden="true" />
      </button>

      {/* Expanded Round History Popover */}
      {expanded && (
        <div
          role="dialog"
          aria-label="Round History Archive"
          className="absolute right-0 top-[44px] z-40 w-full max-w-[540px] rounded-[12px] bg-[#1C1D1F] border border-[#303134] shadow-2xl p-3.5"
        >
          <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-[#303134]">
            <span className="font-heading text-xs font-bold uppercase tracking-wider text-white">
              Round History (Last {results.length} Simulated Rounds)
            </span>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Close round history"
              className="p-1 rounded text-[#929292] hover:text-white hover:bg-[#242527] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5 max-h-48 overflow-y-auto wazir-scroll">
            {results.map((mult, idx) => (
              <span
                key={`hist-${idx}-${mult}`}
                className={`inline-flex items-center justify-center px-2.5 h-[26px] rounded-[5px] bg-[#141517] border border-[#2C2D31] font-mono tabular-nums text-[12px] font-bold ${getTierTextClass(
                  mult
                )}`}
              >
                {formatMultiplier(mult)}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
