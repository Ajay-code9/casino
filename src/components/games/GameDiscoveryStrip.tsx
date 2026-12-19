import React, { useMemo, useState } from 'react';
import {
  FEATURED_GAMES,
  INDIAN_CARD_GAMES,
  type FeaturedGame,
  type GameTabId,
} from '../../data/games';
import { POPULAR_GAMES } from '../../data/popularGames';
import { GameCoverArtwork } from '../GameCoverArtwork';
import { soundFx } from '../../utils/soundFx';

// Convert Indian card games into playable FeaturedGame records so every single title launches seamlessly
const CONVERTED_CARD_GAMES: FeaturedGame[] = INDIAN_CARD_GAMES.map((c) => {
  const isRoulette = c.id.includes('roulette');
  return {
    id: c.id,
    title: c.title,
    category: 'originals',
    tab: 'originals',
    provider: c.provider,
    isFictionalDemo: true,
    image: c.image,
    artVariant: isRoulette ? 'speed-roulette' : 'poker-lobby',
    description: `Interactive ${c.title} table with real card dealing and round evaluation.`,
    route: `/demo/${c.id}`,
    demoKind: isRoulette ? 'roulette' : 'cards',
    fallbackGradient: 'from-[#0D3B26] via-[#174D35] to-[#0A2418]',
    accentHex: '#34D399',
    motif: isRoulette ? 'wheel' : 'cards',
  };
});

// Unified deduplicated catalog of all switchable titles
export const ALL_SWITCHABLE_GAMES: FeaturedGame[] = (() => {
  const seen = new Set<string>();
  const list: FeaturedGame[] = [];
  for (const g of [...FEATURED_GAMES, ...POPULAR_GAMES, ...CONVERTED_CARD_GAMES]) {
    if (seen.has(g.id)) continue;
    if (g.id === 'crash-aviator' || g.id === 'chicken-crash') continue;
    seen.add(g.id);
    list.push(g);
  }
  return list;
})();

function formatGameSubtitle(game: FeaturedGame): string {
  const cleanProvider = game.provider.replace(/\s*·\s*Demo/i, '').trim();
  const kindMap: Record<string, string> = {
    crash: 'Crash',
    wheel: 'Wheel',
    mines: 'Grid',
    plinko: 'Arcade',
    dice: 'Dice',
    limbo: 'Target',
    roulette: 'Roulette',
    cards: 'Cards',
    scratch: 'Scratch',
    lottery: 'Draw',
  };
  const kindLabel = kindMap[game.demoKind] ?? 'Game';
  return cleanProvider ? `${cleanProvider} · ${kindLabel}` : kindLabel;
}

const GameThumb: React.FC<{ game: FeaturedGame; className?: string }> = ({
  game,
  className = 'w-11 h-11 rounded-md',
}) => {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`${className} overflow-hidden shrink-0 bg-[#141716] border border-white/15 relative`}>
      {game.image && !failed ? (
        <img
          src={game.image}
          alt={game.title}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <GameCoverArtwork
          variant={game.artVariant}
          title={game.title}
          accentHex={game.accentHex}
        />
      )}
    </div>
  );
};

interface GameDiscoveryStripProps {
  currentGameId?: string;
  onSelectGame: (game: FeaturedGame) => void;
  variant: 'top-bar' | 'rail' | 'bottom-grid' | 'compact-strip';
  title?: string;
  gamesFilter?: 'originals-crash' | 'tables-lottery' | 'all';
  limit?: number;
}

export const GameDiscoveryStrip: React.FC<GameDiscoveryStripProps> = ({
  currentGameId,
  onSelectGame,
  variant,
  title,
  gamesFilter = 'all',
  limit,
}) => {
  const [activeCat, setActiveCat] = useState<'all' | GameTabId | 'tables'>('all');

  const items = useMemo(() => {
    let pool = ALL_SWITCHABLE_GAMES.filter((g) => g.id !== currentGameId);
    if (gamesFilter === 'originals-crash') {
      pool = pool.filter(
        (g) => g.category === 'originals' || g.category === 'crash-games'
      );
    } else if (gamesFilter === 'tables-lottery') {
      pool = pool.filter(
        (g) =>
          g.demoKind === 'roulette' ||
          g.demoKind === 'cards' ||
          g.demoKind === 'wheel' ||
          g.demoKind === 'lottery' ||
          g.demoKind === 'scratch'
      );
    }
    if (variant === 'bottom-grid' && activeCat !== 'all') {
      if (activeCat === 'tables') {
        pool = pool.filter(
          (g) => g.demoKind === 'roulette' || g.demoKind === 'cards' || g.demoKind === 'wheel'
        );
      } else {
        pool = pool.filter((g) => g.category === activeCat);
      }
    }
    return limit ? pool.slice(0, limit) : pool;
  }, [currentGameId, gamesFilter, variant, activeCat, limit]);

  const handlePick = (g: FeaturedGame) => {
    soundFx.tap();
    onSelectGame(g);
  };

  if (variant === 'top-bar') {
    return (
      <div
        data-testid="arena-top-games-strip"
        className="w-full bg-[#151A18] border-b border-[#2F3B36] px-2.5 sm:px-3.5 py-2 flex items-center gap-2 overflow-x-auto wazir-scroll shrink-0"
      >
        <span className="text-[11px] font-heading font-bold text-[#94A3B8] uppercase tracking-wider shrink-0 pr-1">
          {title ?? 'Switch Game'}
        </span>
        {items.slice(0, 14).map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => handlePick(g)}
            className="flex items-center gap-2 pr-2.5 pl-1 py-1 min-h-[40px] rounded-md bg-[#202724] hover:bg-[#2B3732] border border-[#36443D] hover:border-[#34D399] transition-colors shrink-0 cursor-pointer group"
          >
            <GameThumb game={g} className="w-7 h-7 rounded" />
            <span className="text-left leading-tight">
              <span className="block text-[11px] font-heading font-bold text-white group-hover:text-[#6EE7B7] whitespace-nowrap">
                {g.title}
              </span>
              <span className="block text-[10px] text-[#94A3B8] whitespace-nowrap">
                {formatGameSubtitle(g)}
              </span>
            </span>
          </button>
        ))}
      </div>
    );
  }

  if (variant === 'rail') {
    return (
      <aside
        aria-label={title ?? 'Recommended Games'}
        className="rounded-lg bg-[#1A201E] border border-[#33403A] p-2.5 flex flex-col gap-2"
      >
        <div className="flex items-center justify-between px-1 pb-1.5 border-b border-[#2C3631]">
          <span className="font-heading text-xs font-extrabold text-white tracking-wide">
            {title ?? 'More Games'}
          </span>
        </div>

        <div className="flex flex-col gap-1.5 max-h-[540px] overflow-y-auto wazir-scroll pr-0.5">
          {items.slice(0, 10).map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => handlePick(g)}
              className="flex items-center gap-2.5 p-1.5 rounded-md bg-[#222926] hover:bg-[#2A3731] border border-[#323E38] hover:border-[#34D399] text-left transition-colors cursor-pointer group"
            >
              <GameThumb game={g} className="w-11 h-11 rounded-md group-hover:scale-105 transition-transform" />
              <div className="min-w-0 flex-1">
                <p className="font-heading text-xs font-extrabold text-white truncate group-hover:text-[#6EE7B7]">
                  {g.title}
                </p>
                <p className="text-[11px] text-[#94A3B8] truncate">{formatGameSubtitle(g)}</p>
              </div>
            </button>
          ))}
        </div>
      </aside>
    );
  }

  if (variant === 'compact-strip') {
    return (
      <div
        data-testid="compact-more-games-strip"
        className="border-t border-[#2E3833] bg-[#161B19] px-3 sm:px-4 py-2.5 space-y-2"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-heading font-bold text-[#CBD5E1]">
            {title ?? 'Switch Game'}
          </span>
          <span className="text-[11px] text-[#94A3B8] tabular-nums-strict">{items.length} titles</span>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 wazir-scroll">
          {items.slice(0, 14).map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => handlePick(g)}
              className="flex items-center gap-2 p-1.5 pr-3 min-h-[44px] rounded-lg bg-[#202724] hover:bg-[#2A3630] border border-[#35423C] hover:border-[#34D399] transition-colors shrink-0 cursor-pointer group"
            >
              <GameThumb game={g} className="w-9 h-9 rounded-md" />
              <div className="text-left">
                <p className="font-heading text-xs font-bold text-white group-hover:text-[#6EE7B7] whitespace-nowrap">
                  {g.title}
                </p>
                <p className="text-[10px] text-[#94A3B8] whitespace-nowrap">
                  {formatGameSubtitle(g)}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // variant === 'bottom-grid'
  return (
    <section
      aria-label={title ?? 'More Games'}
      data-testid="arena-bottom-more-games"
      className="rounded-lg border border-[#33403A] bg-[#1A201E] p-3.5 space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-heading text-sm sm:text-base font-extrabold text-white">
          {title ?? 'More Games'}
        </h2>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'all', label: 'All Games' },
              { id: 'originals', label: 'Originals' },
              { id: 'crash-games', label: 'Crash' },
              { id: 'tables', label: 'Cards & Wheels' },
              { id: 'scratch-card', label: 'Scratch' },
              { id: 'lottery', label: 'Lottery' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                soundFx.tap();
                setActiveCat(tab.id);
              }}
              className={`px-3 py-1.5 min-h-[36px] rounded text-xs font-bold cursor-pointer transition-colors ${
                activeCat === tab.id
                  ? 'bg-[#10B981] text-[#032117]'
                  : 'bg-[#232B28] text-[#CBD5E1] border border-[#34403A] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-2.5">
        {items.slice(0, 18).map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => handlePick(g)}
            className="group relative rounded-lg overflow-hidden border border-[#3A4740] hover:border-[#34D399] bg-[#141716] text-left transition-colors cursor-pointer"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <GameThumb game={g} className="w-full h-full rounded-none border-0 group-hover:scale-105 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-2">
                <p className="font-heading text-xs font-extrabold text-white truncate">
                  {g.title}
                </p>
                <p className="text-[10px] text-[#B8C4BE] truncate">{formatGameSubtitle(g)}</p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};
