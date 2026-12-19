import React from 'react';
import { isRedSuit, SUIT_SYMBOLS, type PlayingCard } from '../../engine/miniGamesEngine';

interface PlayingCardUIProps {
  card?: PlayingCard;
  faceDown?: boolean;
  size?: 'sm' | 'md' | 'lg';
  highlight?: boolean;
  backTheme?: 'emerald' | 'crimson' | 'royal';
}

export const PlayingCardUI: React.FC<PlayingCardUIProps> = ({
  card,
  faceDown = false,
  size = 'md',
  highlight = false,
  backTheme = 'emerald',
}) => {
  const sizeClass =
    size === 'sm'
      ? 'w-10 h-14 sm:w-11 sm:h-16 rounded-md text-[11px] sm:text-xs'
      : size === 'lg'
        ? 'w-16 h-[92px] sm:w-22 sm:h-31 rounded-lg text-sm sm:text-base'
        : 'w-[52px] h-[74px] sm:w-16 sm:h-24 rounded-lg text-xs sm:text-sm';

  if (faceDown || !card) {
    const backGrad =
      backTheme === 'crimson'
        ? 'from-[#7F1D1D] via-[#991B1B] to-[#450A0A] border-[#FCA5A5]/45'
        : backTheme === 'royal'
          ? 'from-[#1E3A8A] via-[#312E81] to-[#0F172A] border-[#93C5FD]/45'
          : 'from-[#065F46] via-[#047857] to-[#022C22] border-[#6EE7B7]/45';
    return (
      <div
        className={`${sizeClass} relative bg-gradient-to-br ${backGrad} border-2 shadow-lg flex items-center justify-center select-none overflow-hidden`}
      >
        <div className="w-[76%] h-[82%] rounded border border-white/25 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.16),transparent_70%)] flex items-center justify-center">
          <span className="font-heading font-black text-white/75 tracking-wider text-[11px]">
            WW
          </span>
        </div>
      </div>
    );
  }

  const red = isRedSuit(card.suit);
  const symbol = SUIT_SYMBOLS[card.suit];
  const colorClass = red ? 'text-[#DC2626]' : 'text-[#111827]';

  return (
    <div
      className={`${sizeClass} relative bg-gradient-to-b from-white to-[#F3F4F6] border-2 ${
        highlight
          ? 'border-[#34D399] ring-2 ring-[#34D399]/60 shadow-[0_0_20px_rgba(52,211,153,0.45)]'
          : 'border-[#E5E7EB] shadow-[0_6px_16px_rgba(0,0,0,0.45)]'
      } p-1.5 flex flex-col justify-between select-none transition-transform duration-200`}
    >
      <div className={`flex flex-col items-start leading-none font-heading font-black ${colorClass}`}>
        <span>{card.rank}</span>
        <span className="text-[0.82em]">{symbol}</span>
      </div>

      <div className={`self-center leading-none ${size === 'lg' ? 'text-3xl' : size === 'sm' ? 'text-lg' : 'text-2xl'} ${colorClass}`}>
        {symbol}
      </div>

      <div className={`flex flex-col items-end leading-none font-heading font-black rotate-180 self-end ${colorClass}`}>
        <span>{card.rank}</span>
      </div>
    </div>
  );
};
