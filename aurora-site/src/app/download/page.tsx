import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { PRODUCTS } from '@/lib/products';
import { PlatformIcon } from '@/components/PlatformIcon';
import { EXTRACT, REPLY } from '@/lib/products';
import { ExtractIcon } from '@/components/ExtractIcon';

import { pageMeta } from '@/lib/seo';
export const metadata: Metadata = pageMeta({ title: 'Download & install', description: 'Install the Aurora Studios for Facebook, Instagram and TikTok, Aurora Reply and Aurora Extract from the Chrome Web Store.', path: '/download/' });

export default function Download() {
  return (
    <main><section className="block"><div className="wrap">
      <span className="eyebrow">Download</span>
      <h1 style={{ fontSize: 'clamp(34px,5vw,52px)', margin: '8px 0 12px' }}>Install Aurora in about a minute</h1>
      <p className="lead">All five Aurora extensions install from the Chrome Web Store. Your license key for the studios and Reply is in your account.</p>

      <article className="freebanner" style={{ marginTop: 30 }}>
        <ExtractIcon size={72} />
        <div className="txt"><span className="eyebrow" style={{ marginBottom: 6 }}><span className="freetag">Free</span> No account needed</span><h3 style={{ fontSize: 26 }}>Aurora Extract</h3><p>The free 3-in-1 data extractor for Facebook, Instagram and TikTok — with a built-in profile health check.</p></div>
        <div className="act"><a className="btn primary" href={EXTRACT.store} target="_blank" rel="noopener noreferrer">Add to Chrome — free ↗</a><a className="btn" href={EXTRACT.zip} download>Download zip · v{EXTRACT.version}</a><Link className="linkarrow" href="/extract">Details →</Link></div>
      </article>

      <article className="freebanner orange" style={{ marginTop: 18 }}>
        <Image src="/reply-icon.png" alt="" width={72} height={72} style={{ borderRadius: 18 }} />
        <div className="txt"><span className="eyebrow" style={{ marginBottom: 6 }}>Comment replies in your voice</span><h3 style={{ fontSize: 26 }}>Aurora Reply</h3><p>Drafts replies to comments, and new comments under posts, on Facebook, Instagram and TikTok. You read, edit and press Send yourself. Includes a free trial — activate it with your license key from your account.</p></div>
        <div className="act">{REPLY.store ? <a className="btn primary" href={REPLY.store} target="_blank" rel="noopener noreferrer">Add to Chrome ↗</a> : null}<a className={'btn' + (REPLY.store ? '' : ' primary')} href={REPLY.zip} download>Download zip · v{REPLY.version}</a><Link className="linkarrow" href="/reply">Details →</Link></div>
      </article>

      <div className="products" style={{ marginTop: 34 }}>
        {PRODUCTS.map(p => (
          <article key={p.id} className="pcard" style={{ ['--a' as string]: p.accent, ['--b' as string]: p.accent2 }}>
            <div className="top"><PlatformIcon id={p.id} size="lg" /><span className="meta">Chrome extension</span></div><h3>{p.short} Studio</h3>
            <a className="btn primary" href={p.store} target="_blank" rel="noopener noreferrer">Add to Chrome ↗</a>
            <Link className="btn" href={`/products/${p.slug}`}>Details</Link>
          </article>))}
      </div>

      <h2 style={{ margin: '60px 0 18px', fontSize: 30 }}>Install a studio: step by step</h2>
      <div className="dlsteps">
        <div className="step-card"><h3>Add it to Chrome</h3><p className="muted" style={{ marginTop: 8 }}>Press <b>Add to Chrome</b> on the studio you want and confirm. Chrome keeps it up to date for you.</p></div>
        <div className="step-card"><h3>Copy your license key</h3><p className="muted" style={{ marginTop: 8 }}>Create a free account or sign in, and copy the key from <Link href="/account" style={{ textDecoration: 'underline' }}>My account</Link>. The trial needs no card.</p></div>
        <div className="step-card"><h3>Add your license</h3><p className="muted" style={{ marginTop: 8 }}>Click the Aurora icon, open the studio, and paste your license key into the <b>License</b> box. Your trial or plan unlocks immediately.</p></div>
      </div>
      <p className="note" style={{ marginTop: 22 }}>Open <b>Start here</b> in the studio’s menu next: seven short steps, in English and Spanish.</p>
      <details className="faq" style={{ marginTop: 22 }}><summary style={{ cursor: 'pointer', fontWeight: 700 }}>Already use a studio from a zip file?</summary>
        <p className="muted" style={{ marginTop: 10 }}>It keeps working. To update it, download the new zip from <Link href="/account" style={{ textDecoration: 'underline' }}>My account</Link>, replace the folder’s files and press the reload icon on <code>chrome://extensions</code>. The store version is a separate copy: your saved setups, lists and history do not move to it. If you switch, turn the old copy off so that only one runs.</p></details>
    </div></section></main>
  );
}
