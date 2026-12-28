'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useSignedIn } from '@/lib/client';
import { PRODUCTS } from '@/lib/products';
import { Brand } from './Brand';
import { PlatformIcon } from './PlatformIcon';
import { ThemeToggle } from './ThemeToggle';

/** One menu for every screen: a line on a computer, a panel behind the menu button on tablets and phones. */
export function Nav() {
  const signedIn = useSignedIn();
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLElement>(null), button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); button.current?.focus(); } };
    const away = (e: MouseEvent) => { if (!bar.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('keydown', key); document.addEventListener('click', away);
    return () => { document.removeEventListener('keydown', key); document.removeEventListener('click', away); };
  }, [open]);
  const close = () => setOpen(false);
  return (
    <header className={'nav' + (open ? ' open' : '')} ref={bar}><div className="wrap">
      <Brand />
      <nav aria-label="Main" id="main-menu">
        <div className="sub">
          <Link href="/#studios" onClick={close}>Studios <span className="caret" aria-hidden>▾</span></Link>
          <div className="drop">{PRODUCTS.map(p => <Link key={p.id} href={`/products/${p.slug}`} onClick={close}><PlatformIcon id={p.id} size="xs" />{p.short} Studio</Link>)}</div>
        </div>
        <Link href="/reply" onClick={close}>Aurora Reply</Link>
        <Link href="/extract" onClick={close}>Aurora Extract <span className="freetag">Free</span></Link>
        <Link href="/pricing" onClick={close}>Pricing</Link>
        <Link href="/download" onClick={close}>Download</Link>
        <Link href="/support" onClick={close}>Help</Link>
        {!signedIn && <Link className="only-panel" href="/login" onClick={close}>Sign in</Link>}
      </nav>
      <div className="right">
        <ThemeToggle />
        {signedIn ? <Link className="btn sm primary" href="/account">My account</Link> : <>
          <Link className="link" href="/login">Sign in</Link>
          <Link className="btn sm primary" href="/signup">Start free</Link></>}
        <button type="button" ref={button} className="menubtn" aria-expanded={open} aria-controls="main-menu" aria-label={open ? 'Close the menu' : 'Open the menu'} onClick={() => setOpen(!open)}><i /><i /><i /></button>
      </div>
    </div></header>
  );
}
