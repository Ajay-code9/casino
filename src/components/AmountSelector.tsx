import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { MAX_DEMO_STAKE, MIN_DEMO_STAKE } from '../engine/gameState';

interface AmountSelectorProps {
  panelLabel: string;
  stake: number;
  disabled: boolean;
  onChangeStake: (nextStake: number) => void;
}

const QUICK_AMOUNTS = [100, 200, 500, 1000];

export const AmountSelector: React.FC<AmountSelectorProps> = ({
  panelLabel,
  stake,
  disabled,
  onChangeStake,
}) => {
  const stepAmount = stake >= 500 ? 100 : stake >= 100 ? 50 : 10;

  const handleDecrease = () => {
    if (disabled) return;
    onChangeStake(Math.max(MIN_DEMO_STAKE, stake - stepAmount));
  };

  const handleIncrease = () => {
    if (disabled) return;
    onChangeStake(Math.min(MAX_DEMO_STAKE, stake + stepAmount));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;
    const cleaned = e.target.value.replace(/[^0-9.]/g, '');
    const parsed = Number(cleaned);
    if (Number.isFinite(parsed)) {
      onChangeStake(parsed);
    }
  };

  return (
    <div className="flex flex-col gap-2 w-full">
      {/* Minus / Amount Input / Plus capsule */}
      <div
        className={`flex items-center justify-between h-[36px] px-1.5 rounded-full bg-[#111214] border border-[#303134] ${
          disabled ? 'opacity-65' : ''
        }`}
      >
        <button
          type="button"
          onClick={handleDecrease}
          disabled={disabled || stake <= MIN_DEMO_STAKE}
          aria-label={`Decrease stake for ${panelLabel}`}
          className="w-7 h-7 rounded-full bg-[#242527] hover:bg-[#323438] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center text-[#C7C7C7] hover:text-white transition-colors cursor-pointer shrink-0"
        >
          <Minus className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
        </button>

        <input
          type="text"
          inputMode="decimal"
          value={stake.toFixed(2)}
          disabled={disabled}
          onChange={handleInputChange}
          aria-label={`Virtual stake amount for ${panelLabel}`}
          className="w-full min-w-0 bg-transparent text-center font-mono tabular-nums text-[15px] font-bold text-white focus:outline-none disabled:cursor-not-allowed"
        />

        <button
          type="button"
          onClick={handleIncrease}
          disabled={disabled || stake >= MAX_DEMO_STAKE}
          aria-label={`Increase stake for ${panelLabel}`}
          className="w-7 h-7 rounded-full bg-[#242527] hover:bg-[#323438] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center text-[#C7C7C7] hover:text-white transition-colors cursor-pointer shrink-0"
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
        </button>
      </div>

      {/* 4 Quick Amount Buttons (100, 200, 500, 1000) */}
      <div className="grid grid-cols-2 gap-1.5">
        {QUICK_AMOUNTS.map((preset) => {
          const isSelected = Math.abs(stake - preset) < 0.01;
          return (
            <button
              key={preset}
              type="button"
              disabled={disabled}
              onClick={() => onChangeStake(preset)}
              aria-label={`Set ${panelLabel} virtual stake to ${preset} INR`}
              className={`h-[26px] rounded-full font-mono tabular-nums text-xs font-semibold border transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                isSelected
                  ? 'bg-[#2C2E33] border-[#4A4D56] text-white'
                  : 'bg-[#141517] hover:bg-[#242527] border-[#2A2B2E] text-[#A8ABB2] hover:text-white'
              }`}
            >
              {preset}
            </button>
          );
        })}
      </div>
    </div>
  );
};
