import fs from 'node:fs';
import path from 'node:path';

const GHOST_BLOCK_REGEX = /\s*<h3 class="text-white font-bold text-lg mb-3 mt-4">Top-Rated 4K IPTV<\/h3>\s*<p class="text-zinc-400 text-sm mb-6 leading-relaxed">\s*Switch to the best IPTV Smarters Pro 4K subscription[\s\S]*?<a href="\/pricing\/" class="block w-full py-3 bg-purple-600[^"]*">Get Best IPTV 4K Plan →<\/a>\s*<\/div>/gi;

export function getOriginalMain(relPath: string): string {
  const filePath = path.join(process.cwd(), 'Iptv The smarters Pro', relPath);
  if (!fs.existsSync(filePath)) {
    return '';
  }
  let rawHtml = fs.readFileSync(filePath, 'utf8');
  // Strip any leftover dangling un-opened English sidebar promo blocks that break layout
  rawHtml = rawHtml.replace(GHOST_BLOCK_REGEX, '');
  const mainMatch = rawHtml.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  return mainMatch ? mainMatch[1] : '';
}

export function getOriginalFooter(lang: string = 'en'): string {
  const relPath = lang === 'en' ? 'index.html' : `${lang}/index.html`;
  const filePath = path.join(process.cwd(), 'Iptv The smarters Pro', relPath);
  if (!fs.existsSync(filePath)) {
    return '';
  }
  const rawHtml = fs.readFileSync(filePath, 'utf8');
  const footerMatch = rawHtml.match(/<footer[^>]*>([\s\S]*?)<\/footer>/i);
  return footerMatch ? footerMatch[0] : '';
}

export interface GuideDates {
  datePublished?: string;
  dateModified?: string;
}

// Extract the real datePublished / dateModified baked into a guide's static HTML.
// Uses the earliest datePublished and the latest dateModified found across all JSON-LD blocks.
export function getGuideDates(relPath: string): GuideDates {
  const filePath = path.join(process.cwd(), 'Iptv The smarters Pro', relPath);
  if (!fs.existsSync(filePath)) {
    return {};
  }
  const rawHtml = fs.readFileSync(filePath, 'utf8');
  const published = Array.from(
    rawHtml.matchAll(/"datePublished"\s*:\s*"([^"]+)"/g)
  ).map((m) => m[1]);
  const modified = Array.from(
    rawHtml.matchAll(/"dateModified"\s*:\s*"([^"]+)"/g)
  ).map((m) => m[1]);

  const result: GuideDates = {};
  if (published.length) {
    result.datePublished = published.sort()[0]; // earliest
  }
  if (modified.length) {
    result.dateModified = modified.sort()[modified.length - 1]; // latest
  }
  return result;
}

export function getOriginalJsonLd(relPath: string): object | null {
  const filePath = path.join(process.cwd(), 'Iptv The smarters Pro', relPath);
  if (!fs.existsSync(filePath)) {
    return null;
  }
  const rawHtml = fs.readFileSync(filePath, 'utf8');
  const match = rawHtml.match(/<script type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/i);
  if (match) {
    try {
      return JSON.parse(match[1]);
    } catch {
      return null;
    }
  }
  return null;
}
