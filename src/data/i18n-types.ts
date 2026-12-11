// The shape of one locale's copy (src/data/copy/<locale>.ts). Every reader-facing string on the
// home page and the event pages lives here, so a missing translation falls back to English
// (src/lib/i18n.ts › localise) instead of blanking a page. Slugs, icons, hero images, poll vote
// counts and the legal pages are structural and are shared, not translated.

import type * as Lucide from "lucide-static";

/** A Lucide icon, by its export name (lucide.dev/icons). Structural — never translated. */
export type IconName = Exclude<keyof typeof Lucide, "default">;

export interface EventCopy {
  /** The tile name, e.g. "Weekend away". */
  name: string;
  /** The search title (30–60 chars, with the brand). */
  title: string;
  /** The meta description (110–160 chars, localized keywords). */
  description: string;
  /** The hero headline, one string per line. */
  headline: string[];
  lede: string;
  fineprint: string;
  /** The hero photo's alt text, localized. */
  heroAlt: string;
  todayTitle: string;
  problem: string;
  today: string[];
  todayOne: string;
  todayText: string;
  howTitle: string;
  empathy: string;
  beats: { when: string; name: string; text: string }[];
  occasionsTitle: string;
  occasions: string[];
  privacyTitle: string;
  /** Custom privacy facts; only office-events override the default. Omit to use the default. */
  privacy?: { title: string; text: string }[];
  /** May hold more questions than English: the extra ones come after and stay (#110). */
  faq: { q: string; a: string }[];
  closer: string;
  success: string;
  stakes: string;
}

export interface HomeCopy {
  title: string;
  description: string;
  faq: { q: string; a: string }[];
  /**
   * The hero says what the app is (docs/marketing-guidelines.md §2), word for word: `prelude` is
   * the short sentence, `h1` the line that leads (one sentence per entry), `lede` the full
   * sentence, `fineprint` the price line and the platform.
   */
  hero: { prelude: string; h1: string[]; lede: string; fineprint: string };
  pain: { title: string; intro: string };
  how: {
    title: string;
    intro: string;
    beats: { when: string; name: string; text: string }[];
  };
  /**
   * After Stories in the browser (app.after-stories.com), for someone without an iPhone: they can
   * start the event there too (app repo #757/#761). `points` are three things they get, `note` what
   * the iPhone app adds. Its call to action is the web app's button (docs/messaging.md, rule 5).
   * `alt` describes the screenshot of the web app beside it.
   */
  browser: { title: string; text: string; points: string[]; note: string; alt: string };
  ends: { title: string; text: string };
  useCases: string;
  promise: string;
  goodToKnow: string;
  /** The two "group chat where the plan dies" mock threads (labels + messages). */
  chats?: { label: string; meta: string; messages: { who: string; text: string }[] }[];
  closer: { title: string; story: string; stakes: string };
}

/** The fixed interface strings, localized per locale (header, footer, closer, event page labels). */
export interface UiCopy {
  navHowItWorks: string;
  /** The header's other jump links on the home page. */
  navOccasions: string;
  navPrivacy: string;
  navFaq: string;
  /** The name of the header's menu button, read by screen readers; the button shows an icon. */
  navMenu: string;
  /** The quiet link to the web app (app.after-stories.com) in the header and the footer. */
  navOpenApp: string;
  /** The small top line on the "Open app" button, like the badge's "Download on the". */
  webAppEyebrow: string;
  /** Under the live poll: how to use it. */
  votePrompt: string;
  /** Captions of the home page's figures: 06:00 and 50. */
  figureMorning: string;
  figurePeople: string;
  /** The App Store badge's accessible name, in Apple's official localized badge wording
   * ("Download on the App Store"). The direct CTA: header, hero, after the plan, closer. */
  appStoreBadge: string;
  footerTagline: string;
  footerHome: string;
  footerPrivacy: string;
  footerTerms: string;
  planning: string;
  /** The word after the headcount in the mock card: "people" / "personnes" / … */
  peopleWord: string;
  /** The "With After Stories" label (brand stays in every language). */
  withApp: string;
  votePrefix: string;
  decided: string;
  planningSomethingElse: string;
  goodToKnow: string;
  /** The closer's line above the App Store badge. */
  closerCta: string;
  /** Next to the closer's QR code, on desktop only: scan it with an iPhone to get the app. */
  qrCaption: string;
}

export interface Copy {
  home: HomeCopy;
  ui: UiCopy;
  /** The default privacy facts (4) that every event page shows unless it overrides them.
   * Optional so a locale that omits them falls back to English (src/lib/i18n.ts). */
  privacy?: { title: string; text: string }[];
  events: Record<string, EventCopy>;
}
