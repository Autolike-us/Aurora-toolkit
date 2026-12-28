import type { Metadata } from 'next';
import Link from 'next/link';
import { Faq } from '@/components/Faq';
import { Offer } from '@/components/Offer';
import { PlatformIcon } from '@/components/PlatformIcon';
import { PricingPlans } from '@/components/PricingPlans';
import { FAQ_ES } from '@/lib/faq.es';
import { PRODUCTS_ES } from '@/lib/products.es';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({ title: 'Precios', description: 'Precios de Aurora: 3 días gratis, sin tarjeta. Después, una suscripción mensual simple, desde $10. Cancela cuando quieras.', path: '/es/pricing/', shareTitle: 'Precios de Aurora — 3 días gratis, luego desde $10 al mes' });

const Y = true, N = false;
const ROWS: [string, boolean, boolean, boolean][] = [
  ['Me gusta o reacciones, y comentarios', Y, Y, Y], ['Seguir y dejar de seguir', Y, Y, Y], ['Seguir + me gusta de una vez', N, Y, Y],
  ['Encontrar personas en seguidores y comentarios', N, Y, Y], ['Solicitudes de amistad y unirse a grupos', Y, N, N], ['Publicar y compartir en tus grupos', Y, N, N],
  ['Resultados de grupos: publicada, en espera, rechazada', Y, N, N], ['Buscador de clientes y lista de interesados', Y, N, N],
  ['Ayudante con respuestas sugeridas', Y, Y, Y], ['Tus mejores publicaciones', Y, Y, Y], ['Quién no te sigue de vuelta', N, Y, N],
  ['Lista de “no tocar”', Y, Y, Y], ['Saltar publicaciones viejas', Y, Y, Y], ['Saltar cuentas privadas, vacías o muy grandes', N, Y, Y],
  ['Vista previa, aprobación, inicio lento', Y, Y, Y],
];

export default function Precios() {
  return (
    <main><section className="block"><div className="wrap">
      <div className="center" style={{ marginBottom: 44 }}>
        <span className="eyebrow">Precios</span>
        <h1 style={{ fontSize: 'clamp(36px,5vw,60px)' }}>Empieza gratis. Quédate <Offer on={<>por <em>$10 al mes.</em></>} off={<>desde <em>$10 al mes.</em></>} /></h1>
        <p className="lead" style={{ marginTop: 16 }}>3 días gratis con todos los estudios, sin tarjeta. Después, una suscripción simple.</p>
      </div>
      <PricingPlans label="Precios simples" />
      <p className="note center" style={{ marginTop: 26 }}>¿Buscas datos en vez de automatizar? <Link href="/es/extract" style={{ textDecoration: 'underline' }}>Aurora Extract</Link>, para Facebook, Instagram y TikTok, es gratis.</p>
      <div className="replybanner" style={{ marginTop: 40 }}>
        <div className="txt"><span className="eyebrow" style={{ marginBottom: 8, color: '#fbbf24' }}>También de Aurora</span><h2 style={{ fontSize: 28 }}>Aurora Reply</h2><p>Respuestas con IA a tus comentarios, con tu propia voz. 3 días gratis, luego 10 respuestas gratis al mes; compra paquetes o suscríbete si necesitas más.</p></div>
        <div className="act"><Link className="btn primary lg" href="/es/reply/#plans">Ver los planes de Aurora Reply <span className="arrow">→</span></Link></div>
      </div>
      <h2 style={{ margin: '80px 0 6px', fontSize: 32 }}>Qué hace cada estudio</h2>
      <div className="tablescroll"><table className="compare">
        <thead><tr><th>Función</th>{PRODUCTS_ES.map(p => <th key={p.id}><span className="inline-id"><PlatformIcon id={p.id} size="xs" />{p.short}</span></th>)}</tr></thead>
        <tbody>{ROWS.map(r => <tr key={r[0]}><td>{r[0]}</td>{r.slice(1).map((v, i) => <td key={i} className={v ? 'y' : 'n'}><span aria-hidden>{v ? '✓' : '—'}</span><span className="sr-only">{v ? 'Sí' : 'No'}</span></td>)}</tr>)}</tbody>
      </table></div>
      <div className="faqgrid" style={{ marginTop: 90 }}><div><span className="eyebrow">Buenas preguntas</span><h2>Precios, sin dudas.</h2></div><Faq items={[...FAQ_ES.slice(0, 4), ...FAQ_ES.filter(f => f.q.startsWith('¿Puedo usarla'))]} /></div>
    </div></section></main>
  );
}
