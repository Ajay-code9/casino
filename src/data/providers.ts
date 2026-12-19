export interface GameProvider {
  id: string;
  name: string;
  mark: string;
  accentColor: string;
  style: 'bold-sans' | 'italic-badge' | 'monogram' | 'geometric';
  gameCount: number;
}

export const GAME_PROVIDERS: GameProvider[] = [
  { id: 'evolution', name: 'Evolution', mark: 'EVOLUTION', accentColor: '#111827', style: 'bold-sans', gameCount: 48 },
  { id: 'ezugi', name: 'Ezugi', mark: 'Ezugi', accentColor: '#B91C1C', style: 'italic-badge', gameCount: 36 },
  { id: 'spribe', name: 'Spribe', mark: 'SPRIBE', accentColor: '#0F172A', style: 'geometric', gameCount: 14 },
  { id: 'pragmatic', name: 'Pragmatic Play', mark: 'PRAGMATIC PLAY', accentColor: '#D97706', style: 'bold-sans', gameCount: 62 },
  { id: 'jili', name: 'JILI', mark: 'JILI', accentColor: '#EA580C', style: 'monogram', gameCount: 54 },
  { id: 'red-tiger', name: 'Red Tiger', mark: 'RED TIGER', accentColor: '#991B1B', style: 'geometric', gameCount: 31 },
  { id: 'netent', name: 'NetEnt', mark: 'NETENT', accentColor: '#15803D', style: 'bold-sans', gameCount: 44 },
  { id: 'smartsoft', name: 'SmartSoft', mark: 'SmartSoft', accentColor: '#1D4ED8', style: 'italic-badge', gameCount: 22 },
  { id: 'playtech', name: 'Playtech', mark: 'PLAYTECH', accentColor: '#0369A1', style: 'bold-sans', gameCount: 39 },
  { id: 'betgames', name: 'BetGames', mark: 'betgames', accentColor: '#0F172A', style: 'italic-badge', gameCount: 18 },
  { id: 'pg-soft', name: 'PG Soft', mark: 'PG SOFT', accentColor: '#4338CA', style: 'monogram', gameCount: 41 },
  { id: 'mac88', name: 'Mac88', mark: 'MAC88', accentColor: '#174D35', style: 'geometric', gameCount: 27 },
];
