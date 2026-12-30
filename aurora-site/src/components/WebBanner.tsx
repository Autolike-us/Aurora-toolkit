'use client';
import { useLang } from '@/lib/useLang';
import { AURORA_WEB } from '@/lib/web';

/** Home page link to Aurora Web, the web design service for businesses in Querétaro. That site does not link back here. */
export function WebBanner() {
  const { t } = useLang();
  return (
    <section className="block" id="web" style={{ paddingTop: 0 }}><div className="wrap">
      <div className="closing webbanner">
        <div>
          <h2>Aurora Web</h2>
          <p className="muted">{t(
            'People find you on Facebook, Instagram and TikTok. Give them a page with your hours, prices and location. We design websites for local businesses in Querétaro, Mexico.',
            'La gente te encuentra en Facebook, Instagram y TikTok. Dale una página con tu horario, tus precios y tu ubicación. Diseñamos páginas web para negocios en Querétaro.')}</p>
        </div>
        <a className="btn primary lg" href={AURORA_WEB} hrefLang="es">{t('See Aurora Web (in Spanish)', 'Ver Aurora Web')} <span className="arrow">→</span></a>
      </div>
    </div></section>
  );
}
