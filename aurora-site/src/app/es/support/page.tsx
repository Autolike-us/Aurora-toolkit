import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { SUPPORT } from '@/lib/support';

export const metadata: Metadata = pageMeta({ title: 'Soporte e ideas', description: 'Informa de un error, pide una función o comparte una idea sobre cualquier extensión de Aurora o este sitio, por Telegram o por correo.', path: '/es/support/' });

export default function Soporte() {
  return (
    <main><section className="block"><div className="wrap">
      <span className="eyebrow">Soporte e ideas</span>
      <h1 style={{ fontSize: 'clamp(34px,5vw,52px)', margin: '8px 0 12px' }}>Cuéntanos qué <em>no funciona</em>, o qué te gustaría ver.</h1>
      <p className="lead">Un solo lugar para los estudios Aurora, Aurora Reply, Aurora Extract y este sitio: informa de errores, pide funciones y comparte ideas con nosotros y con otros usuarios.</p>

      <div className="supportgrid">
        <article className="tgcard">
          <span className="eyebrow">Lo más rápido</span>
          <h2>Entra en el canal de Telegram</h2>
          <p className="muted">“{SUPPORT.telegramName}”: publica un error, pide una función, vota ideas con un 👍 y mira lo que estamos arreglando.</p>
          <a className="btn primary lg" href={SUPPORT.telegram} target="_blank" rel="noopener noreferrer">Abrir Telegram <span className="arrow">↗</span></a>
        </article>
        <article className="tgcard alt">
          <span className="eyebrow">¿Prefieres el correo?</span>
          <h2>{SUPPORT.email}</h2>
          <p className="muted">Pagos, licencias y todo lo privado. Incluye el correo con el que te registraste. Nunca envíes contraseñas.</p>
          <a className="btn lg" href={`mailto:${SUPPORT.email}`}>Escribir a soporte</a>
        </article>
      </div>

      <h2 style={{ margin: '56px 0 18px', fontSize: 30 }}>Cómo informar de un error para que lo arreglemos rápido</h2>
      <div className="dlsteps">
        <div className="step-card"><h3>1 · Copia el informe</h3><p className="muted" style={{ marginTop: 8 }}>En cualquier extensión de Aurora presiona <b>Copy debug report</b> (o <b>Report an issue</b>). Incluye la versión, lo que se ejecutó y lo que falló: sin contraseñas, cookies ni datos personales.</p></div>
        <div className="step-card"><h3>2 · Di qué esperabas</h3><p className="muted" style={{ marginTop: 8 }}>Una frase: “Abrí un grupo y elegí los miembros, pero solo salieron 3”. Una captura de pantalla ayuda.</p></div>
        <div className="step-card"><h3>3 · Envíalo</h3><p className="muted" style={{ marginTop: 8 }}>Pega las dos cosas en nuestro canal de Telegram, o mándalas por correo. Las plataformas cambian sus páginas a menudo, y así nos enteramos.</p></div>
      </div>

      <h2 style={{ margin: '56px 0 14px', fontSize: 30 }}>¿Un estudio se detuvo o saltó algo?</h2>
      <p className="muted" style={{ maxWidth: 760 }}>Abre el estudio y presiona <b>Check Facebook</b>, <b>Check Instagram</b> o <b>Check TikTok</b> en el menú. Muestra qué partes del sitio Aurora todavía reconoce, y no presiona nada. Si ves un captcha o un control de seguridad, resuélvelo tú y espera un día antes de seguir.</p>

      <h2 style={{ margin: '56px 0 14px', fontSize: 30 }}>Funciones e ideas</h2>
      <p className="muted" style={{ maxWidth: 760 }}>Datos nuevos, acciones nuevas, otra plataforma, un diseño mejor: publícalo en el canal. Las ideas más pedidas van primero, y ahí anunciamos antes que en ningún lado lo que ya está listo.</p>
      <p className="note" style={{ marginTop: 22 }}>Por favor, nunca compartas las contraseñas de tus redes, tus claves de licencia ni tus datos de pago en chats públicos.</p>
    </div></section></main>
  );
}
