import React from 'react';
import type { PanelBetState } from '../engine/gameState';

interface AutoControlsProps {
  panelLabel: string;
  panel: PanelBetState;
  onUpdateAuto: (
    updates: Partial<{
      autoEnabled: boolean;
      autoRoundsTotal: number;
      autoCashoutEnabled: boolean;
      autoCashoutTarget: number;
    }>
  ) => void;
}

const ROUND_PRESETS = [10, 20, 50, 100];

export const AutoControls: React.FC<AutoControlsProps> = ({
  panelLabel,
  panel,
  onUpdateAuto,
}) => {
  return (
    <div className="mt-2.5 pt-2.5 border-t border-[#2B2C30] flex flex-wrap items-center justify-between gap-2 text-xs">
      {/* Left: Auto Play Start/Stop + Rounds Count Selector */}
      <div className="flex items-center gap-2 flex-wrap">
        <button
          type="button"
          onClick={() => onUpdateAuto({ autoEnabled: !panel.autoEnabled })}
          aria-pressed={panel.autoEnabled}
          aria-label={
            panel.autoEnabled
              ? `Stop Auto Play on ${panelLabel}`
              : `Start Auto Play on ${panelLabel}`
          }
          className={`h-8 sm:h-7 px-3 rounded-[6px] text-[11px] font-bold uppercase tracking-wide border transition-colors cursor-pointer whitespace-nowrap ${
            panel.autoEnabled
              ? 'bg-[#E91E48] hover:bg-[#D1183F] border-[#FF4A70]/60 text-white'
              : 'bg-[#21A9EF]/15 hover:bg-[#21A9EF]/25 border-[#21A9EF]/50 text-[#5CC6FF]'
          }`}
        >
          {panel.autoEnabled
            ? `Stop Auto (${panel.autoRoundsRemaining})`
            : 'Auto Play'}
        </button>

        <div className="flex items-center gap-1" role="group" aria-label={`Demo auto rounds for ${panelLabel}`}>
          <span className="text-[11px] text-[#929292] mr-0.5">Rounds:</span>
          {ROUND_PRESETS.map((count) => {
            const active = panel.autoRoundsTotal === count;
            return (
              <button
                key={count}
                type="button"
                disabled={panel.autoEnabled}
                onClick={() => onUpdateAuto({ autoRoundsTotal: count })}
                className={`h-7 sm:h-6 px-2.5 sm:px-2 rounded-[5px] font-mono tabular-nums text-[11px] font-semibold border transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                  active
                    ? 'bg-[#2C2E33] border-[#21A9EF] text-white'
                    : 'bg-[#141517] hover:bg-[#242527] border-[#2E3035] text-[#929292] hover:text-white'
                }`}
              >
                {count}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Auto Cash Out toggle + target multiplier */}
      <div className="flex items-center gap-2">
        <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
          <span className="text-[11px] text-[#929292] whitespace-nowrap">Auto Cash Out</span>
          <button
            type="button"
            role="switch"
            aria-checked={panel.autoCashoutEnabled}
            aria-label={`Toggle Auto Cash Out for ${panelLabel}`}
            onClick={() =>
              onUpdateAuto({ autoCashoutEnabled: !panel.autoCashoutEnabled })
            }
            className={`relative inline-flex h-5 w-9 items-center rounded-full border transition-colors cursor-pointer ${
              panel.autoCashoutEnabled
                ? 'bg-[#24B900] border-[#36D912]'
                : 'bg-[#141517] border-[#383A40]'
            }`}
          >
            <span
              className={`inline-block h-3.5 w-3.5 rounded-full bg-white transition-transform ${
                panel.autoCashoutEnabled ? 'translate-x-4' : 'translate-x-0.5'
              }`}
            />
          </button>
        </label>

        <div className="flex items-center h-8 sm:h-7 px-2 rounded-[6px] bg-[#111214] border border-[#303134]">
          <input
            type="number"
            min={1.05}
            max={100}
            step={0.1}
            value={panel.autoCashoutTarget}
            disabled={!panel.autoCashoutEnabled}
            aria-label={`Auto cashout target multiplier for ${panelLabel}`}
            onChange={(e) => {
              const v = Number(e.target.value);
              if (Number.isFinite(v) && v >= 1.05) {
                onUpdateAuto({ autoCashoutTarget: v });
              }
            }}
            className="w-12 bg-transparent text-right font-mono tabular-nums text-xs font-bold text-white focus:outline-none disabled:opacity-45"
          />
          <span className="text-[11px] font-mono text-[#929292] ml-0.5">x</span>
        </div>
      </div>
    </div>
  );
};
