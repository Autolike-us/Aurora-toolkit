import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { FAQ } from '../src/lib/faq';
import { FAQ_ES } from '../src/lib/faq.es';
import { errorEs } from '../src/lib/errors.es';
import { ES_PAGES, to, twin } from '../src/lib/lang';
import { COMMON_FEATURES, EXTRACT, PRODUCTS, REPLY } from '../src/lib/products';
import { COMMON_FEATURES_ES, EXTRACT_ES, PRODUCTS_ES, REPLY_ES } from '../src/lib/products.es';

describe('Spanish site', () => {
  it('has a page for every address it links to', () => {
    for (const p of ES_PAGES.filter(p => !p.startsWith('/products/'))) expect(existsSync('src/app/es' + p + 'page.tsx'), p).toBe(true);
    expect(ES_PAGES.filter(p => p.startsWith('/products/'))).toEqual(PRODUCTS.map(p => `/products/${p.slug}/`));
  });
  it('keeps links in Spanish and finds the same page in the other language', () => {
    expect(to('es', '/pricing/?plan=x')).toBe('/es/pricing/?plan=x');
    expect(to('es', '/legal/terms')).toBe('/legal/terms');
    expect(to('en', '/pricing')).toBe('/pricing');
    expect(twin('/es/reply/')).toBe('/reply/'); expect(twin('/reply')).toBe('/es/reply/'); expect(twin('/es/')).toBe('/'); expect(twin('/account/')).toBe('/es/');
  });
  it('says as much as the English site', () => {
    expect(FAQ_ES.length).toBe(FAQ.length);
    FAQ.forEach((f, i) => expect(!!FAQ_ES[i].after, f.q).toBe(!!f.after));
    expect(COMMON_FEATURES_ES.map(f => f.icon)).toEqual(COMMON_FEATURES.map(f => f.icon));
    PRODUCTS.forEach((p, i) => { const e = PRODUCTS_ES[i]; expect([e.actions.length, e.extras.length, e.highlights.length]).toEqual([p.actions.length, p.extras.length, p.highlights.length]); });
    expect(REPLY_ES.features.map(f => f.icon)).toEqual(REPLY.features.map(f => f.icon));
    expect(EXTRACT_ES.platforms.map(p => p.items.length)).toEqual(EXTRACT.platforms.map(p => p.items.length));
  });
  it('knows the server messages for signing up and signing in', () => {
    const php = readFileSync('hostgator/api/routes/auth.php', 'utf8');
    for (const m of ['Enter a valid email address.', 'Email or password is not right.', 'Please confirm your email first — check your inbox for the link.']) { expect(php).toContain(m); expect(errorEs(m)).not.toBe(m); }
    expect(errorEs('Something new.')).toBe('Something new.');
  });
});
