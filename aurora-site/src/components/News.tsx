import Image from 'next/image';
import Link from 'next/link';
import { to, type Lang } from '@/lib/lang';
import { NEWS } from '@/lib/news';
import { ExtractIcon } from './ExtractIcon';
import { PlatformIcon, PlatformRow } from './PlatformIcon';

const PAGE = { facebook: '/products/facebook', instagram: '/products/instagram', tiktok: '/products/tiktok', studios: '/pricing', reply: '/reply', extract: '/extract' };

/** The list of releases on the "What's new" page. */
export function News({ lang }: { lang: Lang }) {
  const es = lang === 'es';
  const name = (p: string) => ({ studios: es ? 'Los tres estudios' : 'All three studios', reply: 'Aurora Reply', extract: 'Aurora Extract' } as Record<string, string>)[p] || (es ? `Estudio ${{ facebook: 'Facebook', instagram: 'Instagram', tiktok: 'TikTok' }[p]}` : `${{ facebook: 'Facebook', instagram: 'Instagram', tiktok: 'TikTok' }[p]} Studio`);
  const date = (d: string) => new Date(d).toLocaleDateString(es ? 'es' : 'en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  return (
    <div className="newslist">{NEWS.map(n => (
      <article key={n.product + n.version}>
        <div className="when">
          {n.product === 'reply' ? <Image src="/reply-icon.png" alt="" width={36} height={36} style={{ borderRadius: 10 }} /> : n.product === 'extract' ? <ExtractIcon size={36} /> : n.product === 'studios' ? <PlatformRow size="sm" /> : <PlatformIcon id={n.product} size="md" />}
          <div><b>{name(n.product)}</b><time dateTime={n.date}>{date(n.date)}</time></div>
        </div>
        <div className="what">
          <h2>{n.title[lang]}</h2><span className="ver">{n.product === 'studios' ? n.version : (es ? 'Versión ' : 'Version ') + n.version}</span>
          <ul>{n.items.map(i => <li key={i.en}>{i[lang]}</li>)}</ul>
          <Link className="linkarrow" href={to(lang, PAGE[n.product])}>{es ? 'Ver más' : 'Learn more'} →</Link>
        </div>
      </article>))}
    </div>
  );
}
