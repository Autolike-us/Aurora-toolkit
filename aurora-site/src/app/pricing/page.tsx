import type { Metadata } from 'next';
import { Faq } from '@/components/Faq';
import { FAQ } from '@/lib/faq';
import { Offer } from '@/components/Offer';
import { PricingPlans } from '@/components/PricingPlans';
import { PRODUCTS } from '@/lib/products';
import { PlatformIcon } from '@/components/PlatformIcon';
import Link from 'next/link';

import { pageMeta } from '@/lib/seo';
export const metadata: Metadata = pageMeta({ title: 'Pricing', description: 'Aurora pricing: 3-day free trial, no card needed. Then one simple monthly subscription, from $10. Cancel any time.', path: '/pricing/', shareTitle: 'Aurora Pricing — 3-day free trial, then from $10/month' });

const Y = true, N = false;
const ROWS: [string, boolean, boolean, boolean][] = [
  ['Like or react, and comment', Y, Y, Y], ['Follow and unfollow', Y, Y, Y], ['Follow + like in one go', N, Y, Y],
  ['Find people in followers and comments', N, Y, Y], ['Friend requests and joining groups', Y, N, N], ['Post and share to your groups', Y, N, N],
  ['Group results: published, waiting, declined', Y, N, N], ['Customer finder and lead list', Y, N, N],
  ['Reply helper with suggested answers', Y, Y, Y], ['Best posts report', Y, Y, Y], ['Who does not follow you back', N, Y, N],
  ['Never touch list', Y, Y, Y], ['Skip old posts', Y, Y, Y], ['Skip private, empty or very large accounts', N, Y, Y],
  ['Preview, approve, slow start', Y, Y, Y],
];

export default function Pricing() {
  return (
    <main><section className="block"><div className="wrap">
      <div className="center" style={{ marginBottom: 44 }}>
        <span className="eyebrow">Pricing</span>
        <h1 style={{ fontSize: 'clamp(36px,5vw,60px)' }}>Start free. Stay <Offer on={<>for <em>$10/month.</em></>} off={<>from <em>$10/month.</em></>} /></h1>
        <p className="lead" style={{ marginTop: 16 }}>3 days free with every studio, no card. Then one simple subscription.</p>
      </div>
      <PricingPlans label="Simple pricing" />
      <p className="note center" style={{ marginTop: 26 }}>Looking for data instead of automation? <a href="/extract" style={{ textDecoration: 'underline' }}>Aurora Extract</a> — for Facebook, Instagram and TikTok — is free.</p>
      <div className="replybanner" style={{ marginTop: 40 }}>
        <div className="txt"><span className="eyebrow" style={{ marginBottom: 8, color: '#fbbf24' }}>Also from Aurora</span><h2 style={{ fontSize: 28 }}>Aurora Reply</h2><p>AI replies to your comments, in your own voice. 3-day free trial, then 10 free replies a month — or buy packs or subscribe if you need more.</p></div>
        <div className="act"><Link className="btn primary lg" href="/reply/#plans">See Aurora Reply plans <span className="arrow">→</span></Link></div>
      </div>
      <h2 style={{ margin: '80px 0 6px', fontSize: 32 }}>What each studio can do</h2>
      <div className="tablescroll"><table className="compare">
        <thead><tr><th>Feature</th>{PRODUCTS.map(p => <th key={p.id}><span className="inline-id"><PlatformIcon id={p.id} size="xs" />{p.short}</span></th>)}</tr></thead>
        <tbody>{ROWS.map(r => <tr key={r[0]}><td>{r[0]}</td>{r.slice(1).map((v, i) => <td key={i} className={v ? 'y' : 'n'}><span aria-hidden>{v ? '✓' : '—'}</span><span className="sr-only">{v ? 'Yes' : 'No'}</span></td>)}</tr>)}</tbody>
      </table></div>
      <div className="faqgrid" style={{ marginTop: 90 }}><div><span className="eyebrow">Good questions</span><h2>Pricing, answered.</h2></div><Faq items={[...FAQ.slice(0, 4), ...FAQ.filter(f => f.q.startsWith('Can I use it'))]} /></div>
    </div></section></main>
  );
}
