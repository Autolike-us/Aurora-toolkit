import type { Metadata } from 'next';
import Link from 'next/link';
import { News } from '@/components/News';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({ title: 'Novedades', description: 'Funciones nuevas y mejoras en los estudios Aurora para Facebook, Instagram y TikTok, Aurora Reply y Aurora Extract.', path: '/es/whats-new/' });

export default function Novedades() {
  return (
    <main><section className="block"><div className="wrap" style={{ maxWidth: 980 }}>
      <span className="eyebrow">Novedades</span>
      <h1 style={{ fontSize: 'clamp(34px,5vw,52px)', margin: '8px 0 12px' }}>Lo nuevo en <em>Aurora</em></h1>
      <p className="lead">Los cambios que vas a notar, primero los más recientes. Muchos empezaron con una idea o un aviso de alguien que usa Aurora.</p>
      <News lang="es" />
      <p className="note" style={{ marginTop: 30 }}>Las extensiones de la Chrome Web Store se actualizan solas. ¿Instalaste un estudio con un zip? Descarga el más nuevo en <Link href="/account" style={{ textDecoration: 'underline' }}>Mi cuenta</Link>. ¿Tienes una idea? <Link href="/es/support" style={{ textDecoration: 'underline' }}>Cuéntanos</Link>.</p>
    </div></section></main>
  );
}
