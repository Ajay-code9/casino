import React, { useState } from 'react';
import { ArrowLeft, Volume2, VolumeX, Wallet, RotateCcw, Maximize2, Minimize2 } from 'lucide-react';
import type { FeaturedGame } from '../../data/games';
import { isSoundFxEnabled, setSoundFxEnabled, soundFx } from '../../utils/soundFx';
import { GameDiscoveryStrip } from './GameDiscoveryStrip';

interface CenterGameShellProps {
  game: FeaturedGame;
  balance: number;
  onTopUpBalance: () => void;
  onBackToLobby: () => void;
  onSelectGame?: (game: FeaturedGame) => void;
  isExpanded?: boolean;
  onToggleExpand?: () => void;
  canExpand?: boolean;
  children: React.ReactNode;
}

export const CenterGameShell: React.FC<CenterGameShellProps> = ({
  game,
  balance,
  onTopUpBalance,
  onBackToLobby,
  onSelectGame,
  isExpanded = false,
  onToggleExpand,
  canExpand = true,
  children,
}) => {
  const [soundOn, setSoundOn] = useState<boolean>(() => isSoundFxEnabled());

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundFxEnabled(next);
    if (next) soundFx.tap();
  };

  return (
    <section
      data-testid="center-game-shell"
      className={
        isExpanded
          ? 'fixed inset-0 z-50 bg-[#121615] flex flex-col overflow-y-auto wazir-scroll'
          : 'rounded-lg border border-[#3E4A44] bg-[#1A1F1D] overflow-hidden shadow-[0_14px_40px_rgba(0,0,0,0.45)]'
      }
    >
      {/* Top Studio Bar */}
      <div className="px-2.5 sm:px-4 py-2 sm:py-2.5 bg-[linear-gradient(90deg,#083628_0%,#0E5940_45%,#153D2F_100%)] border-b border-[#34D399]/35 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0 w-full sm:w-auto sm:flex-1">
          <button
            type="button"
            onClick={() => {
              soundFx.tap();
              onBackToLobby();
            }}
            data-testid="game-back-lobby-btn"
            className="inline-flex items-center gap-1.5 px-2.5 py-2 sm:py-1.5 min-h-[38px] sm:min-h-[36px] rounded-md bg-[#04241A]/90 hover:bg-[#021912] border border-[#6EE7B7]/40 text-xs font-bold text-white transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#6EE7B7]" aria-hidden="true" />
            <span className="sm:hidden">Lobby</span>
            <span className="hidden sm:inline">Back to Lobby</span>
          </button>

          <div className="min-w-0 flex-1">
            <h1 className="font-heading text-sm sm:text-base font-extrabold text-white truncate">
              {game.title}
            </h1>
            <p className="text-[11px] text-[#A7F3D0]/85 truncate">{game.provider}</p>
          </div>
        </div>

        {/* Right HUD Controls */}
        <div className="flex items-center justify-between sm:justify-end gap-1.5 sm:gap-2 w-full sm:w-auto shrink-0">
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 min-h-[40px] sm:min-h-[36px] rounded-md bg-[#032117]/90 border border-[#34D399]/40 text-xs">
            <Wallet className="w-3.5 h-3.5 text-[#34D399] shrink-0" aria-hidden="true" />
            <span className="text-[#A7F3D0] text-[11px] hidden sm:inline">Credits:</span>
            <span
              data-testid="game-hud-balance"
              className="font-mono font-extrabold text-white tabular-nums-strict"
            >
              {balance.toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </span>
            {balance < 500 && (
              <button
                type="button"
                onClick={() => {
                  soundFx.gem();
                  onTopUpBalance();
                }}
                title="Reset virtual credits to 10,000"
                className="ml-1 px-2 py-1 rounded bg-[#10B981] hover:bg-[#34D399] text-[#032117] text-[10px] font-black cursor-pointer"
              >
                +10K
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              soundFx.gem();
              onTopUpBalance();
            }}
            title="Reset virtual credits to 10,000.00"
            aria-label="Reset virtual credits"
            className="w-10 h-10 sm:w-9 sm:h-9 flex items-center justify-center rounded-md bg-[#04241A]/90 hover:bg-[#063829] border border-[#6EE7B7]/30 text-[#A7F3D0] hover:text-white cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleToggleSound}
            aria-label={soundOn ? 'Mute game audio' : 'Unmute game audio'}
            className="w-10 h-10 sm:w-9 sm:h-9 flex items-center justify-center rounded-md bg-[#04241A]/90 hover:bg-[#063829] border border-[#6EE7B7]/30 text-[#A7F3D0] hover:text-white cursor-pointer"
          >
            {soundOn ? (
              <Volume2 className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#34D399]" aria-hidden="true" />
            ) : (
              <VolumeX className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#9CA3AF]" aria-hidden="true" />
            )}
          </button>

          {canExpand && onToggleExpand && (
            <button
              type="button"
              onClick={() => {
                soundFx.tap();
                onToggleExpand();
              }}
              data-testid="toggle-full-arena-btn"
              title={isExpanded ? 'Return to homepage center panel' : 'Expand full arena view'}
              aria-label={isExpanded ? 'Exit full arena view' : 'Expand full arena view'}
              className="inline-flex items-center justify-center gap-1 px-2.5 min-h-[40px] sm:min-h-[36px] rounded-md bg-[#10B981] hover:bg-[#34D399] text-[#032117] text-xs font-extrabold cursor-pointer transition-colors"
            >
              {isExpanded ? (
                <>
                  <Minimize2 className="w-4 h-4 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Compact</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-4 h-4 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Full Arena</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* EXPANDED FULL ARENA VIEW */}
      {isExpanded && onSelectGame ? (
        <>
          <GameDiscoveryStrip
            variant="top-bar"
            currentGameId={game.id}
            onSelectGame={onSelectGame}
            title="Switch Game"
          />

          <div className="flex-1 w-full max-w-[1720px] mx-auto p-3 sm:p-4 space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-[235px_minmax(0,1fr)] xl:grid-cols-[235px_minmax(0,1fr)_235px] gap-4 items-start">
              {/* LEFT SIDE RAIL */}
              <div className="hidden lg:block sticky top-3">
                <GameDiscoveryStrip
                  variant="rail"
                  currentGameId={game.id}
                  onSelectGame={onSelectGame}
                  title="Originals & Crash"
                  gamesFilter="originals-crash"
                />
              </div>

              {/* CENTER MAIN ARENA STAGE */}
              <div className="rounded-lg border border-[#3E4A44] bg-[#1A1F1D] overflow-hidden shadow-2xl">
                <div className="p-3 sm:p-5">{children}</div>
                <GameDiscoveryStrip
                  variant="compact-strip"
                  currentGameId={game.id}
                  onSelectGame={onSelectGame}
                  title="More in Arena"
                />
              </div>

              {/* RIGHT SIDE RAIL */}
              <div className="hidden xl:block sticky top-3">
                <GameDiscoveryStrip
                  variant="rail"
                  currentGameId={game.id}
                  onSelectGame={onSelectGame}
                  title="Tables, Wheels & Draws"
                  gamesFilter="tables-lottery"
                />
              </div>
            </div>

            {/* BOTTOM DISCOVERY GRID */}
            <GameDiscoveryStrip
              variant="bottom-grid"
              currentGameId={game.id}
              onSelectGame={onSelectGame}
              title="All Games"
            />
          </div>
        </>
      ) : (
        <>
          {/* COMPACT CENTER-PANEL STAGE */}
          <div className="p-3 sm:p-4">{children}</div>

          {/* Instant Game Switcher Strip */}
          {onSelectGame && (
            <GameDiscoveryStrip
              variant="compact-strip"
              currentGameId={game.id}
              onSelectGame={onSelectGame}
              title="Switch Game"
            />
          )}
        </>
      )}

      {/* Bottom Notice */}
      <div className="px-3 sm:px-4 py-2 bg-[#141816] border-t border-[#2E3833] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#94A3B8] shrink-0">
        <span>{game.description}</span>
        <span>Virtual Credits · Display Prototype</span>
      </div>
    </section>
  );
};
