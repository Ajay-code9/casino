import React, { useMemo, useState } from 'react';
import { ShieldCheck, Info } from 'lucide-react';
import { BetsTabs, type BetsSidebarTab } from './BetsTabs';
import { PlayerBetRow } from './PlayerBetRow';
import type { DemoPlayerBet } from '../data/demoPlayers';
import type { PanelBetState, UserBetRecord } from '../engine/gameState';

interface BetsSidebarProps {
  playerCount: number;
  simulatedPlayers: DemoPlayerBet[];
  myBets: UserBetRecord[];
  panelOneBet: PanelBetState;
  panelTwoBet: PanelBetState;
  currentRoundId: number;
}

export const BetsSidebar: React.FC<BetsSidebarProps> = ({
  playerCount,
  simulatedPlayers,
  myBets,
  panelOneBet,
  panelTwoBet,
  currentRoundId,
}) => {
  const [activeTab, setActiveTab] = useState<BetsSidebarTab>('all');
  const [fairnessTipOpen, setFairnessTipOpen] = useState(false);

  // Merge active current-user bets for this round at the top of All Bets
  const activeUserRows = useMemo(() => {
    const rows: Array<{
      id: string;
      username: string;
      avatarBg: string;
      avatarText: string;
      stake: number;
      multiplier: number | null;
      cashout: number | null;
      isSuccess: boolean;
      isLost: boolean;
    }> = [];

    const panels: Array<{ label: string; bet: PanelBetState }> = [
      { label: 'You (P1)', bet: panelOneBet },
      { label: 'You (P2)', bet: panelTwoBet },
    ];

    for (const { label, bet } of panels) {
      if (
        bet.status !== 'IDLE' &&
        (bet.betRoundId === currentRoundId || bet.status === 'QUEUED')
      ) {
        rows.push({
          id: `live-${bet.panelId}-${bet.betRoundId}`,
          username: label,
          avatarBg: '#24B900',
          avatarText: 'YU',
          stake: bet.stake,
          multiplier: bet.cashedOutAt,
          cashout: bet.payout,
          isSuccess: bet.status === 'CASHED_OUT',
          isLost: bet.status === 'LOST',
        });
      }
    }
    return rows;
  }, [panelOneBet, panelTwoBet, currentRoundId]);

  const displayedAllCount = playerCount + activeUserRows.length;

  return (
    <aside
      aria-label="Live Bets Sidebar"
      data-testid="bets-sidebar"
      className="flex flex-col w-full bg-[#1C1D1F] border border-[#303134] rounded-[12px] overflow-hidden h-[420px] lg:h-full min-h-0"
    >
      {/* Top Tab Selector */}
      <div className="px-3 pt-2.5 pb-2 border-b border-[#292A2D] shrink-0">
        <BetsTabs
          activeTab={activeTab}
          onChangeTab={setActiveTab}
          myBetsCount={myBets.length}
        />

        {/* Summary Heading Row */}
        <div className="mt-2.5 flex items-baseline justify-between">
          <div>
            <p className="font-heading text-[11px] font-bold uppercase tracking-wider text-[#929292]">
              {activeTab === 'all' ? 'ALL BETS' : 'MY DEMO BETS'}
            </p>
            <p
              data-testid="bets-count"
              className="font-mono tabular-nums text-sm font-extrabold text-white leading-tight"
            >
              {activeTab === 'all' ? displayedAllCount : myBets.length}
            </p>
          </div>
          <span className="text-[11px] text-[#7E8088]">
            {activeTab === 'all' ? 'Simulated Live Feed' : 'Virtual Credits History'}
          </span>
        </div>
      </div>

      {/* Column Headers */}
      <div className="grid grid-cols-[minmax(0,1.25fr)_minmax(0,0.95fr)_62px_minmax(0,1fr)] items-center gap-1.5 px-4 py-1.5 text-[11px] font-medium text-[#7F828A] border-b border-[#26272A] bg-[#18191B] shrink-0">
        <span>User</span>
        <span className="text-right">Bet INR</span>
        <span className="text-center">X</span>
        <span className="text-right">Cash out INR</span>
      </div>

      {/* Independently Scrollable Bets List */}
      <div className="flex-1 min-h-0 overflow-y-auto wazir-scroll px-2 py-1.5 space-y-1">
        {activeTab === 'all' ? (
          <>
            {activeUserRows.map((row) => (
              <PlayerBetRow
                key={row.id}
                username={row.username}
                avatarBg={row.avatarBg}
                avatarText={row.avatarText}
                stake={row.stake}
                multiplier={row.multiplier}
                cashout={row.cashout}
                isSuccess={row.isSuccess}
                isLost={row.isLost}
                isCurrentUser
              />
            ))}
            {simulatedPlayers.map((player) => (
              <PlayerBetRow
                key={player.id}
                username={player.username}
                avatarBg={player.avatarBg}
                avatarText={player.avatarText}
                stake={player.stake}
                multiplier={player.cashoutMultiplier}
                cashout={player.cashoutAmount}
                isSuccess={player.cashedOut}
              />
            ))}
          </>
        ) : myBets.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center px-6 py-10">
            <p className="text-xs font-semibold text-[#C7C7C7]">No virtual bets placed yet</p>
            <p className="mt-1 text-[11px] text-[#7E8088]">
              Place a demo bet using either control panel below to track your rounds here.
            </p>
          </div>
        ) : (
          myBets.map((record) => (
            <PlayerBetRow
              key={record.id}
              username={`Round #${record.roundId}`}
              subLabel={`${record.timeLabel} · ${record.panelId === 'panelOne' ? 'Panel 1' : 'Panel 2'}`}
              avatarBg={
                record.status === 'CASHED_OUT'
                  ? '#24B900'
                  : record.status === 'LOST'
                    ? '#E91E48'
                    : '#21A9EF'
              }
              avatarText={record.panelId === 'panelOne' ? 'P1' : 'P2'}
              stake={record.stake}
              multiplier={record.multiplier}
              cashout={record.cashout}
              isSuccess={record.status === 'CASHED_OUT'}
              isLost={record.status === 'LOST'}
              isCurrentUser
            />
          ))
        )}
      </div>

      {/* Bottom Informational Footer */}
      <div className="relative px-3 py-2 bg-[#171819] border-t border-[#292A2D] flex items-center justify-between text-[11px] text-[#929292] shrink-0">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[#24B900] shrink-0" aria-hidden="true" />
          <span>
            This game is <strong className="text-[#C7C7C7] font-semibold">Provably fair</strong>
          </span>
        </div>

        <button
          type="button"
          onClick={() => setFairnessTipOpen((v) => !v)}
          aria-label="About simulated demo mode"
          className="p-1 rounded text-[#7F828A] hover:text-white hover:bg-[#242527] cursor-pointer"
        >
          <Info className="w-3.5 h-3.5" aria-hidden="true" />
        </button>

        {fairnessTipOpen && (
          <div className="absolute bottom-10 left-2 right-2 z-30 rounded-[8px] bg-[#242527] border border-[#3A3B40] p-2.5 text-[11px] text-[#C7C7C7] shadow-xl">
            Informational UI demonstration label only. This frontend prototype uses client-side simulated demo rounds and virtual credits, not cryptographic verification or real-money wagering.
          </div>
        )}
      </div>
    </aside>
  );
};
