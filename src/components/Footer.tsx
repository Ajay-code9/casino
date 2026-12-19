import React from 'react';
import { ArrowRight, Building2, ShieldAlert, Scale, ShieldCheck, Smartphone } from 'lucide-react';
import { FOOTER_QUICK_LINKS, SITE_LINKS, type FooterDocItem } from '../data/siteConfig';

interface FooterProps {
  onSelectFooterLink: (item: FooterDocItem) => void;
  onTriggerConfigurableLink: (title: string, configuredUrl: string | null, fallbackNote: string) => void;
}

const TelegramBrandIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <path
      d="M20.65 4.42c.4-.17.82.18.74.61l-2.62 13.4c-.12.6-.77.93-1.32.64l-4.24-2.25-2.3 2.13c-.38.35-1.01.14-1.08-.37l-.45-3.44 8.27-7.4c.16-.14-.02-.38-.21-.27L7.35 13.7l-3.95-1.32c-.57-.19-.6-.99-.05-1.22L20.65 4.42z"
      fill="currentColor"
    />
  </svg>
);

const WhatsAppBrandIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <path
      d="M12.04 3.2A8.75 8.75 0 004.5 16.4L3.4 20.6l4.32-1.12a8.75 8.75 0 104.32-16.28zm0 15.9a7.2 7.2 0 01-3.68-1.01l-.26-.16-2.56.67.68-2.5-.17-.27a7.2 7.2 0 115.99 3.27z"
      fill="currentColor"
    />
    <path
      d="M16 14.34c-.22-.11-1.3-.64-1.5-.71-.2-.07-.35-.11-.5.11-.14.22-.57.71-.7.86-.13.15-.26.17-.48.06-.22-.11-.93-.34-1.78-1.1-.66-.58-1.1-1.3-1.23-1.52-.13-.22-.01-.34.1-.45.1-.1.22-.26.33-.39.11-.13.15-.22.22-.37.07-.15.04-.28-.02-.39-.06-.11-.5-1.2-.68-1.64-.18-.43-.36-.37-.5-.38h-.42c-.15 0-.39.06-.59.28-.2.22-.77.75-.77 1.84s.79 2.13.9 2.28c.11.15 1.56 2.38 3.77 3.34.53.23.94.36 1.26.46.53.17 1.01.14 1.39.09.42-.06 1.3-.53 1.48-1.04.18-.52.18-.96.13-1.05-.06-.09-.2-.15-.43-.26z"
      fill="currentColor"
    />
  </svg>
);

const AndroidBotIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <path d="M7.5 8.5L5.8 5.6M16.5 8.5L18.2 5.6" stroke="#55B985" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M6.5 11.2a5.5 5.5 0 0111 0v.3h-11v-.3z" fill="#55B985" />
    <circle cx="9.6" cy="9.4" r="0.8" fill="#141414" />
    <circle cx="14.4" cy="9.4" r="0.8" fill="#141414" />
    <rect x="6.5" y="12.5" width="11" height="7" rx="1.6" fill="#55B985" />
    <rect x="3.8" y="12.5" width="1.8" height="5.2" rx="0.9" fill="#55B985" />
    <rect x="18.4" y="12.5" width="1.8" height="5.2" rx="0.9" fill="#55B985" />
    <rect x="8.8" y="19.5" width="1.8" height="2.6" rx="0.9" fill="#55B985" />
    <rect x="13.4" y="19.5" width="1.8" height="2.6" rx="0.9" fill="#55B985" />
  </svg>
);

const TRUST_INFO_ITEMS = [
  {
    id: 'upi',
    label: 'UPI',
    note: 'Payment Info',
    icon: Smartphone,
  },
  {
    id: 'bank-transfer',
    label: 'Bank Transfer',
    note: 'Payment Info',
    icon: Building2,
  },
  {
    id: 'begambleaware',
    label: 'BeGambleAware',
    note: 'Responsible Info',
    icon: ShieldAlert,
  },
  {
    id: 'ecogra',
    label: 'eCOGRA',
    note: 'Fairness Info',
    icon: ShieldCheck,
  },
  {
    id: 'gambling-commission',
    label: 'Gambling Commission',
    note: 'Regulatory Info',
    icon: Scale,
  },
] as const;

export const Footer: React.FC<FooterProps> = ({
  onSelectFooterLink,
  onTriggerConfigurableLink,
}) => {
  const col1 = FOOTER_QUICK_LINKS.filter((l) => l.column === 1);
  const col2 = FOOTER_QUICK_LINKS.filter((l) => l.column === 2);
  const col3 = FOOTER_QUICK_LINKS.filter((l) => l.column === 3);

  return (
    <footer
      id="site-footer"
      aria-label="Platform Footer"
      className="w-full border-t border-[#454545] bg-[#242424] text-[#B5B5B5]"
    >
      {/* 5. CONNECT WITH US SECTION */}
      <section
        id="connect-with-us"
        aria-label="Connect with us"
        data-testid="connect-with-us-section"
        className="w-full bg-[#262626] border-b border-[#3A3A3A]"
      >
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 xl:pl-[68px] xl:pr-6 min-[1760px]:px-6 py-6 text-center">
          <h2 className="font-heading text-base sm:text-lg font-extrabold text-white tracking-tight">
            Connect with us
          </h2>
          <p className="text-xs text-[#9E9E9E] mt-1">
            Reach configured community and player support channels
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() =>
                onTriggerConfigurableLink(
                  'Telegram Channel',
                  SITE_LINKS.telegramUrl,
                  'Set VITE_TELEGRAM_URL in environment settings to connect an official Telegram destination.'
                )
              }
              aria-label="Connect on Telegram"
              data-testid="footer-telegram-btn"
              className="group flex items-center gap-2.5 px-5 py-2.5 rounded-md bg-[#303030] hover:bg-[#1D4B34] border border-[#454545] hover:border-[#55B985] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#55B985]"
            >
              <span className="w-9 h-9 rounded-full bg-[#1C4732] border border-[#4B9868] text-[#55B985] group-hover:bg-[#55B985] group-hover:text-[#111] flex items-center justify-center transition-colors">
                <TelegramBrandIcon className="w-5 h-5" />
              </span>
              <span className="font-heading text-sm font-bold text-white">Telegram</span>
            </button>

            <button
              type="button"
              onClick={() =>
                onTriggerConfigurableLink(
                  'WhatsApp Desk',
                  SITE_LINKS.whatsappUrl,
                  'Set VITE_WHATSAPP_URL in environment settings to connect an official WhatsApp support desk.'
                )
              }
              aria-label="Connect on WhatsApp"
              data-testid="footer-whatsapp-btn"
              className="group flex items-center gap-2.5 px-5 py-2.5 rounded-md bg-[#303030] hover:bg-[#1D4B34] border border-[#454545] hover:border-[#55B985] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#55B985]"
            >
              <span className="w-9 h-9 rounded-full bg-[#1C4732] border border-[#4B9868] text-[#55B985] group-hover:bg-[#55B985] group-hover:text-[#111] flex items-center justify-center transition-colors">
                <WhatsAppBrandIcon className="w-5 h-5" />
              </span>
              <span className="font-heading text-sm font-bold text-white">WhatsApp</span>
            </button>
          </div>
        </div>
      </section>

      {/* 6. PAYMENT AND TRUST INFORMATION STRIP */}
      <section
        aria-label="Payment and Responsible Gaming Information"
        data-testid="payment-trust-strip"
        className="w-full bg-[#1E1E1E] border-b border-[#3A3A3A]"
      >
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 xl:pl-[68px] xl:pr-6 min-[1760px]:px-6 py-5">
          <div className="flex flex-wrap items-stretch justify-center gap-3">
            {TRUST_INFO_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="flex-1 flex flex-col items-center justify-center text-center px-4 py-2.5 rounded border border-[#363636] bg-[#242424]/80 min-w-[145px] sm:min-w-[180px]"
                >
                  <div className="flex items-center justify-center gap-1.5 text-[#E5E5E5]">
                    <Icon className="w-4 h-4 text-[#B5B5B5] shrink-0" aria-hidden="true" />
                    <span className="font-heading text-xs font-extrabold tracking-tight whitespace-nowrap">
                      {item.label}
                    </span>
                  </div>
                  <span className="text-[10px] text-[#8E8E8E] mt-0.5">{item.note}</span>
                </div>
              );
            })}
          </div>
          <p className="text-center text-[10px] text-[#848484] mt-3">
            Neutral informational labels displayed for UI layout demonstration — no third-party licensing or certification claim is implied.
          </p>
        </div>
      </section>

      {/* 7. ANDROID APP DOWNLOAD BANNER */}
      <div className="w-full bg-[#242424] border-b border-[#3A3A3A]">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 xl:pl-[68px] xl:pr-6 min-[1760px]:px-6 py-5 flex justify-center">
          <button
            type="button"
            onClick={() =>
              onTriggerConfigurableLink(
                'Android App Download',
                SITE_LINKS.androidAppUrl,
                'Configure VITE_ANDROID_APP_URL in environment settings to attach your official Android distribution link.'
              )
            }
            aria-label="Download Android App"
            data-testid="android-app-banner"
            className="group w-full max-w-[360px] px-4 py-3 rounded-md bg-[#141414] hover:bg-[#1B1B1B] border border-[#454545] hover:border-[#55B985] flex items-center justify-between gap-3 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#55B985]"
          >
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-md bg-[#1D2D24] border border-[#4B9868]/50 flex items-center justify-center shrink-0">
                <AndroidBotIcon className="w-6 h-6" />
              </span>
              <div className="text-left leading-tight">
                <span className="block text-[11px] font-medium text-[#B5B5B5]">Download</span>
                <span className="block font-heading text-sm font-black tracking-wide text-white">
                  ANDROID APP
                </span>
              </div>
            </div>

            <ArrowRight
              className="w-5 h-5 text-[#55B985] transition-transform duration-150 group-hover:translate-x-1 shrink-0"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* 8. THREE-COLUMN FOOTER QUICK LINKS */}
      <nav
        aria-label="Footer Quick Links"
        data-testid="footer-quick-links"
        className="w-full bg-[#242424]"
      >
        <div className="max-w-[1800px] mx-auto px-5 sm:px-6 xl:pl-[68px] xl:pr-6 min-[1760px]:px-6 py-7 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10">
          {/* Column 1: QUICK LINKS */}
          <div>
            <h3 className="inline-block font-heading text-xs font-extrabold tracking-wider text-white uppercase pb-1.5 border-b-2 border-[#4B9868]">
              QUICK LINKS
            </h3>
            <ul className="mt-3 space-y-2.5 text-xs">
              {col1.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelectFooterLink(item)}
                    className="text-white hover:text-[#55B985] transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Platform Policies */}
          <div className="sm:pt-[26px]">
            <ul className="space-y-2.5 text-xs">
              {col2.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelectFooterLink(item)}
                    className="text-white hover:text-[#55B985] transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Responsible & Legal */}
          <div className="sm:pt-[26px]">
            <ul className="space-y-2.5 text-xs">
              {col3.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelectFooterLink(item)}
                    className="text-white hover:text-[#55B985] transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>

      {/* 9. BOTTOM FOOTER */}
      <div className="w-full bg-[#1C1C1C] border-t border-[#454545]">
        <div className="max-w-[1800px] mx-auto px-5 sm:px-6 xl:pl-[68px] xl:pr-6 min-[1760px]:px-6 pt-4 pb-16 sm:pb-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded bg-[#174D35] border border-[#4B9868]/60 flex items-center justify-center font-heading text-xs font-black text-white shrink-0">
              W
            </span>
            <div className="text-left">
              <span className="font-heading text-xs font-extrabold tracking-tight text-white block">
                WAZIR<span className="text-[#55B985]">WIN</span>
              </span>
              <span className="text-[10px] text-[#8E8E8E]">Configurable Brand Emblem Area</span>
            </div>
          </div>

          <div className="text-center sm:text-right space-y-0.5">
            <p className="text-[11px] text-[#B5B5B5]">
              © 2026 WazirWin Interface Showcase. All rights reserved.
            </p>
            <p className="text-[10px] text-[#848484]">
              Frontend demonstration prototype · Fictional sample data only · No real-money wagering
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
