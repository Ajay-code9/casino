export type SportId =
  | 'home'
  | 'aviator'
  | 'cricket'
  | 'football'
  | 'tennis'
  | 'sportsbook'
  | 'fantasy11'
  | 'kabaddi'
  | 'politics'
  | 'horse'
  | 'greyhound'
  | 'basketball'
  | 'baseball'
  | 'table-tennis';

export interface SportNavItem {
  id: SportId;
  label: string;
  isHighlighted?: boolean;
  badgeText?: string;
  matchCount?: number;
}

export const HORIZONTAL_SPORTS_NAV: SportNavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'aviator', label: 'Aviator' },
  { id: 'cricket', label: 'Cricket', matchCount: 6 },
  { id: 'football', label: 'Football', matchCount: 5 },
  { id: 'tennis', label: 'Tennis', matchCount: 4 },
  { id: 'sportsbook', label: 'Sportsbook', matchCount: 18 },
  { id: 'fantasy11', label: 'Fantasy 11', isHighlighted: true },
  { id: 'kabaddi', label: 'Kabaddi', matchCount: 2 },
  { id: 'politics', label: 'Politics', matchCount: 2 },
  { id: 'horse', label: 'Horse', matchCount: 4 },
  { id: 'greyhound', label: 'Greyhound', matchCount: 3 },
  { id: 'basketball', label: 'Basketball', matchCount: 3 },
  { id: 'baseball', label: 'Baseball', matchCount: 2 },
  { id: 'table-tennis', label: 'Table Tennis', matchCount: 3 },
];

export const LEFT_SIDEBAR_SPORTS: SportNavItem[] = [
  { id: 'cricket', label: 'Cricket', matchCount: 6 },
  { id: 'football', label: 'Football', matchCount: 5 },
  { id: 'tennis', label: 'Tennis', matchCount: 4 },
  { id: 'sportsbook', label: 'Sportsbook', matchCount: 18 },
  { id: 'kabaddi', label: 'Kabaddi', matchCount: 2 },
  { id: 'horse', label: 'Horse', matchCount: 4 },
  { id: 'greyhound', label: 'Greyhound', matchCount: 3 },
  { id: 'basketball', label: 'Basketball', matchCount: 3 },
  { id: 'baseball', label: 'Baseball', matchCount: 2 },
  { id: 'table-tennis', label: 'Table Tennis', matchCount: 3 },
];

export const LANGUAGES = [
  { code: 'EN', label: 'English' },
  { code: 'HI', label: 'हिन्दी (Hindi)' },
  { code: 'BN', label: 'বাংলা (Bengali)' },
  { code: 'TE', label: 'తెలుగు (Telugu)' },
] as const;
