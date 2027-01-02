import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { COMMON_FEATURES, PRODUCTS, getProduct } from '@/lib/products';
import { DemoVideo } from '@/components/DemoVideo';
import { PlatformIcon } from '@/components/PlatformIcon';
import { pageMeta } from '@/lib/seo';
import { TRIAL_DAYS } from '@/lib/pricing';

export const generateStaticParams = () => PRODUCTS.map(p => ({ slug: p.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return p ? pageMeta({ title: p.name, description: p.description, path: `/products/${p.slug}/` }) : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  return (
    <main style={{ ['--a' as string]: p.accent, ['--b' as string]: p.accent2 }}>
      <section className="hero"><div className="wrap grid">
        <div>
          <span className="eyebrow inline-id plain" ><PlatformIcon id={p.id} size="md" />{p.short} Studio</span>
          <h1 style={{ fontSize: 'clamp(32px,3.7vw,50px)' }}>{p.tagline}</h1>
          <div className="cta" style={{ marginTop: 28 }}>
            <Link className="btn primary lg" href="/signup">Try it free for {TRIAL_DAYS} days <span className="arrow">→</span></Link>
            <a className="btn lg" href={p.store} target="_blank" rel="noopener noreferrer">Add to Chrome <span className="arrow">↗</span></a>
            <Link className="demo" href="/pricing"><span className="play">$</span>See pricing</Link>
          </div>
          <p className="fine">Works on {p.site} in Chrome, Edge and Brave · No card for the trial, then $10/month<br />{p.short} restricts automated activity, so keep your numbers low — read the <Link href="/legal/disclaimer" style={{ textDecoration: 'underline' }}>platform disclaimer</Link>.</p>
        </div>
        <figure className="pshot"><Image src={`/studios/${p.id}-dashboard-2.webp`} alt={`Aurora ${p.short} Studio after a preview: a list of actions to approve, with checkboxes`} width={1280} height={800} priority /><figcaption>After a preview: nothing was sent, and you choose what to do for real.</figcaption></figure>
      </div></section>

      <section className="block" id="video" style={{ paddingBottom: 0 }}><div className="wrap">
        <div className="section-head"><div><span className="eyebrow">See it in 25 seconds</span><h2>{p.short} Studio, <em>in action.</em></h2></div></div>
        <DemoVideo name={`aurora-${p.id}-promo`} label={`A 25-second video of Aurora for ${p.short}: preview the list, approve it, and see suggested answers to comments`} fallback="Your browser cannot play this video." />
        <p className="muted center" style={{ fontSize: 13, marginTop: 10 }}>With sample data. Nothing is sent until you approve it.</p>
      </div></section>

      <section className="block"><div className="wrap">
        <span className="eyebrow">What it does</span><h2>What {p.short} Studio can do</h2>
        <div className="features two">{p.actions.map(a => <div className="feature" key={a.title}><h3>{a.title}</h3><p>{a.text}</p></div>)}</div>
        <h3 className="subhead">More in the {p.short} Studio</h3>
        <div className="features two">{p.extras.map(a => <div className="feature tint" key={a.title}><h3>{a.title}</h3><p>{a.text}</p></div>)}</div>
      </div></section>

      <section className="block"><div className="wrap">
        <span className="eyebrow">Inside the studio</span><h2>See it before you try it</h2>
        <p className="sdash-lead">Real screens with sample data.</p>
        <div className="sshots">
          <figure><Image src={`/studios/${p.id}-replies-2.webp`} alt={`Reply helper in the ${p.short} Studio: a comment asking for the price, with a suggested answer to approve`} width={1000} height={700} /><figcaption><b>Reply helper.</b> New comments with a suggested answer. You send it.</figcaption></figure>
          <figure><Image src={`/studios/${p.id}-best-2.webp`} alt={`${p.best} in the ${p.short} Studio: a table with the numbers for each one`} width={1000} height={700} /><figcaption><b>{p.best}.</b> What worked, in one table.</figcaption></figure>
          <figure className="pop"><Image src={`/studios/${p.id}-popup-2.webp`} alt={`The Aurora ${p.short} Studio toolbar popup: a preview in progress with Pause and Stop`} width={360} height={525} /><figcaption><b>Popup.</b> Progress, Pause and Stop.</figcaption></figure>
        </div>
      </div></section>

      <section className="block"><div className="wrap">
        <span className="eyebrow">In every studio</span><h2>Included in all three</h2>
        <div className="features">{COMMON_FEATURES.map(f => <div className="feature" key={f.title}><div className="ic">{f.icon}</div><h3>{f.title}</h3><p>{f.text}</p></div>)}</div>
      </div></section>

      <section><div className="wrap"><div className="closing"><p><span className="star">✳</span>Start with a free preview. Nothing is sent until you say so.</p><Link className="btn primary" href="/signup">Start free trial <span className="arrow">→</span></Link></div></div></section>
    </main>
  );
}
