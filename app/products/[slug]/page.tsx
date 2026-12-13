import React from 'react';
import { Metadata } from 'next';
import fs from 'node:fs';
import path from 'node:path';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getOriginalMain, getOriginalJsonLd } from '@/lib/getPageContent';
import { getOriginalMeta } from '@/lib/seo';

interface PageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const productsDir = path.join(process.cwd(), 'Iptv The smarters Pro', 'products');
  if (!fs.existsSync(productsDir)) return [];
  const entries = fs.readdirSync(productsDir, { withFileTypes: true });
  return entries
    .filter(e => e.isDirectory())
    .map(e => ({ slug: e.name }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const formattedTitle = params.slug
    .split('-')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
  const originalMeta = getOriginalMeta(`products/${params.slug}/index.html`);
  const title = originalMeta.title || `${formattedTitle} | IPTV Smarters Pro`;
  const description =
    originalMeta.description ||
    `Complete technical overview, hardware specifications, and setup instructions for ${formattedTitle}.`;
  const canonicalUrl = `https://thesmartersiptv.com/products/${params.slug}/`;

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

export default function ProductDetailPage({ params }: PageProps) {
  const mainHtml = getOriginalMain(`products/${params.slug}/index.html`);
  const originalJsonLd = getOriginalJsonLd(`products/${params.slug}/index.html`);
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
