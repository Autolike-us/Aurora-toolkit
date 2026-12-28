import Link from 'next/link';
import { PRICE_BUNDLE_LAUNCH, TRIAL_DAYS, launchEnd, launchEndLabel, offerActive } from '@/lib/pricing';
import { WhileOffer } from './WhileOffer';

export function Announcement() {
  return (
    <div className="announcement">
      <span className="dot" />
      <WhileOffer endsAt={launchEnd().toISOString()} active={offerActive()}
        on={<><b>LAUNCH OFFER</b><span className="detail">All three studios for ${PRICE_BUNDLE_LAUNCH}/month<span className="more"> — price locked while you stay. Offer ends {launchEndLabel()}.</span></span></>}
        off={<><b>FREE {TRIAL_DAYS}-DAY TRIAL</b><span className="detail">All three studios<span className="more">, no card needed.</span></span></>} />
      <Link href="/pricing">See pricing</Link>
    </div>
  );
}
