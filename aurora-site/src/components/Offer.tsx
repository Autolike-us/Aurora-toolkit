'use client';
import type { ReactNode } from 'react';
import { offerActive } from '@/lib/pricing';
import { useNow } from '@/lib/useNow';

/** Shows one text during the launch offer and another after it. */
export function Offer({ on, off }: { on: ReactNode; off: ReactNode }) {
  return <>{offerActive(useNow()) ? on : off}</>;
}
