export const revalidate = 3600; // the launch-offer banner depends on the date
import type { Metadata } from 'next';
import { Faq, FAQ } from '@/components/Faq';
import { PricingPlans } from '@/components/PricingPlans';
import { PRODUCTS } from '@/lib/products';
import { PlatformIcon } from '@/components/PlatformIcon';
import Link from 'next/link';
import { WhileOffer } from '@/components/WhileOffer';
import { PRICE_BUNDLE, PRICE_BUNDLE_LAUNCH, launchEnd, offerActive } from '@/lib/pricing';

import { pageMeta } from '@/lib/seo';
export const metadata: Metadata = pageMeta({ title: 'Pricing', description: 'Aurora pricing: 3-day free trial, then $10/month for all three studios during the launch offer. Regular price $10 per studio or $20 for all three.', path: '/pricing/', shareTitle: 'Aurora Pricing — 3-day free trial, then $10/month' });

const ROWS: [string, boolean, boolean, boolean][] = [
  ['Like / react', true, true, true], ['Comment', true, true, true], ['Follow / unfollow', true, true, true],
  ['Follow + like in one task', false, true, true], ['Followers and commenters as a source', false, true, true],
  ['Preview, approve list, slow start and never touch list', true, true, true],
  ['Reply helper for your own posts', true, true, true], ['Your best posts or videos', true, true, true],
  ['Share posts', true, false, false], ['Friend requests', true, false, false], ['Join groups', true, false, false],
  ['Group rules, group results and customer finder', true, false, false], ['Unfollow helper', false, true, false],
];

export default function Pricing() {
  return (
    <main><section className="block"><div className="wrap">
      <div className="center" style={{ marginBottom: 44 }}>
        <span className="eyebrow">Pricing</span>
        <h1 style={{ fontSize: 'clamp(36px,5vw,60px)' }}>Start free. Stay for <em><WhileOffer endsAt={launchEnd().toISOString()} active={offerActive()} on={`$${PRICE_BUNDLE_LAUNCH}/month.`} off={`$${PRICE_BUNDLE}/month.`} /></em></h1>
        <p className="lead" style={{ marginTop: 16 }}>3 days free with every studio, no card. Then one simple subscription.</p>
      </div>
      <PricingPlans label="Simple pricing" />
      <p className="note center" style={{ marginTop: 26 }}>Looking for data instead of automation? <a href="/extract" style={{ textDecoration: 'underline' }}>Aurora Extract</a> — the free extractor for Facebook, Instagram and TikTok — costs nothing.</p>
      <div className="replybanner" style={{ marginTop: 40 }}>
        <div className="txt"><span className="eyebrow" style={{ marginBottom: 8, color: '#fbbf24' }}>Also from Aurora</span><h2 style={{ fontSize: 28 }}>Aurora Reply</h2><p>AI replies to your comments, in your own voice. 3-day free trial, then 10 free replies a month — or buy packs or subscribe if you need more.</p></div>
        <div className="act"><Link className="btn primary lg" href="/reply/#plans">See Aurora Reply plans <span className="arrow">→</span></Link></div>
      </div>
      <h2 style={{ margin: '80px 0 6px', fontSize: 32 }}>What each studio can do</h2>
      <div className="tablescroll"><table className="compare">
        <thead><tr><th>What it does</th>{PRODUCTS.map(p => <th key={p.id}><span className="inline-id"><PlatformIcon id={p.id} size="xs" />{p.short}</span></th>)}</tr></thead>
        <tbody>{ROWS.map(r => <tr key={r[0]}><td>{r[0]}</td>{r.slice(1).map((v, i) => <td key={i} className={v ? 'y' : 'n'}>{v ? '✓' : '—'}</td>)}</tr>)}</tbody>
      </table></div>
      <div className="faqgrid" style={{ marginTop: 90 }}><div><span className="eyebrow">Good questions</span><h2>Pricing, answered.</h2></div><Faq items={[...FAQ.slice(0, 4), ...FAQ.filter(f => f.q.startsWith('Can I use it'))]} /></div>
    </div></section></main>
  );
}
