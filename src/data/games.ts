export type GameTabId = 'originals' | 'scratch-card' | 'lottery' | 'crash-games';

export type GameArtVariant =
  | 'aviator'
  | 'chicken-road'
  | 'dream-catcher'
  | 'poker-lobby'
  | 'mines'
  | 'plinko'
  | 'dice'
  | 'limbo'
  | 'lucky-scratch'
  | 'golden-scratch'
  | 'mega-scratch'
  | 'diamond-scratch'
  | 'fortune-scratch'
  | 'lucky-coins'
  | 'treasure-scratch'
  | 'super-scratch'
  | 'mega-ball'
  | 'keno-express'
  | 'lucky-6-draw'
  | 'royal-bingo'
  | 'golden-keno'
  | 'bingo-fortune'
  | 'lucky-number'
  | 'mega-draw'
  | 'jetx-orbit'
  | 'astro-ascent'
  | 'spaceman'
  | 'rocket-x'
  | 'skyward'
  | 'crash-x'
  | 'speed-roulette'
  | 'namaste-roulette'
  | 'prestige-auto-roulette'
  | 'casino-holdem'
  | 'bet-on-teen-patti'
  | 'diamond-roulette'
  | 'speed-auto-roulette'
  | 'ruleta-del-sol'
  | 'teen-patti-3-card'
  | 'one-day-teen-patti';

export type GameDemoKind =
  | 'aviator'
  | 'mines'
  | 'plinko'
  | 'dice'
  | 'scratch'
  | 'lottery'
  | 'crash'
  | 'wheel'
  | 'cards'
  | 'roulette';

export interface CategoryTile {
  id: string;
  label: string;
  subtitle: string;
  gradientClass: string;
  accentColor: string;
  targetTab: GameTabId;
  iconType: 'slots' | 'crash' | 'evolution' | 'table' | 'show' | 'aviator';
}

export interface FeaturedGame {
  id: string;
  title: string;
  category: GameTabId;
  /** Alias preserved for backward compatibility with existing filter helpers */
  tab: GameTabId;
  provider: string;
  isFictionalDemo: boolean;
  image?: string;
  artVariant: GameArtVariant;
  description: string;
  route: string;
  demoKind: GameDemoKind;
  fallbackGradient: string;
  accentHex: string;
  motif: 'plane' | 'chicken' | 'wheel' | 'cards' | 'dice' | 'ticket' | 'rocket' | 'gem';
}

export interface IndianCardGame {
  id: string;
  title: string;
  provider: string;
  categoryLabel?: string;
  image?: string;
  backdropStyle:
    | 'emerald-royal'
    | 'roulette-crimson'
    | 'andar-gold'
    | 'dragon-ruby'
    | 'lucky-sapphire'
    | 'cards-jade';
}

export const HERO_SLIDES = [
  {
    id: 'slide-1',
    eyebrow: 'Live Exchange & Arena',
    headline: 'Live Sports Odds & Interactive Game Lobby',
    subheadline:
      'Follow live cricket markets, classic Indian card rooms, and instant studio games in one unified dark interface.',
    ctaLabel: 'Explore Live Schedule',
    image: '/src/assets/images/hero_wazirwin_banner_1797409076557.jpg',
    targetSection: 'in-play-section',
  },
  {
    id: 'slide-2',
    eyebrow: 'Table & Arcade Rooms',
    headline: 'High-Speed Crash & Live Table Studios',
    subheadline:
      'Play Aviator, Dream Catcher, Poker Lobby, and instant card tables straight inside the lobby.',
    ctaLabel: 'Browse Featured Games',
    image: '/src/assets/images/indian_cards_table_1797409080768.jpg',
    targetSection: 'featured-games-section',
  },
];

export const CATEGORY_TILES: CategoryTile[] = [
  {
    id: 'slots',
    label: 'Slots',
    subtitle: 'Spin Reels',
    gradientClass: 'from-[#D92638] via-[#B91C2E] to-[#7F1120]',
    accentColor: '#FCA5A5',
    targetTab: 'originals',
    iconType: 'slots',
  },
  {
    id: 'crash-games',
    label: 'Crash Games',
    subtitle: 'Instant Arc',
    gradientClass: 'from-[#0891B2] via-[#0E7490] to-[#155E75]',
    accentColor: '#67E8F9',
    targetTab: 'crash-games',
    iconType: 'crash',
  },
  {
    id: 'evolution',
    label: 'Evolution',
    subtitle: 'Live Studio',
    gradientClass: 'from-[#16A34A] via-[#15803D] to-[#14532D]',
    accentColor: '#86EFAC',
    targetTab: 'originals',
    iconType: 'evolution',
  },
  {
    id: 'table-games',
    label: 'Table Games',
    subtitle: 'Classic Felt',
    gradientClass: 'from-[#C026D3] via-[#A21CAF] to-[#701A75]',
    accentColor: '#F0ABFC',
    targetTab: 'scratch-card',
    iconType: 'table',
  },
  {
    id: 'game-show',
    label: 'Game Show',
    subtitle: 'Live Wheels',
    gradientClass: 'from-[#2563EB] via-[#1D4ED8] to-[#1E3A8A]',
    accentColor: '#93C5FD',
    targetTab: 'lottery',
    iconType: 'show',
  },
  {
    id: 'aviator',
    label: 'Aviator',
    subtitle: 'Flight Curve',
    gradientClass: 'from-[#E11D48] via-[#BE123C] to-[#881337]',
    accentColor: '#FDA4AF',
    targetTab: 'crash-games',
    iconType: 'aviator',
  },
];

export const GAME_TABS: { id: GameTabId; label: string }[] = [
  { id: 'originals', label: 'Originals' },
  { id: 'scratch-card', label: 'Scratch Card' },
  { id: 'lottery', label: 'Lottery' },
  { id: 'crash-games', label: 'Crash Games' },
];

export const FEATURED_GAMES: FeaturedGame[] = [
  // =========================================================================
  // 1. ORIGINALS (8 games)
  // =========================================================================
  {
    id: 'aviator',
    title: 'Aviator',
    category: 'originals',
    tab: 'originals',
    provider: 'Spribe · Demo',
    isFictionalDemo: false,
    image: '/src/assets/images/game_aviator_1797409077678.jpg',
    artVariant: 'aviator',
    description:
      'Watch the red biplane ascend along an accelerating multiplier curve and lock in your virtual demo cashout before takeoff ends.',
    route: '/casino/aviator/201206',
    demoKind: 'aviator',
    fallbackGradient: 'from-[#3F0B16] via-[#7A1023] to-[#1B070C]',
    accentHex: '#F43F5E',
    motif: 'plane',
  },
  {
    id: 'chicken-road-2',
    title: 'Chicken Road 2',
    category: 'originals',
    tab: 'originals',
    provider: 'InOut · Demo',
    isFictionalDemo: false,
    image: '/src/assets/images/game_chicken_road_1797409080127.jpg',
    artVariant: 'chicken-road',
    description:
      'Guide a daring arcade runner lane by lane across a neon highway, boosting your virtual stage multiplier with every safe step.',
    route: '/demo/chicken-road-2',
    demoKind: 'crash',
    fallbackGradient: 'from-[#1E293B] via-[#312E81] to-[#1E1B4B]',
    accentHex: '#FBBF24',
    motif: 'chicken',
  },
  {
    id: 'dream-catcher',
    title: 'Dream Catcher',
    category: 'originals',
    tab: 'originals',
    provider: 'Evolution · Demo',
    isFictionalDemo: false,
    image: '/src/assets/images/game_dream_catcher_1797409081532.jpg',
    artVariant: 'dream-catcher',
    description:
      'Spin a vibrant studio prize wheel lined with numbered multiplier segments in a simulated virtual game-show showcase.',
    route: '/demo/dream-catcher',
    demoKind: 'wheel',
    fallbackGradient: 'from-[#2D1B09] via-[#5A360D] to-[#1A1006]',
    accentHex: '#F59E0B',
    motif: 'wheel',
  },
  {
    id: 'poker-lobby',
    title: 'Poker Lobby',
    category: 'originals',
    tab: 'originals',
    provider: 'Ezugi · Demo',
    isFictionalDemo: false,
    image: '/src/assets/images/game_poker_lobby_1797409082244.jpg',
    artVariant: 'poker-lobby',
    description:
      'Step into a dimly lit emerald felt card room and deal simulated five-card poker hands with instant hand-rank evaluation.',
    route: '/demo/poker-lobby',
    demoKind: 'cards',
    fallbackGradient: 'from-[#0D3B26] via-[#174D35] to-[#0A2418]',
    accentHex: '#4B9D6B',
    motif: 'cards',
  },
  {
    id: 'mines',
    title: 'Mines',
    category: 'originals',
    tab: 'originals',
    provider: 'Wazir Demo Studio',
    isFictionalDemo: true,
    image: '/src/assets/images/game_mines_cover_1797416734346.jpg',
    artVariant: 'mines',
    description:
      'Uncover glowing emerald gems across a 5×5 tactical grid while dodging hidden crimson mines in virtual demo mode.',
    route: '/demo/mines',
    demoKind: 'mines',
    fallbackGradient: 'from-[#0B2E23] via-[#134E3A] to-[#091813]',
    accentHex: '#34D399',
    motif: 'gem',
  },
  {
    id: 'plinko',
    title: 'Plinko',
    category: 'originals',
    tab: 'originals',
    provider: 'Wazir Demo Studio',
    isFictionalDemo: true,
    image: '/src/assets/images/game_plinko_cover_1797416738237.jpg',
    artVariant: 'plinko',
    description:
      'Drop luminous balls down a neon peg pyramid and watch them bounce into high-multiplier demo slots at the base.',
    route: '/demo/plinko',
    demoKind: 'plinko',
    fallbackGradient: 'from-[#0F172A] via-[#1E3A8A] to-[#090E1C]',
    accentHex: '#38BDF8',
    motif: 'dice',
  },
  {
    id: 'dice',
    title: 'Dice',
    category: 'originals',
    tab: 'originals',
    provider: 'Wazir Demo Studio',
    isFictionalDemo: true,
    artVariant: 'dice',
    description:
      'Dial in your virtual roll threshold from 2 to 98 and test classic over/under probability rolls with instant multiplier math.',
    route: '/demo/dice',
    demoKind: 'dice',
    fallbackGradient: 'from-[#3B0A1A] via-[#6B122B] to-[#1A060C]',
    accentHex: '#FB7185',
    motif: 'dice',
  },
  {
    id: 'limbo',
    title: 'Limbo',
    category: 'originals',
    tab: 'originals',
    provider: 'Wazir Demo Studio',
    isFictionalDemo: true,
    artVariant: 'limbo',
    description:
      'Pick a target virtual multiplier and fire the plasma surge meter to see if the simulated round rockets past your goal.',
    route: '/demo/limbo',
    demoKind: 'crash',
    fallbackGradient: 'from-[#1E1038] via-[#4C1D95] to-[#110822]',
    accentHex: '#A78BFA',
    motif: 'rocket',
  },

  // =========================================================================
  // 2. SCRATCH CARD (8 games)
  // =========================================================================
  {
    id: 'lucky-scratch',
    title: 'Lucky Scratch',
    category: 'scratch-card',
    tab: 'scratch-card',
    provider: 'Wazir Demo Studio',
    isFictionalDemo: true,
    image: '/src/assets/images/game_lucky_scratch_cover_1797416735614.jpg',
    artVariant: 'lucky-scratch',
    description:
      'Peel away gleaming gold foil tiles to match three sparkling emerald four-leaf clovers in this instant virtual scratch card.',
    route: '/demo/lucky-scratch',
    demoKind: 'scratch',
    fallbackGradient: 'from-[#064E3B] via-[#047857] to-[#022C22]',
    accentHex: '#34D399',
    motif: 'ticket',
  },
  {
    id: 'golden-scratch',
    title: 'Golden Scratch',
    category: 'scratch-card',
    tab: 'scratch-card',
    provider: 'GoldMint Demo',
    isFictionalDemo: true,
    image: '/src/assets/images/game_golden_scratch_cover_1797493429149.jpg',
    artVariant: 'golden-scratch',
    description:
      'Scratch embossed bullion gold panels to uncover stacked gold bars and bonus virtual credit multipliers.',
    route: '/demo/golden-scratch',
    demoKind: 'scratch',
    fallbackGradient: 'from-[#451A03] via-[#92400E] to-[#1F0C02]',
    accentHex: '#FBBF24',
    motif: 'ticket',
  },
  {
    id: 'mega-scratch',
    title: 'Mega Scratch',
    category: 'scratch-card',
    tab: 'scratch-card',
    provider: 'VaultPlay Demo',
    isFictionalDemo: true,
    image: '/src/assets/images/game_mega_scratch_cover_1797493430810.jpg',
    artVariant: 'mega-scratch',
    description:
      'Crack open a royal violet and crimson jackpot foil ticket featuring instant triple-symbol virtual reveals.',
    route: '/demo/mega-scratch',
    demoKind: 'scratch',
    fallbackGradient: 'from-[#3B0764] via-[#7E22CE] to-[#1C0430]',
    accentHex: '#E879F9',
    motif: 'ticket',
  },
  {
    id: 'diamond-scratch',
    title: 'Diamond Scratch',
    category: 'scratch-card',
    tab: 'scratch-card',
    provider: 'CrystalGrid Demo',
    isFictionalDemo: true,
    image: '/src/assets/images/game_diamond_scratch_cover_1797493431760.jpg',
    artVariant: 'diamond-scratch',
    description:
      'Shatter metallic ice-silver foil panels to uncover faceted blue diamonds and shimmering virtual rewards.',
    route: '/demo/diamond-scratch',
    demoKind: 'scratch',
    fallbackGradient: 'from-[#0F294A] via-[#1D4ED8] to-[#091529]',
    accentHex: '#60A5FA',
    motif: 'gem',
  },
  {
    id: 'fortune-scratch',
    title: 'Fortune Scratch',
    category: 'scratch-card',
    tab: 'scratch-card',
    provider: 'RedLantern Demo',
    isFictionalDemo: true,
    artVariant: 'fortune-scratch',
    description:
      'Reveal auspicious crimson-and-gold medallions hidden beneath lacquered fortune seals in demo mode.',
    route: '/demo/fortune-scratch',
    demoKind: 'scratch',
    fallbackGradient: 'from-[#4C0519] via-[#9F1239] to-[#23030B]',
    accentHex: '#FB7185',
    motif: 'ticket',
  },
  {
    id: 'lucky-coins',
    title: 'Lucky Coins',
    category: 'scratch-card',
    tab: 'scratch-card',
    provider: 'CloverCraft Demo',
    isFictionalDemo: true,
    artVariant: 'lucky-coins',
    description:
      'Swipe across gleaming coin emblems and golden horseshoes to reveal matching virtual payout tiers.',
    route: '/demo/lucky-coins',
    demoKind: 'scratch',
    fallbackGradient: 'from-[#14532D] via-[#15803D] to-[#072613]',
    accentHex: '#4ADE80',
    motif: 'ticket',
  },
  {
    id: 'treasure-scratch',
    title: 'Treasure Scratch',
    category: 'scratch-card',
    tab: 'scratch-card',
    provider: 'CorsairLab Demo',
    isFictionalDemo: true,
    artVariant: 'treasure-scratch',
    description:
      'Unlock a sunken brass chest packed with rubies, compasses, and gold doubloons across nine scratch panels.',
    route: '/demo/treasure-scratch',
    demoKind: 'scratch',
    fallbackGradient: 'from-[#3D1D0A] via-[#78350F] to-[#1A0C04]',
    accentHex: '#F59E0B',
    motif: 'gem',
  },
  {
    id: 'super-scratch',
    title: 'Super Scratch',
    category: 'scratch-card',
    tab: 'scratch-card',
    provider: 'NovaArcade Demo',
    isFictionalDemo: true,
    artVariant: 'super-scratch',
    description:
      'High-voltage chrome scratch ticket bursting with electric bolts, starbursts, and rapid virtual symbol matches.',
    route: '/demo/super-scratch',
    demoKind: 'scratch',
    fallbackGradient: 'from-[#172554] via-[#1E40AF] to-[#0C132E]',
    accentHex: '#38BDF8',
    motif: 'ticket',
  },

  // =========================================================================
  // 3. LOTTERY (8 games)
  // =========================================================================
  {
    id: 'mega-ball-live',
    title: 'Mega Ball Live',
    category: 'lottery',
    tab: 'lottery',
    provider: 'Evolution · Demo',
    isFictionalDemo: false,
    image: '/src/assets/images/game_mega_ball_cover_1797416737891.jpg',
    artVariant: 'mega-ball',
    description:
      'Simulated luxury studio ball draw featuring glowing numbered spheres and an exciting final bonus multiplier ball.',
    route: '/demo/mega-ball-live',
    demoKind: 'lottery',
    fallbackGradient: 'from-[#312E81] via-[#4F46E5] to-[#1E1B4B]',
    accentHex: '#818CF8',
    motif: 'wheel',
  },
  {
    id: 'keno-express',
    title: 'Keno Express',
    category: 'lottery',
    tab: 'lottery',
    provider: 'Wazir Demo Studio',
    isFictionalDemo: true,
    image: '/src/assets/images/game_keno_express_cover_1797493432282.jpg',
    artVariant: 'keno-express',
    description:
      'Rapid-fire glowing cyan digital Keno board where you pick up to 5 lucky numbers for an instant virtual draw.',
    route: '/demo/keno-express',
    demoKind: 'lottery',
    fallbackGradient: 'from-[#0D3B3E] via-[#0F766E] to-[#042325]',
    accentHex: '#2DD4BF',
    motif: 'ticket',
  },
  {
    id: 'lucky-6-draw',
    title: 'Lucky 6 Draw',
    category: 'lottery',
    tab: 'lottery',
    provider: 'DrawPulse Demo',
    isFictionalDemo: true,
    image: '/src/assets/images/game_lucky_six_draw_cover_1797493431159.jpg',
    artVariant: 'lucky-6-draw',
    description:
      'Classic six-sphere color-coded lottery tumbler drawing glossy numbered balls in quick demonstration rounds.',
    route: '/demo/lucky-6-draw',
    demoKind: 'lottery',
    fallbackGradient: 'from-[#064E3B] via-[#166534] to-[#04241A]',
    accentHex: '#4ADE80',
    motif: 'dice',
  },
  {
    id: 'royal-bingo-hall',
    title: 'Royal Bingo Hall',
    category: 'lottery',
    tab: 'lottery',
    provider: 'CrownRooms Demo',
    isFictionalDemo: true,
    artVariant: 'royal-bingo',
    description:
      'Regal crimson-and-gold bingo hall with a spinning brass tumbler and bright numbered balls.',
    route: '/demo/royal-bingo-hall',
    demoKind: 'lottery',
    fallbackGradient: 'from-[#4C0519] via-[#881337] to-[#24030D]',
    accentHex: '#FDA4AF',
    motif: 'ticket',
  },
  {
    id: 'golden-keno',
    title: 'Golden Keno',
    category: 'lottery',
    tab: 'lottery',
    provider: 'GoldMint Demo',
    isFictionalDemo: true,
    artVariant: 'golden-keno',
    description:
      'Warm gold-framed Keno matrix lighting up matched demo squares with crisp amber glow trails.',
    route: '/demo/golden-keno',
    demoKind: 'lottery',
    fallbackGradient: 'from-[#422006] via-[#854D0E] to-[#1F0E03]',
    accentHex: '#FACC15',
    motif: 'ticket',
  },
  {
    id: 'bingo-fortune',
    title: 'Bingo Fortune',
    category: 'lottery',
    tab: 'lottery',
    provider: 'CloverCraft Demo',
    isFictionalDemo: true,
    artVariant: 'bingo-fortune',
    description:
      'Vibrant emerald bingo board with glowing diagonal patterns and rapid virtual ball draws.',
    route: '/demo/bingo-fortune',
    demoKind: 'lottery',
    fallbackGradient: 'from-[#052E16] via-[#15803D] to-[#031A0D]',
    accentHex: '#34D399',
    motif: 'ticket',
  },
  {
    id: 'lucky-number',
    title: 'Lucky Number',
    category: 'lottery',
    tab: 'lottery',
    provider: 'PrismDraw Demo',
    isFictionalDemo: true,
    artVariant: 'lucky-number',
    description:
      'Select your favorite lucky digits on a luminous violet-and-gold crystal dial for instant simulated draws.',
    route: '/demo/lucky-number',
    demoKind: 'lottery',
    fallbackGradient: 'from-[#4A044E] via-[#86198F] to-[#240226]',
    accentHex: '#E879F9',
    motif: 'dice',
  },
  {
    id: 'mega-draw',
    title: 'Mega Draw',
    category: 'lottery',
    tab: 'lottery',
    provider: 'ArenaBall Demo',
    isFictionalDemo: true,
    artVariant: 'mega-draw',
    description:
      'Big-stage lottery dome exploding with colorful glossy spheres and simulated jackpot number reveals.',
    route: '/demo/mega-draw',
    demoKind: 'lottery',
    fallbackGradient: 'from-[#1E3A8A] via-[#2563EB] to-[#0D1A42]',
    accentHex: '#60A5FA',
    motif: 'wheel',
  },

  // =========================================================================
  // 4. CRASH GAMES (8 games)
  // =========================================================================
  {
    id: 'crash-aviator',
    title: 'Aviator',
    category: 'crash-games',
    tab: 'crash-games',
    provider: 'Spribe · Demo',
    isFictionalDemo: false,
    image: '/src/assets/images/game_aviator_1797409077678.jpg',
    artVariant: 'aviator',
    description:
      'Launch directly into the full interactive Aviator game interface with live Canvas flight, dual panels, and Auto Play.',
    route: '/casino/aviator/201206',
    demoKind: 'aviator',
    fallbackGradient: 'from-[#3F0B16] via-[#7A1023] to-[#1B070C]',
    accentHex: '#F43F5E',
    motif: 'plane',
  },
  {
    id: 'jetx-orbit',
    title: 'JetX Orbit',
    category: 'crash-games',
    tab: 'crash-games',
    provider: 'SmartSoft · Demo',
    isFictionalDemo: false,
    image: '/src/assets/images/game_jetx_orbit_cover_1797416738106.jpg',
    artVariant: 'jetx-orbit',
    description:
      'Supersonic blue-plasma jet hurtling into low orbit—eject with your virtual multiplier before engine cutoff.',
    route: '/demo/jetx-orbit',
    demoKind: 'crash',
    fallbackGradient: 'from-[#082F49] via-[#0369A1] to-[#041726]',
    accentHex: '#38BDF8',
    motif: 'rocket',
  },
  {
    id: 'astro-ascent',
    title: 'Astro Ascent',
    category: 'crash-games',
    tab: 'crash-games',
    provider: 'NebulaPlay Demo',
    isFictionalDemo: true,
    image: '/src/assets/images/game_astro_ascent_cover_1797493433836.jpg',
    artVariant: 'astro-ascent',
    description:
      'Ride a sleek violet-gold starship upward through a deep purple cosmos as the simulated altitude multiplier climbs.',
    route: '/demo/astro-ascent',
    demoKind: 'crash',
    fallbackGradient: 'from-[#2E1065] via-[#6D28D9] to-[#140730]',
    accentHex: '#C084FC',
    motif: 'rocket',
  },
  {
    id: 'chicken-crash',
    title: 'Chicken Road 2',
    category: 'crash-games',
    tab: 'crash-games',
    provider: 'InOut · Demo',
    isFictionalDemo: false,
    image: '/src/assets/images/game_chicken_road_1797409080127.jpg',
    artVariant: 'chicken-road',
    description:
      'Fast-paced arcade road crossing where each step multiplies your simulated score—collect before traffic hits.',
    route: '/demo/chicken-road-2',
    demoKind: 'crash',
    fallbackGradient: 'from-[#1E293B] via-[#312E81] to-[#1E1B4B]',
    accentHex: '#FBBF24',
    motif: 'chicken',
  },
  {
    id: 'spaceman',
    title: 'Spaceman',
    category: 'crash-games',
    tab: 'crash-games',
    provider: 'Pragmatic · Demo',
    isFictionalDemo: false,
    image: '/src/assets/images/game_spaceman_cover_1797416741991.jpg',
    artVariant: 'spaceman',
    description:
      'Follow a fearless cartoon astronaut soaring past planets and nebulae in this lively space crash demo.',
    route: '/demo/spaceman',
    demoKind: 'crash',
    fallbackGradient: 'from-[#1E1B4B] via-[#5B21B6] to-[#0F0D29]',
    accentHex: '#E879F9',
    motif: 'rocket',
  },
  {
    id: 'rocket-x',
    title: 'Rocket X',
    category: 'crash-games',
    tab: 'crash-games',
    provider: 'IgnitionLab Demo',
    isFictionalDemo: true,
    artVariant: 'rocket-x',
    description:
      'Twin crimson-orange boosters roar off the launch grid—lock in your virtual telemetry before stage separation.',
    route: '/demo/rocket-x',
    demoKind: 'crash',
    fallbackGradient: 'from-[#431407] via-[#C2410C] to-[#210903]',
    accentHex: '#FB923C',
    motif: 'rocket',
  },
  {
    id: 'skyward',
    title: 'Skyward',
    category: 'crash-games',
    tab: 'crash-games',
    provider: 'AeroDemo Studio',
    isFictionalDemo: true,
    artVariant: 'skyward',
    description:
      'Glide above twilight clouds on emerald thermal updrafts as the flight multiplier climbs higher every second.',
    route: '/demo/skyward',
    demoKind: 'crash',
    fallbackGradient: 'from-[#064E3B] via-[#0D9488] to-[#04241E]',
    accentHex: '#2DD4BF',
    motif: 'plane',
  },
  {
    id: 'crash-x',
    title: 'Crash X',
    category: 'crash-games',
    tab: 'crash-games',
    provider: 'TurboDemo Studio',
    isFictionalDemo: true,
    artVariant: 'crash-x',
    description:
      'High-contrast cyber-red multiplier radar with razor-sharp supersonic velocity curves in simulated demo mode.',
    route: '/demo/crash-x',
    demoKind: 'crash',
    fallbackGradient: 'from-[#450A0A] via-[#991B1B] to-[#1C0404]',
    accentHex: '#F87171',
    motif: 'rocket',
  },
];

export const INDIAN_CARD_GAMES: IndianCardGame[] = [
  {
    id: 'teen-patti-one-day',
    title: 'TEEN PATTI ONE DAY',
    provider: 'Ezugi Live',
    categoryLabel: 'LIVE CARD',
    image: '/src/assets/images/indian_cards_table_1797409080768.jpg',
    backdropStyle: 'emerald-royal',
  },
  {
    id: 'roulette',
    title: 'ROULETTE',
    provider: 'Evolution Studio',
    categoryLabel: 'LIVE TABLE',
    image: '/src/assets/images/game_dream_catcher_1797409081532.jpg',
    backdropStyle: 'roulette-crimson',
  },
  {
    id: 'andar-bahar',
    title: 'ANDAR BAHAR',
    provider: 'Super Spade',
    categoryLabel: 'INDIAN CLASSIC',
    image: '/src/assets/images/game_poker_lobby_1797409082244.jpg',
    backdropStyle: 'andar-gold',
  },
  {
    id: 'dragon-tiger',
    title: 'DRAGON TIGER',
    provider: 'Evolution Studio',
    categoryLabel: 'FAST TABLE',
    backdropStyle: 'dragon-ruby',
  },
  {
    id: 'lucky-7',
    title: 'LUCKY 7 LIVE',
    provider: 'Mac88 Gaming',
    categoryLabel: 'CARD STUDIO',
    backdropStyle: 'lucky-sapphire',
  },
  {
    id: '32-cards',
    title: '32 CARDS A/B',
    provider: 'Aura Studios',
    categoryLabel: 'INDIAN CLASSIC',
    backdropStyle: 'cards-jade',
  },
];
