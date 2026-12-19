// Central E-E-A-T (Experience, Expertise, Authoritativeness, Trust) data + JSON-LD builders.
// One source of truth for the site's Organization, WebSite and editorial-author identity,
// so structured data stays consistent across every page.

export const SITE_URL = 'https://thesmartersiptv.com';

// Real, verifiable brand profiles (official browser-extension listings) — used for sameAs.
export const SAME_AS: string[] = [
  'https://chromewebstore.google.com/detail/smarters-iptv-web-player/abgjeecgdimjgimljendbajiepppdjlk',
  'https://addons.mozilla.org/addon/smarters-iptv-web-player/',
  'https://microsoftedge.microsoft.com/addons/detail/smarters-iptv-web-player-/cppncpjdopgkhnbdbccjipfmelaififg',
];

export const SUPPORTED_LANGUAGES = [
  'en', 'fr', 'de', 'es', 'it', 'nl', 'pt', 'pt-br', 'pl', 'ar', 'ko',
];

// Authoritative Organization node. Referenced everywhere by @id.
export const ORGANIZATION = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'The Smarters IPTV',
  alternateName: 'IPTV Smarters Pro',
  url: `${SITE_URL}/`,
  logo: {
    '@type': 'ImageObject',
    '@id': `${SITE_URL}/#logo`,
    url: `${SITE_URL}/assets/images/brand/logo.png`,
    contentUrl: `${SITE_URL}/assets/images/brand/logo.png`,
    caption: 'The Smarters IPTV',
  },
  image: { '@id': `${SITE_URL}/#logo` },
  description:
    'The Smarters IPTV provides premium IPTV subscriptions and maintains an in-depth library of IPTV Smarters Pro setup, activation and troubleshooting guides across 11 languages.',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+1-804-280-4332',
    contactType: 'customer support',
    contactOption: 'TollFree',
    availableLanguage: SUPPORTED_LANGUAGES,
    url: `${SITE_URL}/contact/`,
  },
  sameAs: SAME_AS,
};

// Authoritative WebSite node.
export const WEBSITE = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: 'The Smarters IPTV',
  alternateName: 'IPTV Smarters Pro',
  url: `${SITE_URL}/`,
  publisher: { '@id': `${SITE_URL}/#organization` },
  inLanguage: 'en',
};

// Named author identity — a real person on the team, for stronger E-E-A-T.
export const AUTHOR_NAME = 'Terrance Pavlovic';
export const AUTHOR_ID = `${SITE_URL}/#terrance-pavlovic`;
export const AUTHOR_URL = `${SITE_URL}/about/`;
export const AUTHOR_JOB_TITLE = 'IPTV Specialist';
// Honest, role-based bio. Update with specific, verifiable credentials when available.
export const AUTHOR_BIO =
  'Terrance Pavlovic is an IPTV specialist at The Smarters IPTV. He sets up and tests IPTV Smarters Pro on real devices — Firestick, Android, iPhone, Samsung and LG Smart TVs, and desktop — before each guide is published.';
// Add a photo URL here once available (e.g. '/assets/images/team/terrance-pavlovic.jpg').
export const AUTHOR_IMAGE: string | undefined = undefined;

export const AUTHOR = {
  '@type': 'Person',
  '@id': AUTHOR_ID,
  name: AUTHOR_NAME,
  url: AUTHOR_URL,
  jobTitle: AUTHOR_JOB_TITLE,
  description: AUTHOR_BIO,
  worksFor: { '@id': `${SITE_URL}/#organization` },
  ...(AUTHOR_IMAGE
    ? { image: `${SITE_URL}${AUTHOR_IMAGE}` }
    : {}),
  knowsAbout: [
    'IPTV',
    'IPTV Smarters Pro',
    'Xtream Codes',
    'M3U playlists',
    'EPG',
    'IPTV troubleshooting',
  ],
};

// The site-wide graph (Organization + WebSite) for the root layout.
export function buildSiteGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [ORGANIZATION, WEBSITE],
  };
}

export interface GuideGraphInput {
  slug: string;
  lang: string; // 'en', 'fr', ...
  title: string;
  description: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
}

// A clean, self-contained Article graph for a guide page, with author + publisher + dates.
export function buildGuideGraph(input: GuideGraphInput) {
  const { slug, lang, title, description } = input;
  const isEn = lang === 'en';
  const pagePath = isEn ? `/guides/${slug}/` : `/${lang}/guides/${slug}/`;
  const guidesPath = isEn ? '/guides/' : `/${lang}/guides/`;
  const homePath = isEn ? '/' : `/${lang}/`;
  const pageUrl = `${SITE_URL}${pagePath}`;
  const image =
    input.image || `${SITE_URL}/assets/images/guides/${slug}.svg`;
  const datePublished = input.datePublished || '2026-07-23T08:00:00+00:00';
  const dateModified = input.dateModified || datePublished;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      ORGANIZATION,
      WEBSITE,
      AUTHOR,
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        inLanguage: lang,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        primaryImageOfPage: { '@type': 'ImageObject', url: image },
        datePublished,
        dateModified,
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      },
      {
        '@type': 'Article',
        '@id': `${pageUrl}#article`,
        headline: title,
        description,
        image,
        inLanguage: lang,
        url: pageUrl,
        datePublished,
        dateModified,
        author: { '@id': AUTHOR_ID },
        publisher: { '@id': `${SITE_URL}/#organization` },
        isPartOf: { '@id': `${pageUrl}#webpage` },
        mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}${homePath}` },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}${guidesPath}` },
          { '@type': 'ListItem', position: 3, name: title, item: pageUrl },
        ],
      },
    ],
  };
}
