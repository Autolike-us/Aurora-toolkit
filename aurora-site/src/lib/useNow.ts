'use client';
import { useEffect, useState } from 'react';

/** The site is exported as plain files, so "now" inside the HTML is the moment of the build. The first paint uses that moment (it must match the
 *  exported HTML); right after, the visitor's own clock takes over, so the launch offer disappears on its last day without a new upload. */
export function useNow(): Date {
  const [now, setNow] = useState(() => new Date(process.env.NEXT_PUBLIC_BUILD_TIME || Date.now()));
  useEffect(() => { setNow(new Date()); }, []);
  return now;
}
