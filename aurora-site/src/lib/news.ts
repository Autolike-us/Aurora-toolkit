import type { Lang } from './lang';

type Line = Record<Lang, string>;
export interface Release { date: string; product: 'facebook' | 'instagram' | 'tiktok' | 'studios' | 'reply' | 'extract'; version: string; title: Line; items: Line[] }

/** What changed for customers, newest first. Add a new entry at the top for each version people can download. Both languages are needed. */
export const NEWS: Release[] = [
  { date: '2027-01-02', product: 'studios', version: 'Facebook 1.7.5 · Instagram 1.4.2 · TikTok 1.4.3', title: { en: 'All three studios are in the Chrome Web Store', es: 'Los tres estudios ya están en la Chrome Web Store' }, items: [
    { en: 'Press Add to Chrome and paste your license key. No zip file and no Developer mode.', es: 'Presiona Agregar a Chrome y pega tu clave de licencia. Sin archivo zip ni modo de desarrollador.' },
    { en: 'Chrome keeps the store version up to date for you.', es: 'Chrome mantiene al día la versión de la tienda por ti.' },
    { en: 'The launch offer now runs until April 15, 2027.', es: 'La oferta de lanzamiento ahora sigue hasta el 15 de abril de 2027.' },
  ] },
  { date: '2026-12-28', product: 'facebook', version: '1.7.5', title: { en: 'Know your groups, answer your customers', es: 'Conoce tus grupos, responde a tus clientes' }, items: [
    { en: 'Group results: see which of your group posts are published, waiting, declined or removed.', es: 'Resultados de grupos: mira cuáles de tus publicaciones están publicadas, en espera, rechazadas o eliminadas.' },
    { en: 'Customer finder: people in your own groups who ask for something you offer.', es: 'Buscador de clientes: personas de tus propios grupos que piden algo que tú ofreces.' },
    { en: 'Reply helper and lead list: new comments with a suggested answer, and a list of people who wrote “price” or “info”.', es: 'Ayudante de respuestas y lista de interesados: comentarios nuevos con una respuesta sugerida, y una lista de quienes escribieron “precio” o “info”.' },
    { en: 'Group notes: note where and on which days selling is allowed. Aurora warns you before the wrong day.', es: 'Notas de grupos: anota dónde y qué días se permite vender. Aurora te avisa antes del día equivocado.' },
    { en: 'Your own text for each group, or one text for all of them.', es: 'Un texto propio para cada grupo, o el mismo para todos.' },
    { en: 'My best posts, a never touch list, and a record of every real action.', es: 'Mis mejores publicaciones, una lista de “no tocar” y un registro de cada acción real.' },
  ] },
  { date: '2026-12-28', product: 'instagram', version: '1.4.2', title: { en: 'Choose better, answer more', es: 'Elige mejor, responde más' }, items: [
    { en: 'Unfollow helper: see who does not follow you back, and tick the names yourself.', es: 'Ayudante para dejar de seguir: mira quién no te sigue de vuelta y marca tú los nombres.' },
    { en: 'Account filters: skip private accounts, accounts without a photo or posts, and very large ones.', es: 'Filtros de cuentas: salta las privadas, las que no tienen foto o publicaciones y las muy grandes.' },
    { en: 'Reply helper: new comments on your posts, with a suggested answer in English or Spanish.', es: 'Ayudante de respuestas: comentarios nuevos en tus publicaciones, con una respuesta sugerida en español o inglés.' },
    { en: 'Commenters by word: only people who wrote words like “price”.', es: 'Comentaristas por palabra: solo quienes escribieron palabras como “precio”.' },
    { en: 'My best posts, a never touch list, and a record of every real action.', es: 'Mis mejores publicaciones, una lista de “no tocar” y un registro de cada acción real.' },
  ] },
  { date: '2026-12-28', product: 'tiktok', version: '1.4.3', title: { en: 'Learn which videos work', es: 'Descubre qué videos funcionan' }, items: [
    { en: 'My best videos: sorted by views, likes or likes per 100 views.', es: 'Mis mejores videos: por vistas, me gusta o me gusta por cada 100 vistas.' },
    { en: 'Reply helper: new comments on your videos, with a suggested answer in English or Spanish.', es: 'Ayudante de respuestas: comentarios nuevos en tus videos, con una respuesta sugerida en español o inglés.' },
    { en: 'Account filters, and videos older than the days you choose are left alone.', es: 'Filtros de cuentas, y los videos con más días de los que elijas se dejan en paz.' },
    { en: 'Commenters by word, a never touch list, and a record of every real action.', es: 'Comentaristas por palabra, una lista de “no tocar” y un registro de cada acción real.' },
  ] },
  { date: '2026-12-27', product: 'studios', version: 'Facebook 1.6 · Instagram 1.3 · TikTok 1.3', title: { en: 'Safer to go live', es: 'Más seguro al pasar a real' }, items: [
    { en: 'You approve the list: after a preview, untick what you do not want. Only the ticked lines are done.', es: 'Tú apruebas la lista: después de una vista previa, desmarca lo que no quieras. Solo se hacen las líneas marcadas.' },
    { en: 'Slow start: 10 live actions a day in the first week, then 15, 20 and 25.', es: 'Inicio lento: 10 acciones reales al día la primera semana; luego 15, 20 y 25.' },
    { en: 'Full stop on a warning: a captcha or security check ends the task and keeps live tasks off for 24 hours.', es: 'Alto total ante un aviso: un captcha o control de seguridad termina la tarea y apaga las tareas reales por 24 horas.' },
    { en: 'A Start here guide in English and Spanish.', es: 'Una guía de inicio (Start here) en español e inglés.' },
    { en: 'Facebook, Instagram and TikTok in Spanish: new, so preview first.', es: 'Facebook, Instagram y TikTok en español: es nuevo, así que empieza con una vista previa.' },
  ] },
  { date: '2026-12-20', product: 'reply', version: '1.2.9', title: { en: 'Drafts that stick to your facts', es: 'Borradores que respetan tus datos' }, items: [
    { en: 'Reads the post a comment belongs to, and shows it to you, before it writes.', es: 'Lee la publicación a la que pertenece el comentario, y te la muestra, antes de escribir.' },
    { en: 'Answers with your business facts, and follows the hint you type.', es: 'Responde con los datos de tu negocio y sigue la indicación que escribas.' },
    { en: 'Writes one reply at first, so you use fewer credits. You can still ask for 2 or 3.', es: 'Escribe una sola respuesta al principio, para gastar menos créditos. Puedes pedir 2 o 3.' },
  ] },
  { date: '2026-12-20', product: 'extract', version: '0.5.11', title: { en: 'Cleaner pages, comments and dates', es: 'Páginas, comentarios y fechas más limpios' }, items: [
    { en: 'Facebook pages: name, intro and websites are read more exactly.', es: 'Páginas de Facebook: el nombre, la presentación y los sitios web se leen con más exactitud.' },
    { en: 'Post dates when you ask for them, and pinned posts are marked.', es: 'Fechas de las publicaciones cuando las pides, y las fijadas quedan marcadas.' },
    { en: 'Runs in a small window of its own, so your tab is left alone.', es: 'Trabaja en su propia ventana pequeña, así tu pestaña queda libre.' },
  ] },
  { date: '2026-11-06', product: 'facebook', version: '1.4', title: { en: 'Post and share to your groups', es: 'Publica y comparte en tus grupos' }, items: [
    { en: 'Write one post and choose the groups. Aurora can read the rules of each group first.', es: 'Escribe una publicación y elige los grupos. Aurora puede leer antes las reglas de cada uno.' },
    { en: 'Share the reels and posts you already published.', es: 'Comparte los reels y las publicaciones que ya tienes.' },
  ] },
  { date: '2026-10-23', product: 'reply', version: '1.2', title: { en: 'Write your posts too', es: 'Escribe también tus publicaciones' }, items: [
    { en: 'Captions, hooks and hashtags in your own voice.', es: 'Textos, frases de inicio y hashtags con tu propia voz.' },
    { en: 'Ideas from your comments: the questions people keep asking, turned into posts.', es: 'Ideas de tus comentarios: lo que más te preguntan, convertido en publicaciones.' },
  ] },
  { date: '2026-10-18', product: 'extract', version: '0.4', title: { en: 'Free profile health check', es: 'Chequeo gratis de tu perfil' }, items: [
    { en: 'A 0–100 score for any profile or page, with the fixes that help most.', es: 'Una nota de 0 a 100 para cualquier perfil o página, con los arreglos que más ayudan.' },
  ] },
];
