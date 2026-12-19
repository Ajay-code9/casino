import React, { useState } from 'react';
import { Layers, RotateCcw } from 'lucide-react';
import type { FeaturedGame } from '../../data/games';
import {
  createDeck,
  evaluateDragonTiger,
  evaluateLucky7,
  evaluatePoker5,
  evaluateTeenPatti3,
  shuffleDeck,
  simulate32CardsRound,
  simulateAndarBaharRound,
  type AndarBaharRound,
  type PlayingCard,
  type ThirtyTwoCardsRound,
} from '../../engine/miniGamesEngine';
import { PlayingCardUI } from './PlayingCardUI';
import { soundFx } from '../../utils/soundFx';

interface IndianCardTableGameViewProps {
  game: FeaturedGame;
  balance: number;
  onAdjustBalance: (delta: number) => void;
}

type CardSubEngine =
  | 'poker'
  | 'teen-patti'
  | 'andar-bahar'
  | 'dragon-tiger'
  | 'lucky-7'
  | '32-cards';

function detectCardSubEngine(id: string): CardSubEngine {
  if (id.includes('andar')) return 'andar-bahar';
  if (id.includes('dragon')) return 'dragon-tiger';
  if (id.includes('lucky-7')) return 'lucky-7';
  if (id.includes('32-card')) return '32-cards';
  if (id.includes('teen-patti')) return 'teen-patti';
  return 'poker';
}

export const IndianCardTableGameView: React.FC<IndianCardTableGameViewProps> = ({
  game,
  balance,
  onAdjustBalance,
}) => {
  const subEngine = detectCardSubEngine(game.id);
  const [stake, setStake] = useState(100);
  const [banner, setBanner] = useState<{ msg: string; win: boolean } | null>(null);

  // --- 5-Card Draw Poker / Hold'em ---
  const [pokerDeck, setPokerDeck] = useState<PlayingCard[]>([]);
  const [pokerHand, setPokerHand] = useState<PlayingCard[]>([]);
  const [heldIdx, setHeldIdx] = useState<boolean[]>([false, false, false, false, false]);
  const [pokerPhase, setPokerPhase] = useState<'idle' | 'dealt' | 'settled'>('idle');
  const [pokerEvalLabel, setPokerEvalLabel] = useState<string>('');

  // --- Teen Patti A vs B ---
  const [tpSide, setTpSide] = useState<'A' | 'B'>('A');
  const [tpCardsA, setTpCardsA] = useState<PlayingCard[]>([]);
  const [tpCardsB, setTpCardsB] = useState<PlayingCard[]>([]);

  // --- Andar Bahar ---
  const [abSide, setAbSide] = useState<'andar' | 'bahar'>('andar');
  const [abRound, setAbRound] = useState<AndarBaharRound | null>(null);

  // --- Dragon Tiger ---
  const [dtSide, setDtSide] = useState<'dragon' | 'tiger' | 'tie'>('dragon');
  const [dtCards, setDtCards] = useState<{ dragon: PlayingCard; tiger: PlayingCard } | null>(null);

  // --- Lucky 7 ---
  const [l7Side, setL7Side] = useState<'low' | 'seven' | 'high'>('high');
  const [l7Card, setL7Card] = useState<PlayingCard | null>(null);

  // --- 32 Cards ---
  const [c32Pick, setC32Pick] = useState<8 | 9 | 10 | 11>(11);
  const [c32Round, setC32Round] = useState<ThirtyTwoCardsRound | null>(null);

  const stakeSelector = (disabled = false) => (
    <div className="flex flex-wrap items-center gap-1.5">
      {[50, 100, 250, 500].map((amt) => (
        <button
          key={amt}
          type="button"
          disabled={disabled}
          onClick={() => {
            soundFx.tap();
            setStake(amt);
          }}
          className={`px-3 min-h-[40px] sm:min-h-[34px] rounded text-xs font-mono font-bold cursor-pointer disabled:opacity-50 ${
            stake === amt
              ? 'bg-[#F59E0B] text-[#140D02]'
              : 'bg-[#121614] text-[#CBD5E1] border border-[#34403B]'
          }`}
        >
          {amt}
        </button>
      ))}
    </div>
  );

  // 1. POKER 5-CARD DRAW
  if (subEngine === 'poker') {
    const dealPoker = () => {
      if (balance < stake) return;
      soundFx.card();
      onAdjustBalance(-stake);
      const deck = shuffleDeck(createDeck(2));
      const initial5 = deck.slice(0, 5);
      setPokerDeck(deck.slice(5));
      setPokerHand(initial5);
      setHeldIdx([false, false, false, false, false]);
      setPokerPhase('dealt');
      setPokerEvalLabel(evaluatePoker5(initial5).rankName);
      setBanner(null);
    };

    const drawReplacements = () => {
      if (pokerPhase !== 'dealt') return;
      soundFx.card();
      let deckCursor = 0;
      const final5 = pokerHand.map((card, i) => {
        if (heldIdx[i]) return card;
        return pokerDeck[deckCursor++] ?? card;
      });
      setPokerHand(final5);
      const res = evaluatePoker5(final5);
      setPokerEvalLabel(res.rankName);
      setPokerPhase('settled');
      const payout = Number((stake * res.payoutMultiplier).toFixed(2));
      if (payout > 0) {
        onAdjustBalance(payout);
        soundFx.win();
        setBanner({
          msg: `${res.rankName}! Won +${payout.toFixed(2)} virtual credits (${res.payoutMultiplier}x)`,
          win: true,
        });
      } else {
        soundFx.lose();
        setBanner({ msg: `${res.rankName} — Pair or better pays! Deal again.`, win: false });
      }
    };

    return (
      <div className="space-y-4">
        <div className="rounded-xl bg-[radial-gradient(circle_at_top,#0C4A2F_0%,#061F14_85%)] border-2 border-[#34D399]/35 p-3.5 sm:p-5 flex flex-col items-center gap-4 shadow-inner">
          <div className="flex flex-wrap items-center justify-between gap-2 w-full text-xs">
            <span className="font-bold text-[#6EE7B7] uppercase tracking-wider">
              5-Card Studio Draw · Tap Cards to HOLD
            </span>
            {pokerEvalLabel && (
              <span className="px-2.5 py-0.5 rounded bg-black/45 border border-[#FDE047]/45 font-bold text-[#FDE047]">
                {pokerEvalLabel}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 min-h-[96px] sm:min-h-[112px]">
            {pokerHand.length === 0
              ? Array.from({ length: 5 }).map((_, i) => <PlayingCardUI key={i} faceDown />)
              : pokerHand.map((c, idx) => (
                  <button
                    key={c.id}
                    type="button"
                    disabled={pokerPhase !== 'dealt'}
                    onClick={() => {
                      soundFx.tap();
                      setHeldIdx((prev) => prev.map((v, i) => (i === idx ? !v : v)));
                    }}
                    className="flex flex-col items-center gap-1 cursor-pointer disabled:cursor-default"
                  >
                    <PlayingCardUI card={c} highlight={heldIdx[idx]} />
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-black tracking-wider ${
                        heldIdx[idx] ? 'bg-[#F59E0B] text-[#140D02]' : 'bg-black/40 text-[#9CA3AF]'
                      }`}
                    >
                      {heldIdx[idx] ? 'HELD' : 'DRAW'}
                    </span>
                  </button>
                ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#232926] border border-[#36423D] rounded-lg p-3">
          {stakeSelector(pokerPhase === 'dealt')}
          {pokerPhase === 'dealt' ? (
            <button
              type="button"
              onClick={drawReplacements}
              data-testid="poker-draw-btn"
              className="w-full sm:w-auto px-6 min-h-[44px] sm:min-h-[38px] py-2 rounded-md bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-[#140D02] font-heading text-sm font-black cursor-pointer"
            >
              Draw &amp; Settle
            </button>
          ) : (
            <button
              type="button"
              disabled={balance < stake}
              onClick={dealPoker}
              data-testid="poker-deal-btn"
              className="w-full sm:w-auto px-6 min-h-[44px] sm:min-h-[38px] py-2 rounded-md bg-gradient-to-r from-[#10B981] to-[#059669] disabled:opacity-45 text-[#032117] font-heading text-sm font-black flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Layers className="w-4 h-4" aria-hidden="true" />
              <span>Deal 5 Cards (₹{stake})</span>
            </button>
          )}
        </div>

        {banner && (
          <div
            className={`rounded-md px-3 py-2 text-xs font-bold border ${
              banner.win
                ? 'bg-[#064E3B]/60 border-[#34D399] text-[#A7F3D0]'
                : 'bg-[#282828] border-[#454545] text-[#CBD5E1]'
            }`}
          >
            {banner.msg}
          </div>
        )}
      </div>
    );
  }

  // 2. TEEN PATTI (PLAYER A vs PLAYER B)
  if (subEngine === 'teen-patti') {
    const dealTeenPatti = () => {
      if (balance < stake) return;
      soundFx.card();
      onAdjustBalance(-stake);
      const deck = shuffleDeck(createDeck(2));
      const cardsA = deck.slice(0, 3);
      const cardsB = deck.slice(3, 6);
      setTpCardsA(cardsA);
      setTpCardsB(cardsB);

      const evalA = evaluateTeenPatti3(cardsA);
      const evalB = evaluateTeenPatti3(cardsB);
      const winnerSide: 'A' | 'B' | 'TIE' =
        evalA.score > evalB.score ? 'A' : evalB.score > evalA.score ? 'B' : 'TIE';

      if (winnerSide === 'TIE') {
        onAdjustBalance(stake);
        soundFx.gem();
        setBanner({ msg: `Exact Tie! Both hold ${evalA.rankName}. Stake refunded.`, win: true });
      } else if (winnerSide === tpSide) {
        const payout = Number((stake * 1.95).toFixed(2));
        onAdjustBalance(payout);
        soundFx.win();
        setBanner({
          msg: `Player ${winnerSide} wins with ${winnerSide === 'A' ? evalA.rankName : evalB.rankName}! Won +${payout.toFixed(2)} credits`,
          win: true,
        });
      } else {
        soundFx.lose();
        setBanner({
          msg: `Player ${winnerSide} wins with ${winnerSide === 'A' ? evalA.rankName : evalB.rankName}.`,
          win: false,
        });
      }
    };

    const rankA = tpCardsA.length === 3 ? evaluateTeenPatti3(tpCardsA).rankName : null;
    const rankB = tpCardsB.length === 3 ? evaluateTeenPatti3(tpCardsB).rankName : null;

    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {(['A', 'B'] as const).map((side) => {
            const cards = side === 'A' ? tpCardsA : tpCardsB;
            const rank = side === 'A' ? rankA : rankB;
            const picked = tpSide === side;
            return (
              <button
                key={side}
                type="button"
                onClick={() => {
                  soundFx.tap();
                  setTpSide(side);
                }}
                className={`rounded-xl p-4 border-2 text-center transition-all cursor-pointer ${
                  picked
                    ? 'bg-[#093825] border-[#34D399] shadow-[0_0_20px_rgba(52,211,153,0.22)]'
                    : 'bg-[#17211C] border-[#324039] hover:border-[#6EE7B7]/50'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-heading text-sm font-black text-white">
                    PLAYER {side} {picked ? '(SELECTED)' : ''}
                  </span>
                  <span className="text-[11px] font-mono font-bold text-[#FBBF24]">1.95x</span>
                </div>
                <div className="flex items-center justify-center gap-1.5 sm:gap-2 min-h-[84px] sm:min-h-[96px]">
                  {cards.length === 3
                    ? cards.map((c) => <PlayingCardUI key={c.id} card={c} />)
                    : Array.from({ length: 3 }).map((_, i) => <PlayingCardUI key={i} faceDown />)}
                </div>
                {rank && (
                  <p className="mt-2.5 text-xs font-bold text-[#A7F3D0]">{rank}</p>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#232926] border border-[#36423D] rounded-lg p-3">
          {stakeSelector()}
          <button
            type="button"
            disabled={balance < stake}
            onClick={dealTeenPatti}
            data-testid="teen-patti-deal-btn"
            className="w-full sm:w-auto px-6 min-h-[44px] sm:min-h-[38px] py-2 rounded-md bg-gradient-to-r from-[#10B981] to-[#059669] disabled:opacity-45 text-[#032117] font-heading text-sm font-black cursor-pointer"
          >
            Deal Player {tpSide} (₹{stake})
          </button>
        </div>

        {banner && (
          <div
            className={`rounded-md px-3 py-2 text-xs font-bold border ${
              banner.win
                ? 'bg-[#064E3B]/60 border-[#34D399] text-[#A7F3D0]'
                : 'bg-[#282828] border-[#454545] text-[#CBD5E1]'
            }`}
          >
            {banner.msg}
          </div>
        )}
      </div>
    );
  }

  // 3. ANDAR BAHAR
  if (subEngine === 'andar-bahar') {
    const dealAndarBahar = () => {
      if (balance < stake) return;
      soundFx.card();
      onAdjustBalance(-stake);
      const round = simulateAndarBaharRound();
      setAbRound(round);
      if (round.winner === abSide) {
        const mult = abSide === 'andar' ? 1.9 : 2.0;
        const payout = Number((stake * mult).toFixed(2));
        onAdjustBalance(payout);
        soundFx.win();
        setBanner({
          msg: `${round.winner.toUpperCase()} matched Joker ${round.joker.rank} in ${round.totalDealt} cards! Won +${payout.toFixed(2)} credits`,
          win: true,
        });
      } else {
        soundFx.lose();
        setBanner({
          msg: `${round.winner.toUpperCase()} matched Joker ${round.joker.rank} after ${round.totalDealt} cards.`,
          win: false,
        });
      }
    };

    return (
      <div className="space-y-4">
        <div className="rounded-xl bg-[radial-gradient(circle_at_top,#422006_0%,#141716_85%)] border border-[#D97706]/50 p-4 space-y-4">
          {/* Center Joker Card */}
          <div className="flex flex-col items-center gap-1.5">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#FDE68A]">
              Center Joker Card
            </span>
            {abRound ? <PlayingCardUI card={abRound.joker} highlight /> : <PlayingCardUI faceDown backTheme="crimson" />}
          </div>

          {/* Andar vs Bahar Zones */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {(['andar', 'bahar'] as const).map((side) => {
              const cards = side === 'andar' ? abRound?.andarCards ?? [] : abRound?.baharCards ?? [];
              const picked = abSide === side;
              const isWin = abRound?.winner === side;
              return (
                <button
                  key={side}
                  type="button"
                  onClick={() => {
                    soundFx.tap();
                    setAbSide(side);
                  }}
                  className={`rounded-lg p-3 border-2 text-left cursor-pointer ${
                    isWin
                      ? 'bg-[#064E3B]/70 border-[#34D399]'
                      : picked
                        ? 'bg-[#3B2108] border-[#FBBF24]'
                        : 'bg-[#1A1A1A] border-[#383838]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-heading text-xs font-black uppercase text-white">
                      {side} {picked ? '★' : ''}
                    </span>
                    <span className="text-[10px] font-mono text-[#FDE047]">
                      {side === 'andar' ? '1.90x' : '2.00x'}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1 min-h-[68px]">
                    {cards.slice(-6).map((c) => (
                      <PlayingCardUI
                        key={c.id}
                        card={c}
                        size="sm"
                        highlight={abRound ? c.value === abRound.joker.value : false}
                      />
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#232926] border border-[#36423D] rounded-lg p-3">
          {stakeSelector()}
          <button
            type="button"
            disabled={balance < stake}
            onClick={dealAndarBahar}
            data-testid="ab-deal-btn"
            className="w-full sm:w-auto px-6 min-h-[44px] sm:min-h-[38px] py-2 rounded-md bg-gradient-to-r from-[#F59E0B] to-[#D97706] disabled:opacity-45 text-[#140D02] font-heading text-sm font-black cursor-pointer"
          >
            Bet {abSide.toUpperCase()} &amp; Deal (₹{stake})
          </button>
        </div>

        {banner && (
          <div
            className={`rounded-md px-3 py-2 text-xs font-bold border ${
              banner.win
                ? 'bg-[#064E3B]/60 border-[#34D399] text-[#A7F3D0]'
                : 'bg-[#282828] border-[#454545] text-[#CBD5E1]'
            }`}
          >
            {banner.msg}
          </div>
        )}
      </div>
    );
  }

  // 4. DRAGON TIGER
  if (subEngine === 'dragon-tiger') {
    const dealDT = () => {
      if (balance < stake) return;
      soundFx.card();
      onAdjustBalance(-stake);
      const deck = shuffleDeck(createDeck(2));
      const dragon = deck[0];
      const tiger = deck[1];
      setDtCards({ dragon, tiger });
      const res = evaluateDragonTiger(dragon, tiger);
      if (res.winner === dtSide) {
        const mult = res.winner === 'tie' ? (res.suitedTie ? 50 : 11) : 2;
        const payout = Number((stake * mult).toFixed(2));
        onAdjustBalance(payout);
        soundFx.win();
        setBanner({
          msg: `${res.winner.toUpperCase()} wins! Won +${payout.toFixed(2)} credits (${mult}x)`,
          win: true,
        });
      } else {
        soundFx.lose();
        setBanner({ msg: `${res.winner.toUpperCase()} won this showdown.`, win: false });
      }
    };

    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-[1fr_auto_1fr] gap-2.5 sm:gap-3 items-center rounded-xl bg-[radial-gradient(circle_at_center,#4C0519_0%,#141716_80%)] border border-[#FB7185]/40 p-3 sm:p-5">
          <button
            type="button"
            onClick={() => {
              soundFx.tap();
              setDtSide('dragon');
            }}
            className={`order-1 rounded-lg p-3 border-2 flex flex-col items-center gap-2 cursor-pointer ${
              dtSide === 'dragon' ? 'bg-[#7F1D1D]/70 border-[#FDE047]' : 'bg-black/35 border-[#454545]'
            }`}
          >
            <span className="font-heading text-xs font-black text-[#FDA4AF]">DRAGON (2x)</span>
            {dtCards ? <PlayingCardUI card={dtCards.dragon} size="lg" /> : <PlayingCardUI faceDown size="lg" backTheme="crimson" />}
          </button>

          <button
            type="button"
            onClick={() => {
              soundFx.tap();
              setDtSide('tie');
            }}
            className={`order-3 sm:order-2 col-span-2 sm:col-span-1 rounded-lg py-3 sm:py-6 px-3 border-2 text-center cursor-pointer ${
              dtSide === 'tie' ? 'bg-[#065F46] border-[#FDE047]' : 'bg-black/45 border-[#454545]'
            }`}
          >
            <span className="block font-heading text-sm font-black text-[#FDE047]">TIE</span>
            <span className="text-[11px] font-mono text-[#D1FAE5]">11x (50x Suited)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundFx.tap();
              setDtSide('tiger');
            }}
            className={`order-2 sm:order-3 rounded-lg p-3 border-2 flex flex-col items-center gap-2 cursor-pointer ${
              dtSide === 'tiger' ? 'bg-[#78350F]/70 border-[#FDE047]' : 'bg-black/35 border-[#454545]'
            }`}
          >
            <span className="font-heading text-xs font-black text-[#FDE68A]">TIGER (2x)</span>
            {dtCards ? <PlayingCardUI card={dtCards.tiger} size="lg" /> : <PlayingCardUI faceDown size="lg" backTheme="royal" />}
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#232926] border border-[#36423D] rounded-lg p-3">
          {stakeSelector()}
          <button
            type="button"
            disabled={balance < stake}
            onClick={dealDT}
            data-testid="dt-deal-btn"
            className="w-full sm:w-auto px-6 min-h-[44px] sm:min-h-[38px] py-2 rounded-md bg-gradient-to-r from-[#E11D48] to-[#BE123C] disabled:opacity-45 text-white font-heading text-sm font-black cursor-pointer"
          >
            Deal {dtSide.toUpperCase()} (₹{stake})
          </button>
        </div>

        {banner && (
          <div
            className={`rounded-md px-3 py-2 text-xs font-bold border ${
              banner.win
                ? 'bg-[#064E3B]/60 border-[#34D399] text-[#A7F3D0]'
                : 'bg-[#282828] border-[#454545] text-[#CBD5E1]'
            }`}
          >
            {banner.msg}
          </div>
        )}
      </div>
    );
  }

  // 5. LUCKY 7
  if (subEngine === 'lucky-7') {
    const dealL7 = () => {
      if (balance < stake) return;
      soundFx.card();
      onAdjustBalance(-stake);
      const card = shuffleDeck(createDeck(2))[0];
      setL7Card(card);
      const outcome = evaluateLucky7(card);
      if (outcome === l7Side) {
        const mult = outcome === 'seven' ? 12 : 2;
        const payout = Number((stake * mult).toFixed(2));
        onAdjustBalance(payout);
        soundFx.win();
        setBanner({ msg: `Card ${card.rank} (${outcome.toUpperCase()})! Won +${payout.toFixed(2)}`, win: true });
      } else {
        soundFx.lose();
        setBanner({ msg: `Dealt ${card.rank} — belongs to ${outcome.toUpperCase()}.`, win: false });
      }
    };

    return (
      <div className="space-y-4">
        <div className="rounded-xl bg-[radial-gradient(circle_at_center,#1E3A8A_0%,#0F172A_85%)] border border-[#60A5FA]/40 p-3.5 sm:p-5 flex flex-col items-center gap-4">
          {l7Card ? <PlayingCardUI card={l7Card} size="lg" highlight /> : <PlayingCardUI faceDown size="lg" backTheme="royal" />}
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5 w-full max-w-[440px]">
            {(
              [
                { id: 'low', label: '7 DOWN (A–6)', mult: '2x' },
                { id: 'seven', label: 'LUCKY 7', mult: '12x' },
                { id: 'high', label: '7 UP (8–K)', mult: '2x' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  soundFx.tap();
                  setL7Side(opt.id);
                }}
                className={`p-2 sm:p-2.5 min-h-[52px] rounded-lg border-2 text-center cursor-pointer flex flex-col items-center justify-center ${
                  l7Side === opt.id
                    ? 'bg-[#2563EB] border-[#FDE047] text-white'
                    : 'bg-black/40 border-white/20 text-[#CBD5E1]'
                }`}
              >
                <span className="block font-heading text-[11px] sm:text-xs font-black leading-tight">{opt.label}</span>
                <span className="text-[11px] font-mono text-[#FDE047] mt-0.5">{opt.mult}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#232926] border border-[#36423D] rounded-lg p-3">
          {stakeSelector()}
          <button
            type="button"
            disabled={balance < stake}
            onClick={dealL7}
            className="w-full sm:w-auto px-6 min-h-[44px] sm:min-h-[38px] py-2 rounded-md bg-gradient-to-r from-[#3B82F6] to-[#1D4ED8] disabled:opacity-45 text-white font-heading text-sm font-black cursor-pointer"
          >
            Deal Lucky 7 (₹{stake})
          </button>
        </div>

        {banner && (
          <div
            className={`rounded-md px-3 py-2 text-xs font-bold border ${
              banner.win
                ? 'bg-[#064E3B]/60 border-[#34D399] text-[#A7F3D0]'
                : 'bg-[#282828] border-[#454545] text-[#CBD5E1]'
            }`}
          >
            {banner.msg}
          </div>
        )}
      </div>
    );
  }

  // 6. 32 CARDS A/B
  const deal32 = () => {
    if (balance < stake) return;
    soundFx.card();
    onAdjustBalance(-stake);
    const round = simulate32CardsRound();
    setC32Round(round);
    if (round.winnerId === c32Pick) {
      const mult = c32Pick === 8 ? 11 : c32Pick === 9 ? 5.5 : c32Pick === 10 ? 3.2 : 2.1;
      const payout = Number((stake * mult).toFixed(2));
      onAdjustBalance(payout);
      soundFx.win();
      setBanner({
        msg: `Player ${round.winnerId} won the round! Payout +${payout.toFixed(2)} (${mult}x)`,
        win: true,
      });
    } else {
      soundFx.lose();
      setBanner({ msg: `Player ${round.winnerId} topped the table this hand.`, win: false });
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {([8, 9, 10, 11] as const).map((pid) => {
          const hand = c32Round?.hands.find((h) => h.playerId === pid);
          const picked = c32Pick === pid;
          const isWin = c32Round?.winnerId === pid;
          return (
            <button
              key={pid}
              type="button"
              onClick={() => {
                soundFx.tap();
                setC32Pick(pid);
              }}
              className={`rounded-xl p-3 border-2 flex flex-col items-center gap-2 cursor-pointer ${
                isWin
                  ? 'bg-[#064E3B]/75 border-[#34D399]'
                  : picked
                    ? 'bg-[#1D4E38] border-[#FDE047]'
                    : 'bg-[#171C19] border-[#323E38]'
              }`}
            >
              <span className="font-heading text-xs font-black text-white">PLAYER {pid}</span>
              {hand ? <PlayingCardUI card={hand.card} size="sm" /> : <PlayingCardUI faceDown size="sm" />}
              <span className="text-[11px] font-mono font-bold text-[#FDE047]">
                {hand ? `Total: ${hand.total}` : `Base: ${pid}`}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#232926] border border-[#36423D] rounded-lg p-3">
        {stakeSelector()}
        <button
          type="button"
          disabled={balance < stake}
          onClick={deal32}
          className="w-full sm:w-auto px-6 min-h-[44px] sm:min-h-[38px] py-2 rounded-md bg-gradient-to-r from-[#10B981] to-[#059669] disabled:opacity-45 text-[#032117] font-heading text-sm font-black flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>Deal Player {c32Pick} (₹{stake})</span>
        </button>
      </div>

      {banner && (
        <div
          className={`rounded-md px-3 py-2 text-xs font-bold border ${
            banner.win
              ? 'bg-[#064E3B]/60 border-[#34D399] text-[#A7F3D0]'
              : 'bg-[#282828] border-[#454545] text-[#CBD5E1]'
          }`}
        >
          {banner.msg}
        </div>
      )}
    </div>
  );
};
