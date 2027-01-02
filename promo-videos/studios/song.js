// Shared soundtrack builder: everything is timed by score.js.   node song.js
const path = require('path');
const { SR, Bus, reverb, pingpong } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments'), MIX = require('./engine/audio/mix');
const { mtof } = require('./engine/music');
const sc = require('./score');
const { T, BEAT, DURATION, clock, ev } = sc;
const N = Math.ceil(DURATION * SR), b = {}; for (const k of ['drums', 'bass', 'pad', 'keys', 'lead', 'fx', 'verb', 'dly']) b[k] = new Bus(N);
const KK = I.kick({ tail: 0.26 }), CL = I.clap(), HC = [I.hat(false, 11), I.hat(false, 12)], HO = I.hat(true, 14), CR = I.crash(18), SH = I.shaker(0.8, 15), SN = I.snare();
const inBreath = (t) => t >= ev.breath - 0.001 && t < ev.drop - 0.001, kicks = [];
clock.eachStep(0, 10, 16, (t, bar, s) => {
  if (inBreath(t)) return;
  if (bar < 2) { if (s % 4 === 0) b.drums.addMono(I.woodTick(s % 8 ? 0.8 : 1), t, 0.22, -0.2); return; }
  const light = bar === 9;
  if (light ? s === 0 || s === 8 : s % 4 === 0) { b.drums.addMono(KK, t, 0.85); kicks.push(t); }
  if (s % 8 === 4) { b.drums.addMono(CL, t, 0.5); b.verb.addMono(CL, t, 0.15); }
  b.drums.addMono(HC[s % 2], t, s % 2 ? 0.13 : 0.08, -0.3); if (s % 4 === 2) b.drums.addMono(HO, t, 0.1, 0.3); if (s % 2 === 0) b.drums.addMono(SH, t, 0.09, 0.35);
});
for (let i = 0; i < 6; i++) b.drums.addMono(SN, T(9, 2) + i * BEAT / 4, 0.1 + i * 0.03);
b.drums.addMono(CR, ev.drop, 0.45, -0.2); b.drums.addMono(CR, ev.logo, 0.4, 0.2); b.drums.addMono(KK, ev.logo, 0.9);
clock.eachStep(2, 10, 8, (t, bar, s) => { const c = sc.chordAt(t); if (c) b.bass.addMono(I.bass(c.bass + 12 + (s % 4 === 3 ? 12 : 0), BEAT / 2 * 0.8, { sub: 0.8 }), t, s % 2 ? 0.38 : 0.5); });
for (const c of sc.chords) { const t1 = c.t0 < ev.breath && c.t1 > ev.breath ? ev.breath : c.t1; for (const n of c.notes) { const p = I.padNote(n, t1 - c.t0, c.t0 < ev.drop ? { cutoff: 800, attack: 0.3 } : { cutoff: 2200, attack: 0.05 }); b.pad.addStereo(p.L, p.R, c.t0, 0.085); } }
for (const n of sc.melody) { const g = I.guitar(n.midi, n.dur, { bright: 0.65, seed: 40 }); b.lead.addMono(g, n.t, 0.3, 0.15); b.verb.addMono(g, n.t, 0.08); b.dly.addMono(g, n.t, 0.05); }
// every picture event has its own sound
for (const [i, h] of sc.hits.entries()) {
  const p = ((i % 5) - 2) * 0.15;
  if (h.k === 'pluck') { const g = I.musicBox(h.midi); b.keys.addMono(g, h.t, 0.24, p); b.verb.addMono(g, h.t, 0.1); b.fx.addMono(I.pop(1900, i), h.t, 0.1, p); }
  if (h.k === 'ep') { const g = I.epiano(h.midi, 0.5); b.keys.addMono(g, h.t, 0.3, p); b.fx.addMono(I.pop(2300, i), h.t, 0.12, p); }
  if (h.k === 'key') b.fx.addMono(I.woodTick(1.5 + (i % 3) * 0.15), h.t, 0.34, p);
  if (h.k === 'pop') b.fx.addMono(I.pop(1300 + (i % 4) * 250, i), h.t, 0.28, p);
  if (h.k === 'click') { b.fx.addMono(I.tvClick(), h.t, 0.5); b.fx.addMono(I.thud(140, 0.05), h.t, 0.35); }
  if (h.k === 'whoosh') b.fx.addMono(I.noiseSweep(0.3, 500, 4500, { q: 1, pink: true }), h.t - 0.24, 0.2);
  if (h.k === 'bell') for (const [j, d] of [0, 4, 7].entries()) b.keys.addMono(I.bell(mtof(h.midi + d), 1.1, 1.4, 3.5), h.t + j * 0.05, 0.09, p);
}
for (const t of [ev.drop, ev.logo]) { b.fx.addMono(I.subBoom(1.4), t, 0.5); b.fx.addMono(I.thud(85, 0.09), t, 0.5); }
b.fx.addMono(I.noiseSweep(BEAT * 2, 300, 7000, { q: 0.9, shape: (x) => x * x, pink: true }), ev.breath - BEAT * 2, 0.28);
const root = sc.chords[0].notes;
for (const [i, n] of root.entries()) b.keys.addMono(I.bell(mtof(n + 24), 1.8, 1.8, 3.5), ev.logo + i * 0.06, 0.09);
MIX.sidechain([b.pad, b.bass], kicks);
const stems = { ...b, verb: reverb(b.verb, { room: 0.8, damp: 0.35 }), dly: pingpong(b.dly, BEAT * 0.75, 0.35, 3500) };
const GAIN = { drums: 0.42, bass: 0.65, pad: 2.2, keys: 1.5, lead: 3, fx: 0.9, verb: 1, dly: 1 };
const out = path.join(__dirname, 'out'), mix = MIX.mixdown(stems, GAIN, { stemDir: process.env.STEMS ? out : null });
MIX.highpass(mix, 22); MIX.gate(mix, ev.breath, ev.drop); MIX.fadeOut(mix, DURATION - 1.3, DURATION);
const M = MIX.master(mix, 0.8, undefined, { lufs: parseFloat(process.env.LUFS || '-14') });
MIX.writeWav(path.join(out, 'music.wav'), mix); console.log(DURATION.toFixed(2) + 's', M.lufs);
