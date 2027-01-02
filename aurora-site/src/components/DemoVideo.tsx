'use client';
import { useRef } from 'react';
import { track } from '@/lib/track';

/** A video that loads only when someone presses play. `name` is the file name in /video/ (name.mp4 and name-poster.jpg). The first play is counted. */
export function DemoVideo({ name, label, fallback }: { name: string; label: string; fallback: string }) {
  const played = useRef(false);
  return (
    <div className="vidwrap"><video controls preload="none" playsInline poster={`/video/${name}-poster.jpg`} aria-label={label} onPlay={() => { if (!played.current) { played.current = true; track('video_play', { video: name }); } }}>
      <source src={`/video/${name}.mp4`} type="video/mp4" />{fallback}</video></div>
  );
}
