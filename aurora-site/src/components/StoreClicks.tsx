'use client';
import { useEffect } from 'react';
import { EXTRACT, PRODUCTS, REPLY } from '@/lib/products';
import { track } from '@/lib/track';

const idOf = (url: string) => /\/([a-p]{32})(?:[/?#]|$)/.exec(url)?.[1];
const PRODUCT = new Map([...PRODUCTS.map(p => [idOf(p.store), p.id] as const), [idOf(REPLY.store), 'reply'] as const, [idOf(EXTRACT.store), 'extract'] as const]);

/** Counts clicks on every "Add to Chrome" link, on any page: which extension and from which page. */
export function StoreClicks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.type === 'auxclick' && e.button !== 1) return; // the middle button also opens the store
      const a = (e.target as Element | null)?.closest?.('a[href^="https://chromewebstore.google.com/"]');
      if (a) track('add_to_chrome', { product: PRODUCT.get(idOf((a as HTMLAnchorElement).href)) || 'unknown', page: location.pathname });
    };
    document.addEventListener('click', onClick); document.addEventListener('auxclick', onClick);
    return () => { document.removeEventListener('click', onClick); document.removeEventListener('auxclick', onClick); };
  }, []);
  return null;
}
