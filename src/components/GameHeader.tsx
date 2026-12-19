import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  Menu,
  Volume2,
  VolumeX,
  HelpCircle,
  RotateCcw,
  Home,
  X,
} from 'lucide-react';
import { AviatorLogo } from './AviatorLogo';
import { AccountButton } from './AccountButton';
import { formatCurrencyINR } from '../engine/demoRoundGenerator';

interface GameHeaderProps {
  virtualBalance: number;
  soundEnabled: boolean;
  onBack: () => void;
  onToggleSound: () => void;
  onResetCredits: () => void;
}

export const GameHeader: React.FC<GameHeaderProps> = ({
  virtualBalance,
  soundEnabled,
  onBack,
  onToggleSound,
  onResetCredits,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [menuOpen]);

  return (
    <>
      <header className="w-full bg-[#1D1E20] border-b border-[#303134] shrink-0 z-40">
        <div className="h-[54px] px-2.5 sm:px-4 flex items-center justify-between gap-2">
          {/* LEFT: Green Back Arrow + Aviator Red Italic Wordmark */}
          <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
            <button
              type="button"
              onClick={onBack}
              aria-label="Back to WazirWin Lobby"
              title="Back to WazirWin Lobby"
              className="w-9 h-9 rounded-[6px] bg-[#172D18] hover:bg-[#1F4221] border border-[#24B900]/40 flex items-center justify-center text-[#24B900] transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
            </button>

            <div className="h-5 w-px bg-[#303134] hidden sm:block shrink-0" aria-hidden="true" />

            <AviatorLogo className="shrink-0" />

            <button
              type="button"
              onClick={() => setHelpOpen(true)}
              aria-label="How to Play Aviator Demo"
              className="hidden md:inline-flex items-center gap-1 h-8 px-2.5 rounded-[6px] bg-[#242527] hover:bg-[#2F3135] border border-[#34363A] text-[11px] font-semibold text-[#F59E0B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <HelpCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Rules</span>
            </button>
          </div>

          {/* RIGHT: Account Button + Virtual Balance Display + Hamburger Menu */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <AccountButton
              virtualBalance={virtualBalance}
              onResetCredits={onResetCredits}
            />

            <div
              data-testid="virtual-balance-display"
              className="flex items-baseline gap-1 px-2.5 py-1 rounded-[6px] bg-[#171819] border border-[#303134]"
              title="Simulated virtual demo credits"
            >
              <span className="font-mono tabular-nums text-xs sm:text-sm font-extrabold text-[#24B900]">
                {formatCurrencyINR(virtualBalance)}
              </span>
              <span className="text-[10px] sm:text-[11px] font-semibold text-[#929292] uppercase">
                INR
              </span>
            </div>

            <div ref={menuRef} className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-label="Open Game Menu"
                className="w-9 h-9 rounded-[6px] bg-[#242527] hover:bg-[#303134] border border-[#35363A] flex items-center justify-center text-[#C7C7C7] hover:text-white transition-colors cursor-pointer"
              >
                <Menu className="w-4 h-4" aria-hidden="true" />
              </button>

              {menuOpen && (
                <div
                  role="menu"
                  aria-label="Aviator Game Menu"
                  className="absolute right-0 top-10 z-50 w-56 rounded-[10px] bg-[#1C1D1F] border border-[#303134] shadow-2xl py-1.5 text-xs"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      onToggleSound();
                    }}
                    className="w-full px-3.5 py-2.5 flex items-center justify-between text-[#E5E5E5] hover:bg-[#242527] cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2">
                      {soundEnabled ? (
                        <Volume2 className="w-4 h-4 text-[#24B900]" aria-hidden="true" />
                      ) : (
                        <VolumeX className="w-4 h-4 text-[#929292]" aria-hidden="true" />
                      )}
                      <span>Sound Effects</span>
                    </span>
                    <span
                      className={`text-[11px] font-bold ${
                        soundEnabled ? 'text-[#24B900]' : 'text-[#929292]'
                      }`}
                    >
                      {soundEnabled ? 'ON' : 'OFF'}
                    </span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      setHelpOpen(true);
                    }}
                    className="w-full px-3.5 py-2.5 flex items-center gap-2 text-[#E5E5E5] hover:bg-[#242527] cursor-pointer"
                  >
                    <HelpCircle className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                    <span>Demo Game Rules</span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      onResetCredits();
                      setMenuOpen(false);
                    }}
                    className="w-full px-3.5 py-2.5 flex items-center gap-2 text-[#E5E5E5] hover:bg-[#242527] cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4 text-[#21A9EF]" aria-hidden="true" />
                    <span>Reset Virtual Credits</span>
                  </button>

                  <div className="my-1 border-t border-[#303134]" />

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      onBack();
                    }}
                    className="w-full px-3.5 py-2.5 flex items-center gap-2 text-[#E5E5E5] hover:bg-[#242527] cursor-pointer"
                  >
                    <Home className="w-4 h-4 text-[#24B900]" aria-hidden="true" />
                    <span>Return to WazirWin Lobby</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* How to Play Demo Modal */}
      {helpOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="How to Play Aviator Demo"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
        >
          <div className="w-full max-w-md rounded-[12px] bg-[#1C1D1F] border border-[#303134] shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 bg-[#242527] border-b border-[#303134]">
              <h2 className="font-heading text-sm font-bold text-white">
                How to Play Aviator (Virtual Demo)
              </h2>
              <button
                type="button"
                onClick={() => setHelpOpen(false)}
                aria-label="Close rules"
                className="p-1 rounded text-[#929292] hover:text-white hover:bg-[#303134] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="p-4 space-y-3 text-xs text-[#C7C7C7] leading-relaxed">
              <p>
                <strong className="text-white">1. Place a Virtual Bet:</strong> Choose a virtual stake on Panel 1, Panel 2, or both independently before takeoff (or pre-queue for the next round).
              </p>
              <p>
                <strong className="text-white">2. Watch the Multiplier Rise:</strong> Once the plane takes off, the multiplier increases smoothly from 1.00x upward along the red curve.
              </p>
              <p>
                <strong className="text-white">3. Cash Out Before Crash:</strong> Click the amber <strong className="text-[#F59E0B]">CASH OUT</strong> button before the plane flies away to lock in <span className="font-mono text-white">Stake × Multiplier</span> in virtual credits.
              </p>
              <p>
                <strong className="text-white">4. Auto Play & Auto Cash Out:</strong> Switch either panel to the <strong className="text-white">Auto</strong> tab to automate multiple simulated demo rounds or set a target cashout multiplier.
              </p>
              <p className="pt-2 border-t border-[#303134] text-[11px] text-[#929292]">
                This is a simulated frontend demonstration using virtual INR credits only. No real-money betting, deposits, or withdrawals exist.
              </p>
            </div>
            <div className="px-4 py-3 bg-[#171819] border-t border-[#303134] flex justify-end">
              <button
                type="button"
                onClick={() => setHelpOpen(false)}
                className="px-4 py-1.5 rounded-[6px] bg-[#24B900] hover:bg-[#1FA100] text-xs font-bold text-white cursor-pointer"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
