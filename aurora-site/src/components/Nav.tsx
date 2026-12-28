'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useSignedIn } from '@/lib/client';
import { PRODUCTS } from '@/lib/products';
import { Brand } from './Brand';
import { PlatformIcon } from './PlatformIcon';
import { ThemeToggle } from './ThemeToggle';

export function Nav() {
  const signedIn = useSignedIn(), path = usePathname() || '/';
  const [open, setOpen] = useState(false), close = () => setOpen(false);
  useEffect(close, [path]);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); document.getElementById('menu-button')?.focus(); } };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, [open]);
  const here = (p: string) => (path.startsWith(p) ? 'page' as const : undefined);
  return (
    <header className="nav"><div className="wrap">
      <Brand />
      <nav aria-label="Main">
        <Link href="/#studios">Studios</Link><Link href="/pricing" aria-current={here('/pricing')}>Pricing</Link><Link href="/reply" aria-current={here('/reply')}>Aurora Reply <span className="newtag">New</span></Link><Link href="/extract" aria-current={here('/extract')}>Aurora Extract <span className="freetag">Free</span></Link><Link href="/download" aria-current={here('/download')}>Download</Link><Link href="/support" aria-current={here('/support')}>Help</Link>
      </nav>
      <div className="right">
        <ThemeToggle />
        {signedIn ? <Link className="btn sm primary" href="/account">My account</Link> : <>
          <Link className="link" href="/login">Sign in →</Link>
          <Link className="btn sm primary" href="/signup">Try Aurora <span className="arrow">→</span></Link></>}
        <button type="button" id="menu-button" className="menubtn" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} /></svg>
        </button>
      </div>
    </div>
    <nav id="mobile-menu" className="mobilemenu" aria-label="Mobile" hidden={!open}>
      <div className="group">{PRODUCTS.map(p => <Link key={p.id} href={`/products/${p.slug}`} onClick={close}><PlatformIcon id={p.id} size="xs" />{p.short} Studio</Link>)}</div>
      <Link href="/pricing" onClick={close}>Pricing</Link>
      <Link href="/reply" onClick={close}>Aurora Reply <span className="newtag">New</span></Link>
      <Link href="/extract" onClick={close}>Aurora Extract <span className="freetag">Free</span></Link>
      <Link href="/download" onClick={close}>Download</Link>
      <Link href="/#how" onClick={close}>How it works</Link>
      <Link href="/#faq" onClick={close}>Questions</Link>
      <Link href="/support" onClick={close}>Help</Link>
      {signedIn ? <Link href="/account" onClick={close}>My account</Link> : <Link href="/login" onClick={close}>Sign in</Link>}
    </nav></header>
  );
}
