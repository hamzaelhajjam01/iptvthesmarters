import React from 'react';
import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { LOCALES } from '@/data/locales';
import { getOriginalMain, getOriginalJsonLd } from '@/lib/getPageContent';
import { buildHreflangAlternates, getOriginalMeta, OG_LOCALE_MAP } from '@/lib/seo';

interface PageProps {
  params: {
    lang: string;
  };
}

export async function generateStaticParams() {
  return Object.keys(LOCALES)
    .filter((lang) => lang !== 'en')
    .map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const currentLocale = LOCALES[params.lang] || LOCALES.en;
  const originalMeta = getOriginalMeta(`${params.lang}/channels/index.html`);
  const title = originalMeta.title || `IPTV Smarters Pro Channels (${currentLocale.name})`;
  const description =
    originalMeta.description ||
    `IPTV Smarters Pro channels information in ${currentLocale.name}.`;
  const canonicalUrl = `https://thesmartersiptv.com/${params.lang}/channels/`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: buildHreflangAlternates('channels/'),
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
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-image.jpg'],
    },
  };
}

export default function LocalizedChannelsPage({ params }: PageProps) {
  const mainHtml = getOriginalMain(`${params.lang}/channels/index.html`);
  const originalJsonLd = getOriginalJsonLd(`${params.lang}/channels/index.html`);
  return (
    <>
      {originalJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(originalJsonLd) }}
        />
      )}
      <Header currentLang={params.lang} />
      <main className="flex-1" dangerouslySetInnerHTML={{ __html: mainHtml }} />
      <Footer currentLang={params.lang} />
    </>
  );
}
