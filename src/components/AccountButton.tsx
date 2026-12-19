import React, { useState, useRef, useEffect } from 'react';
import { Settings, RotateCcw, ShieldCheck } from 'lucide-react';
import { formatCurrencyINR } from '../engine/demoRoundGenerator';

interface AccountButtonProps {
  virtualBalance: number;
  onResetCredits: () => void;
}

export const AccountButton: React.FC<AccountButtonProps> = ({
  virtualBalance,
  onResetCredits,
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Demo Account Settings"
        className="inline-flex items-center gap-1.5 h-8 px-3 rounded-[6px] bg-[#24B900] hover:bg-[#1FA100] active:bg-[#138C00] border border-[#34D412]/50 text-white text-xs font-bold tracking-wide transition-colors cursor-pointer whitespace-nowrap shrink-0"
      >
        <Settings className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">Account</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Demo Account Details"
          className="absolute right-0 top-10 z-50 w-64 rounded-[10px] bg-[#1C1D1F] border border-[#303134] shadow-2xl p-3.5 text-left"
        >
          <div className="flex items-center justify-between pb-2.5 border-b border-[#303134]">
            <div>
              <p className="text-xs font-bold text-white">Demo Player</p>
              <p className="text-[11px] text-[#929292]">Virtual Credits Account</p>
            </div>
            <ShieldCheck className="w-4 h-4 text-[#24B900]" aria-hidden="true" />
          </div>

          <div className="py-2.5 space-y-1.5 border-b border-[#303134]">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#929292]">Virtual Balance</span>
              <span className="font-mono tabular-nums font-bold text-[#24B900]">
                {formatCurrencyINR(virtualBalance)} INR
              </span>
            </div>
            <p className="text-[11px] text-[#929292] leading-snug">
              All stakes and payouts use simulated virtual credits only. No real money is involved.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              onResetCredits();
              setOpen(false);
            }}
            className="mt-2.5 w-full inline-flex items-center justify-center gap-1.5 h-8 rounded-[6px] bg-[#242527] hover:bg-[#303134] border border-[#3A3B3F] text-xs font-semibold text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#24B900]" aria-hidden="true" />
            <span>Reset to 10,000.00 INR</span>
          </button>
        </div>
      )}
    </div>
  );
};
