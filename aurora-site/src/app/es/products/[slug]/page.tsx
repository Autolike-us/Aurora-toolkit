import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DemoVideo } from '@/components/DemoVideo';
import { PlatformIcon } from '@/components/PlatformIcon';
import { TRIAL_DAYS } from '@/lib/pricing';
import { COMMON_FEATURES_ES, PRODUCTS_ES } from '@/lib/products.es';
import { pageMeta } from '@/lib/seo';

const get = (slug: string) => PRODUCTS_ES.find(p => p.slug === slug);
export const generateStaticParams = () => PRODUCTS_ES.map(p => ({ slug: p.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = get((await params).slug);
  return p ? pageMeta({ title: p.name, description: p.description, path: `/es/products/${p.slug}/` }) : {};
}

export default async function Estudio({ params }: { params: Promise<{ slug: string }> }) {
  const p = get((await params).slug);
  if (!p) notFound();
  return (
    <main style={{ ['--a' as string]: p.accent, ['--b' as string]: p.accent2 }}>
      <section className="hero"><div className="wrap grid">
        <div>
          <span className="eyebrow inline-id plain"><PlatformIcon id={p.id} size="md" />Estudio {p.short}</span>
          <h1 style={{ fontSize: 'clamp(31px,3.4vw,46px)' }}>{p.tagline}</h1>
          <div className="cta" style={{ marginTop: 28 }}>
            <Link className="btn primary lg" href="/es/signup">Probar gratis {TRIAL_DAYS} días <span className="arrow">→</span></Link>
            <a className="btn lg" href={p.store} target="_blank" rel="noopener noreferrer">Agregar a Chrome <span className="arrow">↗</span></a>
            <Link className="demo" href="/es/pricing"><span className="play">$</span>Ver precios</Link>
          </div>
          <p className="fine">Funciona en {p.site} con Chrome, Edge y Brave · La prueba no pide tarjeta, luego $10 al mes<br />{p.short} restringe la actividad automática, así que mantén números bajos: lee el <Link href="/legal/disclaimer" style={{ textDecoration: 'underline' }}>aviso sobre las plataformas</Link> (en inglés).</p>
        </div>
        <figure className="pshot"><Image src={`/studios/${p.id}-dashboard-2.webp`} alt={`El Estudio ${p.short} de Aurora después de una vista previa: una lista de acciones para aprobar, con casillas`} width={1280} height={800} priority /><figcaption>Después de una vista previa: no se envió nada, y tú eliges qué hacer de verdad.</figcaption></figure>
      </div></section>

      <section className="block" id="video" style={{ paddingBottom: 0 }}><div className="wrap">
        <div className="section-head"><div><span className="eyebrow">Míralo en 25 segundos</span><h2>El Estudio {p.short} <em>en acción.</em></h2></div></div>
        <DemoVideo name={`aurora-${p.id}-promo`} label={`Un video de 25 segundos de Aurora para ${p.short}, en inglés: mira la lista, apruébala y recibe respuestas sugeridas`} fallback="Tu navegador no puede reproducir este video." />
        <p className="muted center" style={{ fontSize: 13, marginTop: 10 }}>Video en inglés, con datos de ejemplo. No se envía nada hasta que tú lo apruebes.</p>
      </div></section>

      <section className="block"><div className="wrap">
        <span className="eyebrow">Qué hace</span><h2>Qué puede hacer el Estudio {p.short}</h2>
        <div className="features two">{p.actions.map(a => <div className="feature" key={a.title}><h3>{a.title}</h3><p>{a.text}</p></div>)}</div>
        <h3 className="subhead">Más en el Estudio {p.short}</h3>
        <div className="features two">{p.extras.map(a => <div className="feature tint" key={a.title}><h3>{a.title}</h3><p>{a.text}</p></div>)}</div>
      </div></section>

      <section className="block"><div className="wrap">
        <span className="eyebrow">Dentro del estudio</span><h2>Míralo antes de probarlo</h2>
        <p className="sdash-lead">Pantallas reales con datos de ejemplo. Los menús están en inglés; la guía de inicio (Start here) también está en español.</p>
        <div className="sshots">
          <figure><Image src={`/studios/${p.id}-replies-2.webp`} alt={`El ayudante de respuestas del Estudio ${p.short}: un comentario que pregunta el precio, con una respuesta sugerida`} width={1000} height={700} /><figcaption><b>Ayudante de respuestas.</b> Comentarios nuevos con una respuesta sugerida. La envías tú.</figcaption></figure>
          <figure><Image src={`/studios/${p.id}-best-2.webp`} alt={`${p.best} en el Estudio ${p.short}: una tabla con los números de cada publicación`} width={1000} height={700} /><figcaption><b>{p.best}.</b> Lo que funcionó, en una tabla.</figcaption></figure>
          <figure className="pop"><Image src={`/studios/${p.id}-popup-2.webp`} alt={`La ventana pequeña del Estudio ${p.short}: una vista previa en marcha, con Pausa y Detener`} width={360} height={525} /><figcaption><b>Ventana pequeña.</b> Avance, pausa y detener.</figcaption></figure>
        </div>
      </div></section>

      <section className="block"><div className="wrap">
        <span className="eyebrow">En cada estudio</span><h2>Incluido en los tres</h2>
        <div className="features">{COMMON_FEATURES_ES.map(f => <div className="feature" key={f.title}><div className="ic">{f.icon}</div><h3>{f.title}</h3><p>{f.text}</p></div>)}</div>
      </div></section>

      <section><div className="wrap"><div className="closing"><p><span className="star">✳</span>Empieza con una vista previa gratis. No se envía nada hasta que tú lo digas.</p><Link className="btn primary" href="/es/signup">Empezar gratis <span className="arrow">→</span></Link></div></div></section>
    </main>
  );
}
