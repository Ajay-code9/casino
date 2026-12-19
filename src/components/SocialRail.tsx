import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { SITE_LINKS } from '../data/siteConfig';

interface SocialRailProps {
  onSelectChannel: (title: string, configuredUrl: string | null, description: string) => void;
  onOpenMiniGames: () => void;
}

const RAIL_ITEMS = [
  {
    id: 'support',
    label: '24/7 Social Support',
    bgClass: 'bg-gradient-to-br from-[#3B82F6] via-[#2563EB] to-[#1D4ED8]',
    ringClass: 'ring-blue-300/35',
    url: SITE_LINKS.supportUrl,
    description:
      'Configurable player support shortcut. Set VITE_SUPPORT_URL to connect an official help desk.',
  },
  {
    id: 'telegram',
    label: 'Telegram Community',
    bgClass: 'bg-gradient-to-br from-[#38BDF8] via-[#229ED9] to-[#0284C7]',
    ringClass: 'ring-sky-200/40',
    url: SITE_LINKS.telegramUrl,
    description:
      'Configurable Telegram shortcut. Set VITE_TELEGRAM_URL to link an official community channel.',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp Desk',
    bgClass: 'bg-gradient-to-br from-[#4ADE80] via-[#25D366] to-[#15803D]',
    ringClass: 'ring-emerald-200/40',
    url: SITE_LINKS.whatsappUrl,
    description:
      'Configurable WhatsApp shortcut. Set VITE_WHATSAPP_URL to link an official messaging desk.',
  },
  {
    id: 'minigames',
    label: 'Mini Games Hub',
    bgClass: 'bg-gradient-to-br from-[#FBBF24] via-[#F97316] to-[#DC2626]',
    ringClass: 'ring-amber-200/40',
    url: null,
    description: 'Jump directly to Originals, Scratch Cards, Lottery, and Crash Games.',
  },
] as const;

const RailIcon: React.FC<{ id: (typeof RAIL_ITEMS)[number]['id'] }> = ({ id }) => {
  switch (id) {
    case 'support':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
          <path
            d="M4.5 12.2a7.5 7.5 0 0115 0v2.6c0 .8-.65 1.45-1.45 1.45h-.8c-.65 0-1.15-.52-1.15-1.15v-3.1c0-.63.5-1.15 1.15-1.15h.55a5.8 5.8 0 00-11.6 0h.55c.65 0 1.15.52 1.15 1.15v3.1c0 .63-.5 1.15-1.15 1.15h-.8c-.8 0-1.45-.65-1.45-1.45v-2.6z"
            fill="#FFFFFF"
          />
          <path
            d="M17.8 16.2v.8c0 1.4-1.1 2.5-2.5 2.5h-2.1"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <rect x="10.2" y="18.2" width="3.8" height="2.4" rx="1.2" fill="#DBEAFE" />
        </svg>
      );
    case 'telegram':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 -ml-0.5" fill="none" aria-hidden="true">
          <path
            d="M20.65 4.42c.4-.17.82.18.74.61l-2.62 13.4c-.12.6-.77.93-1.32.64l-4.24-2.25-2.3 2.13c-.38.35-1.01.14-1.08-.37l-.45-3.44 8.27-7.4c.16-.14-.02-.38-.21-.27L7.35 13.7l-3.95-1.32c-.57-.19-.6-.99-.05-1.22L20.65 4.42z"
            fill="#FFFFFF"
          />
          <path
            d="M9.38 15.14l.45 3.44c.03.22.2.36.38.4l.42-3.12 7.05-6.64-8.3 5.92z"
            fill="#BAE6FD"
          />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
          <path
            d="M12.04 3.2A8.75 8.75 0 004.5 16.4L3.4 20.6l4.32-1.12a8.75 8.75 0 104.32-16.28zm0 15.9a7.2 7.2 0 01-3.68-1.01l-.26-.16-2.56.67.68-2.5-.17-.27a7.2 7.2 0 115.99 3.27z"
            fill="#FFFFFF"
          />
          <path
            d="M16 14.34c-.22-.11-1.3-.64-1.5-.71-.2-.07-.35-.11-.5.11-.14.22-.57.71-.7.86-.13.15-.26.17-.48.06-.22-.11-.93-.34-1.78-1.1-.66-.58-1.1-1.3-1.23-1.52-.13-.22-.01-.34.1-.45.1-.1.22-.26.33-.39.11-.13.15-.22.22-.37.07-.15.04-.28-.02-.39-.06-.11-.5-1.2-.68-1.64-.18-.43-.36-.37-.5-.38h-.42c-.15 0-.39.06-.59.28-.2.22-.77.75-.77 1.84s.79 2.13.9 2.28c.11.15 1.56 2.38 3.77 3.34.53.23.94.36 1.26.46.53.17 1.01.14 1.39.09.42-.06 1.3-.53 1.48-1.04.18-.52.18-.96.13-1.05-.06-.09-.2-.15-.43-.26z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'minigames':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
          <path
            d="M6.8 7.5h10.4c2.45 0 4.3 2.18 3.92 4.6l-.72 4.55c-.26 1.62-1.85 2.65-3.42 2.22-.78-.21-1.42-.72-1.84-1.42l-.86-1.45H9.72l-.86 1.45c-.42.7-1.06 1.21-1.84 1.42-1.57.43-3.16-.6-3.42-2.22l-.72-4.55C2.5 9.68 4.35 7.5 6.8 7.5z"
            fill="#FFFFFF"
          />
          <path d="M8 10.2v3.6M6.2 12h3.6" stroke="#EA580C" strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="15.2" cy="11.1" r="1" fill="#EF4444" />
          <circle cx="17.5" cy="12.5" r="1" fill="#16A34A" />
          <circle cx="15.2" cy="13.9" r="1" fill="#2563EB" />
        </svg>
      );
  }
};

export const SocialRail: React.FC<SocialRailProps> = ({ onSelectChannel, onOpenMiniGames }) => {
  const [mobileExpanded, setMobileExpanded] = useState(false);

  const handleAction = (item: (typeof RAIL_ITEMS)[number]) => {
    if (item.id === 'minigames') {
      onOpenMiniGames();
      setMobileExpanded(false);
      return;
    }
    onSelectChannel(item.label, item.url, item.description);
    setMobileExpanded(false);
  };

  return (
    <>
      {/* Desktop Fixed Left Floating Rail */}
      <aside
        aria-label="Quick social and mini-games shortcuts"
        className="hidden xl:flex fixed left-2.5 top-1/2 -translate-y-1/2 z-30 flex-col gap-3"
      >
        {RAIL_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => handleAction(item)}
            aria-label={item.label}
            title={item.label}
            className={`w-12 h-12 rounded-full ${item.bgClass} text-white flex items-center justify-center shadow-[0_6px_18px_rgba(0,0,0,0.45)] ring-2 ${item.ringClass} transition-transform duration-150 hover:scale-110 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-white`}
          >
            <RailIcon id={item.id} />
          </button>
        ))}
      </aside>

      {/* Mobile / Tablet Compact Floating Launcher (never overlaps core text) */}
      <div className="xl:hidden fixed bottom-4 left-3 z-40 flex flex-col items-start gap-2">
        {mobileExpanded && (
          <div className="flex flex-col gap-2 pb-1">
            {RAIL_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleAction(item)}
                aria-label={item.label}
                className={`w-11 h-11 rounded-full ${item.bgClass} text-white flex items-center justify-center shadow-lg ring-2 ${item.ringClass} cursor-pointer`}
              >
                <RailIcon id={item.id} />
              </button>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => setMobileExpanded((v) => !v)}
          aria-expanded={mobileExpanded}
          aria-label={mobileExpanded ? 'Close social shortcuts' : 'Open social shortcuts'}
          className="w-11 h-11 rounded-full bg-[#4B9868] hover:bg-[#398557] text-white border border-white/25 shadow-lg flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
        >
          {mobileExpanded ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>
    </>
  );
};
