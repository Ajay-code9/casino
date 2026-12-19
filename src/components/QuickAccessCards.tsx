import React from 'react';
import { ChevronRight } from 'lucide-react';

interface QuickAccessCardsProps {
  onSelectCard: (title: string, description: string) => void;
}

export const QuickAccessCards: React.FC<QuickAccessCardsProps> = ({ onSelectCard }) => {
  return (
    <section aria-label="Quick access cards" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {/* Buy Crypto Card */}
      <button
        type="button"
        onClick={() =>
          onSelectCard(
            'Buy Crypto (Visual Demonstration)',
            'This quick access tile demonstrates the Buy Crypto layout module. No purchases or external wallets are active in this prototype.'
          )
        }
        className="h-[68px] rounded-lg bg-gradient-to-r from-[#174D35] via-[#1C5C40] to-[#283630] border border-[#3E7C5D] px-4 flex items-center justify-between text-left group hover:border-[#5FD08B] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
      >
        <span className="flex items-center gap-3.5 min-w-0">
          <span className="w-11 h-11 rounded-lg bg-[#0E2F20] border border-[#4B9D6B]/70 flex items-center justify-center shrink-0 shadow-inner">
            <svg viewBox="0 0 28 28" className="w-7 h-7" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="coinGold" x1="4" y1="4" x2="24" y2="24" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FEF08A" />
                  <stop offset="50%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#B45309" />
                </linearGradient>
              </defs>
              <circle cx="14" cy="14" r="11" fill="url(#coinGold)" stroke="#FEF9C3" strokeWidth="1.2" />
              <circle cx="14" cy="14" r="8.2" stroke="#92400E" strokeWidth="0.9" strokeDasharray="2 1.5" />
              <path
                d="M11.8 9.2h3.1c1.3 0 2.1.65 2.1 1.7 0 .8-.48 1.35-1.15 1.55.9.2 1.45.85 1.45 1.75 0 1.2-.92 1.95-2.3 1.95h-3.2V9.2zm1.8 2.7h1c.55 0 .9-.28.9-.75s-.35-.72-.9-.72h-1v1.47zm0 3.05h1.2c.6 0 .98-.3.98-.82s-.38-.8-.98-.8h-1.2v1.62z"
                fill="#451A03"
              />
              <path d="M13.2 7.8v1.4M15.1 7.8v1.4M13.2 16.2v1.6M15.1 16.2v1.6" stroke="#451A03" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </span>
          <span className="min-w-0">
            <span className="block font-heading text-sm sm:text-[15px] font-bold text-white truncate">
              Buy Crypto
            </span>
            <span className="block text-[11px] text-[#B8D9C7] truncate">
              Instant showcase overview
            </span>
          </span>
        </span>
        <ChevronRight
          className="w-4 h-4 text-[#7AE5A4] shrink-0 transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </button>

      {/* Refer and Earn Card */}
      <button
        type="button"
        onClick={() =>
          onSelectCard(
            'Refer and Earn (Visual Demonstration)',
            'This quick access tile demonstrates the Refer and Earn layout module. Invite links and referral programs are disabled in this prototype.'
          )
        }
        className="h-[68px] rounded-lg bg-gradient-to-r from-[#2E2E2E] via-[#343434] to-[#1A4230] border border-[#484848] px-4 flex items-center justify-between text-left group hover:border-[#4B9D6B] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
      >
        <span className="flex items-center gap-3.5 min-w-0">
          <span className="w-11 h-11 rounded-lg bg-[#202020] border border-[#4B9D6B]/60 flex items-center justify-center shrink-0 shadow-inner">
            <svg viewBox="0 0 28 28" className="w-7 h-7" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="referGreen" x1="4" y1="4" x2="24" y2="24" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#6EE7A0" />
                  <stop offset="100%" stopColor="#16A34A" />
                </linearGradient>
              </defs>
              <circle cx="10.5" cy="10.2" r="3.6" fill="url(#referGreen)" />
              <path d="M4.5 20.5c0-3 2.7-5.2 6-5.2s6 2.2 6 5.2" fill="url(#referGreen)" />
              <circle cx="18.8" cy="11.2" r="2.7" fill="#FDE047" />
              <path d="M16.2 20.5c.3-2.1 1.7-3.6 3.7-3.8 1.8-.2 3.3.9 3.7 2.8v1h-7.4z" fill="#F59E0B" />
              <circle cx="21" cy="6.8" r="2.2" fill="#4B9D6B" stroke="#FFFFFF" strokeWidth="0.8" />
              <path d="M21 5.9v1.8M20.1 6.8h1.8" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" />
            </svg>
          </span>
          <span className="min-w-0">
            <span className="block font-heading text-sm sm:text-[15px] font-bold text-white truncate">
              Refer and Earn
            </span>
            <span className="block text-[11px] text-[#C7C7C7] truncate">
              Community sharing module
            </span>
          </span>
        </span>
        <ChevronRight
          className="w-4 h-4 text-[#5FD08B] shrink-0 transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </button>
    </section>
  );
};
