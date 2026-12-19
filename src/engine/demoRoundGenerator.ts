export type MultiplierTier = 'blue' | 'purple' | 'magenta';

export const INITIAL_HISTORY_RESULTS: number[] = [
  1.41, 1.33, 4.18, 1.25, 2.06, 1.39, 2.82, 1.13, 1.04, 1.18, 1.0, 2.82, 1.1,
  2.64, 5.42, 1.87, 12.95, 1.54, 3.16, 1.09, 2.38, 1.62, 7.84, 1.21,
];

/**
 * Generates a simulated demo-only crash multiplier for frontend entertainment.
 * Uses a heavy-tailed curve so most rounds stay crisp and engaging while
 * occasionally producing dramatic high-multiplier flights.
 * This is purely a client-side demo simulation, not a cryptographic RNG.
 */
export function generateDemoCrashMultiplier(randomFn: () => number = Math.random): number {
  const u = Math.min(0.9995, Math.max(0.0001, randomFn()));

  // ~4% instant low crash near 1.00x - 1.08x
  if (u < 0.04) {
    return Number((1.0 + (u / 0.04) * 0.08).toFixed(2));
  }

  // Inverse power-law style distribution tuned for lively demo rounds
  const raw = 0.96 / (1 - u);
  const clamped = Math.min(35.0, Math.max(1.05, raw));
  return Number(clamped.toFixed(2));
}

/**
 * Computes the simulated flight multiplier at elapsed seconds since takeoff.
 * Smooth exponential acceleration that feels suspenseful near 1.0x-2.0x
 * and ramps dramatically past 5.0x.
 */
export function computeMultiplierAtElapsed(elapsedSec: number): number {
  if (elapsedSec <= 0) return 1.0;
  const value = Math.exp(0.095 * elapsedSec + 0.0045 * elapsedSec * elapsedSec);
  return Math.max(1.0, Number(value.toFixed(2)));
}

/**
 * Exact raw (unrounded) multiplier for ultra-smooth canvas trajectory mapping.
 */
export function computeRawMultiplierAtElapsed(elapsedSec: number): number {
  if (elapsedSec <= 0) return 1.0;
  return Math.max(1.0, Math.exp(0.095 * elapsedSec + 0.0045 * elapsedSec * elapsedSec));
}

/**
 * Inverse of computeRawMultiplierAtElapsed for deterministic round testing.
 */
export function computeElapsedForMultiplier(targetMultiplier: number): number {
  if (targetMultiplier <= 1.0) return 0;
  const lnM = Math.log(targetMultiplier);
  // Solve 0.0045*t^2 + 0.095*t - lnM = 0
  const a = 0.0045;
  const b = 0.095;
  const disc = b * b + 4 * a * lnM;
  return (-b + Math.sqrt(disc)) / (2 * a);
}

/**
 * Maps a multiplier value to its Aviator colour tier:
 * - < 2.00x: Multiplier blue (#21A9EF)
 * - 2.00x to < 10.00x: Multiplier purple (#9B59E8)
 * - >= 10.00x: High-tier magenta (#C017B4)
 */
export function getMultiplierTier(multiplier: number): MultiplierTier {
  if (multiplier >= 10.0) return 'magenta';
  if (multiplier >= 2.0) return 'purple';
  return 'blue';
}

export function formatMultiplier(multiplier: number): string {
  return `${multiplier.toFixed(2)}x`;
}

export function formatCurrencyINR(amount: number): string {
  return amount.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
