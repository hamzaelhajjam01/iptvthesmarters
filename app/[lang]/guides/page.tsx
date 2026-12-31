import React from 'react';
import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { LOCALES } from '@/data/locales';
import { GUIDES } from '@/data/guides';
import { getOriginalMain } from '@/lib/getPageContent';
import { buildHreflangAlternates, getOriginalMeta, OG_LOCALE_MAP } from '@/lib/seo';

interface PageProps {
  params: {
    lang: string;
  };
}

export async function generateStaticParams() {
  return Object.keys(LOCALES)
    .filter(lang => lang !== 'en')
    .map(lang => ({ lang }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const currentLocale = LOCALES[params.lang] || LOCALES.en;
  const originalMeta = getOriginalMeta(`${params.lang}/guides/index.html`);
  const title =
    originalMeta.title ||
    `IPTV Smarters Pro Setup Guides (${currentLocale.name}) — Firestick, Smart TV, Android & iOS`;
  const description =
    originalMeta.description ||
    'Step-by-step installation guides for IPTV Smarters Pro on Amazon Firestick, Samsung & LG Smart TV, Android, Windows, Mac, iOS, and Apple TV.';
  const canonicalUrl = `https://thesmartersiptv.com/${params.lang}/guides/`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: buildHreflangAlternates('guides/'),
    },
    openGraph: {
      type: 'website',
      locale: OG_LOCALE_MAP[params.lang] || 'en_US',
      url: canonicalUrl,
      siteName: 'IPTV Smarters Pro',
      title,
      description,
      images: ['/og-image.jpg'],
    },
  };
}

export default function LocalizedGuidesPage({ params }: PageProps) {
  const currentLocale = LOCALES[params.lang] || LOCALES.en;
  const mainHtml = getOriginalMain(`${params.lang}/guides/index.html`);
  const canonicalUrl = `https://thesmartersiptv.com/${params.lang}/guides/`;
  const guidesJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: `IPTV Smarters Pro Setup Guides (${currentLocale.name})`,
        description:
          'Step-by-step installation guides for IPTV Smarters Pro on Amazon Firestick, Samsung & LG Smart TV, Android, Windows, Mac, iOS, and Apple TV.',
        inLanguage: params.lang,
        isPartOf: { '@id': 'https://thesmartersiptv.com/#website' },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `https://thesmartersiptv.com/${params.lang}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Guides',
            item: canonicalUrl,
          },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${canonicalUrl}#guides`,
        name: `IPTV Smarters Pro Guides (${currentLocale.name})`,
        numberOfItems: GUIDES.length,
        itemListElement: GUIDES.map((g, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: g.translations?.[params.lang]?.title || g.title,
          url: `https://thesmartersiptv.com/${params.lang}/guides/${g.slug}/`,
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(guidesJsonLd) }}
      />
      <Header currentLang={params.lang} />
      <main className="flex-1" dangerouslySetInnerHTML={{ __html: mainHtml }} />
      <Footer currentLang={params.lang} />
    </>
  );
}
