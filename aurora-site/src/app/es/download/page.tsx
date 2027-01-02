import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ExtractIcon } from '@/components/ExtractIcon';
import { PlatformIcon } from '@/components/PlatformIcon';
import { EXTRACT_ES as EXTRACT, PRODUCTS_ES, REPLY_ES as REPLY } from '@/lib/products.es';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({ title: 'Descargar e instalar', description: 'Instala los estudios Aurora para Facebook, Instagram y TikTok, Aurora Reply y Aurora Extract desde la Chrome Web Store.', path: '/es/download/' });

const U = { textDecoration: 'underline' };

export default function Descargar() {
  return (
    <main><section className="block"><div className="wrap">
      <span className="eyebrow">Descargar</span>
      <h1 style={{ fontSize: 'clamp(34px,5vw,52px)', margin: '8px 0 12px' }}>Instala Aurora en cerca de un minuto</h1>
      <p className="lead">Las cinco extensiones de Aurora se instalan desde la Chrome Web Store. Tu clave de licencia para los estudios y Reply está en tu cuenta.</p>

      <article className="freebanner" style={{ marginTop: 30 }}>
        <ExtractIcon size={72} />
        <div className="txt"><span className="eyebrow" style={{ marginBottom: 6 }}><span className="freetag">Gratis</span> Sin cuenta</span><h3 style={{ fontSize: 26 }}>Aurora Extract</h3><p>El extractor de datos gratis, 3 en 1, para Facebook, Instagram y TikTok, con un chequeo de perfil incluido.</p></div>
        <div className="act"><a className="btn primary" href={EXTRACT.store} target="_blank" rel="noopener noreferrer">Agregar a Chrome — gratis ↗</a><a className="btn" href={EXTRACT.zip} download>Descargar zip · v{EXTRACT.version}</a><Link className="linkarrow" href="/es/extract">Detalles →</Link></div>
      </article>

      <article className="freebanner orange" style={{ marginTop: 18 }}>
        <Image src="/reply-icon.png" alt="" width={72} height={72} style={{ borderRadius: 18 }} />
        <div className="txt"><span className="eyebrow" style={{ marginBottom: 6 }}>Respuestas con tu voz</span><h3 style={{ fontSize: 26 }}>Aurora Reply</h3><p>Escribe borradores de respuestas, y comentarios nuevos en publicaciones, para Facebook, Instagram y TikTok. Tú lees, editas y presionas Enviar. Incluye una prueba gratis: actívala con la clave de licencia de tu cuenta.</p></div>
        <div className="act">{REPLY.store ? <a className="btn primary" href={REPLY.store} target="_blank" rel="noopener noreferrer">Agregar a Chrome ↗</a> : null}<a className={'btn' + (REPLY.store ? '' : ' primary')} href={REPLY.zip} download>Descargar zip · v{REPLY.version}</a><Link className="linkarrow" href="/es/reply">Detalles →</Link></div>
      </article>

      <div className="products" style={{ marginTop: 34 }}>
        {PRODUCTS_ES.map(p => (
          <article key={p.id} className="pcard" style={{ ['--a' as string]: p.accent, ['--b' as string]: p.accent2 }}>
            <div className="top"><PlatformIcon id={p.id} size="lg" /><span className="meta">Extensión de Chrome</span></div><h3>Estudio {p.short}</h3>
            <a className="btn primary" href={p.store} target="_blank" rel="noopener noreferrer">Agregar a Chrome ↗</a>
            <Link className="btn" href={`/es/products/${p.slug}`}>Detalles</Link>
          </article>))}
      </div>

      <h2 style={{ margin: '60px 0 18px', fontSize: 30 }}>Instalar un estudio, paso a paso</h2>
      <div className="dlsteps">
        <div className="step-card"><h3>Agrégalo a Chrome</h3><p className="muted" style={{ marginTop: 8 }}>Presiona <b>Agregar a Chrome</b> en el estudio que quieras y confirma. Chrome lo mantiene al día por ti.</p></div>
        <div className="step-card"><h3>Copia tu clave de licencia</h3><p className="muted" style={{ marginTop: 8 }}>Crea una cuenta gratis o entra, y copia la clave en <Link href="/account" style={U}>Mi cuenta</Link> (en inglés). La prueba no pide tarjeta.</p></div>
        <div className="step-card"><h3>Pon tu licencia</h3><p className="muted" style={{ marginTop: 8 }}>Presiona el icono de Aurora, abre el estudio y pega tu clave en el cuadro <b>License</b>. Tu prueba o tu plan se activa de inmediato.</p></div>
      </div>
      <p className="note" style={{ marginTop: 22 }}>Después abre <b>Start here</b> en el menú del estudio: siete pasos cortos, también en español.</p>
      <details className="faq" style={{ marginTop: 22 }}><summary style={{ cursor: 'pointer', fontWeight: 700 }}>¿Ya usas un estudio instalado con un zip?</summary>
        <p className="muted" style={{ marginTop: 10 }}>Sigue funcionando. Para actualizarlo, descarga el zip nuevo en <Link href="/account" style={U}>Mi cuenta</Link>, reemplaza los archivos de la carpeta y presiona el icono de recargar en <code>chrome://extensions</code>. La versión de la tienda es una copia aparte: tus tareas guardadas, listas e historial no pasan a ella. Si cambias, apaga la copia vieja para que solo funcione una.</p></details>
    </div></section></main>
  );
}
