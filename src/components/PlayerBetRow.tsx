import React from 'react';
import { formatCurrencyINR, formatMultiplier, getMultiplierTier } from '../engine/demoRoundGenerator';

export interface PlayerBetRowProps {
  username: string;
  avatarBg: string;
  avatarText: string;
  stake: number;
  multiplier: number | null;
  cashout: number | null;
  isSuccess: boolean;
  isLost?: boolean;
  isCurrentUser?: boolean;
  subLabel?: string;
}

function getBadgeStyle(multiplier: number): string {
  const tier = getMultiplierTier(multiplier);
  if (tier === 'magenta') {
    return 'bg-[#2E1330] text-[#E449D6] border-[#662369]';
  }
  if (tier === 'purple') {
    return 'bg-[#231938] text-[#9B59E8] border-[#4A327A]';
  }
  return 'bg-[#122636] text-[#21A9EF] border-[#1F4C6D]';
}

export const PlayerBetRow: React.FC<PlayerBetRowProps> = ({
  username,
  avatarBg,
  avatarText,
  stake,
  multiplier,
  cashout,
  isSuccess,
  isLost = false,
  isCurrentUser = false,
  subLabel,
}) => {
  const rowBgClass = isSuccess
    ? 'bg-[#123315] border-[#24B900]/45'
    : isLost
      ? 'bg-[#231519] border-[#E91E48]/25'
      : isCurrentUser
        ? 'bg-[#1E2329] border-[#21A9EF]/35'
        : 'bg-[#141517] border-[#222326]';

  return (
    <div
      className={`grid grid-cols-[minmax(0,1.25fr)_minmax(0,0.95fr)_62px_minmax(0,1fr)] items-center gap-1.5 px-2.5 h-[36px] rounded-[6px] border text-xs transition-colors ${rowBgClass}`}
    >
      {/* Avatar + Masked Username */}
      <div className="flex items-center gap-2 min-w-0">
        <div
          className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0 border border-white/15"
          style={{ backgroundColor: avatarBg }}
          aria-hidden="true"
        >
          {avatarText}
        </div>
        <div className="min-w-0 flex flex-col leading-tight">
          <span
            className={`truncate text-[12px] ${
              isCurrentUser ? 'text-white font-bold' : 'text-[#A0A2A8] font-medium'
            }`}
          >
            {username}
          </span>
          {subLabel && (
            <span className="text-[10px] text-[#7D8088] truncate">{subLabel}</span>
          )}
        </div>
      </div>

      {/* Bet Amount */}
      <div className="text-right font-mono tabular-nums text-[12px] font-bold text-white truncate">
        {formatCurrencyINR(stake)}
      </div>

      {/* Multiplier Badge */}
      <div className="flex items-center justify-center">
        {multiplier !== null ? (
          <span
            className={`inline-flex items-center justify-center px-1.5 h-[20px] rounded-[5px] border font-mono tabular-nums text-[11px] font-bold ${getBadgeStyle(
              multiplier
            )}`}
          >
            {formatMultiplier(multiplier)}
          </span>
        ) : (
          <span className="text-[11px] text-[#585A60] font-mono">—</span>
        )}
      </div>

      {/* Cashout Amount */}
      <div className="text-right font-mono tabular-nums text-[12px] font-bold truncate">
        {isSuccess && cashout !== null ? (
          <span className="text-white">{formatCurrencyINR(cashout)}</span>
        ) : isLost ? (
          <span className="text-[#E91E48] text-[11px] font-semibold">0.00</span>
        ) : (
          <span className="text-[#585A60]">—</span>
        )}
      </div>
    </div>
  );
};
