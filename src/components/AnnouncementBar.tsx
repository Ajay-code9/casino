import React from 'react';
import { X } from 'lucide-react';

interface AnnouncementBarProps {
  visible: boolean;
  onDismiss: () => void;
}

const ANNOUNCEMENT_TEXT =
  'Welcome to WazirWin UI Showcase — Fictional demonstration data only. Explore live sports layouts, featured titles, and card rooms.';

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({ visible, onDismiss }) => {
  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Site announcement"
      data-testid="announcement-bar"
      className="wazir-marquee-container relative w-full bg-[#181818] border-b border-[#343434] py-1.5 overflow-hidden select-none"
    >
      {/* Smooth continuous right-to-left marquee track (duplicated halves for seamless loop across wide viewports) */}
      <div className="w-full overflow-hidden pr-9">
        <div className="wazir-marquee-track text-[11px] sm:text-xs font-medium tracking-wide text-[#6EE7B7]">
          <p className="whitespace-nowrap shrink-0 pr-12 flex items-center gap-12">
            <span>{ANNOUNCEMENT_TEXT}</span>
            <span aria-hidden="true" className="text-[#34D399]/70">•</span>
            <span aria-hidden="true">{ANNOUNCEMENT_TEXT}</span>
            <span aria-hidden="true" className="text-[#34D399]/70">•</span>
          </p>
          <div aria-hidden="true" className="whitespace-nowrap shrink-0 pr-12 flex items-center gap-12">
            <span>{ANNOUNCEMENT_TEXT}</span>
            <span className="text-[#34D399]/70">•</span>
            <span>{ANNOUNCEMENT_TEXT}</span>
            <span className="text-[#34D399]/70">•</span>
          </div>
        </div>
      </div>

      {/* Subtle right edge fade so marquee text glides cleanly beneath the dismiss button */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 bottom-0 w-14 bg-gradient-to-l from-[#181818] via-[#181818]/90 to-transparent"
      />

      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss announcement"
        className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 p-1 rounded text-[#929292] hover:text-white hover:bg-[#303030] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#4B9D6B]"
      >
        <X className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    </div>
  );
};
