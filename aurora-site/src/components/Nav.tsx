'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useSignedIn } from '@/lib/client';
import { PRODUCTS } from '@/lib/products';
import { twin } from '@/lib/lang';
import { useLang } from '@/lib/useLang';
import { Brand } from './Brand';
import { PlatformIcon } from './PlatformIcon';
import { ThemeToggle } from './ThemeToggle';

/** One menu for every screen: a line on a computer, a panel behind the menu button on tablets and phones. */
export function Nav() {
  const signedIn = useSignedIn(), { t, href, path, lang } = useLang();
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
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
      <nav aria-label={t('Main', 'Principal')} id="main-menu">
        <div className="sub">
          <Link href={lang === 'es' ? '/es/#studios' : '/#studios'} onClick={close}>{t('Studios', 'Estudios')} <span className="caret" aria-hidden>▾</span></Link>
          <div className="drop">{PRODUCTS.map(p => <Link key={p.id} href={href(`/products/${p.slug}`)} onClick={close}><PlatformIcon id={p.id} size="xs" />{t(`${p.short} Studio`, `Estudio ${p.short}`)}</Link>)}</div>
        </div>
        <Link href={href('/reply')} onClick={close}>Aurora Reply</Link>
        <Link href={href('/extract')} onClick={close}>Aurora Extract <span className="freetag">{t('Free', 'Gratis')}</span></Link>
        <Link href={href('/pricing')} onClick={close}>{t('Pricing', 'Precios')}</Link>
        <Link href={href('/download')} onClick={close}>{t('Download', 'Descargar')}</Link>
        <Link href={href('/support')} onClick={close}>{t('Help', 'Ayuda')}</Link>
        <Link className="only-panel" href={href('/whats-new')} onClick={close}>{t("What’s new", 'Novedades')}</Link>
        {!signedIn && <Link className="only-panel" href={href('/login')} onClick={close}>{t('Sign in', 'Entrar')}</Link>}
      </nav>
      <div className="right">
        <Link className="langbtn" href={twin(path)} hrefLang={t('es', 'en')} lang={t('es', 'en')} aria-label={t('Ver esta página en español', 'View this page in English')} title={t('Español', 'English')}>{t('ES', 'EN')}</Link>
        <ThemeToggle />
        {signedIn ? <Link className="btn sm primary" href="/account">{t('My account', 'Mi cuenta')}</Link> : <>
          <Link className="link" href={href('/login')}>{t('Sign in', 'Entrar')}</Link>
          <Link className="btn sm primary" href={href('/signup')}>{t('Start free', 'Prueba gratis')}</Link></>}
        <button type="button" ref={button} className="menubtn" aria-expanded={open} aria-controls="main-menu" aria-label={open ? t('Close the menu', 'Cerrar el menú') : t('Open the menu', 'Abrir el menú')} onClick={() => setOpen(!open)}><i /><i /><i /></button>
      </div>
    </div></header>
  );
}
