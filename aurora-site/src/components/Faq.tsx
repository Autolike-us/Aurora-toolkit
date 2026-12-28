'use client';
import { FAQ, type Question } from '@/lib/faq';
import { offerActive } from '@/lib/pricing';
import { useNow } from '@/lib/useNow';

export function Faq({ items = FAQ }: { items?: Question[] }) {
  const launch = offerActive(useNow());
  return <div className="faq">{items.map(i => <details key={i.q}><summary>{i.q}</summary><p>{!launch && i.after ? i.after : i.a}</p></details>)}</div>;
}
