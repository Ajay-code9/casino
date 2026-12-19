import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getEffectiveSearchTerm,
  filterMatches,
  groupMatchesBySport,
  filterFeaturedGames,
  getCarouselWindow,
  formatHeaderDateTime,
  toggleBetSlipSelection,
  removeBetSlipSelection,
  toggleExpandedId,
  buildMatchDetailMarkets,
  toggleFantasyPlayerSelection,
  evaluateFantasySquad,
} from './platformLogic';
import { DEMO_MATCHES } from '../data/matches';
import { UPCOMING_EVENTS } from '../data/upcomingEvents';
import { FEATURED_GAMES } from '../data/games';
import { POPULAR_GAMES } from '../data/popularGames';
import { FAQ_ITEMS, FOOTER_QUICK_LINKS } from '../data/siteConfig';
import { FANTASY_MATCHES, RACECARD_MEETINGS, SPORT_PAGE_META } from '../data/sportPagesData';

test('getEffectiveSearchTerm requires at least 3 non-whitespace characters', () => {
  assert.equal(getEffectiveSearchTerm(''), '');
  assert.equal(getEffectiveSearchTerm('  in  '), '');
  assert.equal(getEffectiveSearchTerm('Ind'), 'ind');
  assert.equal(getEffectiveSearchTerm('  Cricket  '), 'cricket');
});

test('filterMatches filters by sport, liveOnly, virtualOnly, and search term', () => {
  const cricketMatches = filterMatches(DEMO_MATCHES, {
    activeSport: 'cricket',
    searchQuery: '',
    liveOnly: false,
    virtualOnly: false,
  });
  assert.ok(cricketMatches.length > 0);
  assert.ok(cricketMatches.every((m) => m.sportId === 'cricket'));

  const virtualOnly = filterMatches(DEMO_MATCHES, {
    activeSport: 'home',
    searchQuery: '',
    liveOnly: false,
    virtualOnly: true,
  });
  assert.ok(virtualOnly.length > 0);
  assert.ok(virtualOnly.every((m) => m.isVirtual));

  const searchInd = filterMatches(DEMO_MATCHES, {
    activeSport: 'home',
    searchQuery: 'Ind',
    liveOnly: false,
    virtualOnly: false,
  });
  assert.ok(searchInd.some((m) => m.teamA.includes('India') || m.competition.includes('Indian')));
});

test('groupMatchesBySport groups matches while keeping sport groups intact', () => {
  const groups = groupMatchesBySport(DEMO_MATCHES);
  assert.ok(groups.length >= 3);
  assert.equal(groups[0].sportId, 'cricket');
  assert.equal(groups[1].sportId, 'football');
});

test('filterFeaturedGames returns tab items normally and deduplicated matches on search', () => {
  const originals = filterFeaturedGames(FEATURED_GAMES, 'originals', '');
  assert.ok(originals.length >= 4);
  assert.equal(originals[0].title, 'Aviator');
  assert.equal(originals[1].title, 'Chicken Road 2');
  assert.equal(originals[2].title, 'Dream Catcher');
  assert.equal(originals[3].title, 'Poker Lobby');

  const aviatorSearch = filterFeaturedGames(FEATURED_GAMES, 'lottery', 'avi');
  assert.equal(aviatorSearch.length, 1);
  assert.equal(aviatorSearch[0].title, 'Aviator');
});

test('getCarouselWindow wraps smoothly for positive and negative offsets', () => {
  const items = ['A', 'B', 'C', 'D', 'E'];
  assert.deepEqual(getCarouselWindow(items, 0, 3), ['A', 'B', 'C']);
  assert.deepEqual(getCarouselWindow(items, 3, 3), ['D', 'E', 'A']);
  assert.deepEqual(getCarouselWindow(items, -1, 3), ['E', 'A', 'B']);
});

test('formatHeaderDateTime returns zero-padded date and 24-hour time strings', () => {
  const sample = new Date(2026, 11, 5, 9, 4, 7);
  const formatted = formatHeaderDateTime(sample);
  assert.equal(formatted.dateStr, '05 Dec 2026');
  assert.equal(formatted.timeStr, '09:04:07');
});

test('all four game categories have at least 8 games with distinct artwork per title', () => {
  const categories = ['originals', 'scratch-card', 'lottery', 'crash-games'] as const;
  for (const cat of categories) {
    const items = FEATURED_GAMES.filter((g) => g.category === cat);
    assert.ok(items.length >= 8, `Expected >= 8 games in ${cat}, got ${items.length}`);
  }

  // Ensure no two different game titles share the same raster image or SVG artVariant
  const imageByTitle = new Map<string, string>();
  const variantByTitle = new Map<string, string>();
  for (const game of FEATURED_GAMES) {
    assert.ok(game.title.length > 0 && game.provider.length > 0 && game.description.length > 0 && game.route.length > 0);
    if (game.image) {
      for (const [otherTitle, otherImg] of imageByTitle.entries()) {
        if (otherTitle !== game.title) {
          assert.notEqual(otherImg, game.image, `Duplicate image shared by ${otherTitle} and ${game.title}`);
        }
      }
      imageByTitle.set(game.title, game.image);
    }
    for (const [otherTitle, otherVariant] of variantByTitle.entries()) {
      if (otherTitle !== game.title) {
        assert.notEqual(otherVariant, game.artVariant, `Duplicate artVariant shared by ${otherTitle} and ${game.title}`);
      }
    }
    variantByTitle.set(game.title, game.artVariant);
  }
});

test('Bet Slip selection toggle and removal manage multiple selections accurately', () => {
  const selA = {
    key: 'upc-crk-1-1-back',
    matchLabel: 'Hyderabad Sunrisers XI v Gujarat Titans XI',
    outcomeLabel: '1' as const,
    side: 'Back' as const,
    price: '1.86',
    source: 'Upcoming' as const,
  };
  const selB = {
    key: 'upc-ftb-1-X-lay',
    matchLabel: 'Liverpool Reds Demo v Barcelona Blaugrana Demo',
    outcomeLabel: 'X' as const,
    side: 'Lay' as const,
    price: '3.65',
    source: 'Upcoming' as const,
  };

  let slip = toggleBetSlipSelection([], selA);
  assert.equal(slip.length, 1);
  slip = toggleBetSlipSelection(slip, selB);
  assert.equal(slip.length, 2);

  // Clicking selA again toggles it off
  slip = toggleBetSlipSelection(slip, selA);
  assert.equal(slip.length, 1);
  assert.equal(slip[0].key, selB.key);

  // Remove remaining item
  slip = removeBetSlipSelection(slip, selB.key);
  assert.equal(slip.length, 0);
});

test('Upcoming Events support Live and Virtual filtering and sport grouping', () => {
  const liveUpcoming = filterMatches(UPCOMING_EVENTS, {
    activeSport: 'home',
    searchQuery: '',
    liveOnly: true,
    virtualOnly: false,
  });
  assert.ok(liveUpcoming.length > 0 && liveUpcoming.every((m) => m.isLive));

  const virtualUpcoming = filterMatches(UPCOMING_EVENTS, {
    activeSport: 'home',
    searchQuery: '',
    liveOnly: false,
    virtualOnly: true,
  });
  assert.ok(virtualUpcoming.length > 0 && virtualUpcoming.every((m) => m.isVirtual));

  const groups = groupMatchesBySport(UPCOMING_EVENTS);
  assert.equal(groups[0].sportId, 'cricket');
  assert.ok(groups.length >= 3);
});

test('Popular Games contains all 10 required titles with unique artwork and valid FAQs/Footer links', () => {
  const requiredTitles = [
    'Speed Roulette',
    'Namaste Roulette',
    'Prestige Auto Roulette',
    "Casino Hold'em",
    'Bet on Teen Patti',
    'Diamond Roulette',
    'Speed Auto Roulette',
    'Ruleta Del Sol',
    'Teen Patti 3 Card',
    'One Day Teen Patti',
  ];
  assert.equal(POPULAR_GAMES.length, 10);
  for (const title of requiredTitles) {
    assert.ok(
      POPULAR_GAMES.some((g) => g.title === title),
      `Missing required Popular Game: ${title}`
    );
  }

  const seenImages = new Set<string>();
  const seenVariants = new Set<string>();
  for (const g of POPULAR_GAMES) {
    if (g.image) {
      assert.equal(seenImages.has(g.image), false, `Duplicate image in Popular Games: ${g.image}`);
      seenImages.add(g.image);
    }
    assert.equal(seenVariants.has(g.artVariant), false, `Duplicate variant in Popular Games: ${g.artVariant}`);
    seenVariants.add(g.artVariant);
  }

  assert.equal(FAQ_ITEMS.length, 7);
  assert.equal(FOOTER_QUICK_LINKS.length, 10);

  // Independent FAQ multi-open toggling
  let expanded = toggleExpandedId([], FAQ_ITEMS[0].id);
  expanded = toggleExpandedId(expanded, FAQ_ITEMS[2].id);
  assert.deepEqual(expanded, [FAQ_ITEMS[0].id, FAQ_ITEMS[2].id]);
  expanded = toggleExpandedId(expanded, FAQ_ITEMS[0].id);
  assert.deepEqual(expanded, [FAQ_ITEMS[2].id]);
});

test('buildMatchDetailMarkets creates sport-tailored extra markets for Cricket, Football, and Tennis', () => {
  const cricketMatch = DEMO_MATCHES.find((m) => m.sportId === 'cricket')!;
  const cricketGroups = buildMatchDetailMarkets(cricketMatch);
  assert.equal(cricketGroups.length, 3);
  assert.equal(cricketGroups[0].title, 'Match Odds');
  assert.ok(cricketGroups.some((g) => g.title.includes('Bookmaker')));
  assert.ok(cricketGroups.some((g) => g.title.includes('Fancy')));

  const footballMatch = DEMO_MATCHES.find((m) => m.sportId === 'football')!;
  const footballGroups = buildMatchDetailMarkets(footballMatch);
  assert.ok(footballGroups.some((g) => g.title.includes('Over / Under 2.5')));
  assert.ok(footballGroups.some((g) => g.title.includes('Both Teams To Score')));

  const tennisMatch = DEMO_MATCHES.find((m) => m.sportId === 'tennis')!;
  const tennisGroups = buildMatchDetailMarkets(tennisMatch);
  assert.ok(tennisGroups.some((g) => g.title.includes('Next Set')));
});

test('Fantasy 11 squad builder enforces 11-player cap, 100-credit budget, and Captain/VC readiness', () => {
  const players = FANTASY_MATCHES[0].players;
  const cheapest11 = [...players].sort((a, b) => a.credits - b.credits).slice(0, 11);
  let selected: string[] = [];

  for (const p of cheapest11) {
    const res = toggleFantasyPlayerSelection(selected, p, players);
    assert.equal(res.error, null);
    selected = res.nextIds;
  }
  assert.equal(selected.length, 11);

  // Attempting to add a 12th player must return an error
  const twelfth = players.find((p) => !selected.includes(p.id))!;
  const overCap = toggleFantasyPlayerSelection(selected, twelfth, players);
  assert.ok(overCap.error !== null);
  assert.equal(overCap.nextIds.length, 11);

  // Readiness requires distinct Captain and Vice-Captain from selected squad
  const notReady = evaluateFantasySquad(selected, players, selected[0], null);
  assert.equal(notReady.isReady, false);

  const ready = evaluateFantasySquad(selected, players, selected[0], selected[1]);
  assert.equal(ready.isReady, true);
  assert.ok(ready.creditsUsed <= 100);
});

test('All 12 sport pages and Horse/Greyhound racecards are populated with sample data', () => {
  const expectedSports = [
    'cricket',
    'football',
    'tennis',
    'sportsbook',
    'fantasy11',
    'kabaddi',
    'politics',
    'horse',
    'greyhound',
    'basketball',
    'baseball',
    'table-tennis',
  ] as const;

  for (const s of expectedSports) {
    assert.ok(SPORT_PAGE_META[s], `Missing SPORT_PAGE_META for ${s}`);
  }

  const horseMeetings = RACECARD_MEETINGS.filter((m) => m.sportId === 'horse');
  const greyhoundMeetings = RACECARD_MEETINGS.filter((m) => m.sportId === 'greyhound');
  assert.ok(horseMeetings.length >= 2);
  assert.ok(greyhoundMeetings.length >= 2);
});


