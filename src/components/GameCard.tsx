import React, { useState } from 'react';
import type { FeaturedGame } from '../data/games';
import { GameCoverArtwork } from './GameCoverArtwork';

interface GameCardProps {
  game: FeaturedGame;
  onSelect: (game: FeaturedGame) => void;
  suppressClickRef?: React.MutableRefObject<boolean>;
}

export const GameCard: React.FC<GameCardProps> = ({
  game,
  onSelect,
  suppressClickRef,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const showRasterImage = Boolean(game.image) && !imgFailed;

  const handleClick = () => {
    if (suppressClickRef?.current) {
      return;
    }
    onSelect(game);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      data-testid={`game-card-${game.id}`}
      aria-label={`Open ${game.title} by ${game.provider}`}
      className="group relative shrink-0 w-[calc((100%-10px)/2.08)] sm:w-[calc((100%-20px)/3)] md:w-[calc((100%-30px)/4)] flex flex-col rounded-lg overflow-hidden bg-[#1D1D1D] border border-[#3E3E3E] hover:border-[#55B985] text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(0,0,0,0.45)] cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-[#55B985]"
    >
      {/* Strict 3:4 Portrait Artwork Container */}
      <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#181818]">
        {showRasterImage ? (
          <img
            src={game.image}
            alt={`${game.title} — ${game.provider}`}
            loading="eager"
            draggable={false}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full transition-transform duration-300 group-hover:scale-105">
            <GameCoverArtwork
              variant={game.artVariant}
              title={game.title}
              accentHex={game.accentHex}
            />
          </div>
        )}

        {/* Dark Bottom Gradient Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/95 via-black/68 to-transparent"
        />

        {/* Game Title & Provider */}
        <div className="absolute inset-x-0 bottom-0 px-2.5 pb-2.5 pt-4">
          <h3 className="font-heading text-[13px] sm:text-[14px] font-extrabold text-white leading-tight truncate drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
            {game.title}
          </h3>
          <p className="text-[11px] font-medium text-[#B8BCC2] truncate mt-0.5">
            {game.provider}
          </p>
        </div>
      </div>
    </button>
  );
};
