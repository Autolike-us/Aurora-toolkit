export type Lang = 'en' | 'es';

/** Pages that exist in Spanish, at the same address under /es/. Everything else (account, legal pages, Audit AI) is in English only. */
export const ES_PAGES = ['/', '/pricing/', '/products/facebook/', '/products/instagram/', '/products/tiktok/', '/reply/', '/extract/', '/download/', '/support/', '/about/', '/whats-new/', '/signup/', '/login/'];

const slash = (p: string) => (p.endsWith('/') ? p : p + '/');
export const langOf = (path: string): Lang => (slash(path).startsWith('/es/') ? 'es' : 'en');

/** The address of a page in this language: "/pricing/?plan=x" becomes "/es/pricing/?plan=x" when that page exists in Spanish. */
export function to(lang: Lang, href: string): string {
  const [, path, rest] = /^([^?#]*)(.*)$/.exec(href)!;
  return lang === 'es' && ES_PAGES.includes(slash(path)) ? '/es' + slash(path) + rest : href;
}

/** The same page in the other language (its home page when there is none). */
export function twin(path: string): string {
  const p = slash(path);
  if (langOf(p) === 'es') return p.slice(3) || '/';
  return ES_PAGES.includes(p) ? '/es' + p : '/es/';
}
