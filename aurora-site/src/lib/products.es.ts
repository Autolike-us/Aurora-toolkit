import { EXTRACT, PRODUCTS, REPLY, type Product, type ProductId } from './products';

type Words = Pick<Product, 'name' | 'tagline' | 'description' | 'actions' | 'extras' | 'highlights' | 'priceLine' | 'best'>;
const W: Record<ProductId, Words> = {
  facebook: {
    name: 'Aurora para Facebook', best: 'Mis mejores publicaciones',
    tagline: 'Reacciona, comenta, comparte y publica en tus grupos — y encuentra a quienes piden lo que vendes.',
    description: 'Aurora para Facebook reacciona, comenta, comparte y publica en tus grupos con vista previa, sugiere respuestas a tus comentarios y muestra qué publicaciones de grupo salieron. 3 días gratis.',
    actions: [
      { title: 'Reacciona y comenta', text: 'Las 7 reacciones y tus propios comentarios, en páginas, perfiles, grupos, hashtags o tu inicio.' },
      { title: 'Seguir, dejar de seguir, agregar, unirse', text: 'Recorre tu propia lista de páginas, personas y grupos.' },
      { title: 'Publica en tus grupos', text: 'Escribe una publicación y elige los grupos. Usa el mismo texto, o uno distinto para cada grupo. Aurora puede leer antes las reglas de cada uno.' },
      { title: 'Comparte reels y publicaciones', text: 'Comparte lo que ya publicaste en tu perfil o en tus grupos.' },
    ],
    extras: [
      { title: 'Resultados de grupos', text: 'Mira cuáles de tus publicaciones están publicadas, en espera, rechazadas o eliminadas, y qué grupos no valen tu tiempo.' },
      { title: 'Buscador de clientes', text: 'Encuentra a personas de tus propios grupos que piden algo que tú ofreces. Les respondes tú.' },
      { title: 'Lista de interesados', text: 'Quienes escribieron “precio”, “info” o tus propias palabras en tus publicaciones, en una lista para tu hoja de cálculo.' },
      { title: 'Notas de grupos', text: 'Anota dónde se permite vender y qué días. Aurora te avisa antes de publicar el día equivocado.' },
    ],
    highlights: ['Publica en tus grupos y mira qué salió', 'Respuestas, interesados y buscador de clientes', 'Aprueba cada acción antes de que ocurra'],
    priceLine: 'Reacciones, comentarios, grupos, respuestas e interesados',
  },
  instagram: {
    name: 'Aurora para Instagram', best: 'Mis mejores publicaciones',
    tagline: 'Dale me gusta, comenta y sigue a las personas correctas — y mira quién nunca te siguió de vuelta.',
    description: 'Aurora para Instagram da me gusta, comenta y sigue con vista previa, filtra cuentas, sugiere respuestas a tus comentarios y muestra quién no te sigue de vuelta. 3 días gratis.',
    actions: [
      { title: 'Me gusta y comentarios', text: 'En perfiles, hashtags, lugares, tu inicio o enlaces que pegues.' },
      { title: 'Seguir, o seguir + me gusta', text: 'Elige personas entre seguidores, seguidos, comentaristas o quienes dieron me gusta.' },
      { title: 'Comentaristas por palabra', text: 'Solo quienes escribieron ciertas palabras, como “precio”. La vista previa muestra lo que escribió cada uno.' },
      { title: 'Dejar de seguir', text: 'Recorre tu propia lista, o los nombres que encontró el ayudante.' },
    ],
    extras: [
      { title: 'Ayudante para dejar de seguir', text: 'Lee tus listas de seguidores y seguidos y muestra quién no te sigue de vuelta. Tú marcas los nombres.' },
      { title: 'Filtros de cuentas', text: 'Salta cuentas privadas, sin foto o sin publicaciones, y las que son demasiado grandes.' },
      { title: 'Lo viejo se deja en paz', text: 'Salta publicaciones con más días de los que elijas.' },
    ],
    highlights: ['Mira quién no te sigue de vuelta', 'Salta cuentas privadas, vacías o muy grandes', 'Ayudante de respuestas y mejores publicaciones'],
    priceLine: 'Me gusta, comentarios, seguir, filtros y respuestas',
  },
  tiktok: {
    name: 'Aurora para TikTok', best: 'Mis mejores videos',
    tagline: 'Dale me gusta, comenta y sigue con un ritmo constante — y descubre cuáles de tus videos funcionan de verdad.',
    description: 'Aurora para TikTok da me gusta, comenta y sigue con vista previa, filtra cuentas, sugiere respuestas a tus comentarios y ordena tus videos por me gusta por cada 100 vistas. 3 días gratis.',
    actions: [
      { title: 'Me gusta y comentarios', text: 'En creadores, hashtags, la página Explorar o enlaces que pegues.' },
      { title: 'Seguir, o seguir + me gusta', text: 'Elige personas entre seguidores, seguidos o los comentarios de un video.' },
      { title: 'Comentaristas por palabra', text: 'Solo quienes escribieron ciertas palabras, como “precio”. La vista previa muestra lo que escribió cada uno.' },
      { title: 'Dejar de seguir', text: 'Recorre tu propia lista de cuentas.' },
    ],
    extras: [
      { title: 'Mis mejores videos', text: 'Tus videos por vistas, me gusta o me gusta por cada 100 vistas, para saber de qué hacer más.' },
      { title: 'Filtros de cuentas', text: 'Salta cuentas privadas, sin foto o sin videos, y las que son demasiado grandes.' },
      { title: 'Lo viejo se deja en paz', text: 'Salta videos con más días de los que elijas.' },
    ],
    highlights: ['Tus videos por me gusta por cada 100 vistas', 'Salta cuentas privadas, vacías o muy grandes', 'Ayudante para los comentarios de tus videos'],
    priceLine: 'Me gusta, comentarios, seguir, filtros y respuestas',
  },
};
export const PRODUCTS_ES: Product[] = PRODUCTS.map(p => ({ ...p, ...W[p.id] }));

export const COMMON_FEATURES_ES = [
  { icon: '👁', title: 'Primero, vista previa', text: 'Cada tarea empieza en vista previa: Aurora muestra lo que haría y no envía nada.' },
  { icon: '☑️', title: 'Tú apruebas la lista', text: 'Desmarca lo que no quieras, cambia un comentario si quieres, y solo se hacen las líneas marcadas.' },
  { icon: '🐢', title: 'Inicio lento', text: 'Como máximo 10 acciones reales al día la primera semana; luego 15, 20 y 25, con esperas al azar entre ellas.' },
  { icon: '🛑', title: 'Alto total ante un aviso', text: 'Un captcha o un control de seguridad termina la tarea y apaga las tareas reales por 24 horas. Ninguna herramienta elimina el riesgo.' },
  { icon: '🛡', title: 'Lista de “no tocar”', text: 'Amigos, clientes y competidores que ninguna tarea toca.' },
  { icon: '💬', title: 'Ayudante de respuestas', text: 'Encuentra comentarios nuevos en tus publicaciones y sugiere una respuesta en español o inglés. La envías tú.' },
  { icon: '📈', title: 'Tus mejores publicaciones', text: 'Tus publicaciones ordenadas por lo que hizo la gente con ellas, con una hoja de cálculo para descargar.' },
  { icon: '🧾', title: 'Lo que Aurora hizo de verdad', text: 'Cada acción real con su fecha, persona y resultado, lista para descargar.' },
  { icon: '🔒', title: 'Tus datos son tuyos', text: 'Tareas, listas e historial se quedan en tu navegador. Aurora nunca pide las contraseñas de tus redes.' },
  { icon: '✏️', title: 'Un comentario distinto cada vez', text: 'Escribe varios comentarios. La vista previa muestra cuál va en cada lugar.' },
  { icon: '💾', title: 'Tareas guardadas', text: 'Guarda una tarea que te guste y cárgala de nuevo con un clic.' },
  { icon: '🩺', title: 'Revisa el sitio', text: 'Un botón muestra qué partes de Facebook, Instagram o TikTok Aurora todavía reconoce. No presiona nada.' },
];

export const EXTRACT_ES = {
  ...EXTRACT,
  tagline: 'Reúne datos públicos de Facebook, Instagram y TikTok — y descarga las fotos y los videos — en una hoja de cálculo limpia.',
  platforms: [
    { id: 'facebook' as const, items: ['Páginas y perfiles con categoría, presentación, seguidores y correo, teléfono y sitio web públicos', 'Miembros e información de grupos', 'Publicaciones de grupos, páginas y perfiles con fotos y videos', 'Comentarios y respuestas con autor y enlace, y quién reaccionó', 'Listas de amigos, seguidores y seguidos', 'Anuncios de Marketplace, precios, vendedores y fotos'] },
    { id: 'instagram' as const, items: ['Perfiles con correo, teléfono y sitio web del negocio', 'Publicaciones y reels con fotos en tamaño completo y el archivo del video', 'Listas de seguidores y seguidos', 'Comentarios, quién comentó y quién dio me gusta', 'Páginas de hashtags'] },
    { id: 'tiktok' as const, items: ['Perfiles con contactos de la biografía y estadísticas', 'Videos con texto, hashtags, estadísticas y el archivo del video', 'Listas de seguidores y seguidos', 'Comentarios y quién comentó', 'Páginas de hashtags y de búsqueda'] },
  ],
  exports: ['CSV', 'Excel (.xlsx)', 'JSON', 'Fotos y videos en ZIP'],
  audit: {
    title: 'Aurora Audit',
    tagline: 'Un chequeo gratis para cualquier perfil o página: una nota de 0 a 100 y una lista corta de arreglos.',
    checks: [
      { icon: '📝', title: 'Biografía y perfil', text: '¿La biografía es clara, completa y termina con un siguiente paso?' },
      { icon: '🔗', title: 'Enlace y contacto', text: '¿Pueden visitar tu sitio o contactarte sin un mensaje directo?' },
      { icon: '📅', title: 'Ritmo de publicación', text: '¿Qué tan reciente, qué tan seguido y qué tan constante?' },
      { icon: '#️⃣', title: 'Textos y hashtags', text: 'Un largo útil, una invitación a actuar y la cantidad justa de hashtags.' },
      { icon: '💬', title: 'Interacción', text: 'Me gusta y comentarios comparados con tu audiencia, y si la gente responde.' },
    ],
  },
};

export const REPLY_ES = {
  ...REPLY,
  tagline: 'Responde tus comentarios de Facebook, Instagram y TikTok con tu propia voz, en segundos. Tú lees, editas y presionas Enviar.',
  steps: [
    { n: '01', title: 'Abre una publicación', text: 'Un botón negro ✦ Reply aparece en la esquina de cualquier publicación con comentarios.' },
    { n: '02', title: 'Elige un comentario', text: 'Presiona “Draft a reply” y elige cuántas opciones quieres: 1, 2 o 3.' },
    { n: '03', title: 'Úsala y envíala', text: 'La respuesta queda en la caja de ese comentario. Edítala y presiona Enviar tú mismo.' },
  ],
  features: [
    { icon: '✍️', title: 'También escribe tus publicaciones', text: 'Describe una publicación y recibe textos, frases de inicio y hashtags con tu voz. “Ideas from your comments” convierte lo que más te preguntan en publicaciones. Tú copias y publicas.' },
    { icon: '🎙️', title: 'Suena como tú', text: 'Enséñale tu voz una vez con algunas de tus respuestas, tu tono y los datos de tu negocio. Nunca inventa precios ni promesas.' },
    { icon: '1️⃣', title: 'Elige 1, 2 o 3 opciones', text: '¿Solo necesitas una respuesta? Pide una y gasta menos. ¿Quieres elegir? Pide tres.' },
    { icon: '▶️', title: 'Comentarios sin responder', text: 'Recorre los comentarios que nadie ha contestado, uno por uno. Tú apruebas cada respuesta.' },
    { icon: '⚡', title: 'Respuestas rápidas', text: 'Guarda tus respuestas a las preguntas de siempre: un clic, al instante y gratis.' },
    { icon: '🕓', title: 'Historial de todo', text: 'Busca, marca, copia, reutiliza y exporta cada borrador. Guardado solo en tu computadora.' },
    { icon: '🏷️', title: 'Varias marcas', text: 'Un perfil de voz para cada marca o cuenta. Cambia con un clic.' },
    { icon: '🌍', title: 'Tu idioma', text: 'Responde en el idioma del comentario: español, inglés, francés, portugués, alemán, japonés y muchos más.' },
    { icon: '🛡️', title: 'Siempre decides tú', text: 'Señala el spam y los comentarios delicados. Nunca presiona Enviar ni lee mensajes privados.' },
  ],
};
