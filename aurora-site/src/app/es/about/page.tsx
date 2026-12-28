import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import { SUPPORT } from '@/lib/support';

export const metadata: Metadata = pageMeta({ title: 'Quiénes somos', shareTitle: 'Quiénes somos: Aurora Studios', description: 'Aurora Studios es una pequeña empresa de software independiente de Nueva York, EE. UU., que crea extensiones de navegador para Facebook, Instagram y TikTok.', path: '/es/about/' });

const U = { textDecoration: 'underline' };

export default function QuienesSomos() {
  return (<main><section className="block"><div className="wrap" style={{ maxWidth: 860 }}>
    <span className="eyebrow">Quiénes somos</span>
    <h1 style={{ fontSize: 'clamp(32px,4.5vw,52px)', margin: '8px 0 14px' }}>Sobre Aurora Studios</h1>
    <p className="lead">Aurora Studios es una pequeña empresa de software independiente con sede en Nueva York, EE. UU. Creamos extensiones de navegador que ayudan con la parte repetitiva de Facebook, Instagram y TikTok, sin quitarte el control.</p>

    <h2 style={{ marginTop: 36 }}>Qué hacemos</h2>
    <ul style={{ lineHeight: 1.7, paddingLeft: 20 }}>
      <li><Link href="/es/reply" style={U}><b>Aurora Reply</b></Link>: escribe borradores de respuestas a tus comentarios con tu propia voz. Tú lees, editas y presionas Enviar.</li>
      <li><Link href="/es/extract" style={U}><b>Aurora Extract</b></Link>: una extensión gratis que reúne datos públicos que ya puedes ver y los exporta a una hoja de cálculo, con un chequeo gratis de perfil.</li>
      <li><Link href="/es/pricing" style={U}><b>Los estudios Aurora</b></Link> para Facebook, Instagram y TikTok: extensiones que dan me gusta, comentan y siguen a un ritmo constante, con una vista previa antes de enviar nada, y te ayudan a responder los comentarios de tus publicaciones.</li>
    </ul>

    <h2 style={{ marginTop: 36 }}>Cómo trabajamos</h2>
    <ul style={{ lineHeight: 1.7, paddingLeft: 20 }}>
      <li><b>Tú tienes el control.</b> Reply nunca envía nada por ti, y los estudios empiezan en vista previa.</li>
      <li><b>Dejamos los datos en tu navegador siempre que podemos.</b> Lee exactamente qué se envía, y cuándo, en la <Link href="/legal/privacy" style={U}>política de privacidad</Link> (en inglés).</li>
      <li><b>Somos honestos sobre el riesgo.</b> Facebook, Instagram y TikTok restringen la actividad automática, y ninguna herramienta puede garantizar crecimiento ni la seguridad de una cuenta. Lee el <Link href="/legal/disclaimer" style={U}>aviso sobre las plataformas</Link> (en inglés).</li>
      <li><b>Arreglamos las cosas rápido.</b> Las plataformas cambian sus páginas a menudo, así que publicamos mejoras con frecuencia y leemos cada informe. Mira las <Link href="/es/whats-new" style={U}>novedades</Link>.</li>
    </ul>

    <h2 style={{ marginTop: 36 }}>Contacto</h2>
    <p>Escribe a <a href={`mailto:${SUPPORT.email}`} style={U}>{SUPPORT.email}</a>, o entra en nuestro <a href={SUPPORT.telegram} target="_blank" rel="noopener noreferrer" style={U}>canal de Telegram</a> para informar de un error o proponer una función. Hay más ayuda en la <Link href="/es/support" style={U}>página de soporte</Link>.</p>
    <p className="muted" style={{ fontSize: 14, marginTop: 14 }}>Aurora Studios · Nueva York, EE. UU. Aurora se desarrolla de forma independiente y no está afiliada, respaldada ni patrocinada por Meta, Facebook, Instagram, TikTok ni Google.</p>
    <p className="muted" style={{ fontSize: 14 }}>Mira también (en inglés): <Link href="/legal/terms" style={U}>Términos</Link> · <Link href="/legal/privacy" style={U}>Privacidad</Link> · <Link href="/legal/refunds" style={U}>Reembolsos</Link></p>
  </div></section></main>);
}
