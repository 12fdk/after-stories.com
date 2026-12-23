# after-stories.com

The Astro landing site for the After Stories app. Copy and positioning: `docs/positioning.md`.
**What we say, word for word, and the facts: `docs/marketing-guidelines.md`** (the sentence that
says what the app is, the line that leads, the price line; #81). The home hero carries them.

**Every copy or layout change follows `docs/messaging.md` (StoryBrand).** Read it before you
touch a page, run the `mcpmarket-me:storybrand-messaging` skill over the pages you changed, and put
the score (before → after, at least 9/10) in the PR. The site must not drift from the brand script.

Colours mirror the app's locked palette (`../after-stories/docs/design-system.md`).

## Commands

```
pnpm dev      # local dev server
pnpm build    # static build into dist/
pnpm test     # every test (Vitest): run before a PR and before merging
```

Tests live next to the code as `*.test.ts`. Keep logic out of `.astro` files, in `src/lib/`, so it
can be tested without a browser.

## Pages

- `src/pages/index.astro`: the home page.
- `src/pages/[event].astro`: one page per event type, filled from `src/data/events.ts`.
- `src/pages/privacy.astro` and `src/pages/terms.astro`: **the app's legal pages** (12fdk/after-stories#337).
  One privacy policy for the app AFTER and this website, and the app's terms of use, each Danish
  then English. The text is HTML in `src/data/privacy.ts` and `src/data/terms.ts`, rendered by
  `src/components/LegalDocument.astro`; `src/lib/legal.test.ts` checks its shape.
  - **The app, App Store Connect (app 6815212070's Privacy Policy URL) and after.12f.dk's 301s
    point at `/privacy/` and `/terms/`. Never move or rename them.**
  - They're legal text, not marketing: the StoryBrand pass doesn't apply to them.
  - The app part of the policy must stay true of the app as built. When the app changes what
    it collects, the change lands here (see the header of `privacy.ts` for the triggers).
  - `TERMS_VERSION` in `terms.ts` and the app's `Terms.version` move together: a change people
    must accept again bumps both, and the app then asks everyone once more.

## App screenshots

`public/app/<locale>/` holds the app's real screens in each language. The iPhone's (`*-phone.webp`)
come from the App Store screenshots. The browser's (`*-browser.webp`) are shot from the web app in
the app repo (`after-stories/web/screenshots/`, its README) and brought in with
`python3 tools/browser-screens.py`, which crops and sizes them and fails if their shape no longer
matches the component. `src/lib/screens.test.ts` requires every one in every locale.

The home hero shows a 3D iPhone going through the app's screens: a looping video rendered with
the `render-phone` skill (Blender) and cropped by `tools/hero-video.sh` into
`public/app/<locale>/hero-3d.mp4` + `.webp` (its first frame). The MP4 is H.264 with the alpha
stacked under the picture, put back together by WebGL (`src/lib/heroVideo.ts`), because no
transparent video format plays in every browser. Only `en` has one so far; the others keep
`summary-phone.webp`.

## Download links and analytics (live since 2026-10-18, #59)

After Stories is on the App Store (app id **6815212070**). The direct CTA is Apple's official
"Download on the App Store" badge (`public/badges/app-store-<locale>.svg`), rendered by
`AppStoreCta` in the header, the hero, after the plan and the closer (the closer adds a QR code
for desktop visitors). Every link comes from `src/lib/appstore.ts`:

- **App Store campaign links:** provider token `pt=127521693` and one `ct=site-<placement>` per
  place on the page, so App Store Connect › App Analytics › Campaigns shows which button brings
  downloads. Don't hand-write an App Store link anywhere else.
- **Umami** (`umami.robert-jensen.dk`, script in `Base.astro`) counts each click as the event
  `app-store-click` with `placement` and `locale`. Nothing about the visitor goes along. Umami has
  a goal for each click event: "App Store click" and "Web app click". The script has
  `data-domains="after-stories.com"`, so `pnpm dev`/`preview` on localhost counts nothing
  (`src/lib/analytics.test.ts`).
- **Smart App Banner:** `<meta name="apple-itunes-app">` in `Base.astro`.
- **"Open app" (#75; the second, equal CTA since 2026-11-09):** the web app's button
  (`WebAppCta`, linking `WEB_APP_URL` in `src/lib/appstore.ts`) stands beside every App Store
  badge (`AppStoreCta` renders the pair, the badge first), has its own home page section
  (`sections/Browser.astro`), and a text link in the footer. Umami event `web-app-click` with its
  placement (messaging rules 5 and 11).

The pre-launch waitlist form is gone; the backend still holds its sign-ups (12fdk/after-stories#271).
`/privacy/` describes the closed waitlist, the click event and the App Store link, in its website
part (`src/data/privacy.ts`). Change it (and its date) whenever the download links, the site's
hosting or analytics change. Fonts are self-hosted in `public/fonts/`: don't add third-party font
or script hosts without updating the policy.

## Search and AI visibility (#30)

Every page gets its search and share metadata from `src/layouts/Base.astro`; keep it there.

- **Titles 30–60 characters, descriptions 110–160, unique per page.** `src/lib/seo.test.ts` fails
  the build otherwise. The home page's live in `src/data/home.ts`, the event pages' in `events.ts`.
- **JSON-LD** is one `@graph` per page from `src/lib/seo.ts`: Organization (12f ApS), WebSite,
  MobileApplication, the WebPage (+ FAQPage when the page has questions) and a BreadcrumbList.
  The app node links the App Store (`downloadUrl`, `installUrl`, `sameAs`) and a free `Offer`
  (the pages say one price line and nothing else, under the home hero's badge: messaging rule 9). No rating until a
  real one exists (rule 3); add `sameAs` for any social profiles.
- **Share images** (`/og/<slug>.png`, 1200×630) are rendered at build time from each page's
  headline by `src/pages/og/[card].png.ts`. The fonts in `src/assets/og/` are static instances of
  Anybody for that renderer only; `display-widths.json` is their glyph widths, used to fit the
  headline. Regenerate both with fontTools if the site's font changes.
- **`/llms.txt` and `/llms-full.txt`** are built from the same data as the pages
  (`src/lib/llms.ts`), so a new page or question shows up there by itself.
  **`/ai.txt`** (`src/lib/ai.ts`) points AI crawlers at those two files. `public/robots.txt` names it.
- **Sitemap `lastmod`** and `dateModified` are each page's last commit (`src/lib/lastmod.ts`). A
  new kind of page needs its source files added to `pageSources`. The deploy needs
  `fetch-depth: 0` for this.
- **`public/robots.txt`** allows everything and names the AI crawlers. The site sits behind
  Cloudflare: if its "block AI bots" setting is ever turned on, it overrides this file.
