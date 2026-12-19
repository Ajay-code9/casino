import type { SportId } from './sports';

export interface SportPageMeta {
  id: SportId;
  title: string;
  tagline: string;
  viewType: 'standard' | 'sportsbook' | 'fantasy11' | 'racecard';
}

export const SPORT_PAGE_META: Record<Exclude<SportId, 'home' | 'aviator'>, SportPageMeta> = {
  cricket: {
    id: 'cricket',
    title: 'Cricket',
    tagline: 'In-Play international, T20, ODI, Test & virtual cricket demonstration markets',
    viewType: 'standard',
  },
  football: {
    id: 'football',
    title: 'Football',
    tagline: 'European clubs, ISL showcase & virtual football match odds and totals',
    viewType: 'standard',
  },
  tennis: {
    id: 'tennis',
    title: 'Tennis',
    tagline: 'Grand Masters, WTA Premier Tour & virtual court set-by-set fixtures',
    viewType: 'standard',
  },
  sportsbook: {
    id: 'sportsbook',
    title: 'Sportsbook',
    tagline: 'Unified multi-sport exchange board across all live and upcoming sample events',
    viewType: 'sportsbook',
  },
  fantasy11: {
    id: 'fantasy11',
    title: 'Fantasy 11',
    tagline: 'Virtual 11-player squad builder & sample contest showcase — no real-money entry',
    viewType: 'fantasy11',
  },
  kabaddi: {
    id: 'kabaddi',
    title: 'Kabaddi',
    tagline: 'Pro Kabaddi showcase fixtures, half-time markets & point totals',
    viewType: 'standard',
  },
  politics: {
    id: 'politics',
    title: 'Politics',
    tagline: 'Fictional civic & election index demonstration markets for UI showcase',
    viewType: 'standard',
  },
  horse: {
    id: 'horse',
    title: 'Horse Racing',
    tagline: 'International meetings, post times, runner form & Back/Lay racecards',
    viewType: 'racecard',
  },
  greyhound: {
    id: 'greyhound',
    title: 'Greyhound Racing',
    tagline: 'Sprint tracks, trap lineups, recent form & virtual racecards',
    viewType: 'racecard',
  },
  basketball: {
    id: 'basketball',
    title: 'Basketball',
    tagline: 'Pro Hoops Classic, Euro Court League & quarter-by-quarter totals',
    viewType: 'standard',
  },
  baseball: {
    id: 'baseball',
    title: 'Baseball',
    tagline: 'Diamond League showcase, inning leaders & run-line sample markets',
    viewType: 'standard',
  },
  'table-tennis': {
    id: 'table-tennis',
    title: 'Table Tennis',
    tagline: 'Fast-paced Elite Series rallies, game winners & point handicaps',
    viewType: 'standard',
  },
};

/* ============================================================================
 * HORSE & GREYHOUND RACECARD SAMPLE DATA (Fictional Demonstration Entries)
 * ========================================================================== */

export interface RaceRunner {
  id: string;
  number: number;
  name: string;
  subtitle: string; // Jockey / Trainer or Trap Note
  form: string;
  badgeColor: string;
  backPrice: string;
  backVol: string;
  layPrice: string;
  layVol: string;
}

export interface RaceEvent {
  id: string;
  time: string;
  title: string;
  distance: string;
  going: string;
  status: 'Next Off' | 'Upcoming' | 'Virtual';
  runners: RaceRunner[];
}

export interface RaceMeeting {
  id: string;
  sportId: 'horse' | 'greyhound';
  venue: string;
  country: string;
  races: RaceEvent[];
}

export const RACECARD_MEETINGS: RaceMeeting[] = [
  {
    id: 'hrs-ascot',
    sportId: 'horse',
    venue: 'Ascot Demo Park',
    country: 'UK',
    races: [
      {
        id: 'ascot-1415',
        time: '14:15',
        title: 'Emerald Stakes Handicap (Sample)',
        distance: '1m 2f',
        going: 'Good to Firm',
        status: 'Next Off',
        runners: [
          { id: 'r1', number: 1, name: 'Emerald Thunder', subtitle: 'J: R. Moore · T: A. Vance', form: '1-2-1', badgeColor: '#16A34A', backPrice: '2.84', backVol: '18.2K', layPrice: '2.90', layVol: '14.5K' },
          { id: 'r2', number: 2, name: 'Northern Crown', subtitle: 'J: W. Buick · T: C. Hayes', form: '2-1-3', badgeColor: '#2563EB', backPrice: '3.65', backVol: '12.9K', layPrice: '3.75', layVol: '10.4K' },
          { id: 'r3', number: 3, name: 'Silver Monarch', subtitle: 'J: H. Doyle · T: M. Bell', form: '4-2-2', badgeColor: '#DC2626', backPrice: '5.10', backVol: '8.4K', layPrice: '5.30', layVol: '7.1K' },
          { id: 'r4', number: 4, name: 'Velvet Horizon', subtitle: 'J: O. Murphy · T: J. Owen', form: '3-5-1', badgeColor: '#D97706', backPrice: '6.80', backVol: '6.2K', layPrice: '7.20', layVol: '5.0K' },
          { id: 'r5', number: 5, name: 'Crimson Gale', subtitle: 'J: T. Marquand · T: E. Walker', form: '6-4-3', badgeColor: '#7C3AED', backPrice: '11.5', backVol: '3.9K', layPrice: '12.5', layVol: '2.8K' },
        ],
      },
      {
        id: 'ascot-1450',
        time: '14:50',
        title: 'Royal Mile Classic (Sample)',
        distance: '1m 0f',
        going: 'Good to Firm',
        status: 'Upcoming',
        runners: [
          { id: 'r6', number: 1, name: 'Golden Sovereign', subtitle: 'J: L. Dettori · T: J. Gosden', form: '1-1-2', badgeColor: '#EAB308', backPrice: '2.20', backVol: '24.6K', layPrice: '2.26', layVol: '19.8K' },
          { id: 'r7', number: 2, name: 'Cobalt Comet', subtitle: 'J: R. Kingscote · T: S. Woods', form: '3-2-1', badgeColor: '#0284C7', backPrice: '4.30', backVol: '11.2K', layPrice: '4.50', layVol: '9.3K' },
          { id: 'r8', number: 3, name: 'Highland Arrow', subtitle: 'J: J. Crowley · T: K. Burke', form: '2-4-2', badgeColor: '#059669', backPrice: '5.60', backVol: '7.8K', layPrice: '5.90', layVol: '6.4K' },
          { id: 'r9', number: 4, name: 'Amber Tempest', subtitle: 'J: C. Fallon · T: W. Haggas', form: '5-3-4', badgeColor: '#EA580C', backPrice: '9.40', backVol: '4.5K', layPrice: '10.0', layVol: '3.7K' },
        ],
      },
    ],
  },
  {
    id: 'hrs-mumbai',
    sportId: 'horse',
    venue: 'Mahalaxmi Showcase',
    country: 'IN',
    races: [
      {
        id: 'mum-1530',
        time: '15:30',
        title: 'Deccan Derby Demo Plate',
        distance: '1m 4f',
        going: 'Good',
        status: 'Upcoming',
        runners: [
          { id: 'm1', number: 1, name: 'Deccan Stallion', subtitle: 'J: P. Trevor · T: S. Padmanabhan', form: '1-1-1', badgeColor: '#15803D', backPrice: '1.98', backVol: '31.4K', layPrice: '2.04', layVol: '26.2K' },
          { id: 'm2', number: 2, name: 'Jaipur Jewel', subtitle: 'J: Y. Srinath · T: P. Shroff', form: '2-2-1', badgeColor: '#BE123C', backPrice: '3.90', backVol: '14.1K', layPrice: '4.10', layVol: '11.6K' },
          { id: 'm3', number: 3, name: 'Malabar Breeze', subtitle: 'J: A. Sandesh · T: D. Todywalla', form: '3-1-4', badgeColor: '#1D4ED8', backPrice: '6.20', backVol: '8.7K', layPrice: '6.60', layVol: '6.9K' },
          { id: 'm4', number: 4, name: 'Saffron Spirit', subtitle: 'J: N. Rawal · T: M. Narredu', form: '4-3-2', badgeColor: '#D97706', backPrice: '8.50', backVol: '5.2K', layPrice: '9.20', layVol: '4.1K' },
        ],
      },
    ],
  },
  {
    id: 'hrs-kempton',
    sportId: 'horse',
    venue: 'Kempton Virtual',
    country: 'VR',
    races: [
      {
        id: 'kmp-1605',
        time: '16:05',
        title: 'Floodlit All-Weather Sprint (Virtual)',
        distance: '6f',
        going: 'Standard',
        status: 'Virtual',
        runners: [
          { id: 'k1', number: 1, name: 'Cyber Gallop', subtitle: 'Virtual Rating 98', form: '2-1-2', badgeColor: '#0891B2', backPrice: '2.72', backVol: '10.4K', layPrice: '2.80', layVol: '8.9K' },
          { id: 'k2', number: 2, name: 'Neon Stride', subtitle: 'Virtual Rating 95', form: '1-3-2', badgeColor: '#9333EA', backPrice: '3.40', backVol: '9.1K', layPrice: '3.55', layVol: '7.4K' },
          { id: 'k3', number: 3, name: 'Shadow Hoof', subtitle: 'Virtual Rating 92', form: '4-2-1', badgeColor: '#475569', backPrice: '4.90', backVol: '6.3K', layPrice: '5.20', layVol: '5.1K' },
          { id: 'k4', number: 4, name: 'Blaze Runner', subtitle: 'Virtual Rating 89', form: '3-4-3', badgeColor: '#DC2626', backPrice: '7.40', backVol: '4.1K', layPrice: '7.90', layVol: '3.2K' },
        ],
      },
    ],
  },
  {
    id: 'gry-romford',
    sportId: 'greyhound',
    venue: 'Romford Sprint Park',
    country: 'UK',
    races: [
      {
        id: 'rom-1422',
        time: '14:22',
        title: 'A2 400m Standard Sprint (Sample)',
        distance: '400m',
        going: 'Fast',
        status: 'Next Off',
        runners: [
          { id: 'g1', number: 1, name: 'Swift Arrow', subtitle: 'Trap 1 · Rail Runner', form: '1-2-1', badgeColor: '#DC2626', backPrice: '2.42', backVol: '11.4K', layPrice: '2.48', layVol: '9.6K' },
          { id: 'g2', number: 2, name: 'Blue Rocket', subtitle: 'Trap 2 · Early Pace', form: '3-1-2', badgeColor: '#2563EB', backPrice: '4.10', backVol: '7.9K', layPrice: '4.25', layVol: '6.5K' },
          { id: 'g3', number: 3, name: 'Midfield Flash', subtitle: 'Trap 3 · Strong Finish', form: '2-4-2', badgeColor: '#F5F5F5', backPrice: '5.30', backVol: '5.6K', layPrice: '5.60', layVol: '4.8K' },
          { id: 'g4', number: 4, name: 'Silver Bolt', subtitle: 'Trap 4 · Middle Seed', form: '1-3-1', badgeColor: '#18181B', backPrice: '3.25', backVol: '9.2K', layPrice: '3.38', layVol: '7.8K' },
          { id: 'g5', number: 5, name: 'Amber Dash', subtitle: 'Trap 5 · Wide Runner', form: '4-2-5', badgeColor: '#EA580C', backPrice: '8.20', backVol: '3.4K', layPrice: '8.80', layVol: '2.7K' },
          { id: 'g6', number: 6, name: 'Night Chaser', subtitle: 'Trap 6 · Wide Seed', form: '5-3-4', badgeColor: '#16A34A', backPrice: '10.5', backVol: '2.6K', layPrice: '11.5', layVol: '2.0K' },
        ],
      },
      {
        id: 'rom-1444',
        time: '14:44',
        title: 'OR 575m Stayers Trophy (Sample)',
        distance: '575m',
        going: 'Fast',
        status: 'Upcoming',
        runners: [
          { id: 'g7', number: 1, name: 'Iron Hound', subtitle: 'Trap 1 · Rail Runner', form: '2-1-1', badgeColor: '#DC2626', backPrice: '2.90', backVol: '8.8K', layPrice: '3.00', layVol: '7.3K' },
          { id: 'g8', number: 2, name: 'Breeze Runner', subtitle: 'Trap 2 · Early Pace', form: '1-4-2', badgeColor: '#2563EB', backPrice: '3.85', backVol: '6.4K', layPrice: '4.00', layVol: '5.2K' },
          { id: 'g9', number: 3, name: 'Velvet Jet', subtitle: 'Trap 3 · Middle Seed', form: '3-2-3', badgeColor: '#F5F5F5', backPrice: '5.40', backVol: '4.9K', layPrice: '5.70', layVol: '3.9K' },
          { id: 'g10', number: 4, name: 'Storm Chaser', subtitle: 'Trap 4 · Strong Finish', form: '2-2-4', badgeColor: '#18181B', backPrice: '4.60', backVol: '5.8K', layPrice: '4.85', layVol: '4.6K' },
        ],
      },
    ],
  },
  {
    id: 'gry-hove',
    sportId: 'greyhound',
    venue: 'Hove Virtual Oval',
    country: 'VR',
    races: [
      {
        id: 'hov-1510',
        time: '15:10',
        title: 'Virtual 500m Express (Demo)',
        distance: '500m',
        going: 'Virtual Fast',
        status: 'Virtual',
        runners: [
          { id: 'h1', number: 1, name: 'Pixel Dart', subtitle: 'Trap 1 · Virtual Fav', form: '1-1-3', badgeColor: '#DC2626', backPrice: '2.35', backVol: '7.5K', layPrice: '2.44', layVol: '6.1K' },
          { id: 'h2', number: 2, name: 'Turbo Hound', subtitle: 'Trap 2 · Rail Seed', form: '2-3-1', badgeColor: '#2563EB', backPrice: '3.50', backVol: '5.9K', layPrice: '3.65', layVol: '4.7K' },
          { id: 'h3', number: 3, name: 'Chrome Fang', subtitle: 'Trap 3 · Late Surge', form: '3-2-2', badgeColor: '#F5F5F5', backPrice: '4.80', backVol: '4.2K', layPrice: '5.10', layVol: '3.3K' },
          { id: 'h4', number: 4, name: 'Sonic Paw', subtitle: 'Trap 4 · Wide Burst', form: '4-1-4', badgeColor: '#18181B', backPrice: '6.40', backVol: '3.1K', layPrice: '6.90', layVol: '2.4K' },
        ],
      },
    ],
  },
];

/* ============================================================================
 * FANTASY 11 SAMPLE LOBBY & VIRTUAL SQUAD BUILDER DATA (Fictional Demo Only)
 * ========================================================================== */

export type FantasyRole = 'WK' | 'BAT' | 'AR' | 'BOWL';

export interface FantasyPlayer {
  id: string;
  name: string;
  teamCode: string;
  role: FantasyRole;
  credits: number;
  samplePts: number;
  selectedPct: string;
}

export interface FantasyContest {
  id: string;
  title: string;
  virtualPoolLabel: string;
  spotsLabel: string;
  formatLabel: string;
}

export interface FantasyMatchCard {
  id: string;
  sportLabel: 'Cricket' | 'Football';
  tournament: string;
  teamA: string;
  teamACode: string;
  teamB: string;
  teamBCode: string;
  startsIn: string;
  contests: FantasyContest[];
  players: FantasyPlayer[];
}

export const FANTASY_MATCHES: FantasyMatchCard[] = [
  {
    id: 'f11-crk-1',
    sportLabel: 'Cricket',
    tournament: 'Premier T20 Showcase (Sample)',
    teamA: 'Mumbai Strikers',
    teamACode: 'MUM',
    teamB: 'Bengaluru Royals',
    teamBCode: 'BLR',
    startsIn: 'Starts in 42m',
    contests: [
      { id: 'c1', title: 'Grand Showcase League', virtualPoolLabel: '100,000 Virtual Pts', spotsLabel: '4,210 / 5,000 Demo Teams', formatLabel: 'Multi-Entry Demo' },
      { id: 'c2', title: 'Head-to-Head Practice', virtualPoolLabel: '2,000 Virtual Pts', spotsLabel: '1 / 2 Demo Teams', formatLabel: '1v1 Virtual' },
      { id: 'c3', title: 'Top 50% Skill Ladder', virtualPoolLabel: '15,000 Virtual Pts', spotsLabel: '640 / 1,000 Demo Teams', formatLabel: 'Single Squad' },
    ],
    players: [
      { id: 'p1', name: 'R. Verma (Demo)', teamCode: 'MUM', role: 'WK', credits: 9.0, samplePts: 84, selectedPct: '78%' },
      { id: 'p2', name: 'D. Karthikeya', teamCode: 'BLR', role: 'WK', credits: 8.5, samplePts: 72, selectedPct: '44%' },
      { id: 'p3', name: 'S. Yadavendra', teamCode: 'MUM', role: 'BAT', credits: 9.5, samplePts: 112, selectedPct: '89%' },
      { id: 'p4', name: 'V. Kohliya', teamCode: 'BLR', role: 'BAT', credits: 10.0, samplePts: 118, selectedPct: '92%' },
      { id: 'p5', name: 'R. Sharmaji', teamCode: 'MUM', role: 'BAT', credits: 9.0, samplePts: 95, selectedPct: '71%' },
      { id: 'p6', name: 'F. Du Pless', teamCode: 'BLR', role: 'BAT', credits: 8.5, samplePts: 88, selectedPct: '63%' },
      { id: 'p7', name: 'T. Varmar', teamCode: 'MUM', role: 'BAT', credits: 8.0, samplePts: 74, selectedPct: '52%' },
      { id: 'p8', name: 'H. Pandyar', teamCode: 'MUM', role: 'AR', credits: 9.5, samplePts: 106, selectedPct: '84%' },
      { id: 'p9', name: 'G. Maxon', teamCode: 'BLR', role: 'AR', credits: 9.0, samplePts: 94, selectedPct: '68%' },
      { id: 'p10', name: 'C. Greening', teamCode: 'BLR', role: 'AR', credits: 8.5, samplePts: 81, selectedPct: '57%' },
      { id: 'p11', name: 'M. Nabis', teamCode: 'MUM', role: 'AR', credits: 7.5, samplePts: 66, selectedPct: '35%' },
      { id: 'p12', name: 'J. Bumran', teamCode: 'MUM', role: 'BOWL', credits: 9.5, samplePts: 109, selectedPct: '91%' },
      { id: 'p13', name: 'M. Sirajon', teamCode: 'BLR', role: 'BOWL', credits: 8.5, samplePts: 82, selectedPct: '64%' },
      { id: 'p14', name: 'G. Coetz', teamCode: 'MUM', role: 'BOWL', credits: 8.0, samplePts: 77, selectedPct: '49%' },
      { id: 'p15', name: 'Y. Dayalor', teamCode: 'BLR', role: 'BOWL', credits: 7.5, samplePts: 69, selectedPct: '41%' },
    ],
  },
  {
    id: 'f11-crk-2',
    sportLabel: 'Cricket',
    tournament: 'International ODI Series (Sample)',
    teamA: 'India XI',
    teamACode: 'IND',
    teamB: 'Australia XI',
    teamBCode: 'AUS',
    startsIn: 'Starts in 2h 15m',
    contests: [
      { id: 'c4', title: 'ODI Mega Showcase', virtualPoolLabel: '150,000 Virtual Pts', spotsLabel: '6,102 / 8,000 Demo Teams', formatLabel: 'Multi-Entry Demo' },
      { id: 'c5', title: 'Tactical 4-Member Pod', virtualPoolLabel: '8,000 Virtual Pts', spotsLabel: '3 / 4 Demo Teams', formatLabel: 'Small Pod' },
    ],
    players: [
      { id: 'q1', name: 'K. Rahulan', teamCode: 'IND', role: 'WK', credits: 9.0, samplePts: 91, selectedPct: '74%' },
      { id: 'q2', name: 'J. Inglison', teamCode: 'AUS', role: 'WK', credits: 8.5, samplePts: 76, selectedPct: '42%' },
      { id: 'q3', name: 'S. Gillan', teamCode: 'IND', role: 'BAT', credits: 9.5, samplePts: 108, selectedPct: '86%' },
      { id: 'q4', name: 'T. Headley', teamCode: 'AUS', role: 'BAT', credits: 9.5, samplePts: 110, selectedPct: '88%' },
      { id: 'q5', name: 'S. Smithson', teamCode: 'AUS', role: 'BAT', credits: 9.0, samplePts: 92, selectedPct: '69%' },
      { id: 'q6', name: 'S. Iyeran', teamCode: 'IND', role: 'BAT', credits: 8.5, samplePts: 84, selectedPct: '59%' },
      { id: 'q7', name: 'M. Labusch', teamCode: 'AUS', role: 'BAT', credits: 8.0, samplePts: 73, selectedPct: '46%' },
      { id: 'q8', name: 'R. Jadejan', teamCode: 'IND', role: 'AR', credits: 9.0, samplePts: 98, selectedPct: '81%' },
      { id: 'q9', name: 'M. Marshon', teamCode: 'AUS', role: 'AR', credits: 9.0, samplePts: 93, selectedPct: '72%' },
      { id: 'q10', name: 'A. Patelar', teamCode: 'IND', role: 'AR', credits: 8.5, samplePts: 85, selectedPct: '60%' },
      { id: 'q11', name: 'M. Stoin', teamCode: 'AUS', role: 'AR', credits: 8.0, samplePts: 71, selectedPct: '39%' },
      { id: 'q12', name: 'M. Shamiar', teamCode: 'IND', role: 'BOWL', credits: 9.0, samplePts: 102, selectedPct: '83%' },
      { id: 'q13', name: 'P. Cummin', teamCode: 'AUS', role: 'BOWL', credits: 9.0, samplePts: 96, selectedPct: '77%' },
      { id: 'q14', name: 'K. Yadavan', teamCode: 'IND', role: 'BOWL', credits: 8.5, samplePts: 87, selectedPct: '62%' },
      { id: 'q15', name: 'A. Zampan', teamCode: 'AUS', role: 'BOWL', credits: 8.0, samplePts: 79, selectedPct: '51%' },
    ],
  },
];
