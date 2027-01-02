// Shared look for both Aurora promos.
(function () {
  const { U, G, UI, SCORE: S } = globalThis; const { clamp, lerp, ease, pulse } = U; const W = G.W, H = G.H;
  UI.FONT = 'Inter, system-ui, sans-serif';
  const K = globalThis.K = {};
  K.bg = (ctx, t, a, b, blob) => {
    const g = ctx.createLinearGradient(0, 0, W * 0.4, H); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 3; i++) {
      const x = W * (0.2 + 0.35 * i) + Math.sin(t * 0.5 + i * 2) * 90, y = H * (0.2 + 0.32 * i) + Math.cos(t * 0.4 + i) * 110;
      const r = ctx.createRadialGradient(x, y, 0, x, y, 620); r.addColorStop(0, blob); r.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = r; ctx.fillRect(0, 0, W, H);
    }
  };
  K.star = (ctx, cx, cy, r, color = '#fff', rot = 0) => {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.fillStyle = color; ctx.beginPath();
    for (let i = 0; i < 96; i++) { const a = (2 * Math.PI * i) / 96, c = Math.cos(a), s = Math.sin(a); ctx.lineTo(r * Math.sign(c) * Math.abs(c) ** 3.4, r * Math.sign(s) * Math.abs(s) ** 3.4); }
    ctx.closePath(); ctx.fill(); ctx.restore();
  };
  K.rr = (ctx, x, y, w, h, r, fill, stroke, lw = 3) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  K.card = (ctx, x, y, w, h, r, fill = '#fff', stroke = 'rgba(20,20,40,.08)') => { ctx.save(); ctx.shadowColor = 'rgba(20,20,50,.16)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 20; K.rr(ctx, x, y, w, h, r, fill); ctx.restore(); K.rr(ctx, x, y, w, h, r, null, stroke, 2); };
  K.at = (ctx, x, y, s, fn, a = 1, rot = 0) => { if (s <= 0 || a <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(a); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fn(); ctx.restore(); };
  // stamped headline; lines = [[text, t, color?]]
  K.head = (ctx, t, lines, y, size, lh = 1.1, cx = W / 2) => lines.forEach(([txt, t0, color], i) => {
    const p = clamp((t - t0) / 0.16); if (p <= 0) return;
    K.at(ctx, cx, y + i * size * lh, lerp(1.25, 1, ease.outCubic(p)), () => UI.text(ctx, txt, 0, 0, { size, weight: 800, align: 'center', color: color || K.ink, maxW: G.SAFE.w, spacing: -size * 0.025 }), p * 1.6);
  });
  K.step = (ctx, t, t0, n, txt, y = 330) => {
    const p = ease.outCubic(clamp((t - t0) / 0.3)); if (p <= 0) return;
    const size = 78, tw = UI.measure(ctx, txt, size, 800, -2), x = W / 2 - (tw + (n ? 116 : 0)) / 2;
    ctx.save(); ctx.globalAlpha *= p; ctx.translate(0, (1 - p) * 36);
    if (n) { ctx.fillStyle = K.accent; ctx.beginPath(); ctx.arc(x + 44, y - 27, 44, 0, 7); ctx.fill(); UI.text(ctx, n, x + 44, y - 10, { size: 50, weight: 800, color: K.onAccent || '#fff', align: 'center' }); }
    UI.text(ctx, txt, x + (n ? 116 : 0), y, { size, weight: 800, color: K.ink, spacing: -2 }); ctx.restore();
  };
  K.icon = (ctx, id, x, y, s) => { // simple platform tiles, centred
    ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100);
    if (id === 'Facebook') { K.rr(ctx, -50, -50, 100, 100, 24, '#1877f2'); ctx.save(); ctx.beginPath(); ctx.roundRect(-50, -50, 100, 100, 24); ctx.clip(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 15; ctx.beginPath(); ctx.moveTo(30, -27); ctx.quadraticCurveTo(8, -32, 8, -8); ctx.lineTo(8, 52); ctx.moveTo(-14, 4); ctx.lineTo(28, 4); ctx.stroke(); ctx.restore(); }
    if (id === 'Instagram') { const g = ctx.createLinearGradient(-50, 50, 50, -50); ['#ef8430', '#dc2743', '#bc1888', '#962fbf'].forEach((c, i) => g.addColorStop(i / 3, c)); K.rr(ctx, -50, -50, 100, 100, 24, g); K.rr(ctx, -28, -28, 56, 56, 17, null, '#fff', 7); ctx.strokeStyle = '#fff'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, 0, 13, 0, 7); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(16, -16, 4, 0, 7); ctx.fill(); }
    if (id === 'TikTok') { K.rr(ctx, -50, -50, 100, 100, 24, '#111'); for (const [d, c] of [[-4, '#25f4ee'], [4, '#fe2c55'], [0, '#fff']]) { ctx.save(); ctx.translate(d, d); ctx.strokeStyle = c; ctx.lineWidth = 11; ctx.beginPath(); ctx.arc(-9, 14, 14, 0, 7); ctx.moveTo(5, 14); ctx.lineTo(5, -30); ctx.quadraticCurveTo(8, -12, 27, -11); ctx.stroke(); ctx.restore(); } }
    ctx.restore();
  };
  K.cursor = (ctx, x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); [[0, 0], [0, 74], [18, 58], [32, 90], [47, 83], [33, 52], [58, 52]].forEach((p) => ctx.lineTo(...p)); ctx.closePath(); ctx.fillStyle = '#17141f'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.stroke(); ctx.fill(); ctx.restore(); };
  // cursor travels to (x,y) arriving at tc, then clicks
  K.click = (ctx, t, tc, x, y, from = [900, 1500]) => { const u = ease.inOutCubic ? ease.inOutCubic(clamp((t - tc + 0.5) / 0.45)) : clamp((t - tc + 0.5) / 0.45); if (t < tc - 0.5 || t > tc + 0.5) return; UI.tap(ctx, x, y, t, tc, { color: K.accent, size: 110 }); K.cursor(ctx, lerp(from[0], x, u), lerp(from[1], y, u), 1.15 - 0.2 * pulse(t, tc, 12)); };
  K.flash = (ctx, t, t0, k = 9, c = '255,255,255') => { const a = t < t0 ? 0 : 0.95 * Math.exp(-(t - t0) * k); if (a > 0.01) { ctx.fillStyle = `rgba(${c},${a})`; ctx.fillRect(0, 0, W, H); } };
  K.sparks = (ctx, t, t0, cx, cy, color, n = 14) => { const a = t - t0; if (a < 0 || a > 1.1) return; for (let i = 0; i < n; i++) { const an = (i / n) * 6.283 + U.hash(i) * 0.3, d = 260 + ease.outCubic(a / 1.1) * (260 + 160 * U.hash(i + 9)); K.star(ctx, cx + Math.cos(an) * d, cy + Math.sin(an) * d, (16 + 26 * U.hash(i + 3)) * (1 - a / 1.1), color, a * 2); } };
  K.promise = (ctx, t, items, icons) => items.forEach(([big, small, t0], i) => { // three big promise cards
    const p = UI.pop(t, t0, 0.3, 1.8); K.at(ctx, W / 2, 560 + i * 330, p, () => { K.card(ctx, -430, -135, 860, 270, 48); ctx.fillStyle = K.accent; ctx.beginPath(); ctx.arc(-320, 0, 58, 0, 7); ctx.fill(); UI.check(ctx, -320, 0, 58, clamp((t - t0) / 0.3), { color: K.accent }); UI.text(ctx, big, -225, 2, { size: 72, weight: 800, maxW: 620, color: K.ink, spacing: -2 }); UI.text(ctx, small, -222, 64, { size: 38, weight: 500, maxW: 620, color: K.muted }); });
  });
  K.cta = (ctx, t, t0, label, y) => K.at(ctx, W / 2, y, UI.pop(t, t0, 0.35, 2) * (1 + 0.025 * Math.sin(Math.PI * S.clock.phase(t))), () => { const w = UI.measure(ctx, label, 50, 800) + 120; K.rr(ctx, -w / 2, -62, w, 124, 62, K.btn); UI.text(ctx, label, 0, 18, { size: 50, weight: 800, color: K.btnInk, align: 'center' }); });
})();
