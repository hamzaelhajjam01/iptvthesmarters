import fs from 'node:fs';
import path from 'node:path';
import { SUPPORTED_LANG_CODES } from '@/data/locales';

const BASE_URL = 'https://thesmartersiptv.com';

export const OG_LOCALE_MAP: Record<string, string> = {
  en: 'en_US',
  fr: 'fr_FR',
  de: 'de_DE',
  es: 'es_ES',
  ar: 'ar_SA',
  it: 'it_IT',
  nl: 'nl_NL',
  pt: 'pt_PT',
  'pt-br': 'pt_BR',
  pl: 'pl_PL',
  ko: 'ko_KR',
};

/**
 * Build bidirectional hreflang alternates for a given path suffix (without leading slash).
 * Example: buildHreflangAlternates('guides/what-is-iptv/')
 */
export function buildHreflangAlternates(pathSuffix: string): Record<string, string> {
  const clean = pathSuffix.replace(/^\/+/, '');
  const languages: Record<string, string> = {};

  for (const code of SUPPORTED_LANG_CODES) {
    const hreflangKey = code === 'pt-br' ? 'pt-BR' : code;
    languages[hreflangKey] =
      code === 'en' ? `${BASE_URL}/${clean}` : `${BASE_URL}/${code}/${clean}`;
  }
  languages['x-default'] = `${BASE_URL}/${clean}`;
  return languages;
}

/**
 * Extract <title> and <meta name="description"> from a static HTML file under Iptv The smarters Pro/.
 */
export function getOriginalMeta(relPath: string): { title?: string; description?: string } {
  const filePath = path.join(process.cwd(), 'Iptv The smarters Pro', relPath);
  if (!fs.existsSync(filePath)) return {};
  const rawHtml = fs.readFileSync(filePath, 'utf8');
  const titleMatch = rawHtml.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const descMatch = rawHtml.match(
    /<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["'][^>]*>/i
  );
  return {
    title: titleMatch ? titleMatch[1].trim() : undefined,
    description: descMatch ? descMatch[1].trim() : undefined,
  };
}
