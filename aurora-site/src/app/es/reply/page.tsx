import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Faq } from '@/components/Faq';
import { PlatformRow } from '@/components/PlatformIcon';
import { ReplyPlans } from '@/components/ReplyPlans';
import { EXTRACT_ES as EXTRACT, REPLY_ES as REPLY } from '@/lib/products.es';
import { pageMeta } from '@/lib/seo';
import { SUPPORT } from '@/lib/support';

export const metadata: Metadata = pageMeta({ title: 'Aurora Reply — respuestas con tu propia voz', description: 'Aurora Reply escribe borradores de respuestas a tus comentarios de Facebook, Instagram y TikTok con tu propia voz. Elige 1, 2 o 3 opciones, edita y presiona Enviar tú mismo. Empieza gratis.', path: '/es/reply/', image: '/reply-panel.png' });

const FAQ_R = [
  { q: '¿Publica respuestas por mí?', a: 'No. Escribe la respuesta y la pone en la caja de ese comentario. Tú la lees, cambias lo que quieras y presionas Enviar.' },
  { q: '¿Cómo logra sonar como yo?', a: 'En el panel pegas algunas de tus respuestas anteriores y los datos de tu negocio (horarios, precios, entregas, enlaces), y eliges un tono. Cada borrador sigue ese estilo, y solo usa los datos que le das.' },
  { q: '¿Cómo consigo mi clave?', a: 'Crea una cuenta gratis de Aurora y abre Mi cuenta (My account): ahí está tu clave de Aurora Reply. Instala la extensión, abre su panel, ve a Settings & key y pégala. Tu prueba de 3 días empieza la primera vez que la usas.' },
  { q: '¿Qué cuenta como un borrador?', a: 'Cada respuesta que escribe cuenta como una. Tú eliges 1, 2 o 3 respuestas por comentario, así gastas menos cuando solo necesitas una. Las respuestas rápidas son gratis.' },
  { q: '¿Qué se envía a su servidor?', a: 'Solo cuando presionas “Draft a reply” o “Draft a comment”: el comentario que elegiste (o, para un comentario nuevo, el texto de la publicación), el texto de la publicación y tu configuración de voz. Van a un servicio de IA (Anthropic) que escribe los borradores. Nosotros solo guardamos la cantidad de borradores, no tus comentarios ni tus respuestas. Tu historial se queda en tu navegador. Tus voces se respaldan con tu clave (puedes apagarlo), para recuperarlas si reinstalas.' },
  { q: '¿Lee mensajes privados?', a: 'No. Aurora Reply está hecha solo para comentarios públicos.' },
  { q: '¿Qué plataformas e idiomas?', a: 'Facebook, Instagram y TikTok en Chrome y navegadores Chromium, en una computadora. Encuentra comentarios en español, inglés, francés, portugués, alemán, italiano, neerlandés, japonés, chino, coreano, árabe, ruso, turco y más.' },
  { q: '¿Cuánto cuesta?', a: 'Una prueba gratis de 3 días con todas las funciones, y después 10 respuestas gratis cada mes. ¿Necesitas más? Compra un paquete (un solo pago, dura 12 meses) o suscríbete por mes: con la suscripción cada respuesta sale mucho más barata. Los precios están arriba, en la sección de planes.' },
  { q: 'Algo no funciona. ¿Qué hago?', a: 'Presiona “Report a problem” dentro del panel: abre nuestro canal de Telegram o un correo y copia los detalles técnicos. Facebook, Instagram y TikTok cambian sus páginas a menudo, y así nos enteramos.' },
];
const U = { textDecoration: 'underline' };

export default function ReplyEs() {
  return (
    <main className="rpage">
      <section className="rhero"><div className="wrap rgrid">
        <div>
          <div className="rtitle"><Image src="/reply-icon.png" alt="Icono de Aurora Reply" width={72} height={72} className="ricon" /></div>
          <span className="eyebrow">Respuestas con IA · 3 días gratis</span>
          <h1>Aurora <em>Reply</em></h1>
          <p className="lead">{REPLY.tagline}</p>
          <div className="cta">
            {REPLY.store ? <a className="btn primary lg" href={REPLY.store} target="_blank" rel="noopener noreferrer">Agregar a Chrome <span className="arrow">↗</span></a> : null}
            <Link className={'btn lg' + (REPLY.store ? '' : ' primary')} href="/es/signup/?next=reply">Empezar mi prueba gratis <span className="arrow">→</span></Link>
            <a className="btn lg" href="#plans">Ver planes</a>
            <a className="demo" href="#how"><span className="play">▶</span>Cómo funciona</a>
          </div>
          <p className="fine">Chrome y navegadores Chromium en una computadora · Nunca envía nada: Enviar lo presionas tú<br />Cuenta gratis · La prueba no pide tarjeta · Después, 10 respuestas gratis al mes</p>
          <div className="platforms"><PlatformRow size="md" /></div>
        </div>
        <figure className="rshot"><Image src="/reply-panel.png" alt="El panel de Aurora Reply en una publicación: el comentario y tres respuestas editables con la voz del dueño" width={1280} height={800} priority /></figure>
      </div></section>

      <section className="block" style={{ paddingBottom: 0 }}><div className="wrap">
        <div className="section-head"><div><span className="eyebrow">Míralo en 15 segundos</span><h2>Del comentario a <em>una respuesta que escribirías tú.</em></h2></div></div>
        <div className="vidwrap"><video controls preload="none" playsInline poster="/video/aurora-reply-ad-poster.jpg" aria-label="Una demostración de 15 segundos de Aurora Reply, en inglés: abre un comentario, pide tres respuestas con tu voz, elige una y presiona Enviar tú mismo"><source src="/video/aurora-reply-ad.mp4" type="video/mp4" />Tu navegador no puede reproducir este video.</video></div>
        <p className="muted center" style={{ fontSize: 13, marginTop: 10 }}>Video en inglés, con comentarios inventados. Aurora Reply nunca envía una respuesta por ti.</p>
      </div></section>

      <section className="block" id="how"><div className="wrap">
        <div className="section-head"><div><span className="eyebrow">Cómo funciona</span><h2>Tres clics, del comentario<br />a <em>tu respuesta.</em></h2></div>
          <p className="side">Para quienes tienen más comentarios que tiempo.</p></div>
        <div className="rsteps">{REPLY.steps.map(s => <div key={s.n} className="rstep"><span className="n">{s.n}</span><h3>{s.title}</h3><p>{s.text}</p></div>)}</div>
      </div></section>

      <section className="block" style={{ paddingTop: 0 }}><div className="wrap">
        <div className="section-head"><div><span className="eyebrow">Qué incluye</span><h2>Más que un <em>botón de responder.</em></h2></div></div>
        <div className="rfeat">{REPLY.features.map(f => <div key={f.title} className="rf"><span className="ic">{f.icon}</span><b>{f.title}</b><p>{f.text}</p></div>)}</div>
      </div></section>

      <section className="block" style={{ paddingTop: 0 }}><div className="wrap">
        <div className="rdash">
          <figure><Image src="/reply-dashboard.png" alt="El panel de Aurora Reply: uso, estadísticas, gráfico de actividad y respuestas recientes" width={1280} height={800} /><figcaption>Tu panel: uso, tiempo ahorrado y actividad.</figcaption></figure>
          <figure><Image src="/reply-history.png" alt="El historial de respuestas, con búsqueda y exportación" width={1280} height={800} /><figcaption>Tu historial: puedes buscar y exportar, y es privado, en tu navegador.</figcaption></figure>
        </div>
      </div></section>

      <section className="block" id="plans" style={{ paddingTop: 0 }}><div className="wrap">
        <div className="section-head"><div><span className="eyebrow">Precios</span><h2>Empieza gratis. Paga solo si <em>necesitas más.</em></h2></div>
          <p className="side">Tu clave llega con una cuenta gratis. Úsala en la extensión, en tu computadora.</p></div>
        <ReplyPlans />
      </div></section>

      <section className="block" style={{ paddingTop: 0 }}><div className="wrap">
        <div className="rcallout"><div><span className="eyebrow" style={{ color: '#fbbf24' }}>Privada por diseño</span><h2>Tú tienes el control.</h2></div>
          <ul><li>Solo lee un comentario o una publicación cuando presionas <b>Draft a reply</b> o <b>Draft a comment</b>.</li><li>Nunca presiona Enviar, nunca lee mensajes privados y nunca pide tu contraseña.</li><li>Tu historial se queda en tu navegador. Tus voces y respuestas rápidas se respaldan con tu clave para recuperarlas si reinstalas; puedes apagarlo. Aparte de eso, nuestro servidor solo guarda la cantidad de borradores.</li></ul>
          <p>Lee la <Link href="/legal/privacy">política de privacidad</Link> (en inglés).</p></div>
      </div></section>

      <section className="block" style={{ paddingTop: 0 }}><div className="wrap">
        <div className="section-head"><div><span className="eyebrow">La familia Aurora</span><h2>Crece, reúne datos <em>y responde.</em></h2></div>
          <p className="side">Aurora Reply funciona muy bien junto a nuestras otras herramientas.</p></div>
        <div className="rfam">
          <Link className="rf" href="/es/extract"><span className="ic">📥</span><b>Aurora Extract <span className="freetag">Gratis</span></b><p>{EXTRACT.tagline}</p></Link>
          <Link className="rf" href="/es/pricing"><span className="ic">✳</span><b>Los tres estudios Aurora</b><p>Facebook, Instagram y TikTok: me gusta, comentarios, seguir y más, a un ritmo humano. 3 días gratis.</p></Link>
        </div>
      </div></section>

      <section className="block" style={{ paddingTop: 0 }}><div className="wrap faqgrid">
        <div><span className="eyebrow">Buenas preguntas</span><h2>Antes de<br />empezar.</h2>
          <p className="muted" style={{ marginTop: 14 }}>¿Errores, ideas o preguntas? <a href={SUPPORT.telegram} target="_blank" rel="noopener noreferrer" style={U}>Entra en nuestro canal de Telegram</a> o escribe a <a href={`mailto:${SUPPORT.email}`} style={U}>{SUPPORT.email}</a>.</p></div>
        <Faq items={FAQ_R} />
      </div></section>
    </main>
  );
}
