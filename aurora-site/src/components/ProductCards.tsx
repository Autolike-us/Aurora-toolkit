'use client';
import Link from 'next/link';
import { PRODUCTS } from '@/lib/products';
import { PRODUCTS_ES } from '@/lib/products.es';
import { useLang } from '@/lib/useLang';
import { PlatformIcon } from './PlatformIcon';

const CLS: Record<string, string> = { facebook: 'fb', instagram: 'ig', tiktok: 'tk' };

export function ProductCards() {
  const { t, href } = useLang();
  return (
    <div className="products" id="studios">
      {t(PRODUCTS, PRODUCTS_ES).map(p => (
        <article key={p.id} className={'pcard ' + CLS[p.id]} style={{ ['--a' as string]: p.accent, ['--b' as string]: p.accent2 }}>
          <div className="top"><PlatformIcon id={p.id} size="lg" /><span className="meta">{t('Chrome extension', 'Extensión de Chrome')}</span></div>
          <h3>{t(<>{p.short}<br />Studio</>, <>Estudio<br />{p.short}</>)}</h3>
          <p className="tag">{p.tagline}</p>
          <ul>{p.highlights.map(h => <li key={h}>{h}</li>)}</ul>
          <Link className="more" href={href(`/products/${p.slug}`)}><span>{t(`Explore ${p.short} Studio`, `Ver Estudio ${p.short}`)}</span><span>→</span></Link>
        </article>
      ))}
    </div>
  );
}
