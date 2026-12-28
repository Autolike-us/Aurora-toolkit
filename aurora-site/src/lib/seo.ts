import type { Metadata } from 'next';
import { ES_PAGES, langOf, to } from './lang';

const SITE = 'https://getaurorastudios.com';

/** Title, description and share preview for one page. Next replaces the whole openGraph/twitter object per page, so each page sets its own (never the homepage's). */
export function pageMeta(o: { title: string; description: string; path: string; image?: string; shareTitle?: string }): Metadata {
  const image = o.image || '/og-v2.png', title = o.shareTitle || o.title;
  const lang = langOf(o.path), en = lang === 'es' ? o.path.slice(3) : o.path;
  return {
    title: o.title, description: o.description,
    alternates: { canonical: o.path, ...(ES_PAGES.includes(en) ? { languages: { en, es: to('es', en), 'x-default': en } } : {}) },
    openGraph: { type: 'website', siteName: 'Aurora Studios', locale: lang === 'es' ? 'es_US' : 'en_US', url: SITE + o.path, title, description: o.description, images: [{ url: image, width: 1200, height: 630, alt: title }] },
    twitter: { card: 'summary_large_image', title, description: o.description, images: [image] },
  };
}
