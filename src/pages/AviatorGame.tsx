import React from 'react';
import { GameHeader } from '../components/GameHeader';
import { BetsSidebar } from '../components/BetsSidebar';
import { MultiplierHistory } from '../components/MultiplierHistory';
import { GameCanvas } from '../components/GameCanvas';
import { BettingPanel } from '../components/BettingPanel';
import { GameDiscoveryStrip } from '../components/games/GameDiscoveryStrip';
import type { FeaturedGame } from '../data/games';
import { useGameEngine } from '../hooks/useGameEngine';

interface AviatorGameProps {
  onBackToLobby: () => void;
  onSelectOtherGame?: (game: FeaturedGame) => void;
}

export const AviatorGame: React.FC<AviatorGameProps> = ({
  onBackToLobby,
  onSelectOtherGame,
}) => {
  const {
    state,
    setStake,
    setModeTab,
    placeBet,
    cancelBet,
    cashOut,
    updateAutoConfig,
    dismissToast,
    toggleSound,
    resetCredits,
  } = useGameEngine();

  return (
    <div
      data-testid="aviator-app"
      className="min-h-screen bg-[#171819] text-white flex flex-col"
    >
      {/* Top 54px Navigation Header */}
      <GameHeader
        virtualBalance={state.virtualBalance}
        soundEnabled={state.soundEnabled}
        onBack={onBackToLobby}
        onToggleSound={toggleSound}
        onResetCredits={resetCredits}
      />

      {/* Top Trending Games Bar for 1-Click Switching inside Full Aviator View */}
      {onSelectOtherGame && (
        <GameDiscoveryStrip
          variant="top-bar"
          currentGameId="aviator"
          onSelectGame={onSelectOtherGame}
          title="Switch Game"
        />
      )}

      {/* Main Workspace: Desktop 29% Left Bets Sidebar + 71% Main Game Area; Mobile Game-First Stack */}
      <main className="w-full max-w-[1920px] mx-auto p-2 sm:p-2.5 lg:p-3 flex flex-col lg:flex-row gap-2.5 lg:gap-3 lg:min-h-[700px]">
        {/* LEFT SIDEBAR (~29% width on desktop, renders below betting controls on mobile) */}
        <div className="order-2 lg:order-1 w-full lg:w-[29%] lg:min-w-[330px] lg:max-w-[530px] lg:max-h-[720px] min-h-0 shrink-0">
          <BetsSidebar
            playerCount={state.playerCount}
            simulatedPlayers={state.simulatedPlayers}
            myBets={state.myBets}
            panelOneBet={state.panelOneBet}
            panelTwoBet={state.panelTwoBet}
            currentRoundId={state.currentRoundId}
          />
        </div>

        {/* RIGHT MAIN GAME AREA (~71% width on desktop, renders first on mobile) */}
        <div className="order-1 lg:order-2 flex-1 min-w-0 min-h-0 flex flex-col gap-2 sm:gap-2.5">
          {/* Multiplier History Bar (~45px) */}
          <MultiplierHistory results={state.previousResults} />

          {/* Main Aviator Flight Canvas (~400px+ on desktop) */}
          <div className="lg:flex-1 min-h-[320px] flex flex-col justify-stretch">
            <GameCanvas
              roundId={state.currentRoundId}
              gameStatus={state.gameStatus}
              currentMultiplier={state.currentMultiplier}
              countdown={state.countdown}
              countdownDuration={state.countdownDuration}
              playerCount={state.playerCount}
              lastCashoutToast={state.lastCashoutToast}
              lastRoundSummary={state.lastRoundSummary}
              onDismissToast={dismissToast}
            />
          </div>

          {/* Bottom Dual Independent Betting Control Panels (~235px) */}
          <section
            aria-label="Dual Virtual Betting Controls"
            className="grid grid-cols-1 md:grid-cols-2 gap-2.5 shrink-0"
          >
            <BettingPanel
              panelLabel="Panel 1"
              panel={state.panelOneBet}
              gameStatus={state.gameStatus}
              currentMultiplier={state.currentMultiplier}
              currentRoundId={state.currentRoundId}
              onChangeStake={(stake) => setStake('panelOne', stake)}
              onChangeModeTab={(tab) => setModeTab('panelOne', tab)}
              onPlaceBet={() => placeBet('panelOne')}
              onCancelBet={() => cancelBet('panelOne')}
              onCashOut={() => cashOut('panelOne')}
              onUpdateAuto={(updates) => updateAutoConfig('panelOne', updates)}
            />

            <BettingPanel
              panelLabel="Panel 2"
              panel={state.panelTwoBet}
              gameStatus={state.gameStatus}
              currentMultiplier={state.currentMultiplier}
              currentRoundId={state.currentRoundId}
              onChangeStake={(stake) => setStake('panelTwo', stake)}
              onChangeModeTab={(tab) => setModeTab('panelTwo', tab)}
              onPlaceBet={() => placeBet('panelTwo')}
              onCancelBet={() => cancelBet('panelTwo')}
              onCashOut={() => cashOut('panelTwo')}
              onUpdateAuto={(updates) => updateAutoConfig('panelTwo', updates)}
            />
          </section>
        </div>
      </main>

      {/* Bottom Lucrative Games Showcase below Aviator Workspace */}
      {onSelectOtherGame && (
        <div className="w-full max-w-[1920px] mx-auto px-2 sm:px-2.5 lg:px-3 pb-6 pt-1">
          <GameDiscoveryStrip
            variant="bottom-grid"
            currentGameId="aviator"
            onSelectGame={onSelectOtherGame}
            title="More Games"
          />
        </div>
      )}
    </div>
  );
};
