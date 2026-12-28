'use client';
import Link from 'next/link';
import { launchEndLabel, offerActive } from '@/lib/pricing';
import { useNow } from '@/lib/useNow';

export function Announcement() {
  const launch = offerActive(useNow());
  return (
    <div className="announcement">
      <span className="dot" />
      <b>{launch ? 'LAUNCH OFFER' : 'FREE 3-DAY TRIAL'}</b>
      <span className="detail">{launch ? <>All three studios for $10/month<span className="long"> — price locked while you stay. Ends {launchEndLabel()}.</span></> : 'Try all three studios free for 3 days. No card needed.'}</span>
      <Link href="/pricing">See pricing</Link>
    </div>
  );
}
