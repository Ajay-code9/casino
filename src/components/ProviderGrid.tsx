import React from 'react';
import { Layers } from 'lucide-react';
import { GAME_PROVIDERS, type GameProvider } from '../data/providers';

interface ProviderGridProps {
  selectedProviderId: string | null;
  onSelectProvider: (provider: GameProvider) => void;
}

const ProviderMark: React.FC<{ provider: GameProvider }> = ({ provider }) => {
  switch (provider.style) {
    case 'italic-badge':
      return (
        <span
          className="font-heading text-base sm:text-lg font-extrabold italic tracking-tight"
          style={{ color: provider.accentColor }}
        >
          {provider.mark}
        </span>
      );
    case 'monogram':
      return (
        <span className="flex items-center gap-1.5">
          <span
            className="w-6 h-6 rounded flex items-center justify-center text-[11px] font-black text-white"
            style={{ backgroundColor: provider.accentColor }}
          >
            {provider.mark.slice(0, 2)}
          </span>
          <span className="font-heading text-sm sm:text-[15px] font-extrabold tracking-tight text-[#111827]">
            {provider.mark}
          </span>
        </span>
      );
    case 'geometric':
      return (
        <span className="flex items-center gap-1.5">
          <span
            className="w-2.5 h-2.5 rotate-45 shrink-0"
            style={{ backgroundColor: provider.accentColor }}
          />
          <span
            className="font-heading text-sm sm:text-[15px] font-black tracking-[0.06em]"
            style={{ color: provider.accentColor }}
          >
            {provider.mark}
          </span>
        </span>
      );
    default:
      return (
        <span
          className="font-heading text-xs sm:text-sm font-black tracking-[0.08em]"
          style={{ color: provider.accentColor }}
        >
          {provider.mark}
        </span>
      );
  }
};

export const ProviderGrid: React.FC<ProviderGridProps> = ({
  selectedProviderId,
  onSelectProvider,
}) => {
  return (
    <section aria-label="Game Providers" className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-[#4B9D6B]" aria-hidden="true" />
          <h2 className="font-heading text-base sm:text-lg font-extrabold text-white tracking-tight">
            Game Providers
          </h2>
        </div>
        <span className="text-xs text-[#929292]">{GAME_PROVIDERS.length} Studios</span>
      </div>

      {/* 4 columns on desktop, clean white cards with dark provider wordmarks */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
        {GAME_PROVIDERS.map((provider) => {
          const isSelected = selectedProviderId === provider.id;
          return (
            <button
              key={provider.id}
              type="button"
              onClick={() => onSelectProvider(provider)}
              aria-pressed={isSelected}
              className={`h-[64px] rounded-md bg-white px-3 flex flex-col items-center justify-center shadow-sm transition-all cursor-pointer hover:bg-[#F5F7F6] focus-visible:outline-2 focus-visible:outline-[#4B9D6B] ${
                isSelected
                  ? 'ring-2 ring-[#4B9D6B] shadow-md'
                  : 'border border-neutral-200'
              }`}
            >
              <ProviderMark provider={provider} />
              <span className="text-[10px] font-medium text-neutral-500 mt-0.5">
                {provider.gameCount} Titles
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
