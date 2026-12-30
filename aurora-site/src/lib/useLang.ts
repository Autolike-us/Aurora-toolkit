'use client';
import { usePathname } from 'next/navigation';
import { langOf, to, type Lang } from './lang';

/** The language of the page, a picker for the right text, and links that stay in that language. */
export function useLang() {
  const path = usePathname() || '/', lang: Lang = langOf(path);
  return { path, lang, t: <T,>(en: T, es: T): T => (lang === 'es' ? es : en), href: (h: string) => to(lang, h) };
}
