'use client';
import Link from 'next/link';
import { CheckoutButtons, PaymentsBy } from './CheckoutButtons';
import { PRODUCTS } from '@/lib/products';
import { PRODUCTS_ES } from '@/lib/products.es';
import { useLang } from '@/lib/useLang';
import { PlatformIcon, PlatformRow } from './PlatformIcon';
import { useNow } from '@/lib/useNow';
import { PRICE_BUNDLE, PRICE_SINGLE, TRIAL_DAYS, launchEndLabel, offerActive, quote } from '@/lib/pricing';

export function PricingPlans({ showCta = true, label }: { showCta?: boolean; label?: string }) {
  const { t, href } = useLang();
  const ends = launchEndLabel(t('en-US', 'es'));
  const now = useNow(), launch = offerActive(now), bundle = quote('bundle', now);
  return (
    <>
      <div className="priceband">
        <div>
          <span className="eyebrow">{label || t('03 / Your next chapter starts here', '03 / Tu próximo paso')}</span>
          <h2>{t(<>Small subscription.<br /><em>A brighter toolkit.</em></>, <>Suscripción pequeña.<br /><em>Herramientas grandes.</em></>)}</h2>
          <p className="lead">{t(`Get to know the complete Aurora series. ${TRIAL_DAYS} days to explore with all three studios unlocked — no card needed.`, `Conoce la serie Aurora completa: ${TRIAL_DAYS} días con los tres estudios abiertos, sin tarjeta.`)}</p>
          <div className="timeline">
            <div><i>01</i><p><b>{t(`First ${TRIAL_DAYS} days free`, `Primeros ${TRIAL_DAYS} días gratis`)}</b><span>{t('All three studios, no payment method.', 'Los tres estudios, sin método de pago.')}</span></p></div>
            <div><i>02</i><p><b>{launch ? t(`Launch window: $${bundle.amount}/month for all three`, `Lanzamiento: $${bundle.amount} al mes por los tres`) : t(`Today: $${PRICE_BUNDLE}/month for all three`, `Hoy: $${PRICE_BUNDLE} al mes por los tres`)}</b><span>{launch ? t(`Locked while you stay subscribed. Offer ends ${ends}.`, `No cambia mientras sigas suscrito. La oferta termina el ${ends}.`) : t(`Or $${PRICE_SINGLE}/month for a single studio.`, `O $${PRICE_SINGLE} al mes por un solo estudio.`)}</span></p></div>
            <div><i>03</i><p><b>{launch ? t('After the launch window', 'Después del lanzamiento') : t('Cancel any time', 'Cancela cuando quieras')}</b><span>{launch ? t(`New subscribers pay $${PRICE_SINGLE}/month per studio, or $${PRICE_BUNDLE}/month for all three.`, `Los nuevos suscriptores pagan $${PRICE_SINGLE} al mes por estudio, o $${PRICE_BUNDLE} al mes por los tres.`) : t('You keep access until the end of the month you paid for.', 'Conservas el acceso hasta el final del mes que pagaste.')}</span></p></div>
          </div>
        </div>
        <div className="pricecard">
          <div className="row"><span>{t('The complete series', 'La serie completa')}</span><span className="pill">{launch ? t('Launch offer', 'Oferta de lanzamiento') : t('Best value', 'Mejor precio')}</span></div>
          <div className="price"><sup>$</sup><strong>{bundle.amount}</strong><span className="per">USD /<br />{t('month', 'mes')}</span>{launch && <s><span className="sr-only">{t('Regular price', 'Precio normal')} </span>${PRICE_BUNDLE}</s>}</div>
          <p className="muted inline-id" style={{ fontSize: 14 }}><PlatformRow size="sm" />{t('Facebook + Instagram + TikTok studios.', 'Estudios de Facebook + Instagram + TikTok.')}</p>
          <ul>{t(['All three studios, every feature', 'One subscription, one license', 'Up to 3 browsers for each studio', 'Reply helper, best-posts report and activity record', 'Cancel any time — access lasts through the paid period'], ['Los tres estudios, con todas las funciones', 'Una suscripción, una licencia', 'Hasta 3 navegadores por estudio', 'Ayudante de respuestas, mejores publicaciones y registro de actividad', 'Cancela cuando quieras — el acceso sigue hasta el final del periodo pagado']).map(l => <li key={l}>{l}</li>)}</ul>
          {showCta ? <CheckoutButtons plan="bundle" primary /> : null}
          <PaymentsBy />
        </div>
      </div>
      <p className="note center" style={{ marginTop: 34 }}>{t(`Only need one? Each studio is $${PRICE_SINGLE}/month on its own.`, `¿Solo necesitas uno? Cada estudio cuesta $${PRICE_SINGLE} al mes por separado.`)}{launch && <b> {t(`Until ${ends}, all three cost the same as one.`, `Hasta el ${ends}, los tres cuestan lo mismo que uno.`)}</b>}</p>
      <div className="singles">
        {t(PRODUCTS, PRODUCTS_ES).map(p => (
          <div key={p.id} className="single">
            <span className="inline-id"><PlatformIcon id={p.id} size="md" /><span className="eyebrow plain" style={{ margin: 0 }}>{t(`${p.short} only`, `Solo ${p.short}`)}</span></span>
            <h3>{t('Aurora for', 'Aurora para')} {p.short}</h3>
            <div className="p"><strong>${PRICE_SINGLE}</strong><span>{t('/month', '/mes')}</span></div>
            <ul><li>{p.priceLine}</li><li>{t('Up to 3 browsers', 'Hasta 3 navegadores')}</li><li>{t('Cancel any time', 'Cancela cuando quieras')}</li></ul>
            {showCta ? <CheckoutButtons plan={p.id} /> : null}
          </div>
        ))}
      </div>
      <p className="note center" style={{ marginTop: 20 }}>{t(`Every account starts with a ${TRIAL_DAYS}-day free trial of all three — `, `Cada cuenta empieza con ${TRIAL_DAYS} días gratis de los tres — `)}<Link href={href('/signup')} style={{ textDecoration: 'underline' }}>{t('no card required', 'sin tarjeta')}</Link>.</p>
    </>
  );
}
