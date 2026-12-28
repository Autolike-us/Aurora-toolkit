'use client';
import { useEffect, useState, type ReactNode } from 'react';

/** Shows `on` while the launch offer runs and `off` afterwards. The site is exported once as static files, so the visitor's own clock decides:
 *  without this the page would keep advertising the launch price after the server has gone back to the regular one. */
export function WhileOffer({ endsAt, active, on, off }: { endsAt: string; active: boolean; on: ReactNode; off: ReactNode }) {
  const [live, setLive] = useState(active);
  useEffect(() => { setLive(active && Date.now() < Date.parse(endsAt)); }, [active, endsAt]);
  return <>{live ? on : off}</>;
}
