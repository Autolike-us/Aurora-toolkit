// Shared 16:9 film for the three Studios; everything platform-specific is in config.js.
(function () {
  const { U, G, Ch, UI, K, P, SCORE: S, Studio } = globalThis, { T, BEAT, ev } = S, { clamp, lerp, ease, pulse } = U, W = G.W, H = G.H, IMG = {};
  Object.assign(K, { ink: P.ink, muted: P.muted, accent: P.accent, btn: P.btn, btnInk: '#fff' }); UI.setTheme({ accent: P.accent, ok: '#16a34a', ink: P.ink, muted: P.muted });
  const bg = (ctx, t) => K.bg(ctx, t, ...P.bg, P.blob), io = (u) => { u = clamp(u); return u < 0.5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2; };
  const wrap = (ctx, s, size, maxW, wt) => s.split(' ').reduce((a, w) => { const l = a[a.length - 1]; if (l && UI.measure(ctx, l + ' ' + w, size, wt) < maxW) a[a.length - 1] = l + ' ' + w; else a.push(w); return a; }, []);
  const LX = 110, LW = 500; // left text column
  function side(ctx, t, t0, n, title, sub) {
    const p = ease.outCubic(clamp((t - t0) / 0.3)); if (p <= 0) return; ctx.save(); ctx.globalAlpha *= p; ctx.translate((1 - p) * -40, 0);
    const ls = wrap(ctx, title, 76, LW, 800), sl = wrap(ctx, sub, 38, LW, 500), h = ls.length * 84 + 30 + sl.length * 52; let y = 540 - h / 2 + 30;
    K.icon(ctx, P.id, LX + 46, y - 130, 92); if (n) { ctx.fillStyle = K.accent; ctx.beginPath(); ctx.arc(LX + 156, y - 130, 40, 0, 7); ctx.fill(); UI.text(ctx, n, LX + 156, y - 114, { size: 46, weight: 800, color: '#fff', align: 'center' }); }
    ls.forEach((l, i) => UI.text(ctx, l, LX, y + 30 + i * 84, { size: 76, weight: 800, spacing: -2.5 })); y += ls.length * 84 + 32; sl.forEach((l, i) => UI.text(ctx, l, LX, y + i * 52, { size: 38, weight: 500, color: K.muted })); ctx.restore();
  }
  // Chrome window: x, y, w, h; draw(vx, vy, vw, vh) paints the page
  const B = { x: 680, y: 110, w: 1150, h: 860, bar: 104 }, V = { x: B.x, y: B.y + B.bar, w: B.w, h: B.h - B.bar };
  function browser(ctx, tab, draw, s = 1, dy = 0) {
    K.at(ctx, B.x + B.w / 2, B.y + B.h / 2 + dy, s, () => {
      ctx.translate(-B.x - B.w / 2, -B.y - B.h / 2); K.card(ctx, B.x, B.y, B.w, B.h, 24, '#fff');
      ctx.save(); ctx.beginPath(); ctx.roundRect(B.x, B.y, B.w, B.h, 24); ctx.clip();
      ctx.fillStyle = '#dfe3ea'; ctx.fillRect(B.x, B.y, B.w, 50); ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(B.x + 32 + i * 28, B.y + 26, 9, 0, 7); ctx.fill(); });
      K.rr(ctx, B.x + 130, B.y + 9, 300, 60, [14, 14, 0, 0], '#fff'); ctx.drawImage(IMG.icon, B.x + 146, B.y + 16, 28, 28); UI.text(ctx, tab, B.x + 184, B.y + 38, { size: 22, weight: 600, maxW: 230 });
      ctx.fillStyle = '#fff'; ctx.fillRect(B.x, B.y + 50, B.w, 54); K.rr(ctx, B.x + 24, B.y + 57, B.w - 130, 40, 20, '#eef1f5'); UI.text(ctx, 'Aurora for ' + P.id, B.x + 48, B.y + 85, { size: 22, weight: 500, color: '#667' });
      K.rr(ctx, B.x + B.w - 82, B.y + 54, 46, 46, 12, '#eef1f5'); ctx.drawImage(IMG.icon, B.x + B.w - 75, B.y + 61, 32, 32);
      ctx.beginPath(); ctx.rect(V.x, V.y, V.w, V.h); ctx.clip(); draw(); ctx.restore();
    });
  }
  // camera over a screenshot: region [x, y, w] in image pixels. Returns a mapper to the frame.
  const cam = (a, b, u) => a.map((v, i) => lerp(v, b[i], io(u)));
  function shot(ctx, img, [x, y, w], fill) { const k = V.w / w; ctx.fillStyle = fill; ctx.fillRect(V.x, V.y, V.w, V.h); ctx.save(); ctx.translate(V.x - x * k, V.y - y * k); ctx.scale(k, k); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(img, 0, 0); if (img === IMG.dashboard) { ctx.fillStyle = '#fff'; ctx.fillRect(640, 648, 1262, 48); } ctx.restore(); }
  const at = ([x, y, w], px, py) => [V.x + (px - x) * V.w / w, V.y + (py - y) * V.w / w];
  const FILL = { Facebook: '#eff1f6', Instagram: '#fff8f4', TikTok: '#f6fefe' }[P.id];
  const glow = (ctx, c, x, y, w, h, a) => { if (a <= 0) return; const [X, Y] = at(c, x, y), k = V.w / c[2]; ctx.save(); ctx.globalAlpha = clamp(a); K.rr(ctx, X, Y, w * k, h * k, 20, null, K.accent, 7); ctx.restore(); };
  const sample = (ctx, s = 'Real screens, sample data') => UI.text(ctx, s, B.x + B.w / 2, 1012, { size: 24, weight: 500, color: K.muted, align: 'center' });
  const ME = { hairStyle: P.hair, hair: '#2b211e', skin: { Facebook: '#8d5a3b', Instagram: '#e0ac86', TikTok: '#b97a52' }[P.id], outfit: 'hoodie', shirt: P.shirt, bottoms: 'pants', shorts: '#2b2f45' };

  function hook(ctx, t) {
    K.bg(ctx, t, '#eceef2', '#cfd5de', 'rgba(255,255,255,.35)'); const late = t > T(1);
    const line = (s, t0, y, c) => { const p = clamp((t - t0) / 0.16); if (p > 0) K.at(ctx, LX, y, lerp(1.15, 1, ease.outCubic(p)), () => UI.text(ctx, s, 0, 0, { size: 84, weight: 800, color: c, spacing: -3, maxW: 810 }), p * 1.6); };
    line(P.hook[0], -1, 210, K.ink); line(P.hook[1], T(0, 1), 308, '#dc4a3d');
    Ch.person(ctx, { x: 470, y: 1290, s: 1.45, pose: 'stand', style: ME, look: 0.8, lookY: late ? -0.2 : 0.1, seed: 300, eyes: late ? 'wide' : 'normal', brows: late ? 'up' : 'neutral', mouth: late ? 'o' : 'flat', handL: [-95, -262 + 12 * Math.abs(Math.sin(t * 16))], handR: [95, -262 + 12 * Math.abs(Math.cos(t * 16))] });
    K.rr(ctx, -20, 950, W + 40, 200, 0, '#a9764a'); K.rr(ctx, -20, 938, W + 40, 34, 10, '#c58e5e'); K.rr(ctx, 295, 812, 350, 158, 18, '#39404d'); K.rr(ctx, 262, 950, 416, 26, 12, '#59616f'); K.star(ctx, 470, 888, 28, '#8b94a3');
    P.cards.forEach(([a, b], i) => { const p = UI.pop(t, S.cards[i], 0.28, 1.8), x = 1180 + (i % 2) * 440, y = 190 + Math.floor(i / 2) * 190; K.at(ctx, x, y, p, () => { K.card(ctx, -208, -78, 416, 156, 26); ctx.fillStyle = ['#fb923c', '#60a5fa', '#a78bfa', '#34d399', '#f472b6', '#fbbf24', '#22d3ee', '#f87171'][i]; ctx.beginPath(); P.id === 'Instagram' ? ctx.arc(-148, 0, 38, 0, 7) : ctx.roundRect(-186, -42, 76, 84, 16); ctx.fill(); if (P.id === 'TikTok') { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-160, -18); ctx.lineTo(-128, 0); ctx.lineTo(-160, 18); ctx.fill(); } else UI.text(ctx, a[0].toUpperCase(), -148, 14, { size: 40, weight: 800, color: '#fff', align: 'center' });
      if (b === '?') { UI.text(ctx, a, -92, 11, { size: 30, weight: 700, maxW: 220 }); K.at(ctx, 168, 0, 1 + 0.15 * Math.sin(t * 6 + i), () => UI.text(ctx, '?', 0, 20, { size: 56, weight: 800, color: '#dc4a3d', align: 'center' })); } else { UI.text(ctx, a, -92, -8, { size: 32, weight: 700, maxW: 285 }); UI.text(ctx, b, -92, 36, { size: 28, weight: 700, color: '#dc4a3d' }); } }); });
  }
  function brand(ctx, t) {
    bg(ctx, t); K.sparks(ctx, t, ev.drop, W / 2, 370, K.accent); const a = t - ev.drop, s = 260 * (1 + 0.35 * Math.exp(-a * 9) * Math.cos(a * 26));
    logo(ctx, W / 2, 370, s); K.head(ctx, t, [['Aurora for ' + P.id, ev.drop]], 650, 118); K.head(ctx, t, [[P.tag, T(2, 1)]], 745, 50);
    K.at(ctx, W / 2, 860, UI.pop(t, T(2, 2), 0.3, 2), () => { const s1 = 'Chrome extension for your computer', w = UI.measure(ctx, s1, 36, 700) + 80; K.rr(ctx, -w / 2, -42, w, 84, 42, K.accent); UI.text(ctx, s1, 0, 13, { size: 36, weight: 700, color: '#fff', align: 'center' }); });
  }
  const logo = (ctx, x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100); const g = ctx.createLinearGradient(-50, -50, 50, 50); ({ Facebook: ['#1877f2', '#0a58d0'], Instagram: ['#ef8430', '#dc2743', '#962fbf'], TikTok: ['#23202c', '#0b0a10'] })[P.id].forEach((c, i, a) => g.addColorStop(i / (a.length - 1), c)); if (P.id === 'TikTok') { K.star(ctx, -3, -2, 36, '#25f4ee'); } K.rr(ctx, -50, -50, 100, 100, 23, g); if (P.id === 'TikTok') { K.star(ctx, -2.5, -1, 36, '#25f4ee'); K.star(ctx, 2.5, 1, 36, '#fe2c55'); } K.star(ctx, 0, 0, 36, '#fff'); ctx.restore(); };
  const WIDE = [0, 0, 2000], BAN = [430, 200, 1120], LST = [440, 620, 955];
  function dash(ctx, t) { // bars 3-4
    bg(ctx, t); const b4 = t >= T(4); if (!b4) side(ctx, t, T(3), '1', 'Preview first', 'See what it would do. Nothing is sent.'); else side(ctx, t, T(4), '2', 'You approve the list', 'Untick anything. Only ticked lines are done.');
    const c = b4 ? cam(BAN, LST, (t - T(4)) / 0.4 + 0) : cam(WIDE, BAN, (t - T(3, 0.5)) / 0.5), p = ease.outCubic(clamp((t - T(3)) / 0.3));
    browser(ctx, 'Aurora', () => { shot(ctx, IMG.dashboard, c, FILL); if (!b4) glow(ctx, c, 455, 235, 1465, 150, (t - T(3, 1)) * 8); else if (t > T(4) + 0.4) S.ticks.forEach((tt, i) => glow(ctx, c, 476, 880 + i * 59.5, 760, 56, t < tt ? 0 : i === 2 && t > T(4, 2.8) ? 0 : 1 - (t - tt - BEAT * 0.7) * 6)); }, lerp(0.92, 1, p), (1 - p) * 500);
    sample(ctx); if (b4) { const [x, y] = at(LST, 1100, 1124); K.click(ctx, t < ev.click2 ? t : t, t < ev.click2 - 0.02 ? ev.click1 : ev.click2, x, y, t < ev.click2 - 0.02 ? [1750, 1000] : [x, y]); }
  }
  const pillS = (ctx, x, y, s, c, bgc) => { const w = UI.measure(ctx, s, 30, 700) + 48; K.rr(ctx, x - w, y - 30, w, 60, 30, bgc); UI.text(ctx, s, x - w / 2, y + 11, { size: 30, weight: 700, color: c, align: 'center' }); };
  function feature(ctx, t) { // bars 5-6
    bg(ctx, t); const b = t >= T(6); b ? side(ctx, t, T(6), '', ...P.feat[1]) : side(ctx, t, T(5), '', ...P.feat[0]);
    if (P.id === 'TikTok') {
      const cc = [0, 0, 1500];
      browser(ctx, 'My videos', () => { shot(ctx, IMG.best, cc, FILL); S.rowsA.slice(0, 5).forEach((tt, i) => { if (!b) glow(ctx, cc, 45, 448 + i * 62, 1410, 60, pulse(t, tt, 4) * 1.5); }); if (b) glow(ctx, cc, 45, 510, 1410, 60, (t - T(6, 0.5)) * 8); }); if (b) callout(ctx, t, T(6, 1), 'Lemon cake in one minute', [['9.1', 'likes per 100'], ['21.7K', 'views']]);
      sample(ctx); return;
    }
    const fb = P.id === 'Facebook';
    browser(ctx, fb ? 'Post to groups' : 'Unfollow helper', () => {
      ctx.fillStyle = FILL; ctx.fillRect(V.x, V.y, V.w, V.h); K.rr(ctx, V.x + 40, V.y + 34, V.w - 80, V.h - 68, 26, '#fff', 'rgba(20,30,60,.1)', 2);
      UI.text(ctx, fb ? (b ? 'Group results' : 'Post to groups') : 'Unfollow helper', V.x + 80, V.y + 98, { size: 44, weight: 800 });
      UI.text(ctx, fb ? '“Lemon cake is back this week”' : 'Accounts you follow', V.x + V.w - 80, V.y + 96, { size: 30, weight: 500, color: K.muted, align: 'right' });
      P.cards.slice(0, 6).forEach(([name], i) => {
        const y = V.y + 172 + i * 91, ta = S.rowsA[i], tb = S.rowsB[i]; ctx.fillStyle = 'rgba(20,30,60,.08)'; if (i) ctx.fillRect(V.x + 80, y - 46, V.w - 160, 2);
        const hl = Math.max(pulse(t, ta, 5), pulse(t, tb, 5)); ctx.save(); ctx.globalAlpha = hl * 0.14; K.rr(ctx, V.x + 60, y - 42, V.w - 120, 84, 14, K.accent); ctx.restore();
        const back = [1, 0, 1, 0, 0, 1][i], tick = fb ? t >= ta : !back && t >= tb; K.rr(ctx, V.x + 84, y - 20, 40, 40, 9, tick ? K.accent : '#fff', tick ? K.accent : '#b8c0cc', 3); if (tick) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(V.x + 93, y + 1); ctx.lineTo(V.x + 101, y + 9); ctx.lineTo(V.x + 115, y - 9); ctx.stroke(); }
        UI.text(ctx, (fb ? '' : '@') + name, V.x + 152, y + 13, { size: 38, weight: 600 }); const X = V.x + V.w - 80, r = (t0, f) => K.at(ctx, X, y, UI.pop(t, t0, 0.2, 1.6), () => { ctx.translate(-X, -y); f(); });
        if (fb) r(tb, () => pillS(ctx, X, y, ...[['Published', '#0a6f5f', '#d9f5ec'], ['Published', '#0a6f5f', '#d9f5ec'], ['Waiting', '#8a5200', '#fff0cc'], ['Published', '#0a6f5f', '#d9f5ec'], ['Declined', '#a1161f', '#ffe3e5'], ['Published', '#0a6f5f', '#d9f5ec']][i]));
        else r(ta, () => pillS(ctx, X, y, ...(back ? ['Follows you', '#0a6f5f', '#d9f5ec'] : ['Not following back', '#a1161f', '#ffe3e5'])));
      });
    }); sample(ctx, 'Illustration, sample data');
  }
  const RG = [35, 455, 900];
  // a lifted row: the same numbers as the screenshot, big enough to read
  function callout(ctx, t, t0, title, stats, y = 860) { const p = UI.pop(t, t0, 0.3, 1.5); K.at(ctx, B.x + B.w / 2, y, p, () => { const w = 1060; K.card(ctx, -w / 2, -95, w, 190, 30); K.rr(ctx, -w / 2, -95, w, 190, 30, null, K.accent, 7); const sw = 190 * stats.length; UI.text(ctx, title, -w / 2 + 44, 14, { size: 42, weight: 800, maxW: w - sw - 90, spacing: -1 }); stats.forEach(([v, l], i) => { const x = w / 2 - sw + i * 190 + 85; UI.text(ctx, v, x, 10, { size: 62, weight: 800, color: K.accent, align: 'center', spacing: -2 }); UI.text(ctx, l, x, 54, { size: 26, weight: 600, color: K.muted, align: 'center' }); }); }); }
  function reply(ctx, t) { bg(ctx, t); side(ctx, t, T(7), '', 'Suggested answers', 'For comments on your own posts. You send them.'); const c = cam([0, 0, 1500], RG, (t - T(7, 0.5)) / 0.5); browser(ctx, 'Reply helper', () => { shot(ctx, IMG.replies, c, FILL); }); sample(ctx); const [x, y] = at(RG, ...{ Facebook: [265, 800], Instagram: [265, 830], TikTok: [170, 800] }[P.id]); K.click(ctx, t, T(7, 2.5), x, y, [1700, 1000]); }
  function best(ctx, t) {
    bg(ctx, t); side(ctx, t, T(8), '', ...P.bestT);
    if (P.best === 'popup') { browser(ctx, 'TikTok', () => { ctx.fillStyle = '#f3f4f6'; ctx.fillRect(V.x, V.y, V.w, V.h); for (let i = 0; i < 8; i++) K.rr(ctx, V.x + 40 + (i % 4) * 270, V.y + 40 + Math.floor(i / 4) * 370, 250, 340, 18, ['#e5e7eb', '#dfe3e8'][i % 2]); }); const p = UI.pop(t, T(8, 0.5), 0.3, 1.3), w = 500, h = w * 1050 / 720; K.at(ctx, 1555, 230 + h / 2, p, () => { K.card(ctx, -w / 2 - 6, -h / 2 - 6, w + 12, h + 12, 20); ctx.save(); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 16); ctx.clip(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(IMG.popup, -w / 2, -h / 2, w, h); ctx.restore(); const a = clamp((t - T(8, 1)) * 8); if (a) { ctx.globalAlpha = a; K.rr(ctx, -w / 2 + 18, -h / 2 + 275, w - 36, 75, 18, null, K.accent, 7); } }); }
    else { const c = [0, 0, 1500], fb = P.id === 'Facebook'; browser(ctx, 'My posts', () => { shot(ctx, IMG.best, c, FILL); glow(ctx, c, 45, P.id === 'Facebook' ? 544 : 453, 1410, 60, (t - T(8, 0.5)) * 8); }); callout(ctx, t, T(8, 1), fb ? 'How we fold croissants' : 'Folding croissants', fb ? [['412', 'reactions'], ['58', 'comments'], ['31', 'shares']] : [['1,840', 'likes'], ['96', 'comments']], 872); }
    sample(ctx);
  }
  function free(ctx, t) {
    bg(ctx, t); K.head(ctx, t, [['Try it on your own account', T(9) - 1]], 260, 92);
    [['3-day free trial', 'No card needed'], ['From $10 a month', 'Cancel any time'], ['You stay in control', 'Preview before every task']].forEach(([a, b], i) => K.at(ctx, 410 + i * 550, 580, UI.pop(t, S.proms[i], 0.3, 1.8), () => { K.card(ctx, -255, -200, 510, 400, 40); UI.check(ctx, 0, -85, 56, clamp((t - S.proms[i]) / 0.3), { color: K.accent }); UI.text(ctx, a, 0, 60, { size: 52, weight: 800, align: 'center', maxW: 450, spacing: -1.5 }); UI.text(ctx, b, 0, 120, { size: 34, weight: 500, color: K.muted, align: 'center', maxW: 450 }); }));
  }
  function end(ctx, t) {
    bg(ctx, t); K.sparks(ctx, t, ev.logo, W / 2, 290, K.accent); const a = t - ev.logo; logo(ctx, W / 2, 290, 230 * (1 + 0.3 * Math.exp(-a * 9) * Math.cos(a * 26)));
    K.head(ctx, t, [['Aurora for ' + P.id, ev.logo]], 540, 112); K.cta(ctx, t, T(10, 2), 'Start your free trial', 680); const al = UI.fadeIn(t, T(10, 1), 0.25);
    UI.text(ctx, 'getaurorastudios.com', W / 2, 845, { size: 60, weight: 800, align: 'center', color: K.accent, alpha: al, spacing: -1 });
    UI.text(ctx, `Works in Chrome, Edge and Brave on a computer. ${P.id} restricts automated activity, so keep your numbers low.`, W / 2, 935, { size: 28, weight: 500, align: 'center', color: K.muted, alpha: al }); UI.text(ctx, `Independent product, not affiliated with ${P.id}.`, W / 2, 975, { size: 28, weight: 500, align: 'center', color: K.muted, alpha: al });
  }
  Studio.film({ async init() { for (const k of ['dashboard', 'replies', 'best', 'popup', 'icon']) IMG[k] = await Studio.loadImage(`img/${k}.png`); }, draw(ctx, t) {
    if (t < ev.breath) hook(ctx, t); else if (t < ev.drop) { hook(ctx, ev.breath - 0.001); ctx.fillStyle = 'rgba(15,18,30,.72)'; ctx.fillRect(0, 0, W, H); }
    else if (t < T(3)) brand(ctx, t); else if (t < T(5)) dash(ctx, t); else if (t < T(7)) feature(ctx, t); else if (t < T(8)) reply(ctx, t); else if (t < T(9)) best(ctx, t); else if (t < ev.logo) free(ctx, t); else end(ctx, t);
    K.flash(ctx, t, ev.drop); K.flash(ctx, t, ev.logo);
  }, post: { paper: 0, vignette: 0, grain: 0 }, fadeOut: 0.5 });
})();
