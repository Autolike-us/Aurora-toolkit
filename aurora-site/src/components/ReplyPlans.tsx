'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api } from '@/lib/client';
import { useLang } from '@/lib/useLang';
import { ReplyBuy } from './ReplyBuy';

interface Item { id: string; name: string; usd: number; replies: number }
interface Plans { enabled: boolean; trialDays: number; trialDaily: number; trialTotal: number; free: number; subs: Item[]; packs: Item[] }
const PREVIEW: Plans = { enabled: true, trialDays: 3, trialDaily: 50, trialTotal: 150, free: 10, subs: [{ id: 'reply', name: 'Standard', usd: 12, replies: 1500 }, { id: 'reply_pro', name: 'Agency', usd: 29, replies: 5000 }], packs: [{ id: 'pack150', name: '150 replies', usd: 5, replies: 150 }, { id: 'pack600', name: '600 replies', usd: 15, replies: 600 }] };
const money = (n: number) => '$' + (Number.isInteger(n) ? n : n.toFixed(2));
const per = (i: Item) => (i.usd / i.replies * 100).toFixed(i.usd / i.replies < 0.01 ? 2 : 1) + '¢';
const short = (n: string) => n.replace(/^Aurora Reply - /, '');

/** The pricing section of the Aurora Reply page. Everything comes from the server's catalog, so prices are changed in one place. */
export function ReplyPlans() {
  const { t, href, lang } = useLang(), num = (n: number) => n.toLocaleString('en-US'), mo = t('/mo', '/mes');
  const plan = (k: Item) => (lang === 'es' ? short(k.name).replace('Standard', 'Estándar').replace('Agency', 'Agencia') : short(k.name));
  const [p, setP] = useState<Plans | null>(process.env.NEXT_PUBLIC_PREVIEW === '1' ? PREVIEW : null);
  const [failed, setFailed] = useState(false);
  useEffect(() => { if (p) return; api<Plans>('/reply/plans').then(r => { if (r.ok) setP(r); else setFailed(true); }); }, [p]);
  if (failed) return <p className="muted">{t('Plans could not be loaded just now. Please refresh in a moment.', 'No se pudieron cargar los planes. Actualiza la página en un momento.')}</p>;
  if (!p) return <p className="muted" aria-busy="true">{t('Loading plans…', 'Cargando planes…')}</p>;
  if (!p.enabled) return <div className="rcallout"><div><h2 style={{ color: '#fff' }}>{t('Plans open soon', 'Los planes abren pronto')}</h2></div><p style={{ gridColumn: 'auto' }}>{t('Aurora Reply plans are being set up. Add the extension from the Chrome Web Store now, and ask us on Telegram or by email if you need a key.', 'Estamos preparando los planes. Agrega la extensión desde la Chrome Web Store y pídenos una clave por Telegram o correo si la necesitas.')}</p></div>;
  return (
    <>
      <div className="rplans">
        <div className="rplan"><span className="rtag s">{t('Start here', 'Empieza aquí')}</span><h3>{t(`${p.trialDays}-day free trial`, `Prueba gratis de ${p.trialDays} días`)}</h3><p className="big">{t('Free', 'Gratis')}</p><ul><li>{t(`Every feature, up to ${p.trialDaily} replies a day (${p.trialTotal} in total)`, `Todas las funciones, hasta ${p.trialDaily} respuestas al día (${p.trialTotal} en total)`)}</li><li>{t('No card needed', 'Sin tarjeta')}</li><li>{t('Starts the first time you use it', 'Empieza la primera vez que la usas')}</li></ul><Link className="btn primary block" href={href('/signup/?next=reply')}>{t('Start free trial', 'Empezar gratis')}</Link></div>
        <div className="rplan"><span className="rtag s">{t('Then', 'Después')}</span><h3>{t('Free plan', 'Plan gratis')}</h3><p className="big">{p.free}<small>{t(' replies a month', ' respuestas al mes')}</small></p><ul><li>{t('Keep using it, just lighter', 'Sigue usándola, con menos respuestas')}</li><li>{t('Renews every month', 'Se renueva cada mes')}</li><li>{t('Upgrade any time', 'Sube de plan cuando quieras')}</li></ul><Link className="btn block" href={href('/signup/?next=reply')}>{t('Create free account', 'Crear cuenta gratis')}</Link></div>
      </div>
      <h3 className="rh">{t('Need more replies? Choose how you pay.', '¿Necesitas más respuestas? Elige cómo pagar.')}</h3>
      <div className="rplans r2">
        <div className="rplan wide"><span className="rtag">{t('Pay as you go', 'Paga por uso')}</span><h3>{t('Reply packs', 'Paquetes de respuestas')}</h3><p className="muted">{t('One-off. Replies last 12 months and are used after your monthly allowance. Best if you reply now and then.', 'Un solo pago. Las respuestas duran 12 meses y se usan después de las de tu mes. Ideal si respondes de vez en cuando.')}</p>
          <div className="rpacks">{p.packs.map(k => <div key={k.id} className="rpack"><b>{num(k.replies)}</b><span>{t('replies', 'respuestas')}</span><em>{money(k.usd)}</em><small>{per(k)} {t('each', 'cada una')}</small><ReplyBuy kind="pack" id={k.id} label={`${t('Buy', 'Comprar')} ${money(k.usd)}`} value={k.usd} /></div>)}</div></div>
        <div className="rplan wide hot"><span className="rtag">{t('Best for regular use', 'Mejor para uso frecuente')}</span><h3>{t('Monthly subscription', 'Suscripción mensual')}</h3><p className="muted">{t('A fresh allowance every month — much cheaper per reply. Cancel any time.', 'Respuestas nuevas cada mes, mucho más baratas por unidad. Cancela cuando quieras.')}</p>
          <div className="rpacks">{p.subs.map((k, i) => <div key={k.id} className="rpack"><b>{plan(k)}</b><span>{num(k.replies)} {t('replies / month', 'respuestas / mes')}</span><em>{money(k.usd)}<small>{mo}</small></em><small>{per(k)} {t('each', 'cada una')}</small><ReplyBuy kind="sub" id={k.id} label={`${t('Subscribe', 'Suscribirme')} ${money(k.usd)}${mo}`} primary={i === 0} value={k.usd} /></div>)}</div></div>
      </div>
      <p className="note center" style={{ marginTop: 18 }}>{t('Each reply written counts as one credit, and each caption set from Write counts as one. Choose 1, 2 or 3 replies per comment, so you only use what you need. Payments by Stripe or PayPal. See the ', 'Cada respuesta escrita cuenta como un crédito, y cada grupo de textos de Write cuenta como uno. Elige 1, 2 o 3 respuestas por comentario y usa solo lo que necesitas. Pagos con Stripe o PayPal. Lee la ')}<Link href="/legal/refunds/" style={{ textDecoration: 'underline' }}>{t('refund policy', 'política de reembolsos')}</Link>{t('.', ' (en inglés).')}</p>
    </>
  );
}
