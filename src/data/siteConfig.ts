/**
 * Configurable platform links, SEO copy, FAQ entries, and internal footer documentation.
 * External social & Android download URLs are read from Vite environment variables
 * when configured; otherwise they remain unconfigured placeholders so no fake URLs are invented.
 */

const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};

export const SITE_LINKS = {
  telegramUrl: env.VITE_TELEGRAM_URL?.trim() || null,
  whatsappUrl: env.VITE_WHATSAPP_URL?.trim() || null,
  supportUrl: env.VITE_SUPPORT_URL?.trim() || null,
  androidAppUrl: env.VITE_ANDROID_APP_URL?.trim() || null,
} as const;

export interface SeoSectionBlock {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export const SEO_ACCORDION_TITLE = 'Best Online Betting Site in India | wazirwin';

export const SEO_CONTENT_BLOCKS: SeoSectionBlock[] = [
  {
    heading: 'WazirWin Online Sports & Interactive Gaming Platform Overview',
    paragraphs: [
      'WazirWin brings together a dense, dark-themed sports schedule interface and a curated catalogue of live-style table games, card rooms, crash titles, and instant-play arcade demos within a single desktop and mobile-responsive hub.',
      'This frontend showcase demonstrates how sports fixtures, dual-column odds boards, virtual game sandboxes, and quick-access navigation panels can operate smoothly side by side without sacrificing speed or clarity.',
    ],
  },
  {
    heading: 'Sports Coverage & Interactive Event Boards',
    paragraphs: [
      'Explore structured fixtures across Cricket, Football, Tennis, Kabaddi, Basketball, Baseball, Table Tennis, Horse, and Greyhound schedules. Both the In Play board and the Upcoming Events table organize sample markets across 1, X, and 2 outcome columns with quick +Live and +Virtual filters.',
      'Selecting any sample odds cell highlights the entry and adds it straight to the sticky Bet Slip sidebar so visitors can review selections, remove items individually, and inspect total slip counts in real time.',
    ],
  },
  {
    heading: 'Table Games, Card Rooms & Studio Originals',
    paragraphs: [
      'Beyond the sportsbook showcase, the homepage provides dedicated discovery carousels and grids across Originals, Scratch Cards, Lottery draws, Crash Games, Indian Card Games, and Popular Games.',
    ],
    bullets: [
      'Crash & Arcade Originals: Aviator interactive flight simulation, Mines, Plinko, Dice, Limbo, and JetX Orbit.',
      'Classic Roulette & VIP Auto Tables: Speed Roulette, Namaste Roulette, Prestige Auto Roulette, Diamond Roulette, and Ruleta Del Sol.',
      'Indian Card Classics & Poker: Bet on Teen Patti, Teen Patti 3 Card, One Day Teen Patti, Andar Bahar, and Casino Hold’em.',
      'Instant Scratch & Number Draws: Lucky Scratch, Golden Scratch, Mega Ball Live, and Keno Express.',
    ],
  },
  {
    heading: 'Platform Interface Features & Mobile Accessibility',
    paragraphs: [
      'Designed around a compact dark charcoal palette (#222222 / #303030) paired with emerald accents (#4B9868 / #55B985), the interface maintains crisp tabular typography for odds and multipliers while keeping navigation consistent across desktop, tablet, and mobile screens.',
      'Note: This interface is a visual frontend demonstration prototype using fictional sample schedules, simulated virtual credits, and placeholder link targets. No real-money wagering, financial deposits, or withdrawals are processed here.',
    ],
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-jackpot-slots',
    question: 'What are jackpot slots, and does the platform offer them?',
    answer:
      'Jackpot slots are digital reel games where a portion of each simulated round contributes to a fixed or progressive prize tier. In this WazirWin frontend showcase, visitors can browse the Slots category shortcut along with Originals, Scratch Cards, Lottery, and Popular Games using virtual demo experiences only—no real-money wagering is active.',
  },
  {
    id: 'faq-live-broadcasting',
    question: 'Does the platform offer sports live broadcasting?',
    answer:
      'Live sports match boards display real-time style score summaries, overs, set progress, and interactive +Live and +Virtual schedule filters for Cricket, Football, Tennis, and Kabaddi. Video broadcast feeds are not streamed in this demonstration prototype; all event schedules and odds tables use sample demonstration data.',
  },
  {
    id: 'faq-customer-support',
    question: 'How can users contact customer support?',
    answer:
      'Users can reach configured support channels through the floating left-hand Support, Telegram, and WhatsApp shortcuts as well as the Connect with us footer section. Production deployments configure official Telegram, WhatsApp, and help-desk URLs via environment settings.',
  },
  {
    id: 'faq-access-account',
    question: 'How do users access their account?',
    answer:
      'Account controls sit in the top navigation bar alongside language selection and the virtual balance display. On smaller mobile screens, quick navigation and the Bet Slip panel open via dedicated header drawer toggles for one-handed access.',
  },
  {
    id: 'faq-available-games',
    question: 'What games are available on the platform?',
    answer:
      'The homepage features four tabbed game categories—Originals (including Aviator, Mines, Plinko, Dice, and Limbo), Scratch Card, Lottery, and Crash Games—alongside Indian Card Games and Popular Games such as Speed Roulette, Namaste Roulette, Casino Hold’em, and Teen Patti variants.',
  },
  {
    id: 'faq-rules-regulations',
    question: 'Where can users find the rules and regulations?',
    answer:
      'Rules & Regulations, Privacy Policy, AML Policy, Exclusion Policy, and Terms & Conditions are accessible directly from the Quick Links section in the footer. Selecting any policy link opens the corresponding informational guide in place.',
  },
  {
    id: 'faq-responsible-gaming',
    question: 'How does responsible gaming work?',
    answer:
      'Responsible gaming frameworks emphasize age verification (18+), clear spending and session limits, cooling-off periods, and self-exclusion tools so entertainment stays controlled. This web application operates strictly as a virtual frontend prototype with no real-money transactions.',
  },
];

export interface FooterDocItem {
  id: string;
  label: string;
  column: 1 | 2 | 3;
  action: 'scroll-faqs' | 'scroll-connect' | 'modal';
  title?: string;
  summary?: string;
  sections?: Array<{ heading: string; body: string }>;
}

export const FOOTER_QUICK_LINKS: FooterDocItem[] = [
  // Column 1: QUICK LINKS
  {
    id: 'link-faqs',
    label: 'FAQs',
    column: 1,
    action: 'scroll-faqs',
  },
  {
    id: 'link-contact',
    label: 'Contact Us',
    column: 1,
    action: 'scroll-connect',
  },
  {
    id: 'link-rules',
    label: 'Rules & Regulations',
    column: 1,
    action: 'modal',
    title: 'Rules & Regulations',
    summary: 'General guidelines for navigating the WazirWin interface prototype and sample event boards.',
    sections: [
      {
        heading: '1. Demonstration Scope',
        body: 'All match schedules, sample 1/X/2 odds tables, and interactive game previews operate exclusively with fictional data and virtual credits for UI demonstration purposes.',
      },
      {
        heading: '2. Sample Market Settlement',
        body: 'Selections added to the Bet Slip panel illustrate slip management only. No live market execution, real-money stakes, or payouts occur on this prototype.',
      },
      {
        heading: '3. Interactive Game Previews',
        body: 'Opening any featured or popular game launches a browser-based simulation demonstrating game mechanics, round history, and responsive controls.',
      },
    ],
  },
  {
    id: 'link-trustworthy',
    label: 'Trustworthy',
    column: 1,
    action: 'modal',
    title: 'Trust & Platform Transparency',
    summary: 'How WazirWin communicates security practices, fair UI labeling, and prototype transparency.',
    sections: [
      {
        heading: 'Transparent Sample Labeling',
        body: 'Simulated schedules, virtual balances, and interactive mini-games are clearly marked as demonstration data so visitors never confuse prototype interfaces with real-money services.',
      },
      {
        heading: 'Verified Badges Only',
        body: 'Third-party regulatory or testing seals are only activated when officially authorized by the respective issuing authority. Otherwise, neutral informational labels are presented.',
      },
    ],
  },

  // Column 2
  {
    id: 'link-about',
    label: 'About Us',
    column: 2,
    action: 'modal',
    title: 'About WazirWin Showcase',
    summary: 'A unified dark-mode sports schedule and interactive gaming lobby built for speed and clarity.',
    sections: [
      {
        heading: 'Our Design Philosophy',
        body: 'WazirWin pairs a compact three-column sportsbook interface with richly illustrated table games, Indian card classics, and crash originals so users can browse fixtures and games effortlessly.',
      },
      {
        heading: 'Responsive Experience',
        body: 'Every carousel, odds table, accordion, and navigation drawer is engineered to adapt cleanly across wide desktop displays, tablets, and mobile phones.',
      },
    ],
  },
  {
    id: 'link-privacy',
    label: 'Privacy Policy',
    column: 2,
    action: 'modal',
    title: 'Privacy Policy',
    summary: 'Overview of client-side session behavior in this frontend prototype.',
    sections: [
      {
        heading: 'Local Browser State Only',
        body: 'Interactive filters, Bet Slip selections, and virtual game rounds stay strictly in your browser session memory. No personal financial credentials or payment details are collected or transmitted.',
      },
      {
        heading: 'External Links',
        body: 'Configured community or app download links are opened intentionally only when destination URLs are provided by the site operator.',
      },
    ],
  },
  {
    id: 'link-aml',
    label: 'AML Policy',
    column: 2,
    action: 'modal',
    title: 'Anti-Money Laundering (AML) Information',
    summary: 'General informational outline of standard compliance practices for licensed gaming operators.',
    sections: [
      {
        heading: 'Compliance Standards Overview',
        body: 'Licensed gaming platforms apply Know Your Customer (KYC) identity verification, transaction monitoring, and source-of-funds reviews to prevent misuse of financial channels.',
      },
      {
        heading: 'No Financial Processing Here',
        body: 'Because this application is a non-transactional frontend showcase, deposits, withdrawals, and monetary transfers are completely disabled.',
      },
    ],
  },

  // Column 3
  {
    id: 'link-responsible',
    label: 'Responsible Gambling',
    column: 3,
    action: 'modal',
    title: 'Responsible Gambling Guide',
    summary: 'Best practices for keeping gaming and sports entertainment safe, balanced, and age-appropriate.',
    sections: [
      {
        heading: '18+ Only & Play Within Limits',
        body: 'Real-money gaming platforms are strictly restricted to adults meeting legal age requirements in their jurisdiction. Setting strict time and budget boundaries helps keep play recreational.',
      },
      {
        heading: 'Support Resources',
        body: 'Independent support organizations provide confidential advice, self-assessment tools, and counseling for anyone seeking assistance with gaming habits.',
      },
    ],
  },
  {
    id: 'link-exclusion',
    label: 'Exclusion Policy',
    column: 3,
    action: 'modal',
    title: 'Self-Exclusion Policy',
    summary: 'Information on cooling-off periods and voluntary account exclusion mechanisms.',
    sections: [
      {
        heading: 'Voluntary Cooling-Off & Exclusion',
        body: 'Standard self-exclusion programs allow users to temporarily pause or permanently restrict account access for defined periods ranging from 24 hours to several months.',
      },
      {
        heading: 'Operator Configuration',
        body: 'When deployed in a production environment, self-exclusion requests are processed through verified account support channels.',
      },
    ],
  },
  {
    id: 'link-terms',
    label: 'Terms & Conditions',
    column: 3,
    action: 'modal',
    title: 'Terms & Conditions',
    summary: 'Usage terms for exploring this WazirWin frontend UI prototype.',
    sections: [
      {
        heading: '1. Prototype Purpose',
        body: 'This website is provided solely as a visual and interactive frontend prototype demonstrating layout, navigation, and simulated game UI components.',
      },
      {
        heading: '2. Sample Information Accuracy',
        body: 'Team pairings, match times, odds figures, and virtual credit counters are fictional demonstration entries and do not represent live market offers.',
      },
    ],
  },
];
