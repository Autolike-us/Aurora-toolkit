'use client';
import Link from 'next/link';
import { launchEndLabel, offerActive } from '@/lib/pricing';
import { useLang } from '@/lib/useLang';
import { useNow } from '@/lib/useNow';

export function Announcement() {
  const { t, href } = useLang();
  const launch = offerActive(useNow());
  return (
    <div className="announcement">
      <span className="dot" />
      <b>{launch ? t('LAUNCH OFFER', 'OFERTA DE LANZAMIENTO') : t('FREE 3-DAY TRIAL', 'PRUEBA GRATIS DE 3 DÍAS')}</b>
      <span className="detail">{launch ? t(<>All three studios for $10/month<span className="long"> — price locked while you stay. Ends {launchEndLabel()}.</span></>, <>Los tres estudios por $10 al mes<span className="long"> — el precio no cambia mientras sigas suscrito. Termina el {launchEndLabel('es')}.</span></>) : t('Try all three studios free for 3 days. No card needed.', 'Prueba los tres estudios gratis por 3 días. Sin tarjeta.')}</span>
      <Link href={href('/pricing')}>{t('See pricing', 'Ver precios')}</Link>
    </div>
  );
}
