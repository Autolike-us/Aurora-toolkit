'use client';
import Link from 'next/link';
import { PRODUCTS } from '@/lib/products';
import { useLang } from '@/lib/useLang';
import { SUPPORT } from '@/lib/support';
import { AURORA_WEB } from '@/lib/web';
import { Brand } from './Brand';
import { PlatformIcon } from './PlatformIcon';

export function Footer() {
  const { t, href, lang } = useLang();
  const L = (to: string, en: string, es: string) => <Link className="l" href={href(to)}>{t(en, es)}</Link>;
  const legal = (to: string, en: string, es: string) => <Link className="l" href={to} hrefLang="en">{t(en, es)}</Link>;
  return (
    <footer className="site"><div className="wrap">
      <div className="cols">
        <div><Brand /><p className="muted" style={{ marginTop: 12, maxWidth: 280, fontSize: 14 }}>{t('Browser extensions for Facebook, Instagram and TikTok. You stay in control.', 'Extensiones de navegador para Facebook, Instagram y TikTok. Tú tienes el control.')}</p></div>
        <div><h4>{t('The studios', 'Los estudios')}</h4>{PRODUCTS.map(p => <Link className="l footer-id" key={p.id} href={href(`/products/${p.slug}`)}><PlatformIcon id={p.id} size="xs" />{t(`${p.short} Studio`, `Estudio ${p.short}`)}</Link>)}</div>
        <div><h4>Aurora</h4>{L('/pricing', 'Pricing', 'Precios')}{L('/reply', 'Aurora Reply', 'Aurora Reply')}{L('/extract', 'Aurora Extract (free)', 'Aurora Extract (gratis)')}<a className="l" href={AURORA_WEB} hrefLang="es">Aurora Web (Querétaro)</a>{L('/download', 'Download', 'Descargar')}{L('/whats-new', 'What’s new', 'Novedades')}{L('/account', 'My account', 'Mi cuenta')}<a className="l" href="/openshorts/">OpenShorts</a></div>
        <div><h4>{t('Help', 'Ayuda')}</h4>{L('/support', 'Support & ideas', 'Soporte e ideas')}<Link className="l" href={lang === 'es' ? '/es/#faq' : '/#faq'}>{t('Questions', 'Preguntas')}</Link>{L('/about', 'About', 'Quiénes somos')}<a className="l" href={SUPPORT.telegram} target="_blank" rel="noopener noreferrer">{t('Telegram: bugs & ideas', 'Telegram: errores e ideas')}</a><a className="l" href={`mailto:${SUPPORT.email}`}>{t('Contact support', 'Escribir a soporte')}</a></div>
        <div><h4>{t('Legal', 'Legal (en inglés)')}</h4>{legal('/legal/terms', 'Terms of service', 'Términos del servicio')}{legal('/legal/privacy', 'Privacy policy', 'Política de privacidad')}{legal('/legal/refunds', 'Refunds & cancellation', 'Reembolsos y cancelación')}{legal('/legal/disclaimer', 'Platform disclaimer', 'Aviso sobre las plataformas')}</div>
      </div>
      <p className="legal">© {process.env.NEXT_PUBLIC_BUILD_TIME?.slice(0, 4)} Aurora Studios · {t('New York, USA. Aurora is independently developed and is not affiliated with, endorsed by, or sponsored by Meta, Facebook, Instagram, TikTok, Google, Stripe or PayPal. Product names and logos belong to their owners. Automating activity may be restricted by each platform’s rules; you are responsible for how you use Aurora.', 'Nueva York, EE. UU. Aurora se desarrolla de forma independiente y no está afiliada, respaldada ni patrocinada por Meta, Facebook, Instagram, TikTok, Google, Stripe ni PayPal. Los nombres y logotipos pertenecen a sus dueños. Las reglas de cada plataforma pueden restringir la actividad automática; tú eres responsable de cómo usas Aurora.')}</p>
    </div></footer>
  );
}
