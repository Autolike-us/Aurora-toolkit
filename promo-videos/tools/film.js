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
    logo(ctx, LX + 46, y - 130, 92); if (n) { ctx.fillStyle = K.accent; ctx.beginPath(); ctx.arc(LX + 156, y - 130, 40, 0, 7); ctx.fill(); UI.text(ctx, n, LX + 156, y - 114, { size: 46, weight: 800, color: '#fff', align: 'center' }); }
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
      ctx.fillStyle = '#fff'; ctx.fillRect(B.x, B.y + 50, B.w, 54); K.rr(ctx, B.x + 24, B.y + 57, B.w - 130, 40, 20, '#eef1f5'); UI.text(ctx, 'Aurora ' + P.id, B.x + 48, B.y + 85, { size: 22, weight: 500, color: '#667' });
      K.rr(ctx, B.x + B.w - 82, B.y + 54, 46, 46, 12, '#eef1f5'); ctx.drawImage(IMG.icon, B.x + B.w - 75, B.y + 61, 32, 32);
      ctx.beginPath(); ctx.rect(V.x, V.y, V.w, V.h); ctx.clip(); draw(); ctx.restore();
    });
  }
  // camera over a screenshot: region [x, y, w] in image pixels. Returns a mapper to the frame.
  const cam = (a, b, u) => a.map((v, i) => lerp(v, b[i], io(u)));
  function shot(ctx, img, [x, y, w], fill) { const k = V.w / w; ctx.fillStyle = fill; ctx.fillRect(V.x, V.y, V.w, V.h); ctx.save(); ctx.translate(V.x - x * k, V.y - y * k); ctx.scale(k, k); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(img, 0, 0); ctx.restore(); }
  const at = ([x, y, w], px, py) => [V.x + (px - x) * V.w / w, V.y + (py - y) * V.w / w];
  const FILL = P.fill;
  const glow = (ctx, c, x, y, w, h, a) => { if (a <= 0) return; const [X, Y] = at(c, x, y), k = V.w / c[2]; ctx.save(); ctx.globalAlpha = clamp(a); K.rr(ctx, X, Y, w * k, h * k, 20, null, K.accent, 7); ctx.restore(); };
  const sample = (ctx, s = 'Real screens, sample data') => UI.text(ctx, s, B.x + B.w / 2, 1012, { size: 24, weight: 500, color: K.muted, align: 'center' });
  const ME = { hairStyle: P.hair, hair: '#2b211e', skin: P.skin, outfit: 'hoodie', shirt: P.shirt, bottoms: 'pants', shorts: '#2b2f45' };

  function hook(ctx, t) {
    K.bg(ctx, t, '#eceef2', '#cfd5de', 'rgba(255,255,255,.35)'); const late = t > T(1);
    const line = (s, t0, y, c) => { const p = clamp((t - t0) / 0.16); if (p > 0) K.at(ctx, LX, y, lerp(1.15, 1, ease.outCubic(p)), () => UI.text(ctx, s, 0, 0, { size: 84, weight: 800, color: c, spacing: -3, maxW: 810 }), p * 1.6); };
    line(P.hook[0], -1, 210, K.ink); line(P.hook[1], T(0, 1), 308, '#dc4a3d');
    Ch.person(ctx, { x: 470, y: 1290, s: 1.45, pose: 'stand', style: ME, look: 0.8, lookY: late ? -0.2 : 0.1, seed: 300, eyes: late ? 'wide' : 'normal', brows: late ? 'up' : 'neutral', mouth: late ? 'o' : 'flat', handL: [-95, -262 + 12 * Math.abs(Math.sin(t * 16))], handR: [95, -262 + 12 * Math.abs(Math.cos(t * 16))] });
    K.rr(ctx, -20, 950, W + 40, 200, 0, '#a9764a'); K.rr(ctx, -20, 938, W + 40, 34, 10, '#c58e5e'); K.rr(ctx, 295, 812, 350, 158, 18, '#39404d'); K.rr(ctx, 262, 950, 416, 26, 12, '#59616f'); K.star(ctx, 470, 888, 28, '#8b94a3');
    P.cards.forEach(([a, b], i) => { const p = UI.pop(t, S.cards[i], 0.28, 1.8), x = 1180 + (i % 2) * 440, y = 190 + Math.floor(i / 2) * 190; K.at(ctx, x, y, p, () => { K.card(ctx, -208, -78, 416, 156, 26); ctx.fillStyle = ['#fb923c', '#60a5fa', '#a78bfa', '#34d399', '#f472b6', '#fbbf24', '#22d3ee', '#f87171'][i]; ctx.beginPath(); ctx.arc(-148, 0, 38, 0, 7); ctx.fill(); UI.text(ctx, a[0].toUpperCase(), -148, 14, { size: 40, weight: 800, color: '#fff', align: 'center' });
      if (b === '?') { UI.text(ctx, a, -92, 11, { size: 30, weight: 700, maxW: 220 }); K.at(ctx, 168, 0, 1 + 0.15 * Math.sin(t * 6 + i), () => UI.text(ctx, '?', 0, 20, { size: 56, weight: 800, color: '#dc4a3d', align: 'center' })); } else { UI.text(ctx, a, -92, -8, { size: 32, weight: 700, maxW: 285 }); UI.text(ctx, b, -92, 36, { size: 28, weight: 700, color: '#dc4a3d' }); } }); });
  }
  function brand(ctx, t) {
    bg(ctx, t); K.sparks(ctx, t, ev.drop, W / 2, 370, K.accent); const a = t - ev.drop, s = 260 * (1 + 0.35 * Math.exp(-a * 9) * Math.cos(a * 26));
    logo(ctx, W / 2, 370, s); K.head(ctx, t, [['Aurora ' + P.id, ev.drop]], 650, 118); K.head(ctx, t, [[P.tag, T(2, 1)]], 745, 50);
    K.at(ctx, W / 2, 860, UI.pop(t, T(2, 2), 0.3, 2), () => { const s1 = 'Chrome extension for your computer', w = UI.measure(ctx, s1, 36, 700) + 80; K.rr(ctx, -w / 2, -42, w, 84, 42, K.accent); UI.text(ctx, s1, 0, 13, { size: 36, weight: 700, color: '#fff', align: 'center' }); });
  }
  LOGO

  // one scene = text on the left + the real screen: shots cut on beats, the camera pans, glows and clicks are data
  const TT = ([b, x]) => T(b, x);
  function scene(ctx, t, sc, bar) {
    bg(ctx, t); side(ctx, t, T(bar), sc.n || '', sc.title, sc.sub);
    const cams = sc.cams, pos = (tt) => { let i = 0; while (i + 1 < cams.length && tt >= TT(cams[i + 1][0])) i++; return i ? cam(cams[i - 1][1], cams[i][1], (tt - TT(cams[i][0])) / 0.45) : cams[0][1]; };
    const c = pos(t); let im = sc.shots[0][1]; for (const [w, n] of sc.shots) if (t >= TT(w)) im = n;
    const p = ease.outCubic(clamp((t - T(bar)) / 0.3));
    browser(ctx, sc.tab, () => { shot(ctx, IMG[im], c, FILL); (sc.glows || []).forEach(([w, x, y, gw, gh, off]) => { const a = t - TT(w); glow(ctx, c, x, y, gw, gh, a < 0 ? 0 : off && t > TT(off) ? 1 - (t - TT(off)) * 8 : a * 8); }); }, bar === 3 ? lerp(0.92, 1, p) : 1, bar === 3 ? (1 - p) * 500 : 0);
    if (sc.count) callout(ctx, t, T(bar, 0.25), sc.count[0], [[im.replace(/\D/g, ''), sc.count[1]]], 850);
    sample(ctx);
    (sc.clicks || []).forEach(([w, x, y], i, all) => { const [X, Y] = at(pos(TT(w)), x, y); if (i + 1 < all.length && t > TT(w) + 0.35 && t > TT(all[i + 1][0]) - 0.5) return; K.click(ctx, t, TT(w), X, Y, [1750, 1000]); });
  }
  function callout(ctx, t, t0, title, stats, y = 860) { const p = UI.pop(t, t0, 0.3, 1.5); K.at(ctx, B.x + B.w / 2, y, p, () => { const w = 1060; K.card(ctx, -w / 2, -95, w, 190, 30); K.rr(ctx, -w / 2, -95, w, 190, 30, null, K.accent, 7); const sw = 190 * stats.length; UI.text(ctx, title, -w / 2 + 44, 14, { size: 42, weight: 800, maxW: w - sw - 90, spacing: -1 }); stats.forEach(([v, l], i) => { const x = w / 2 - sw + i * 190 + 85; UI.text(ctx, v, x, 10, { size: 62, weight: 800, color: K.accent, align: 'center', spacing: -2 }); UI.text(ctx, l, x, 54, { size: 26, weight: 600, color: K.muted, align: 'center' }); }); }); }
  function free(ctx, t) {
    bg(ctx, t); K.head(ctx, t, [[P.promT, T(9) - 1]], 260, 92);
    P.proms.forEach(([a, b], i) => K.at(ctx, 410 + i * 550, 580, UI.pop(t, S.proms[i], 0.3, 1.8), () => { K.card(ctx, -255, -200, 510, 400, 40); UI.check(ctx, 0, -85, 56, clamp((t - S.proms[i]) / 0.3), { color: K.accent }); UI.text(ctx, a, 0, 60, { size: 52, weight: 800, align: 'center', maxW: 450, spacing: -1.5 }); UI.text(ctx, b, 0, 120, { size: 34, weight: 500, color: K.muted, align: 'center', maxW: 450 }); }));
  }
  function end(ctx, t) {
    bg(ctx, t); K.sparks(ctx, t, ev.logo, W / 2, 290, K.accent); const a = t - ev.logo; logo(ctx, W / 2, 290, 230 * (1 + 0.3 * Math.exp(-a * 9) * Math.cos(a * 26)));
    K.head(ctx, t, [['Aurora ' + P.id, ev.logo]], 540, 112); K.cta(ctx, t, T(10, 2), P.cta, 680); const al = UI.fadeIn(t, T(10, 1), 0.25);
    UI.text(ctx, P.site, W / 2, 845, { size: 60, weight: 800, align: 'center', color: K.accent, alpha: al, spacing: -1 });
    UI.text(ctx, P.fine[0], W / 2, 935, { size: 28, weight: 500, align: 'center', color: K.muted, alpha: al }); UI.text(ctx, P.fine[1], W / 2, 975, { size: 28, weight: 500, align: 'center', color: K.muted, alpha: al });
  }
  Studio.film({ async init() { for (const k of [...P.img, 'icon']) IMG[k] = await Studio.loadImage(`img/${k}.png`); }, draw(ctx, t) {
    const bar = [3, 4, 5, 6, 7, 8].filter((b) => t >= T(b)).pop();
    if (t < ev.breath) hook(ctx, t); else if (t < ev.drop) { hook(ctx, ev.breath - 0.001); ctx.fillStyle = 'rgba(15,18,30,.72)'; ctx.fillRect(0, 0, W, H); }
    else if (t < T(3)) brand(ctx, t); else if (t < T(9)) scene(ctx, t, P.scenes[bar - 3], bar); else if (t < ev.logo) free(ctx, t); else end(ctx, t);
    K.flash(ctx, t, ev.drop); K.flash(ctx, t, ev.logo);
  }, post: { paper: 0, vignette: 0, grain: 0 }, fadeOut: 0.5 });
})();
