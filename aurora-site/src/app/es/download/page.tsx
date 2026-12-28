import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ExtractIcon } from '@/components/ExtractIcon';
import { PlatformIcon } from '@/components/PlatformIcon';
import { EXTRACT_ES as EXTRACT, PRODUCTS_ES, REPLY_ES as REPLY } from '@/lib/products.es';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({ title: 'Descargar e instalar', description: 'Instala Aurora Reply y Aurora Extract desde la Chrome Web Store, y descarga los estudios Aurora para Facebook, Instagram y TikTok.', path: '/es/download/' });

const STORE: Record<string, string | undefined> = { facebook: process.env.NEXT_PUBLIC_CWS_FACEBOOK, instagram: process.env.NEXT_PUBLIC_CWS_INSTAGRAM, tiktok: process.env.NEXT_PUBLIC_CWS_TIKTOK };
const U = { textDecoration: 'underline' };

export default function Descargar() {
  return (
    <main><section className="block"><div className="wrap">
      <span className="eyebrow">Descargar</span>
      <h1 style={{ fontSize: 'clamp(34px,5vw,52px)', margin: '8px 0 12px' }}>Instala Aurora en cerca de un minuto</h1>
      <p className="lead">Reply y Extract se instalan desde la Chrome Web Store. Los tres estudios se descargan desde tu cuenta, donde también está tu clave de licencia.</p>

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
            {STORE[p.id] ? <a className="btn primary" href={STORE[p.id]} target="_blank" rel="noreferrer">Agregar desde la Chrome Web Store</a> : <span className="note">Se instala con un archivo zip en cerca de un minuto.</span>}
            <Link className="btn" href="/account">Descargar desde mi cuenta</Link>
          </article>))}
      </div>

      <h2 style={{ margin: '60px 0 18px', fontSize: 30 }}>Instalar un estudio, paso a paso</h2>
      <div className="dlsteps">
        <div className="step-card"><h3>Descarga y descomprime</h3><p className="muted" style={{ marginTop: 8 }}>En <Link href="/account" style={U}>Mi cuenta</Link> (en inglés), presiona “Download .zip” y descomprime el archivo en una carpeta que vayas a conservar.</p></div>
        <div className="step-card"><h3>Cárgalo en Chrome</h3><p className="muted" style={{ marginTop: 8 }}>Abre <code>chrome://extensions</code>, activa el <b>Modo de desarrollador</b>, presiona <b>Cargar descomprimida</b> y elige la carpeta.</p></div>
        <div className="step-card"><h3>Pon tu licencia</h3><p className="muted" style={{ marginTop: 8 }}>Presiona el icono de Aurora, abre el estudio y pega tu clave en el cuadro <b>License</b>. Tu prueba o tu plan se activa de inmediato.</p></div>
      </div>
      <p className="note" style={{ marginTop: 22 }}>Después abre <b>Start here</b> en el menú del estudio: siete pasos cortos, también en español. ¿Vas a actualizar? Descarga el zip nuevo, reemplaza los archivos de la carpeta y presiona el icono de recargar en <code>chrome://extensions</code>.</p>
    </div></section></main>
  );
}
