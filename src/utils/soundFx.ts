// Lightweight synthesized Web Audio sound effects for all WazirWin interactive arcade/table demos.
// Uses zero external audio files and degrades gracefully when muted or unsupported.

let audioCtx: AudioContext | null = null;
let soundEnabled = true;

function getCtx(): AudioContext | null {
  if (!soundEnabled || typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) {
    audioCtx = new Ctor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundFxEnabled(): boolean {
  return soundEnabled;
}

export function setSoundFxEnabled(enabled: boolean): void {
  soundEnabled = enabled;
}

function playTone(
  freq: number,
  durationSec: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.08,
  delaySec = 0
): void {
  try {
    const ctx = getCtx();
    if (!ctx) return;
    const start = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + durationSec);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + durationSec + 0.02);
  } catch {
    // Ignore audio errors in sandboxed/headless environments
  }
}

export const soundFx = {
  tap: () => playTone(560, 0.06, 'triangle', 0.05),
  tick: () => playTone(920, 0.035, 'square', 0.03),
  gem: () => {
    playTone(660, 0.12, 'sine', 0.07, 0);
    playTone(990, 0.14, 'triangle', 0.07, 0.05);
  },
  card: () => playTone(420, 0.07, 'triangle', 0.05),
  win: () => {
    playTone(523.25, 0.12, 'triangle', 0.08, 0);
    playTone(659.25, 0.12, 'triangle', 0.08, 0.08);
    playTone(783.99, 0.14, 'triangle', 0.09, 0.16);
    playTone(1046.5, 0.24, 'sine', 0.1, 0.24);
  },
  lose: () => {
    playTone(260, 0.14, 'sawtooth', 0.06, 0);
    playTone(185, 0.22, 'sawtooth', 0.06, 0.1);
  },
};
