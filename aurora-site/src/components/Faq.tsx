'use client';
import { FAQ, type Question } from '@/lib/faq';
import { FAQ_ES } from '@/lib/faq.es';
import { useLang } from '@/lib/useLang';
import { offerActive } from '@/lib/pricing';
import { useNow } from '@/lib/useNow';

export function Faq({ items }: { items?: Question[] }) {
  const { t } = useLang(), list = items || t(FAQ, FAQ_ES);
  const launch = offerActive(useNow());
  return <div className="faq">{list.map(i => <details key={i.q}><summary>{i.q}</summary><p>{!launch && i.after ? i.after : i.a}</p></details>)}</div>;
}
