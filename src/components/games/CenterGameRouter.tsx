import React, { useState } from 'react';
import type { FeaturedGame } from '../../data/games';
import { CenterGameShell } from './CenterGameShell';
import { MinesGameView } from './MinesGameView';
import { ChickenRoadGameView } from './ChickenRoadGameView';
import { DreamCatcherGameView } from './DreamCatcherGameView';
import { PlinkoGameView } from './PlinkoGameView';
import { DiceLimboGameView } from './DiceLimboGameView';
import { ScratchCardGameView } from './ScratchCardGameView';
import { LotteryBingoGameView } from './LotteryBingoGameView';
import { CrashArcadeGameView } from './CrashArcadeGameView';
import { RouletteTableGameView } from './RouletteTableGameView';
import { IndianCardTableGameView } from './IndianCardTableGameView';

interface CenterGameRouterProps {
  game: FeaturedGame;
  balance: number;
  onAdjustBalance: (delta: number) => void;
  onTopUpBalance: () => void;
  onBackToLobby: () => void;
  onSelectGame?: (game: FeaturedGame) => void;
}

export const CenterGameRouter: React.FC<CenterGameRouterProps> = ({
  game,
  balance,
  onAdjustBalance,
  onTopUpBalance,
  onBackToLobby,
  onSelectGame,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const canExpand = true;

  const renderEngine = () => {
    if (game.id === 'chicken-road-2' || game.id === 'chicken-crash') {
      return <ChickenRoadGameView balance={balance} onAdjustBalance={onAdjustBalance} />;
    }
    if (game.id === 'limbo') {
      return (
        <DiceLimboGameView mode="limbo" balance={balance} onAdjustBalance={onAdjustBalance} />
      );
    }

    switch (game.demoKind) {
      case 'mines':
        return <MinesGameView balance={balance} onAdjustBalance={onAdjustBalance} />;
      case 'wheel':
        return <DreamCatcherGameView balance={balance} onAdjustBalance={onAdjustBalance} />;
      case 'plinko':
        return <PlinkoGameView balance={balance} onAdjustBalance={onAdjustBalance} />;
      case 'dice':
        return (
          <DiceLimboGameView mode="dice" balance={balance} onAdjustBalance={onAdjustBalance} />
        );
      case 'scratch':
        return (
          <ScratchCardGameView
            key={game.id}
            game={game}
            balance={balance}
            onAdjustBalance={onAdjustBalance}
          />
        );
      case 'lottery':
        return (
          <LotteryBingoGameView
            key={game.id}
            game={game}
            balance={balance}
            onAdjustBalance={onAdjustBalance}
          />
        );
      case 'crash':
        return (
          <CrashArcadeGameView
            key={game.id}
            game={game}
            balance={balance}
            onAdjustBalance={onAdjustBalance}
          />
        );
      case 'roulette':
        return <RouletteTableGameView balance={balance} onAdjustBalance={onAdjustBalance} />;
      case 'cards':
      default:
        return (
          <IndianCardTableGameView
            key={game.id}
            game={game}
            balance={balance}
            onAdjustBalance={onAdjustBalance}
          />
        );
    }
  };

  return (
    <CenterGameShell
      game={game}
      balance={balance}
      onTopUpBalance={onTopUpBalance}
      onBackToLobby={() => {
        setIsExpanded(false);
        onBackToLobby();
      }}
      onSelectGame={onSelectGame}
      canExpand={canExpand}
      isExpanded={isExpanded}
      onToggleExpand={() => setIsExpanded((v) => !v)}
    >
      {renderEngine()}
    </CenterGameShell>
  );
};
