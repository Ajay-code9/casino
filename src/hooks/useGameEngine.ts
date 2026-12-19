import { useCallback, useEffect, useState } from 'react';
import { getSharedDemoGameEngine } from '../engine/demoGameEngine';
import type { GameEngineState, PanelId } from '../engine/gameState';

export function useGameEngine() {
  const engine = getSharedDemoGameEngine();
  const [state, setState] = useState<GameEngineState>(() => engine.getState());

  useEffect(() => {
    const unsubscribe = engine.subscribeState((nextState) => {
      setState(nextState);
    });
    engine.start();

    return () => {
      unsubscribe();
      engine.stop();
    };
  }, [engine]);

  // Sync game state to body dataset for clean observability
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.body.dataset.state = state.gameStatus.toLowerCase();
    }
  }, [state.gameStatus]);

  // Auto-dismiss cashout toast after 3.2 seconds
  useEffect(() => {
    if (!state.lastCashoutToast) return;
    const timer = window.setTimeout(() => {
      engine.dismissToast();
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [state.lastCashoutToast, engine]);

  const setStake = useCallback(
    (panelId: PanelId, stake: number) => engine.setStake(panelId, stake),
    [engine]
  );

  const setModeTab = useCallback(
    (panelId: PanelId, modeTab: 'bet' | 'auto') => engine.setModeTab(panelId, modeTab),
    [engine]
  );

  const placeBet = useCallback((panelId: PanelId) => engine.placeBet(panelId), [engine]);

  const cancelBet = useCallback((panelId: PanelId) => engine.cancelBet(panelId), [engine]);

  const cashOut = useCallback((panelId: PanelId) => engine.cashOut(panelId), [engine]);

  const updateAutoConfig = useCallback(
    (
      panelId: PanelId,
      updates: Partial<{
        autoEnabled: boolean;
        autoRoundsTotal: number;
        autoCashoutEnabled: boolean;
        autoCashoutTarget: number;
      }>
    ) => engine.updateAutoConfig(panelId, updates),
    [engine]
  );

  const dismissToast = useCallback(() => engine.dismissToast(), [engine]);
  const toggleSound = useCallback(() => engine.toggleSound(), [engine]);
  const resetCredits = useCallback(() => engine.resetCredits(), [engine]);

  return {
    state,
    engine,
    setStake,
    setModeTab,
    placeBet,
    cancelBet,
    cashOut,
    updateAutoConfig,
    dismissToast,
    toggleSound,
    resetCredits,
  };
}
