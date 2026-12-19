import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ORGANIZATION, WEBSITE, AUTHOR, AUTHOR_NAME, AUTHOR_JOB_TITLE, AUTHOR_BIO, SITE_URL } from '@/lib/eeat';

export const metadata: Metadata = {
  title: 'About The Smarters IPTV — Who We Are & How We Test',
  description:
    'Meet the team behind The Smarters IPTV. How we set up, test and document IPTV Smarters Pro on real devices, and the editorial standards behind every guide.',
  alternates: {
    canonical: `${SITE_URL}/about/`,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: `${SITE_URL}/about/`,
    siteName: 'The Smarters IPTV',
    title: 'About The Smarters IPTV — Who We Are & How We Test',
    description:
      'How we set up, test and document IPTV Smarters Pro on real devices, and the editorial standards behind every guide.',
    images: [{ url: '/og-image.jpg' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About The Smarters IPTV',
    description:
      'How we set up, test and document IPTV Smarters Pro on real devices, and the editorial standards behind every guide.',
    images: ['/og-image.jpg'],
  },
};

const aboutJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    ORGANIZATION,
    WEBSITE,
    AUTHOR,
    {
      '@type': 'AboutPage',
      '@id': `${SITE_URL}/about/#webpage`,
      url: `${SITE_URL}/about/`,
      name: 'About The Smarters IPTV',
      description:
        'Who we are and how we test and document IPTV Smarters Pro before publishing each guide.',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
      mainEntity: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${SITE_URL}/about/#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_URL}/about/` },
      ],
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <Header currentLang="en" />
      <main className="flex-1" style={{ color: 'var(--heroui-foreground)' }}>
        <section className="pt-24 pb-16 px-4 max-w-3xl mx-auto">
          <div className="flex flex-col items-center justify-center gap-4 mb-5">
            <div className="w-0.5 h-6 bg-cyan-500" />
            <span className="text-xs font-bold tracking-widest uppercase" style={{ opacity: 0.6 }}>
              About Us
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-center">
            About <span className="text-gradient">The Smarters IPTV</span>
          </h1>
          <p className="text-lg leading-relaxed mb-10 text-center" style={{ opacity: 0.8 }}>
            The Smarters IPTV is a premium IPTV service and a multilingual knowledge base for
            IPTV Smarters Pro. We help people set up, activate and troubleshoot their IPTV player
            across every major device — then back it up with fast, human support.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            <section>
              <h2 className="text-2xl font-bold mb-3">What we do</h2>
              <p className="leading-relaxed" style={{ opacity: 0.82 }}>
                We provide IPTV subscriptions and maintain a library of setup, activation and
                troubleshooting guides for IPTV Smarters Pro in 11 languages. Whether you stream on
                an Amazon Firestick, an Android box, an iPhone, a Samsung or LG Smart TV, or a
                Windows or Mac desktop, our goal is to get you from install to watching with as few
                steps as possible.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-3">How we test our guides</h2>
              <p className="leading-relaxed" style={{ opacity: 0.82 }}>
                Every guide is written and reviewed by{' '}
                <span style={{ fontWeight: 600 }}>{AUTHOR_NAME}</span>, our{' '}
                {AUTHOR_JOB_TITLE.toLowerCase()} — set up and tested on real hardware before
                anything is published. We reproduce each process step by step, capture the exact
                settings that work, and revisit guides when the app or a device changes so the
                instructions stay accurate. Each article shows when it was published and last
                updated.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-3">Meet our expert</h2>
              <div
                style={{
                  display: 'flex',
                  gap: '1rem',
                  alignItems: 'flex-start',
                  padding: '1.25rem 1.5rem',
                  borderRadius: '1rem',
                  background: 'var(--heroui-content1)',
                  border: '1px solid var(--glass-border)',
                }}
              >
                <div
                  aria-hidden="true"
                  style={{
                    flexShrink: 0,
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg,#7B3FE4,#5F15CD)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontWeight: 700,
                    fontSize: '1.1rem',
                  }}
                >
                  TP
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>{AUTHOR_NAME}</div>
                  <div style={{ fontSize: '0.85rem', opacity: 0.6, marginBottom: '0.5rem' }}>
                    {AUTHOR_JOB_TITLE} · The Smarters IPTV
                  </div>
                  <p className="leading-relaxed" style={{ opacity: 0.82, margin: 0 }}>
                    {AUTHOR_BIO}
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-3">Editorial standards</h2>
              <ul style={{ opacity: 0.82, lineHeight: 1.7, paddingLeft: '1.25rem', listStyle: 'disc' }}>
                <li>We only publish steps we have reproduced ourselves on real devices.</li>
                <li>We date every guide and update it when something changes.</li>
                <li>We explain the <em>why</em>, not just the <em>how</em>, so fixes stick.</li>
                <li>We point to official app sources and avoid unsafe or pirated downloads.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-3">Support</h2>
              <p className="leading-relaxed mb-4" style={{ opacity: 0.82 }}>
                Need a hand? Our support team is available around the clock via WhatsApp — the
                fastest way to reach a real person for setup help or account questions.
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <a
                  href="https://wa.me/18042804332?text=Hello%20The%20Smarters%20IPTV%2C%20I%20need%20assistance."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold"
                  style={{ background: 'linear-gradient(90deg,#2563eb,#7c3aed)', color: '#fff' }}
                >
                  Message us on WhatsApp →
                </a>
                <Link
                  href="/contact/"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold"
                  style={{ border: '1px solid var(--glass-border)', color: 'var(--heroui-foreground)' }}
                >
                  Contact page
                </Link>
                <Link
                  href="/guides/"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold"
                  style={{ border: '1px solid var(--glass-border)', color: 'var(--heroui-foreground)' }}
                >
                  Browse our guides
                </Link>
              </div>
            </section>
          </div>
        </section>
      </main>
      <Footer currentLang="en" />
    </>
  );
}
