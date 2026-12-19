import React from 'react';
import type { Metadata, Viewport } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { LOCALES } from '@/data/locales';
import { getGuideBySlug, GUIDES } from '@/data/guides';
import { getOriginalMain, getGuideDates } from '@/lib/getPageContent';
import { buildGuideGraph } from '@/lib/eeat';
import GuideByline from '@/components/guides/GuideByline';

export const viewport: Viewport = {
  themeColor: '#0a0a0c',
};

interface PageProps {
  params: {
    lang: string;
    slug: string;
  };
}

export async function generateStaticParams() {
  const params: Array<{ lang: string; slug: string }> = [];
  const nonEnglishLangs = Object.keys(LOCALES).filter((l) => l !== 'en');

  for (const lang of nonEnglishLangs) {
    for (const guide of GUIDES) {
      params.push({ lang, slug: guide.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const guide = getGuideBySlug(params.slug);
  const localizedTitle =
    guide?.translations?.[params.lang]?.title || guide?.title || 'Guide';
  const localizedDesc =
    guide?.translations?.[params.lang]?.desc ||
    guide?.desc ||
    'Complete tutorial and setup instructions for IPTV Smarters Pro.';
  const title = `${localizedTitle} | IPTV Smarters Pro`;
  const canonicalUrl = `https://thesmartersiptv.com/${params.lang}/guides/${params.slug}/`;

  return {
    title,
    description: localizedDesc,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description: localizedDesc,
      url: canonicalUrl,
      type: 'article',
      images: ['/og-image.jpg'],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: localizedDesc,
      images: ['/og-image.jpg'],
    },
  };
}

export default function LocalizedGuidePage({ params }: PageProps) {
  const guide = getGuideBySlug(params.slug);
  const localizedTitle =
    guide?.translations?.[params.lang]?.title || guide?.title || params.slug;
  const localizedDesc =
    guide?.translations?.[params.lang]?.desc || guide?.desc || '';
  const mainHtml = getOriginalMain(`${params.lang}/guides/${params.slug}/index.html`);
  const dates = getGuideDates(`${params.lang}/guides/${params.slug}/index.html`);

  const jsonLd = buildGuideGraph({
    slug: params.slug,
    lang: params.lang,
    title: localizedTitle,
    description: localizedDesc,
    datePublished: dates.datePublished,
    dateModified: dates.dateModified,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header currentLang={params.lang} guideSlug={params.slug} />
      <main className="flex-1" dir={params.lang === "ar" ? "rtl" : "ltr"} dangerouslySetInnerHTML={{ __html: mainHtml }} />
      <GuideByline
        lang={params.lang}
        datePublished={dates.datePublished}
        dateModified={dates.dateModified}
        readTime={guide?.readTime}
      />
      <Footer currentLang={params.lang} />
    </>
  );
}
