{
const C = window.AURORA_WEB, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const mxn = n => '$' + Math.round(n).toLocaleString('en-US');
let pages = 1;

function paint() {
  const p = { ...C.prices, design: pages === 1 ? C.prices.design1 : C.prices.design4 };
  $$('[data-p]').forEach(e => { e.textContent = mxn(p[e.dataset.p] * (1 + C.iva)); });
  $$('[data-net]').forEach(e => { e.textContent = mxn(p[e.dataset.net]); });
  $$('[data-pages]').forEach(e => { e.textContent = pages === 1 ? 'Una página completa' : 'Hasta 4 páginas'; });
  $$('[data-size]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.size === pages)));
}
$$('[data-size]').forEach(b => b.addEventListener('click', () => { pages = +b.dataset.size; $('#tam').value = pages === 1 ? '1 página' : 'Hasta 4 páginas'; paint(); }));
paint();

// before / after
$$('[data-view]').forEach(b => b.addEventListener('click', () => {
  $$('[data-view]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  $$('.view').forEach(v => { v.hidden = v.id !== b.dataset.view; });
}));

// plan buttons choose the plan in the form
$$('[data-plan]').forEach(a => a.addEventListener('click', () => { $('#plan').value = a.dataset.plan; }));

// menu
const nav = $('.nav'), mb = $('.menubtn');
const menu = open => { nav.classList.toggle('open', open); mb.setAttribute('aria-expanded', String(open)); };
mb.addEventListener('click', () => menu(!nav.classList.contains('open')));
$$('.nav nav a').forEach(a => a.addEventListener('click', () => menu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
document.addEventListener('click', e => { if (!nav.contains(e.target)) menu(false); });

// theme: same behaviour as the main site
$('.themebtn').addEventListener('click', () => {
  const r = document.documentElement, dark = r.dataset.theme !== 'dark';
  if (dark) r.dataset.theme = 'dark'; else delete r.dataset.theme;
  try { localStorage.setItem('aurora-theme', dark ? 'dark' : 'light'); } catch { /* private mode */ }
});

// contact: the site stores nothing, it only prepares the message
const wa = String(C.whatsapp || '').replace(/\D/g, '');
$$('[data-mail]').forEach(a => { a.href = 'mailto:' + C.email; a.textContent = C.email; });
if (wa) {
  $$('[data-wa]').forEach(a => { a.hidden = false; a.href = 'https://wa.me/' + wa; });
  $('#send-wa').hidden = false;
} else $('#how').textContent = 'Se abre tu correo con el mensaje listo para enviar. Este sitio no guarda tus datos.';
$('#f').addEventListener('submit', e => {
  e.preventDefault();
  const v = id => $('#' + id).value.trim();
  const text = ['Hola, me interesa una página web.', '', 'Nombre: ' + v('nom'), 'Negocio: ' + v('neg'), ...(v('url') ? ['Página actual: ' + v('url')] : []), 'Plan: ' + v('plan'), 'Tamaño: ' + v('tam'), ...(v('msg') ? ['', v('msg')] : [])].join('\n');
  // the first visible button is used when someone presses Enter
  const byWa = wa && (!e.submitter || e.submitter.value === 'wa');
  const link = byWa ? 'https://wa.me/' + wa + '?text=' + encodeURIComponent(text) : 'mailto:' + C.email + '?subject=' + encodeURIComponent('Página web para ' + v('neg')) + '&body=' + encodeURIComponent(text);
  $('#ok').textContent = byWa ? 'Abrimos WhatsApp. Solo falta que presiones enviar.' : 'Abrimos tu correo. Si no se abrió, escríbenos a ' + C.email + '.';
  if (byWa) window.open(link, '_blank', 'noopener'); else location.href = link;
});
}
