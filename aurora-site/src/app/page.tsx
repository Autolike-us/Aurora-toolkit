import Link from 'next/link';
import { Faq } from '@/components/Faq';
import { PricingPlans } from '@/components/PricingPlans';
import { ProductCards } from '@/components/ProductCards';
import { PlatformRow } from '@/components/PlatformIcon';
import { Offer } from '@/components/Offer';
import { StudioMock } from '@/components/StudioMock';
import { WebBanner } from '@/components/WebBanner';
import { COMMON_FEATURES } from '@/lib/products';
import { TRIAL_DAYS } from '@/lib/pricing';
import { EXTRACT, REPLY } from '@/lib/products';
import { ExtractIcon } from '@/components/ExtractIcon';
import Image from 'next/image';
import { SUPPORT } from '@/lib/support';

const NEWS = [
  { icon: '🔎', title: 'Customer finder', text: 'People in your own groups who ask for something you offer. You answer them yourself.', where: 'Facebook Studio', slug: 'facebook' },
  { icon: '↔️', title: 'Who does not follow back', text: 'Compares your followers and following lists. You decide who to unfollow.', where: 'Instagram Studio', slug: 'instagram' },
  { icon: '📈', title: 'Your best videos', text: 'Your videos by views, likes and likes per 100 views.', where: 'TikTok Studio', slug: 'tiktok' },
];

export default function Home() {
  return (
    <main>
      <section className="hero"><div className="wrap grid">
        <div>
          <span className="eyebrow"><span className="star">✳</span>Less busywork. More possibility.</span>
          <h1 style={{ fontSize: "clamp(38px,4.6vw,66px)", lineHeight: 1.05 }}>Browser extensions for <em>Facebook, Instagram &amp; TikTok</em> engagement</h1>
          <p className="lead">Like, comment and follow at a calm pace, answer your comments and see what works. Aurora shows you a list first. You approve it, and only then does it act.</p>
          <div className="cta">
            <Link className="btn primary lg" href="/signup">Start my {TRIAL_DAYS}-day free trial <span className="arrow">→</span></Link>
            <a className="demo" href="#how"><span className="play">↓</span>See how it works</a>
          </div>
          <p className="fine">All three studios included. No card required for the trial.<br /><Offer on="Then $10/month for all three — launch offer. Cancel any time." off="Then from $10/month. Cancel any time." /><br />Platforms restrict automated activity, so use sensible limits — read the <Link href="/legal/disclaimer" style={{ textDecoration: 'underline' }}>platform disclaimer</Link>.</p>
          <div className="platforms">
            <span className="cap">Three platforms<br />One familiar feel</span>
            <PlatformRow size="md" />
            <span className="sep" /><span className="chrome"><i />Made for<br />Chrome</span>
          </div>
        </div>
        <StudioMock />
      </div></section>

      <div className="principles"><div className="wrap">
        <span className="lead-in">Thoughtful tools.<br /><b>By design.</b></span>
        <p><span>◉</span>Preview before you act</p><p><span>◷</span>Set your own pace</p><p><span>▤</span>Approve every action</p><p><span>✦</span>Stay in control</p>
      </div></div>

      <section className="block"><div className="wrap">
        <div className="section-head">
          <div><span className="eyebrow">01 / The Aurora series</span><h2>Three studios.<br />Your kind of workflow.</h2></div>
          <p className="side">Different platforms. The same thoughtful approach. Choose your studio and make it your own.</p>
        </div>
        <ProductCards />
        <p className="fineprint center">Works in Chrome, Edge and Brave on a computer, with the platform set to English. Spanish is new: preview first.</p>
      </div></section>

      <section className="block" style={{ paddingTop: 0 }}><div className="wrap">
        <span className="eyebrow">New in December 2026</span>
        <h2>More than likes and follows.</h2>
        <div className="features">{NEWS.map(f => <div className="feature" key={f.title}><div className="ic">{f.icon}</div><h3>{f.title}</h3><p>{f.text}</p><p className="where"><Link href={`/products/${f.slug}`}>{f.where} →</Link></p></div>)}</div>
        <p style={{ marginTop: 24 }}><Link className="linkarrow" href="/whats-new">See everything new →</Link></p>
      </div></section>

      <section className="block" id="free" style={{ paddingTop: 0 }}><div className="wrap">
        <div className="freebanner">
          <ExtractIcon size={84} />
          <div className="txt">
            <span className="eyebrow" style={{ marginBottom: 8 }}>No account needed <span className="freetag">Free</span></span>
            <h2>Aurora Extract</h2>
            <p>{EXTRACT.tagline} One extension for all three platforms — profiles, groups, Marketplace, posts, comments, followers and more. Export to CSV, Excel or JSON, and get a free profile health check.</p>
          </div>
          <div className="act">
            <a className="btn primary lg" href={EXTRACT.store} target="_blank" rel="noopener noreferrer">Add to Chrome — free <span className="arrow">↗</span></a>
            <Link className="linkarrow" href="/extract">See what it collects →</Link>
          </div>
        </div>
      </div></section>

      <section className="block" id="reply" style={{ paddingTop: 0 }}><div className="wrap">
        <div className="replybanner">
          <Image src="/reply-icon.png" alt="Aurora Reply icon" width={84} height={84} />
          <div className="txt">
            <span className="eyebrow" style={{ marginBottom: 8, color: '#fbbf24' }}>On the Chrome Web Store</span>
            <h2>Aurora Reply</h2>
            <p>Answer your Facebook, Instagram and TikTok comments in your own voice. Choose 1, 2 or 3 reply options, edit, and press Send yourself — it never posts for you.</p>
          </div>
          <div className="act">
            {REPLY.store ? <a className="btn primary lg" href={REPLY.store} target="_blank" rel="noopener noreferrer">Add to Chrome — free <span className="arrow">↗</span></a> : null}
            <Link className="linkarrow" href="/reply">See Aurora Reply and plans →</Link>
          </div>
        </div>
      </div></section>

      <WebBanner />

      <section className="block" id="how"><div className="wrap workflow">
        <div>
          <span className="eyebrow">02 / A little less friction</span>
          <h2>From hello<br />to <em>in your flow.</em></h2>
          <p className="lead">No new social password to share. Your studios work in the tabs you already use.</p>
          <Link className="linkarrow" href="/download">Find your starting point →</Link>
        </div>
        <div className="steps">
          <div className="step"><span className="n">01</span><div><h3>Meet your new companions</h3><p>Create your Aurora account — your {TRIAL_DAYS}-day trial starts right away, no card needed.</p></div></div>
          <div className="step"><span className="n">02</span><div><h3>Make yourself at home</h3><p>Download your studios, load them in Chrome and paste your license key. Choose a task, your targets and a pace that fits.</p></div></div>
          <div className="step"><span className="n">03</span><div><h3>Preview. Then decide.</h3><p>See the whole list first. Untick what you don’t want, then let Aurora do the rest — with pause and skip within reach.</p></div></div>
        </div>
      </div></section>

      <section className="block" style={{ paddingTop: 20 }}><div className="wrap">
        <span className="eyebrow">Why Aurora</span>
        <h2>Careful by default.<br /><em>Useful every day.</em></h2>
        <div className="features">{COMMON_FEATURES.map(f => <div className="feature" key={f.title}><div className="ic">{f.icon}</div><h3>{f.title}</h3><p>{f.text}</p></div>)}</div>
      </div></section>

      <section className="block" id="pricing" style={{ paddingTop: 20 }}><div className="wrap" style={{ maxWidth: 1360, padding: 0 }}><PricingPlans /></div></section>

      <section className="block" id="faq"><div className="wrap faqgrid">
        <div><span className="eyebrow">04 / Good questions</span><h2>A little clarity<br />before you begin.</h2></div>
        <Faq />
      </div></section>

      <section><div className="wrap"><div className="closing">
        <p><span className="star">✳</span>A little more space for what comes next.</p>
        <Link className="btn primary" href="/signup">Find your Aurora <span className="arrow">→</span></Link>
      </div></div></section>
    </main>
  );
}
