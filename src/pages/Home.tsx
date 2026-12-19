import React, { useEffect, useMemo, useState } from 'react';
import { X, Info } from 'lucide-react';
import { AnnouncementBar } from '../components/AnnouncementBar';
import { MainHeader } from '../components/MainHeader';
import { SportsNavigation } from '../components/SportsNavigation';
import { SportsSidebar } from '../components/SportsSidebar';
import { SocialRail } from '../components/SocialRail';
import { HeroBanner } from '../components/HeroBanner';
import { GameCategoryTiles } from '../components/GameCategoryTiles';
import { PromotionBanner } from '../components/PromotionBanner';
import { QuickAccessCards } from '../components/QuickAccessCards';
import { GameCarousel } from '../components/GameCarousel';
import { InPlaySection } from '../components/InPlaySection';
import { UpcomingEventsSection } from '../components/UpcomingEventsSection';
import { ProviderGrid } from '../components/ProviderGrid';
import { IndianCardGames } from '../components/IndianCardGames';
import { PopularGamesSection } from '../components/PopularGamesSection';
import { SeoContentAccordion } from '../components/SeoContentAccordion';
import { FaqAccordion } from '../components/FaqAccordion';
import { RightPanel } from '../components/RightPanel';
import { Footer } from '../components/Footer';
import { SportCenterView } from '../components/SportCenterView';
import { RacecardView } from '../components/RacecardView';
import { Fantasy11View } from '../components/Fantasy11View';
import { MatchDetailView } from '../components/MatchDetailView';
import { CenterGameRouter } from '../components/games/CenterGameRouter';
import { GameDiscoveryStrip } from '../components/games/GameDiscoveryStrip';
import type { SportId } from '../data/sports';
import { FEATURED_GAMES, type GameTabId, type FeaturedGame, type IndianCardGame } from '../data/games';
import { DEMO_MATCHES, type DemoMatch } from '../data/matches';
import { UPCOMING_EVENTS } from '../data/upcomingEvents';
import { SPORT_PAGE_META } from '../data/sportPagesData';
import { FAQ_ITEMS, type FooterDocItem } from '../data/siteConfig';
import type { GameProvider } from '../data/providers';
import {
  filterMatches,
  filterFeaturedGames,
  getEffectiveSearchTerm,
  toggleBetSlipSelection,
  removeBetSlipSelection,
  toggleExpandedId,
  type BetSlipSelection,
} from '../utils/platformLogic';

interface DemoNotice {
  title: string;
  description: string;
  configuredUrl?: string | null;
}

interface HomeProps {
  onOpenAviator?: () => void;
  initialGame?: FeaturedGame | null;
  onClearInitialGame?: () => void;
}

const DEMO_BALANCE_KEY = 'wazirwin_aviator_demo_balance_v1';

function loadInitialBalance(): number {
  if (typeof window === 'undefined') return 10000;
  try {
    const raw = window.localStorage.getItem(DEMO_BALANCE_KEY);
    if (raw) {
      const n = Number(raw);
      if (Number.isFinite(n) && n >= 0) return n;
    }
  } catch {
    // Ignore storage read restrictions
  }
  return 10000;
}

export const Home: React.FC<HomeProps> = ({
  onOpenAviator,
  initialGame = null,
  onClearInitialGame,
}) => {
  const [announcementVisible, setAnnouncementVisible] = useState(true);
  const [activeSport, setActiveSport] = useState<SportId>('home');
  const [selectedMatch, setSelectedMatch] = useState<DemoMatch | null>(null);
  const [selectedCenterGame, setSelectedCenterGame] = useState<FeaturedGame | null>(
    () => initialGame ?? null
  );
  const [demoBalance, setDemoBalance] = useState<number>(() => loadInitialBalance());
  const [searchQuery, setSearchQuery] = useState('');
  const [language, setLanguage] = useState('EN');
  const [activeGameTab, setActiveGameTab] = useState<GameTabId>('originals');

  useEffect(() => {
    if (initialGame) {
      setSelectedCenterGame(initialGame);
      setSelectedMatch(null);
      onClearInitialGame?.();
    }
  }, [initialGame, onClearInitialGame]);

  useEffect(() => {
    if (!selectedCenterGame) return;
    const snapTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };
    snapTop();
    const raf = window.requestAnimationFrame(snapTop);
    return () => window.cancelAnimationFrame(raf);
  }, [selectedCenterGame]);

  const updateBalance = (delta: number) => {
    setDemoBalance((prev) => {
      const next = Math.max(0, Number((prev + delta).toFixed(2)));
      try {
        window.localStorage.setItem(DEMO_BALANCE_KEY, next.toFixed(2));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  };

  const resetBalance = () => {
    setDemoBalance(10000);
    try {
      window.localStorage.setItem(DEMO_BALANCE_KEY, '10000.00');
    } catch {
      // Ignore storage write errors
    }
  };

  // In-Play filters
  const [liveOnly, setLiveOnly] = useState(false);
  const [virtualOnly, setVirtualOnly] = useState(false);

  // Upcoming Events independent filters
  const [upcomingLiveOnly, setUpcomingLiveOnly] = useState(false);
  const [upcomingVirtualOnly, setUpcomingVirtualOnly] = useState(false);

  // Shared multi-selection Bet Slip state across In Play & Upcoming Events
  const [betSlipSelections, setBetSlipSelections] = useState<BetSlipSelection[]>([]);

  // Independently expandable FAQs state
  const [openFaqIds, setOpenFaqIds] = useState<string[]>([]);

  // Internal Footer Document Modal state
  const [activeDocModal, setActiveDocModal] = useState<FooterDocItem | null>(null);

  const [selectedProviderId, setSelectedProviderId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSlipOpen, setMobileSlipOpen] = useState(false);
  const [demoNotice, setDemoNotice] = useState<DemoNotice | null>(null);

  const effectiveSearch = getEffectiveSearchTerm(searchQuery);

  const selectedCellKeys = useMemo(
    () => new Set(betSlipSelections.map((s) => s.key)),
    [betSlipSelections]
  );

  const filteredMatches = useMemo(
    () =>
      filterMatches(DEMO_MATCHES, {
        activeSport,
        searchQuery,
        liveOnly,
        virtualOnly,
      }),
    [activeSport, searchQuery, liveOnly, virtualOnly]
  );

  const filteredUpcomingMatches = useMemo(
    () =>
      filterMatches(UPCOMING_EVENTS, {
        activeSport,
        searchQuery,
        liveOnly: upcomingLiveOnly,
        virtualOnly: upcomingVirtualOnly,
      }),
    [activeSport, searchQuery, upcomingLiveOnly, upcomingVirtualOnly]
  );

  const tabGames = useMemo(
    () => filterFeaturedGames(FEATURED_GAMES, activeGameTab, searchQuery),
    [activeGameTab, searchQuery]
  );

  const scrollToElement = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectSport = (sportId: SportId) => {
    if (sportId === 'aviator') {
      if (onOpenAviator) {
        onOpenAviator();
        return;
      }
      setActiveSport('home');
      setSelectedMatch(null);
      setActiveGameTab('crash-games');
      scrollToElement('featured-games-section');
      return;
    }

    // Switch ONLY the center column to the selected sport view (no homepage jump/scroll)
    setActiveSport(sportId);
    setSelectedMatch(null);
    setSelectedCenterGame(null);
    setLiveOnly(false);
    setVirtualOnly(false);
    setUpcomingLiveOnly(false);
    setUpcomingVirtualOnly(false);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSelectMatch = (match: DemoMatch) => {
    setSelectedCenterGame(null);
    setSelectedMatch(match);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleResetHome = () => {
    setActiveSport('home');
    setSelectedMatch(null);
    setSelectedCenterGame(null);
    setSearchQuery('');
    setLiveOnly(false);
    setVirtualOnly(false);
    setUpcomingLiveOnly(false);
    setUpcomingVirtualOnly(false);
    setSelectedProviderId(null);
    setActiveGameTab('originals');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSelectCategoryTile = (tab: GameTabId, label: string) => {
    if (label.toLowerCase().includes('aviator') && onOpenAviator) {
      onOpenAviator();
      return;
    }
    setSelectedCenterGame(null);
    setSelectedMatch(null);
    setActiveSport('home');
    setActiveGameTab(tab);
    setTimeout(() => scrollToElement('featured-games-section'), 50);
  };

  const handleChangeGameTab = (tab: GameTabId) => {
    setActiveGameTab(tab);
  };

  const handleSelectOddsCell = (selection: BetSlipSelection) => {
    setBetSlipSelections((prev) => toggleBetSlipSelection(prev, selection));
  };

  const handleRemoveSelection = (key: string) => {
    setBetSlipSelections((prev) => removeBetSlipSelection(prev, key));
  };

  const handleSelectGame = (game: FeaturedGame) => {
    if (game.demoKind === 'aviator' && onOpenAviator) {
      onOpenAviator();
      return;
    }
    setSelectedMatch(null);
    setSelectedCenterGame(game);
  };

  const handleSelectCardGame = (cardGame: IndianCardGame) => {
    const isRoulette = cardGame.id.includes('roulette');
    const converted: FeaturedGame = {
      id: cardGame.id,
      title: cardGame.title,
      category: 'originals',
      tab: 'originals',
      provider: cardGame.provider,
      isFictionalDemo: true,
      image: cardGame.image,
      artVariant: isRoulette ? 'speed-roulette' : 'poker-lobby',
      description: `Interactive ${cardGame.title} virtual felt table with simulated card dealing and instant round evaluation.`,
      route: `/demo/${cardGame.id}`,
      demoKind: isRoulette ? 'roulette' : 'cards',
      fallbackGradient: 'from-[#0D3B26] via-[#174D35] to-[#0A2418]',
      accentHex: '#34D399',
      motif: isRoulette ? 'wheel' : 'cards',
    };
    setSelectedMatch(null);
    setSelectedCenterGame(converted);
  };

  const handleSelectProvider = (provider: GameProvider) => {
    setSelectedProviderId((prev) => (prev === provider.id ? null : provider.id));
    setDemoNotice({
      title: `${provider.name} Studio (${provider.gameCount} Demo Titles)`,
      description: `Selected ${provider.name} from the provider showcase grid.`,
    });
  };

  const handleTriggerConfigurableLink = (
    title: string,
    configuredUrl: string | null,
    fallbackNote: string
  ) => {
    if (configuredUrl) {
      setDemoNotice({
        title,
        description: `Configured destination ready: ${configuredUrl}`,
        configuredUrl,
      });
      return;
    }
    setDemoNotice({
      title: `${title} (Configurable Link)`,
      description: fallbackNote,
    });
  };

  const handleSelectFooterLink = (item: FooterDocItem) => {
    if (item.action === 'scroll-faqs') {
      const firstId = FAQ_ITEMS[0]?.id;
      if (firstId && !openFaqIds.includes(firstId)) {
        setOpenFaqIds((prev) => [...prev, firstId]);
      }
      if (activeSport !== 'home' || selectedMatch !== null || selectedCenterGame !== null) {
        setActiveSport('home');
        setSelectedMatch(null);
        setSelectedCenterGame(null);
        setTimeout(() => scrollToElement('faqs-section'), 60);
      } else {
        scrollToElement('faqs-section');
      }
      return;
    }
    if (item.action === 'scroll-connect') {
      scrollToElement('connect-with-us');
      return;
    }
    setActiveDocModal(item);
  };

  return (
    <div className="min-h-screen bg-[#222222] text-white flex flex-col">
      {/* 1. Top Announcement Bar */}
      <AnnouncementBar
        visible={announcementVisible}
        onDismiss={() => setAnnouncementVisible(false)}
      />

      {/* 2. Main Green Gradient Header */}
      <MainHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        language={language}
        onLanguageChange={setLanguage}
        demoBalance={demoBalance}
        onResetHome={handleResetHome}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        onOpenMobileSlip={() => setMobileSlipOpen(true)}
        onDemoAction={(title, description) => setDemoNotice({ title, description })}
      />

      {/* 3. Horizontal Sports Navigation */}
      <SportsNavigation
        activeSport={activeSport}
        onSelectSport={handleSelectSport}
      />

      {/* 4. Fixed Left Floating Social Rail (xl+) + Compact Mobile Launcher */}
      <SocialRail
        onSelectChannel={handleTriggerConfigurableLink}
        onOpenMiniGames={() => {
          if (activeSport !== 'home' || selectedMatch !== null) {
            setActiveSport('home');
            setSelectedMatch(null);
            setTimeout(() => scrollToElement('featured-games-section'), 60);
          } else {
            scrollToElement('featured-games-section');
          }
        }}
      />

      {/* Active Search Feedback Bar (when >= 3 characters entered) */}
      {effectiveSearch && (
        <div className="w-full bg-[#1C3D2C] border-b border-[#347C59] px-4 py-2">
          <div className="max-w-[1660px] mx-auto flex items-center justify-between gap-3 text-xs">
            <p className="text-[#D4EFE0]">
              Showing demonstration results for{' '}
              <span className="font-bold text-white">&ldquo;{searchQuery.trim()}&rdquo;</span>{' '}
              ({filteredMatches.length + filteredUpcomingMatches.length} events, {tabGames.length} games)
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-xs font-bold text-[#7AF0A8] hover:text-white cursor-pointer whitespace-nowrap"
            >
              Clear Search
            </button>
          </div>
        </div>
      )}

      {/* 5. Main Three-Column Desktop Layout (Left Sidebar + Center Content + Right Sticky Bet Slip) */}
      <div className="flex-1 w-full max-w-[1800px] mx-auto px-2.5 sm:px-4 xl:pl-[62px] xl:pr-4 min-[1760px]:px-4 pt-3 pb-8">
        <div className="wazir-main-grid">
          {/* LEFT SIDEBAR (~310px on 1800px+) */}
          <SportsSidebar
            activeSport={activeSport}
            onSelectSport={handleSelectSport}
            mobileOpen={mobileMenuOpen}
            onCloseMobile={() => setMobileMenuOpen(false)}
          />

          {/* CENTER CONTENT (~900px on 1800px+) — Switches cleanly between Home, Interactive Games, Sport Views, and Match Detail */}
          <main className="min-w-0 flex flex-col gap-3.5">
            {selectedCenterGame ? (
              <>
                <CenterGameRouter
                  key={selectedCenterGame.id}
                  game={selectedCenterGame}
                  balance={demoBalance}
                  onAdjustBalance={updateBalance}
                  onTopUpBalance={resetBalance}
                  onBackToLobby={() => {
                    setSelectedCenterGame(null);
                    window.scrollTo({ top: 0, behavior: 'auto' });
                  }}
                  onSelectGame={handleSelectGame}
                />

                <GameDiscoveryStrip
                  variant="bottom-grid"
                  currentGameId={selectedCenterGame.id}
                  onSelectGame={handleSelectGame}
                  title="More Games"
                />

                <PopularGamesSection onSelectGame={handleSelectGame} />
              </>
            ) : selectedMatch ? (
              <>
                <MatchDetailView
                  match={selectedMatch}
                  backLabel={
                    activeSport === 'home' || activeSport === 'aviator'
                      ? 'Home'
                      : SPORT_PAGE_META[activeSport].title
                  }
                  onBack={() => {
                    setSelectedMatch(null);
                    window.scrollTo({ top: 0, behavior: 'auto' });
                  }}
                  onBackHome={handleResetHome}
                  selectedCellKeys={selectedCellKeys}
                  onSelectOddsCell={handleSelectOddsCell}
                />

                <PopularGamesSection onSelectGame={handleSelectGame} />
              </>
            ) : activeSport === 'home' || activeSport === 'aviator' ? (
              <>
                {/* Section A — Hero Banner */}
                <HeroBanner onNavigateSection={scrollToElement} />

                {/* Section B — Colourful Category Banners (2 rows x 3 cols) */}
                <GameCategoryTiles onSelectCategory={handleSelectCategoryTile} />

                {/* Section C — Promotion and Bonuses */}
                <PromotionBanner
                  onClickBanner={() =>
                    setDemoNotice({
                      title: 'Promotion and Bonuses Showcase',
                      description:
                        'Visual banner placeholder for seasonal highlights. No monetary bonuses or real-money promotional claims are offered.',
                    })
                  }
                />

                {/* Section D — Quick Access Cards (Buy Crypto & Refer and Earn) */}
                <QuickAccessCards
                  onSelectCard={(title, description) => setDemoNotice({ title, description })}
                />

                {/* Section E + F — Upgraded Interactive Game Categories Carousel */}
                <GameCarousel
                  activeTab={activeGameTab}
                  games={tabGames}
                  onChangeTab={handleChangeGameTab}
                  onSelectGame={handleSelectGame}
                />

                {/* Section G — In Play Section & Dense Match Table */}
                <InPlaySection
                  matches={filteredMatches}
                  activeSport={activeSport}
                  liveOnly={liveOnly}
                  virtualOnly={virtualOnly}
                  onToggleLive={() => setLiveOnly((v) => !v)}
                  onToggleVirtual={() => setVirtualOnly((v) => !v)}
                  onResetFilters={handleResetHome}
                  selectedCellKeys={selectedCellKeys}
                  onSelectOddsCell={handleSelectOddsCell}
                  onSelectMatch={handleSelectMatch}
                />

                {/* Section G2 — Upcoming Events Section */}
                <UpcomingEventsSection
                  matches={filteredUpcomingMatches}
                  liveOnly={upcomingLiveOnly}
                  virtualOnly={upcomingVirtualOnly}
                  onToggleLive={() => setUpcomingLiveOnly((v) => !v)}
                  onToggleVirtual={() => setUpcomingVirtualOnly((v) => !v)}
                  onResetFilters={() => {
                    setUpcomingLiveOnly(false);
                    setUpcomingVirtualOnly(false);
                  }}
                  selectedCellKeys={selectedCellKeys}
                  onSelectOddsCell={handleSelectOddsCell}
                  onSelectMatch={handleSelectMatch}
                />

                {/* Section H — Game Providers (White Cards Grid) */}
                <ProviderGrid
                  selectedProviderId={selectedProviderId}
                  onSelectProvider={handleSelectProvider}
                />

                {/* Section I — Indian Card Games */}
                <IndianCardGames onSelectCardGame={handleSelectCardGame} />

                {/* Section J — Popular Games (5x2 Desktop Portrait Grid) */}
                <PopularGamesSection onSelectGame={handleSelectGame} />

                {/* Section K — Expandable SEO Content Accordion */}
                <SeoContentAccordion />

                {/* Section L — FAQs-wazirwin Independent Accordions */}
                <FaqAccordion
                  openIds={openFaqIds}
                  onToggleFaq={(id) => setOpenFaqIds((prev) => toggleExpandedId(prev, id))}
                />
              </>
            ) : activeSport === 'fantasy11' ? (
              <>
                <Fantasy11View
                  onBackHome={handleResetHome}
                  onNotify={(title, description) => setDemoNotice({ title, description })}
                />

                <PopularGamesSection onSelectGame={handleSelectGame} />
              </>
            ) : activeSport === 'horse' || activeSport === 'greyhound' ? (
              <>
                <RacecardView
                  key={activeSport}
                  sportId={activeSport}
                  onBackHome={handleResetHome}
                  selectedCellKeys={selectedCellKeys}
                  onSelectOddsCell={handleSelectOddsCell}
                />

                <PopularGamesSection onSelectGame={handleSelectGame} />
              </>
            ) : (
              <>
                <SportCenterView
                  key={activeSport}
                  sportId={activeSport}
                  inPlayMatches={filteredMatches}
                  upcomingMatches={filteredUpcomingMatches}
                  liveOnly={liveOnly}
                  virtualOnly={virtualOnly}
                  onToggleLive={() => {
                    setLiveOnly((v) => !v);
                    setUpcomingLiveOnly((v) => !v);
                  }}
                  onToggleVirtual={() => {
                    setVirtualOnly((v) => !v);
                    setUpcomingVirtualOnly((v) => !v);
                  }}
                  onResetFilters={() => {
                    setSearchQuery('');
                    setLiveOnly(false);
                    setVirtualOnly(false);
                    setUpcomingLiveOnly(false);
                    setUpcomingVirtualOnly(false);
                  }}
                  onBackHome={handleResetHome}
                  selectedCellKeys={selectedCellKeys}
                  onSelectOddsCell={handleSelectOddsCell}
                  onSelectMatch={handleSelectMatch}
                />

                <PopularGamesSection onSelectGame={handleSelectGame} />
              </>
            )}
          </main>

          {/* RIGHT SIDEBAR (~420px on 1800px+) */}
          <RightPanel
            selections={betSlipSelections}
            onRemoveSelection={handleRemoveSelection}
            onClearAllSelections={() => setBetSlipSelections([])}
            mobileOpen={mobileSlipOpen}
            onCloseMobile={() => setMobileSlipOpen(false)}
          />
        </div>
      </div>

      {/* 6. Full-Width WazirWin Footer */}
      <Footer
        onSelectFooterLink={handleSelectFooterLink}
        onTriggerConfigurableLink={handleTriggerConfigurableLink}
      />

      {/* Internal Footer Policy / Info Document Modal */}
      {activeDocModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-doc-title"
          data-testid="footer-doc-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75"
        >
          <div className="w-full max-w-lg rounded-md bg-[#2A2A2A] border border-[#454545] shadow-2xl overflow-hidden flex flex-col max-h-[82vh]">
            <div className="px-4 py-3 bg-[#1E1E1E] border-b border-[#454545] flex items-center justify-between gap-3">
              <h2 id="footer-doc-title" className="font-heading text-sm sm:text-base font-extrabold text-white">
                {activeDocModal.title ?? activeDocModal.label}
              </h2>
              <button
                type="button"
                onClick={() => setActiveDocModal(null)}
                aria-label="Close document"
                className="p-1.5 rounded text-[#B5B5B5] hover:text-white hover:bg-[#383838] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto wazir-scroll space-y-4 text-xs sm:text-[13px] text-[#C7C7C7] leading-relaxed">
              {activeDocModal.summary && (
                <p className="text-white font-medium">{activeDocModal.summary}</p>
              )}
              {activeDocModal.sections?.map((sec) => (
                <div key={sec.heading} className="pt-2 border-t border-[#3C3C3C]">
                  <h3 className="font-heading text-xs sm:text-sm font-bold text-[#55B985] mb-1">
                    {sec.heading}
                  </h3>
                  <p>{sec.body}</p>
                </div>
              ))}
            </div>

            <div className="px-4 py-2.5 bg-[#202020] border-t border-[#454545] flex justify-end">
              <button
                type="button"
                onClick={() => setActiveDocModal(null)}
                className="px-4 py-1.5 rounded bg-[#4B9868] hover:bg-[#398557] text-white text-xs font-bold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Non-blocking Toast / Demo Notice Popover for Visual-Only & Configurable Controls */}
      {demoNotice && (
        <div
          role="status"
          aria-live="polite"
          data-testid="demo-notice-toast"
          className="fixed bottom-16 sm:bottom-4 right-4 z-50 w-[340px] max-w-[calc(100vw-2rem)] rounded-lg bg-[#2B2B2B] border border-[#4B9868] shadow-2xl p-3.5"
        >
          <div className="flex items-start justify-between gap-2.5">
            <div className="flex items-start gap-2.5 min-w-0">
              <Info className="w-4 h-4 text-[#55B985] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="min-w-0">
                <p className="font-heading text-xs font-bold text-white">{demoNotice.title}</p>
                <p className="text-[11px] text-[#C7C7C7] mt-1 leading-relaxed">
                  {demoNotice.description}
                </p>
                {demoNotice.configuredUrl && (
                  <a
                    href={demoNotice.configuredUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-2 text-[11px] font-bold text-[#55B985] hover:underline"
                  >
                    Open Configured Link
                  </a>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDemoNotice(null)}
              aria-label="Close notice"
              className="p-1 rounded text-[#929292] hover:text-white hover:bg-[#3A3A3A] cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
