import React from 'react';
import type { Metadata, Viewport } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getOriginalMain, getOriginalJsonLd } from '@/lib/getPageContent';
import { getOriginalMeta } from '@/lib/seo';

export const viewport: Viewport = {
  themeColor: '#0a0a0c',
};

const SUBPAGES = [
  '4k-streaming-providers',
  'live-tv-vod-providers',
  'smart-tv-providers',
  'sports-iptv-providers',
  'xtream-codes-providers',
];

interface PageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return SUBPAGES.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const formattedTitle = params.slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
  const originalMeta = getOriginalMeta(`iptv-services/${params.slug}/index.html`);
  const title = originalMeta.title || `${formattedTitle} | IPTV Smarters Pro`;
  const description =
    originalMeta.description ||
    `Explore ${formattedTitle} for IPTV Smarters Pro with 4K UHD streaming, anti-freeze servers, and instant Xtream Codes activation.`;
  const canonicalUrl = `https://thesmartersiptv.com/iptv-services/${params.slug}/`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      images: ['/og-image.jpg'],
    },
  };
}

export default function IptvServicesSubpage({ params }: PageProps) {
  const mainHtml = getOriginalMain(`iptv-services/${params.slug}/index.html`);
  const originalJsonLd = getOriginalJsonLd(`iptv-services/${params.slug}/index.html`);
  return (
    <>
      {originalJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(originalJsonLd) }}
        />
      )}
      <Header currentLang="en" />
      <main className="flex-1" dangerouslySetInnerHTML={{ __html: mainHtml }} />
      <Footer currentLang="en" />
    </>
  );
}
