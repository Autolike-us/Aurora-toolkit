import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ExtractIcon } from '@/components/ExtractIcon';
import { Faq } from '@/components/Faq';
import { DemoVideo } from '@/components/DemoVideo';
import { PlatformIcon } from '@/components/PlatformIcon';
import { EXTRACT_ES as EXTRACT } from '@/lib/products.es';
import { pageMeta } from '@/lib/seo';
import { SUPPORT } from '@/lib/support';

export const metadata: Metadata = pageMeta({ title: 'Aurora Extract — extractor de datos gratis', description: 'Extensión gratis para Chrome: reúne datos públicos de Facebook, Instagram y TikTok (perfiles, grupos, Marketplace, publicaciones, comentarios, seguidores), descarga fotos y videos, y da una nota a cualquier perfil. Exporta a CSV, Excel y JSON.', path: '/es/extract/' });

const FAQ_X = [
  { q: '¿Aurora Extract es gratis de verdad?', a: 'Sí. Sin cuenta, sin tarjeta, sin fecha límite y sin tope de usos. Es la compañera gratis de los estudios Aurora de pago.' },
  { q: '¿Por qué se abre una ventana pequeña?', a: 'Cada trabajo ocurre en su propia ventana pequeña de Aurora, así tu pestaña queda libre. Deja esa ventana a la vista mientras trabaja: Chrome pausa una ventana tapada o minimizada, y entonces el sitio deja de cargar.' },
  { q: '¿Envía mis datos a algún lado?', a: 'No. No hay servidor. Todo lo que reúnes se guarda en tu propio navegador y lo exportas tú. Nunca vemos tu cuenta, tus cookies ni tus resultados.' },
  { q: '¿Qué datos puede reunir?', a: 'Solo lo que tu propia cuenta ya puede ver: perfiles y páginas públicos, grupos a los que perteneces, anuncios de Marketplace, publicaciones, comentarios y las listas de seguidores, seguidos y amigos que la plataforma te muestra. Los correos y teléfonos de negocios se reúnen solo cuando se muestran en público (biografía, sección de información, texto del anuncio, botones de contacto).' },
  { q: '¿Qué es el chequeo (Health check)?', a: 'Aurora Audit viene dentro de Aurora Extract. Abre un perfil o una página, elige Health check, y lee la biografía, el enlace y los datos de contacto, además de las últimas 10, 20 o 30 publicaciones. Recibes una nota de 0 a 100, el detalle de cinco áreas y una lista corta de los arreglos que más subirían tu nota. Puedes copiar el resumen o exportarlo a CSV, Excel o JSON.' },
  { q: '¿El chequeo usa IA o envía mi perfil a algún lado?', a: 'No. La nota se calcula en tu propia computadora con reglas simples y transparentes: no se sube nada y no hay ningún servicio de IA. Si quieres, puedes presionar “Copy audit for AI” y pegar el resumen en getaurorastudios.com/audit-ai (en inglés) para recibir ideas de biografía y textos; ese es un paso aparte en nuestro sitio, usa tu saldo de Aurora Reply y solo envía lo que decidas pegar. Los valores de referencia (por ejemplo, cada cuánto publicar) son una guía, no reglas, y cada tema es distinto.' },
  { q: '¿Puede meter mi cuenta en problemas?', a: 'Las plataformas restringen la actividad automática. Aurora Extract lee páginas a un ritmo humano (Gentle, Normal o Fast; Gentle es el más suave) y se detiene ante los avisos, pero ninguna herramienta puede prometer que tu cuenta nunca será limitada. Lee nuestro aviso sobre las plataformas (en inglés) y úsala con responsabilidad.' },
  { q: '¿Cómo la instalo?', a: 'Lo más fácil es la Chrome Web Store: abre la ficha, presiona Agregar a Chrome y fija el icono. ¿Prefieres instalarla tú? Descarga el zip, descomprímelo en una carpeta que conserves, abre chrome://extensions, activa el Modo de desarrollador, presiona Cargar descomprimida y elige la carpeta. Es la misma extensión.' },
  { q: 'Algo no salió bien. ¿Qué hago?', a: 'Presiona “Copy debug report” dentro de la extensión y publícalo en nuestro canal de Telegram (o mándalo por correo). Facebook, Instagram y TikTok cambian sus páginas a menudo, y así nos enteramos.' },
];
const U = { textDecoration: 'underline' };

export default function ExtractEs() {
  return (
    <main className="xpage">
      <section className="xhero"><div className="wrap">
        <div className="xtitle"><ExtractIcon size={72} /><span className="freetag big">Gratis</span></div>
        <span className="eyebrow">Gratis para todos</span>
        <h1>Aurora <em>Extract</em></h1>
        <p className="lead">{EXTRACT.tagline} Una extensión, tres plataformas: elige una, abre una página y presiona empezar. <a href="#health" style={U}>Incluye un chequeo gratis de perfil.</a></p>
        <div className="cta">
          <a className="btn primary lg" href={EXTRACT.store} target="_blank" rel="noopener noreferrer">Agregar a Chrome — es gratis <span className="arrow">↗</span></a>
          <a className="btn lg" href={EXTRACT.zip} download>Descargar zip · v{EXTRACT.version} <span className="arrow">↓</span></a>
          <a className="demo" href="#install"><span className="play">▶</span>Cómo instalarla</a>
        </div>
        <p className="fine">Chrome y navegadores Chromium (Edge, Brave) en una computadora · Sin cuenta · Tus datos nunca salen de tu computadora</p>
      </div></section>

      <section className="block" id="video" style={{ paddingBottom: 0 }}><div className="wrap">
        <div className="section-head"><div><span className="eyebrow">Míralo en 25 segundos</span><h2>De una página <em>a una hoja de cálculo.</em></h2></div></div>
        <DemoVideo name="aurora-extract-promo" label="Un video de 25 segundos de Aurora Extract, en inglés: elige una página, decide qué reunir y descarga la tabla en CSV, Excel o JSON" fallback="Tu navegador no puede reproducir este video." />
        <p className="muted center" style={{ fontSize: 13, marginTop: 10 }}>Video en inglés, con datos de ejemplo.</p>
      </div></section>

      <section className="block"><div className="wrap">
        <div className="section-head">
          <div><span className="eyebrow">Qué reúne</span><h2>Todo lo que copiarías a mano,<br /><em>en un clic.</em></h2></div>
          <p className="side">Solo la información que tu propia cuenta ya puede ver. Con fotos y videos.</p>
        </div>
        <div className="xgrid">
          {EXTRACT.platforms.map(pl => (
            <article key={pl.id} className="pcard xcard">
              <div className="top"><PlatformIcon id={pl.id} size="lg" /><span className="meta">{pl.id}</span></div>
              <ul className="xlist">{pl.items.map(i => <li key={i}>{i}</li>)}</ul>
            </article>
          ))}
        </div>
        <div className="xexports">{EXTRACT.exports.map(e => <span key={e} className="chip">{e}</span>)}</div>
      </div></section>

      <section className="block" id="health" style={{ paddingTop: 10 }}><div className="wrap">
        <div className="section-head">
          <div><span className="eyebrow">Incluido · gratis</span><h2>¿Qué tan sano está<br /><em>tu perfil o tu página?</em></h2></div>
          <p className="side">{EXTRACT.audit.tagline} Abre un perfil, elige <b>Health check</b> y recibe tu nota en cerca de un minuto.</p>
        </div>
        <div className="auditx">
          <div className="auditx-list">
            {EXTRACT.audit.checks.map(c => (
              <div key={c.title} className="auditx-item"><span className="ic">{c.icon}</span><div><b>{c.title}</b><p>{c.text}</p></div></div>
            ))}
            <p className="note" style={{ marginTop: 6 }}>Funciona en páginas y perfiles de Facebook, perfiles de Instagram y perfiles de TikTok. Elige Quick (10), Standard (20) o Deep (30) publicaciones. La nota se calcula en tu propia computadora: sin IA y sin subir nada.</p>
          </div>
          <figure className="auditx-shot">
            <Image src="/extract-audit.png" alt="Un informe de ejemplo de Aurora Audit, en inglés: una nota de 69 sobre 100, con los cinco arreglos principales y el detalle" width={814} height={703} />
            <figcaption>Informe de ejemplo con datos inventados.</figcaption>
          </figure>
        </div>
      </div></section>

      <section className="block" id="how-extract" style={{ paddingTop: 10 }}><div className="wrap workflow">
        <div>
          <span className="eyebrow">Cómo funciona</span>
          <h2>Abre. Elige.<br /><em>Descarga.</em></h2>
          <p className="lead">Tranquila y fácil de entender, la primera vez y la número quinientos.</p>
        </div>
        <div className="steps">
          <div className="step"><span className="n">01</span><div><h3>Abre la página que quieres</h3><p>Un perfil, un grupo, Marketplace, una publicación, un hashtag. Aurora Extract la reconoce, te ofrece lo que se puede reunir y abre por ti la sección correcta (como los miembros de un grupo).</p></div></div>
          <div className="step"><span className="n">02</span><div><h3>Elige velocidad y cantidad</h3><p>Decide cuántos elementos, y Gentle, Normal o Fast. Mira el avance en vivo y detente cuando quieras: lo que ya reunió se conserva.</p></div></div>
          <div className="step"><span className="n">03</span><div><h3>Exporta</h3><p>Busca y filtra los resultados, y descarga CSV, Excel o JSON, o un ZIP con todas las fotos y los videos.</p></div></div>
        </div>
      </div></section>

      <section className="block" id="install" style={{ paddingTop: 10 }}><div className="wrap">
        <h2 style={{ fontSize: 32, marginBottom: 18 }}>Instálala en cerca de un minuto</h2>
        <div className="dlsteps">
          <div className="step-card"><h3>Agrégala desde la Chrome Web Store</h3><p className="muted" style={{ marginTop: 8 }}>Presiona <b>Agregar a Chrome</b> en la ficha y confirma. Chrome la mantiene al día por ti.</p><p style={{ marginTop: 12 }}><a className="btn primary" href={EXTRACT.store} target="_blank" rel="noopener noreferrer">Agregar a Chrome <span className="arrow">↗</span></a></p></div>
          <div className="step-card"><h3>Fija el icono</h3><p className="muted" style={{ marginTop: 8 }}>Presiona el icono de rompecabezas en Chrome y fija <b>Aurora Extract</b> para tenerla siempre a un clic.</p></div>
          <div className="step-card"><h3>Abre una página y listo</h3><p className="muted" style={{ marginTop: 8 }}>Abre Facebook, Instagram o TikTok, presiona el icono y elige qué reunir.</p></div>
        </div>
        <details className="faq" style={{ marginTop: 22 }}><summary style={{ cursor: 'pointer', fontWeight: 700 }}>¿Prefieres instalarla tú? Usa el zip</summary>
          <p className="muted" style={{ marginTop: 10 }}>Presiona <a href={EXTRACT.zip} download style={U}>Descargar zip</a>, descomprímelo en una carpeta que vayas a conservar, abre <code>chrome://extensions</code>, activa el <b>Modo de desarrollador</b>, presiona <b>Cargar descomprimida</b> y elige la carpeta. Para actualizar, descarga el zip nuevo, reemplaza los archivos de la carpeta y presiona el icono de recargar.</p></details>
      </div></section>

      <section className="block" style={{ paddingTop: 10 }}><div className="wrap">
        <div className="closing" style={{ flexWrap: 'wrap', gap: 20 }}>
          <p><span className="star">✳</span><span>¿Encontraste a las personas correctas? Los <b>estudios Aurora</b> pueden dar me gusta, seguir y comentar por ti, a un ritmo humano y con 3 días gratis.</span></p>
          <Link className="btn primary" href="/es/pricing">Ver los estudios <span className="arrow">→</span></Link>
        </div>
      </div></section>

      <section className="block" style={{ paddingTop: 10 }}><div className="wrap faqgrid">
        <div><span className="eyebrow">Buenas preguntas</span><h2>Antes de<br />descargar.</h2>
          <p className="muted" style={{ marginTop: 14 }}>¿Errores, funciones o ideas? <a href={SUPPORT.telegram} target="_blank" rel="noopener noreferrer" style={U}>Entra en nuestro canal de Telegram</a>.</p></div>
        <Faq items={FAQ_X} />
      </div></section>
    </main>
  );
}
