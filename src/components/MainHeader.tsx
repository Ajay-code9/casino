import React, { useEffect, useState, useRef } from 'react';
import {
  Search,
  X,
  Settings,
  Globe,
  Menu,
  ChevronDown,
  ReceiptText,
  Wallet,
} from 'lucide-react';
import { LANGUAGES } from '../data/sports';
import { formatHeaderDateTime } from '../utils/platformLogic';

interface MainHeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  language: string;
  onLanguageChange: (code: string) => void;
  demoBalance?: number;
  onResetHome: () => void;
  onOpenMobileMenu: () => void;
  onOpenMobileSlip: () => void;
  onDemoAction: (title: string, description: string) => void;
}

export const MainHeader: React.FC<MainHeaderProps> = ({
  searchQuery,
  onSearchChange,
  language,
  onLanguageChange,
  demoBalance = 10000,
  onResetHome,
  onOpenMobileMenu,
  onOpenMobileSlip,
  onDemoAction,
}) => {
  const [now, setNow] = useState<Date>(() => new Date());
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const { dateStr, timeStr } = formatHeaderDateTime(now);
  const trimmedLen = searchQuery.trim().length;

  return (
    <header className="w-full bg-[linear-gradient(115deg,#044E37_0%,#05875A_35%,#10B981_65%,#047857_100%)] border-t border-[#6EE7B7]/35 border-b-2 border-b-[#34D399]/75 shadow-[0_6px_26px_rgba(16,185,129,0.24)] sticky top-0 z-40 lg:static">
      {/* Desktop Header (~115px height) */}
      <div className="hidden lg:flex items-center justify-between gap-5 max-w-[1840px] mx-auto px-5 h-[115px]">
        {/* LEFT: Brand Logo (~190px visual width) */}
        <button
          type="button"
          onClick={onResetHome}
          aria-label="WazirWin Home"
          className="flex items-center gap-2.5 w-[195px] shrink-0 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A7F3D0] rounded"
        >
          <span className="flex items-center justify-center w-11 h-11 rounded-lg bg-[#03281E]/95 border border-[#6EE7B7]/65 shadow-[0_0_16px_rgba(52,211,153,0.3)] shrink-0 group-hover:border-[#A7F3D0] transition-colors">
            <svg viewBox="0 0 36 36" className="w-7 h-7" fill="none" aria-hidden="true">
              <path
                d="M5 10L10.5 26H14.5L18 15.5L21.5 26H25.5L31 10H26.5L23.2 20.5L19.8 10H16.2L12.8 20.5L9.5 10H5Z"
                fill="#FFFFFF"
              />
              <path
                d="M14 6.5L18 3.5L22 6.5L18 8.5L14 6.5Z"
                fill="#34D399"
              />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-heading text-[22px] font-extrabold tracking-tight text-white drop-shadow-xs">
              WAZIR<span className="text-[#A7F3D0]">WIN</span>
            </span>
            <span className="text-[10px] font-semibold tracking-[0.18em] text-[#D1FAE5] mt-1">
              SPORTS &amp; ARENA
            </span>
          </span>
        </button>

        {/* CENTER: Long Rounded Search Input */}
        <div className="flex-1 max-w-[540px] relative">
          <label htmlFor="desktop-event-search" className="sr-only">
            Search Events
          </label>
          <Search
            className="w-4 h-4 text-[#6EE7B7] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="desktop-event-search"
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search Events (At least 3 letters)..."
            className="w-full h-11 pl-11 pr-10 rounded-full bg-[#03281E]/90 border border-[#6EE7B7]/45 text-sm text-white placeholder-[#A7F3D0] shadow-[inset_0_1px_4px_rgba(0,0,0,0.45)] focus:outline-none focus:border-[#A7F3D0] focus:bg-[#022018] transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search query"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#A7F3D0] hover:text-white hover:bg-[#065F46] cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
          {trimmedLen > 0 && trimmedLen < 3 && (
            <div className="absolute left-4 top-[calc(100%+4px)] text-[11px] text-[#D1FAE5] bg-[#043628] border border-[#34D399]/60 px-2.5 py-0.5 rounded shadow">
              Enter {3 - trimmedLen} more {3 - trimmedLen === 1 ? 'letter' : 'letters'} to filter events
            </div>
          )}
        </div>

        {/* RIGHT: Date/Clock, Demo Balance, Visual Action Buttons, Account, Language */}
        <div className="flex flex-col items-end justify-center gap-2 shrink-0">
          {/* Top utility row: Date + Live Clock + Demo Balance */}
          <div className="flex items-center gap-3.5 text-xs bg-black/30 border border-white/15 px-3 py-1 rounded-md">
            <div className="flex items-center gap-2 text-white/85 tabular-nums-strict">
              <span>{dateStr}</span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span className="font-semibold text-white">{timeStr}</span>
            </div>
            <div className="h-3.5 w-px bg-white/20" aria-hidden="true" />
            <div className="flex items-center gap-1.5 text-white/85">
              <Wallet className="w-3.5 h-3.5 text-[#A7F3D0]" aria-hidden="true" />
              <span className="text-[11px] text-white/75">Demo Bal:</span>
              <span data-testid="header-demo-balance" className="font-semibold text-white tabular-nums-strict">
                {demoBalance.toLocaleString('en-US', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
            </div>
          </div>

          {/* Action buttons row */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                onDemoAction(
                  'Deposit (Visual Preview)',
                  'This button is a non-transactional UI showcase element. Real deposits and payments are disabled in this frontend prototype.'
                )
              }
              className="h-9 px-4 rounded-md bg-white hover:bg-[#F1F5F9] active:bg-[#E2E8F0] border border-white text-[#053827] text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-[0_2px_10px_rgba(0,0,0,0.20)] focus-visible:outline-2 focus-visible:outline-white"
            >
              Deposit
            </button>
            <button
              type="button"
              onClick={() =>
                onDemoAction(
                  'Withdraw (Visual Preview)',
                  'This button is a non-transactional UI showcase element. Withdrawals and financial actions are disabled in this frontend prototype.'
                )
              }
              className="h-9 px-4 rounded-md bg-[#141A18] hover:bg-[#1E2623] active:bg-[#0F1412] border border-white/20 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-[0_2px_8px_rgba(0,0,0,0.22)] focus-visible:outline-2 focus-visible:outline-white"
            >
              Withdraw
            </button>
            <button
              type="button"
              onClick={() =>
                onDemoAction(
                  'Account Settings (Demo Profile)',
                  'Demo User Profile — Display Preferences, Notification Toggles, and Interface Density settings preview.'
                )
              }
              className="h-9 px-3.5 rounded-md bg-black/25 hover:bg-black/40 border border-white/18 text-white/95 text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <Settings className="w-3.5 h-3.5 text-white/75" aria-hidden="true" />
              <span>Account</span>
            </button>

            {/* Language Selector */}
            <div className="relative" ref={langRef}>
              <button
                type="button"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                aria-expanded={langMenuOpen}
                aria-label={`Select language, current ${language}`}
                className="h-9 px-3 rounded-md bg-black/25 hover:bg-black/40 border border-white/18 text-white/95 text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
              >
                <Globe className="w-3.5 h-3.5 text-white/75" aria-hidden="true" />
                <span>{language}</span>
                <ChevronDown className="w-3 h-3 text-white/65" aria-hidden="true" />
              </button>
              {langMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-1.5 w-40 rounded bg-[#2A2A2A] border border-[#484848] shadow-xl py-1 z-50"
                >
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        onLanguageChange(lang.code);
                        setLangMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between transition-colors cursor-pointer ${
                        language === lang.code
                          ? 'bg-[#047857] text-white font-semibold'
                          : 'text-[#C7C7C7] hover:bg-[#363636] hover:text-white'
                      }`}
                    >
                      <span>{lang.label}</span>
                      <span className="text-[10px] opacity-75">{lang.code}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Compact Header (56px sticky height, <= 15% mobile viewport) */}
      <div className="lg:hidden flex items-center justify-between gap-2 px-3 h-14">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open sports menu"
            className="p-2 rounded-md bg-black/25 border border-white/18 text-white hover:bg-black/40 cursor-pointer shrink-0"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onResetHome}
            aria-label="WazirWin Home"
            className="flex items-center gap-1.5 min-w-0 cursor-pointer"
          >
            <span className="flex items-center justify-center w-8 h-8 rounded bg-[#03281E]/95 border border-white/20 shrink-0">
              <svg viewBox="0 0 36 36" className="w-5 h-5" fill="none" aria-hidden="true">
                <path
                  d="M5 10L10.5 26H14.5L18 15.5L21.5 26H25.5L31 10H26.5L23.2 20.5L19.8 10H16.2L12.8 20.5L9.5 10H5Z"
                  fill="#FFFFFF"
                />
              </svg>
            </span>
            <span className="font-heading text-base font-extrabold tracking-tight text-white whitespace-nowrap">
              WAZIR<span className="text-[#A7F3D0]">WIN</span>
            </span>
          </button>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setMobileSearchOpen((v) => !v)}
            aria-label="Toggle event search"
            aria-expanded={mobileSearchOpen}
            className="p-2 rounded-md bg-black/25 border border-white/18 text-white hover:bg-black/40 cursor-pointer"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() =>
              onDemoAction(
                'Deposit (Visual Preview)',
                'This is a non-transactional UI showcase element.'
              )
            }
            className="h-9 px-3.5 rounded-md bg-white hover:bg-[#F1F5F9] border border-white text-[#053827] text-xs font-bold whitespace-nowrap cursor-pointer shadow-[0_2px_8px_rgba(0,0,0,0.20)]"
          >
            Deposit
          </button>
          <button
            type="button"
            onClick={onOpenMobileSlip}
            aria-label="Open bet slip panel"
            className="h-9 px-2.5 rounded-md bg-[#141A18] hover:bg-[#1E2623] border border-white/20 text-white text-xs font-semibold flex items-center gap-1 whitespace-nowrap cursor-pointer"
          >
            <ReceiptText className="w-4 h-4 text-white/80" aria-hidden="true" />
            <span className="hidden sm:inline">Bet Slip</span>
          </button>
        </div>
      </div>

      {/* Expandable Mobile Search Drawer */}
      {mobileSearchOpen && (
        <div className="lg:hidden px-3 pb-3 pt-1 bg-[#043D2C] border-t border-[#34D399]/50">
          <div className="relative">
            <label htmlFor="mobile-event-search" className="sr-only">
              Search Events
            </label>
            <Search
              className="w-4 h-4 text-[#6EE7B7] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="mobile-event-search"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search Events (At least 3 letters)..."
              className="w-full h-10 pl-10 pr-9 rounded-full bg-[#03281E] border border-[#6EE7B7]/45 text-xs text-white placeholder-[#A7F3D0] focus:outline-none focus:border-[#A7F3D0]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear mobile search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#A7F3D0] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
