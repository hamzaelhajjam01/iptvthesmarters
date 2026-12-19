import React from 'react';
import Link from 'next/link';
import { AUTHOR_NAME, AUTHOR_JOB_TITLE } from '@/lib/eeat';

interface GuideBylineProps {
  lang?: string;
  datePublished?: string;
  dateModified?: string;
  readTime?: string;
}

const LABELS: Record<
  string,
  { writtenBy: string; bio: string; published: string; updated: string; readTime: string }
> = {
  en: {
    writtenBy: 'Written & reviewed by',
    bio: 'An IPTV specialist who sets up and tests IPTV Smarters Pro on real devices before each guide is published.',
    published: 'Published',
    updated: 'Last updated',
    readTime: 'read',
  },
  fr: {
    writtenBy: 'Rédigé et vérifié par',
    bio: "Des spécialistes IPTV qui installent et testent IPTV Smarters Pro sur de vrais appareils avant chaque guide.",
    published: 'Publié le',
    updated: 'Mis à jour le',
    readTime: 'de lecture',
  },
  de: {
    writtenBy: 'Geschrieben & geprüft von',
    bio: 'IPTV-Experten, die IPTV Smarters Pro auf echten Geräten einrichten und testen, bevor ein Guide erscheint.',
    published: 'Veröffentlicht',
    updated: 'Zuletzt aktualisiert',
    readTime: 'Lesezeit',
  },
  es: {
    writtenBy: 'Escrito y revisado por',
    bio: 'Especialistas en IPTV que configuran y prueban IPTV Smarters Pro en dispositivos reales antes de cada guía.',
    published: 'Publicado',
    updated: 'Última actualización',
    readTime: 'de lectura',
  },
  it: {
    writtenBy: 'Scritto e verificato da',
    bio: 'Specialisti IPTV che installano e testano IPTV Smarters Pro su dispositivi reali prima di ogni guida.',
    published: 'Pubblicato',
    updated: 'Ultimo aggiornamento',
    readTime: 'di lettura',
  },
  nl: {
    writtenBy: 'Geschreven & gecontroleerd door',
    bio: 'IPTV-specialisten die IPTV Smarters Pro op echte apparaten instellen en testen vóór elke handleiding.',
    published: 'Gepubliceerd',
    updated: 'Laatst bijgewerkt',
    readTime: 'leestijd',
  },
  pt: {
    writtenBy: 'Escrito e revisto por',
    bio: 'Especialistas em IPTV que configuram e testam o IPTV Smarters Pro em dispositivos reais antes de cada guia.',
    published: 'Publicado',
    updated: 'Última atualização',
    readTime: 'de leitura',
  },
  'pt-br': {
    writtenBy: 'Escrito e revisado por',
    bio: 'Especialistas em IPTV que configuram e testam o IPTV Smarters Pro em dispositivos reais antes de cada guia.',
    published: 'Publicado',
    updated: 'Última atualização',
    readTime: 'de leitura',
  },
  pl: {
    writtenBy: 'Napisane i zweryfikowane przez',
    bio: 'Specjaliści IPTV, którzy konfigurują i testują IPTV Smarters Pro na prawdziwych urządzeniach przed publikacją.',
    published: 'Opublikowano',
    updated: 'Ostatnia aktualizacja',
    readTime: 'czytania',
  },
  ar: {
    writtenBy: 'كتابة ومراجعة بواسطة',
    bio: 'خبراء IPTV يقومون بإعداد واختبار IPTV Smarters Pro على أجهزة حقيقية قبل نشر كل دليل.',
    published: 'نُشر في',
    updated: 'آخر تحديث',
    readTime: 'للقراءة',
  },
  ko: {
    writtenBy: '작성 및 검수',
    bio: '각 가이드를 게시하기 전에 실제 기기에서 IPTV Smarters Pro를 설정하고 테스트하는 IPTV 전문가 팀입니다.',
    published: '게시일',
    updated: '최종 수정일',
    readTime: '읽기',
  },
};

function formatDate(iso: string | undefined, lang: string): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (isNaN(d.getTime())) return null;
  const locale = lang === 'pt-br' ? 'pt-BR' : lang;
  try {
    return new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(d);
  } catch {
    return new Intl.DateTimeFormat('en', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(d);
  }
}

export default function GuideByline({
  lang = 'en',
  datePublished,
  dateModified,
  readTime,
}: GuideBylineProps) {
  const t = LABELS[lang] || LABELS.en;
  const isRtl = lang === 'ar';
  const authorUrl = '/about/';

  const publishedStr = formatDate(datePublished, lang);
  const updatedStr = formatDate(dateModified, lang);

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      style={{
        maxWidth: '768px',
        margin: '2.5rem auto 0',
        padding: '1.25rem 1.5rem',
        borderRadius: '1rem',
        background: 'var(--heroui-content1)',
        border: '1px solid var(--glass-border)',
        color: 'var(--heroui-foreground)',
        display: 'flex',
        gap: '1rem',
        alignItems: 'flex-start',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          flexShrink: 0,
          width: '48px',
          height: '48px',
          borderRadius: '12px',
          background: 'linear-gradient(135deg, #7B3FE4, #5F15CD)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(123,63,228,0.25)',
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: '0.8rem', opacity: 0.7, marginBottom: '0.15rem' }}>
          {t.writtenBy}
        </div>
        <Link
          href={authorUrl}
          style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--heroui-foreground)', textDecoration: 'none' }}
        >
          {AUTHOR_NAME}
        </Link>
        <div style={{ fontSize: '0.8rem', opacity: 0.6, marginTop: '0.1rem' }}>
          {AUTHOR_JOB_TITLE} · The Smarters IPTV
        </div>
        <p style={{ fontSize: '0.85rem', opacity: 0.75, margin: '0.4rem 0 0.6rem', lineHeight: 1.5 }}>
          {t.bio}
        </p>
        <div
          style={{
            fontSize: '0.78rem',
            opacity: 0.65,
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.4rem 0.9rem',
          }}
        >
          {publishedStr && <span>{t.published}: {publishedStr}</span>}
          {updatedStr && <span>{t.updated}: {updatedStr}</span>}
          {readTime && <span>{readTime}</span>}
        </div>
      </div>
    </div>
  );
}
