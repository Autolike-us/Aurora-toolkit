import type { Metadata } from 'next';
import Link from 'next/link';
import { News } from '@/components/News';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({ title: 'What’s new', description: 'New features and improvements in the Aurora studios for Facebook, Instagram and TikTok, Aurora Reply and Aurora Extract.', path: '/whats-new/' });

export default function WhatsNew() {
  return (
    <main><section className="block"><div className="wrap" style={{ maxWidth: 980 }}>
      <span className="eyebrow">What’s new</span>
      <h1 style={{ fontSize: 'clamp(34px,5vw,52px)', margin: '8px 0 12px' }}>New in <em>Aurora</em></h1>
      <p className="lead">The changes you will notice, newest first. Many of them started as an idea or a report from someone who uses Aurora.</p>
      <News lang="en" />
      <p className="note" style={{ marginTop: 30 }}>Extensions from the Chrome Web Store update by themselves. Installed a studio from a zip? Get the newest one in <Link href="/account" style={{ textDecoration: 'underline' }}>My account</Link>. Have an idea? <Link href="/support" style={{ textDecoration: 'underline' }}>Tell us</Link>.</p>
    </div></section></main>
  );
}
