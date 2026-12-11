import { APP_STORE_URL } from "./appstore";

// Structured data and search snippets for every page (#30). One JSON-LD @graph per page, with
// stable @ids so search engines and AI answer engines see one entity, "After Stories", made by
// 12f ApS, behind every page. Keep it to facts that are true today (docs/messaging.md, rules 3
// and 9): the app is on the App Store and free to download (offers, for search engines only; the
// pages never mention price), and there is no rating until a real one exists.

export const SITE_URL = "https://after-stories.com";
export const SITE_NAME = "After Stories";

/** One sentence that says what After Stories is: the definition answer engines quote. */
export const DEFINITION =
  "After Stories is an iPhone app for one event with your group: a dinner, a party, a weekend away. Everyone votes on the plan, shares photos in one place, and saves them all with one tap the morning after. 48 hours after the event ends, it's deleted for everyone, so save the photos first.";

export const FEATURES = [
  "Templates: Plan together, Party, Game day (with a carpool for the kids) and Free form",
  "Polls that turn into decisions",
  "What's decided stays at the top of the event",
  "One private stream for messages and photos",
  "The morning-after summary: the most-liked photo, the line of the night, the decisions",
  "Save every photo to your phone with one tap",
  "Deleted for everyone 48 hours after the event",
  "Up to 50 people per event",
  "Photos stripped of location and camera data before upload",
  "Friends without an iPhone join from the invite link in their browser",
  "A web app at app.after-stories.com: start or join an event in the browser, on a computer or Android",
];

export const ids = {
  organization: `${SITE_URL}/#organization`,
  website: `${SITE_URL}/#website`,
  app: `${SITE_URL}/#app`,
};

/** Search results cut titles at about 60 characters and descriptions at about 160. */
export const TITLE_LENGTH = { min: 30, max: 60 };
export const DESCRIPTION_LENGTH = { min: 110, max: 160 };

export const absolute = (path: string) => new URL(path, SITE_URL).href;

export interface Crumb {
  name: string;
  path: string;
}

export interface Question {
  q: string;
  a: string;
}

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  /** The page's share image, a site path. */
  image: string;
  /** Home first, this page last. Omit on the home page. */
  breadcrumb?: Crumb[];
  faq?: Question[];
  modified?: Date;
  /** BCP-47 tag for the page's inLanguage (default "en" for the base locale). */
  inLanguage?: string;
}

type Node = Record<string, unknown>;

function siteNodes(): Node[] {
  return [
    {
      "@type": "Organization",
      "@id": ids.organization,
      name: "12f ApS",
      url: "https://12f.dk",
      email: "support@12f.dk",
      address: { "@type": "PostalAddress", addressCountry: "DK" },
    },
    {
      "@type": "WebSite",
      "@id": ids.website,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      alternateName: "After Story",
      description: DEFINITION,
      inLanguage: "en",
      publisher: { "@id": ids.organization },
    },
    {
      "@type": "MobileApplication",
      "@id": ids.app,
      name: SITE_NAME,
      // "After Story" is how some people search for the name (GSC, #110); the copy never writes it.
      alternateName: ["After Stories app", "After Story"],
      description: DEFINITION,
      url: `${SITE_URL}/`,
      image: absolute("/icon-512.png"),
      operatingSystem: "iOS",
      softwareRequirements: "iOS 26 or later",
      availableOnDevice: "iPhone",
      applicationCategory: "SocialNetworkingApplication",
      datePublished: "2026-10-18",
      downloadUrl: APP_STORE_URL,
      installUrl: APP_STORE_URL,
      sameAs: [APP_STORE_URL],
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/InStock" },
      featureList: FEATURES,
      publisher: { "@id": ids.organization },
      author: { "@id": ids.organization },
    },
  ];
}

/** The page's JSON-LD: the site's entities, the page, its breadcrumb and its questions. */
export function pageGraph(page: PageMeta): Node {
  const url = absolute(page.path);
  const webPage: Node = {
    "@type": page.faq?.length ? ["WebPage", "FAQPage"] : "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: page.inLanguage ?? "en",
    isPartOf: { "@id": ids.website },
    about: { "@id": ids.app },
    primaryImageOfPage: { "@type": "ImageObject", url: absolute(page.image), width: 1200, height: 630 },
    // The headline and the lede are the page's answer, read aloud by voice assistants.
    speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".lede"] },
  };
  if (page.modified) webPage.dateModified = page.modified.toISOString();
  if (page.faq?.length) {
    webPage.mainEntity = page.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    }));
  }

  const nodes = [...siteNodes(), webPage];
  if (page.breadcrumb?.length) {
    webPage.breadcrumb = { "@id": `${url}#breadcrumb` };
    nodes.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: page.breadcrumb.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: absolute(c.path),
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": nodes };
}

/** JSON for a <script type="application/ld+json">: "<" escaped so text can't close the tag. */
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
