import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ExtractIcon } from '@/components/ExtractIcon';
import { Faq } from '@/components/Faq';
import { Offer } from '@/components/Offer';
import { PlatformRow } from '@/components/PlatformIcon';
import { PricingPlans } from '@/components/PricingPlans';
import { ProductCards } from '@/components/ProductCards';
import { StudioMock } from '@/components/StudioMock';
import { WebBanner } from '@/components/WebBanner';
import { TRIAL_DAYS } from '@/lib/pricing';
import { COMMON_FEATURES_ES, EXTRACT_ES as EXTRACT, REPLY_ES as REPLY } from '@/lib/products.es';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = { ...pageMeta({ title: 'Aurora: herramientas para Facebook, Instagram y TikTok', description: 'Extensiones de navegador que dan me gusta, comentan y siguen en Facebook, Instagram y TikTok a un ritmo tranquilo, y te ayudan a responder comentarios. Vista previa primero. 3 días gratis.', path: '/es/' }), title: { absolute: 'Aurora: herramientas para Facebook, Instagram y TikTok' } };

const NEWS = [
  { icon: '🔎', title: 'Buscador de clientes', text: 'Personas de tus propios grupos que piden algo que tú ofreces. Les respondes tú.', where: 'Estudio Facebook', slug: 'facebook' },
  { icon: '↔️', title: 'Quién no te sigue de vuelta', text: 'Compara tus listas de seguidores y seguidos. Tú decides a quién dejar de seguir.', where: 'Estudio Instagram', slug: 'instagram' },
  { icon: '📈', title: 'Tus mejores videos', text: 'Tus videos por vistas, me gusta y me gusta por cada 100 vistas.', where: 'Estudio TikTok', slug: 'tiktok' },
];

export default function Inicio() {
  return (
    <main>
      <section className="hero"><div className="wrap grid">
        <div>
          <span className="eyebrow"><span className="star">✳</span>Menos trabajo repetido. Más posibilidades.</span>
          <h1 style={{ fontSize: 'clamp(36px,4.3vw,62px)', lineHeight: 1.05 }}>Extensiones de navegador para crecer en <em>Facebook, Instagram y TikTok</em></h1>
          <p className="lead">Da me gusta, comenta y sigue a un ritmo tranquilo, responde tus comentarios y mira qué funciona. Aurora te muestra una lista primero. Tú la apruebas, y solo entonces actúa.</p>
          <div className="cta">
            <Link className="btn primary lg" href="/es/signup">Empezar mis {TRIAL_DAYS} días gratis <span className="arrow">→</span></Link>
            <a className="demo" href="#how"><span className="play">↓</span>Mira cómo funciona</a>
          </div>
          <p className="fine">Los tres estudios incluidos. La prueba no pide tarjeta.<br /><Offer on="Después, $10 al mes por los tres — oferta de lanzamiento. Cancela cuando quieras." off="Después, desde $10 al mes. Cancela cuando quieras." /><br />Las plataformas restringen la actividad automática, así que usa límites sensatos: lee el <Link href="/legal/disclaimer" style={{ textDecoration: 'underline' }}>aviso sobre las plataformas</Link> (en inglés).</p>
          <div className="platforms">
            <span className="cap">Tres plataformas<br />Un mismo estilo</span>
            <PlatformRow size="md" />
            <span className="sep" /><span className="chrome"><i />Hecho para<br />Chrome</span>
          </div>
        </div>
        <StudioMock />
      </div></section>

      <div className="principles"><div className="wrap">
        <span className="lead-in">Herramientas pensadas.<br /><b>Con cuidado.</b></span>
        <p><span>◉</span>Mira antes de actuar</p><p><span>◷</span>Elige tu ritmo</p><p><span>▤</span>Aprueba cada acción</p><p><span>✦</span>Tú tienes el control</p>
      </div></div>

      <section className="block"><div className="wrap">
        <div className="section-head">
          <div><span className="eyebrow">01 / La serie Aurora</span><h2>Tres estudios.<br />Tu forma de trabajar.</h2></div>
          <p className="side">Plataformas distintas. El mismo cuidado. Elige tu estudio y hazlo tuyo.</p>
        </div>
        <ProductCards />
        <p className="fineprint center">Funciona en Chrome, Edge y Brave en una computadora, con la plataforma en inglés. El español es nuevo: empieza con una vista previa.</p>
      </div></section>

      <section className="block" style={{ paddingTop: 0 }}><div className="wrap">
        <span className="eyebrow">Nuevo en diciembre de 2026</span>
        <h2>Más que me gusta y seguidores.</h2>
        <div className="features">{NEWS.map(f => <div className="feature" key={f.title}><div className="ic">{f.icon}</div><h3>{f.title}</h3><p>{f.text}</p><p className="where"><Link href={`/es/products/${f.slug}`}>{f.where} →</Link></p></div>)}</div>
        <p style={{ marginTop: 24 }}><Link className="linkarrow" href="/es/whats-new">Ver todas las novedades →</Link></p>
      </div></section>

      <section className="block" id="free" style={{ paddingTop: 0 }}><div className="wrap">
        <div className="freebanner">
          <ExtractIcon size={84} />
          <div className="txt">
            <span className="eyebrow" style={{ marginBottom: 8 }}>Sin cuenta <span className="freetag">Gratis</span></span>
            <h2>Aurora Extract</h2>
            <p>{EXTRACT.tagline} Una sola extensión para las tres plataformas: perfiles, grupos, Marketplace, publicaciones, comentarios, seguidores y más. Exporta a CSV, Excel o JSON, y recibe un chequeo gratis de tu perfil.</p>
          </div>
          <div className="act">
            <a className="btn primary lg" href={EXTRACT.store} target="_blank" rel="noopener noreferrer">Agregar a Chrome — gratis <span className="arrow">↗</span></a>
            <Link className="linkarrow" href="/es/extract">Mira lo que reúne →</Link>
          </div>
        </div>
      </div></section>

      <section className="block" id="reply" style={{ paddingTop: 0 }}><div className="wrap">
        <div className="replybanner">
          <Image src="/reply-icon.png" alt="Icono de Aurora Reply" width={84} height={84} />
          <div className="txt">
            <span className="eyebrow" style={{ marginBottom: 8, color: '#fbbf24' }}>En la Chrome Web Store</span>
            <h2>Aurora Reply</h2>
            <p>Responde tus comentarios de Facebook, Instagram y TikTok con tu propia voz. Elige 1, 2 o 3 opciones, edita y presiona Enviar tú mismo: nunca publica por ti.</p>
          </div>
          <div className="act">
            {REPLY.store ? <a className="btn primary lg" href={REPLY.store} target="_blank" rel="noopener noreferrer">Agregar a Chrome — gratis <span className="arrow">↗</span></a> : null}
            <Link className="linkarrow" href="/es/reply">Ver Aurora Reply y sus planes →</Link>
          </div>
        </div>
      </div></section>

      <WebBanner />

      <section className="block" id="how"><div className="wrap workflow">
        <div>
          <span className="eyebrow">02 / Más fácil</span>
          <h2>Del primer día<br />a <em>tu propio ritmo.</em></h2>
          <p className="lead">No tienes que dar ninguna contraseña de tus redes. Los estudios trabajan en las pestañas que ya usas.</p>
          <Link className="linkarrow" href="/es/download">Cómo empezar →</Link>
        </div>
        <div className="steps">
          <div className="step"><span className="n">01</span><div><h3>Crea tu cuenta</h3><p>Tu prueba de {TRIAL_DAYS} días empieza de inmediato, sin tarjeta.</p></div></div>
          <div className="step"><span className="n">02</span><div><h3>Instala tus estudios</h3><p>Descárgalos, cárgalos en Chrome y pega tu clave de licencia. Elige una tarea, tus objetivos y un ritmo que te sirva.</p></div></div>
          <div className="step"><span className="n">03</span><div><h3>Mira primero. Luego decide.</h3><p>Ve la lista completa antes. Desmarca lo que no quieras y deja que Aurora haga el resto, con pausa y salto siempre a mano.</p></div></div>
        </div>
      </div></section>

      <section className="block" style={{ paddingTop: 20 }}><div className="wrap">
        <span className="eyebrow">Por qué Aurora</span>
        <h2>Con cuidado desde el inicio.<br /><em>Útil todos los días.</em></h2>
        <div className="features">{COMMON_FEATURES_ES.map(f => <div className="feature" key={f.title}><div className="ic">{f.icon}</div><h3>{f.title}</h3><p>{f.text}</p></div>)}</div>
      </div></section>

      <section className="block" id="pricing" style={{ paddingTop: 20 }}><div className="wrap" style={{ maxWidth: 1360, padding: 0 }}><PricingPlans /></div></section>

      <section className="block" id="faq"><div className="wrap faqgrid">
        <div><span className="eyebrow">04 / Buenas preguntas</span><h2>Todo claro<br />antes de empezar.</h2></div>
        <Faq />
      </div></section>

      <section><div className="wrap"><div className="closing">
        <p><span className="star">✳</span>Un poco más de tiempo para lo que viene.</p>
        <Link className="btn primary" href="/es/signup">Probar Aurora gratis <span className="arrow">→</span></Link>
      </div></div></section>
    </main>
  );
}
