'use client';
import { useLang } from '@/lib/useLang';

type Row = [boolean, string, string?];
const LINES: Row[] = [
  [true, 'Like “New mugs are here” by @cafe.luna'],
  [true, 'Comment on “Which color?” by @studio.norte', 'The green one looks great!'],
  [false, 'Like “Sunday market” by @barrio.prints'],
];
const LINES_ES: Row[] = [
  [true, 'Me gusta en “Llegaron las tazas” de @cafe.luna'],
  [true, 'Comentar en “¿Qué color?” de @studio.norte', '¡El verde se ve genial!'],
  [false, 'Me gusta en “Mercado del domingo” de @barrio.prints'],
];

/** An illustrated, pure-CSS picture of the studio after a preview: the list you approve before anything is sent. */
export function StudioMock() {
  const { t } = useLang();
  return (
    <div className="art" role="img" aria-label={t('Illustration: after a preview, Aurora lists what it would do. You untick lines and approve the rest.', 'Ilustración: después de una vista previa, Aurora muestra lo que haría. Desmarcas líneas y apruebas el resto.')}>
      <div className="orb one" /><div className="orb two" />
      <div className="bcard" aria-hidden="true">
        <div className="chrome-bar"><i /><i /><i /><span>Aurora Studio</span></div>
        <div className="body">
          <div className="mbar"><span>👁 <b>{t('PREVIEW DONE', 'VISTA PREVIA LISTA')}</b> — {t('nothing was sent', 'no se envió nada')}</span></div>
          <p className="mh">{t('Do these for real?', '¿Hacer esto de verdad?')}</p>
          <p className="sub">{t('Untick what you do not want.', 'Desmarca lo que no quieras.')}</p>
          <div className="mt">{t(LINES, LINES_ES).map(([on, text, comment]) => (
            <div key={text} className={on ? 'on' : 'off'}><i>{on ? '✓' : ''}</i><span>{text}{comment ? <em className="mc">{comment}</em> : null}</span></div>))}
          </div>
          <div className="mgo">{t('Do these 2 for real', 'Hacer estas 2 de verdad')}</div>
          <div className="msub">{t('Live actions today: 4 of 10 · slow start, week 1', 'Acciones reales hoy: 4 de 10 · inicio lento, semana 1')}</div>
        </div>
      </div>
      <div className="note-float" aria-hidden="true"><span className="s">✦</span><div><b>{t('You decide', 'Tú decides')}</b>{t('Preview · Approve · Pause · Stop', 'Revisa · Aprueba · Pausa · Detén')}</div></div>
    </div>
  );
}
