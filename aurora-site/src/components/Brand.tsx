'use client';
import Link from 'next/link';
import { useLang } from '@/lib/useLang';

/** The official Aurora wordmark: a four-point sparkle and "Aurora" in the violet-to-orange gradient. */
export function Brand() {
  const { t, href } = useLang();
  return (
    <Link href={href('/')} className="brand" aria-label={t('Aurora home', 'Inicio de Aurora')}>
      <span className="spark" aria-hidden>✦</span> <span className="word">Aurora</span>
    </Link>
  );
}
