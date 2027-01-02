// AURORA STUDIOS (shared) promo: single source of truth for picture and sound.
(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U, MU = node ? require('./engine/music') : globalThis.MUSIC;
  const { m, makeClock, placeBar, makeChords } = MU;
  const FPS = 30, FORMAT = '16:9', STYLE = 'flat', [W, H] = U.formatSize(FORMAT), SAFE = U.safeArea(W, H);
  const clock = makeClock({ bpm: 112, offset: 0.1 }), { T, BEAT, BAR } = clock, DURATION = T(11) + 1.9;
  const P = node ? require('./config') : globalThis.P;
  const tr = P.key; // semitones from D
  const mk = (o) => Object.fromEntries(Object.entries(o).map(([k, [n, bass]]) => [k, { notes: n, bass }]));
  const C = mk({ D: [['F#3', 'A3', 'D4'], 'D2'], A: [['E3', 'A3', 'C#4'], 'A1'], Bm: [['F#3', 'B3', 'D4'], 'B1'], G: [['G3', 'B3', 'D4'], 'G1'] });
  const { chords, chordAt } = makeChords(clock, C, [...P.chords, 'D', 'D'].map((c, i) => [i, 0, 4, c]));
  for (const c of new Set(chords)) { c.notes = c.notes.map((n) => n + tr); c.bass += tr; }
  const ev = { breath: T(1, 3.5), drop: T(2), click1: T(4, 3), click2: T(4, 3.5), logo: T(10) };
  const half = (bar, n, from = 0) => Array.from({ length: n }, (_, i) => T(bar, from + i * 0.5));
  const cards = half(0, 8, 1).map((t, i) => t), rowsA = half(5, 6, 0.5), rowsB = half(6, 6, 0.5), proms = [0, 1, 2].map((i) => T(9, i)), ticks = [0, 1, 2].map((i) => T(4, i));
  const sc = ['D5', 'E5', 'F#5', 'A5', 'B5', 'D6', 'E6'].map((n) => m(n) + tr);
  const hits = [
    ...cards.map((t, i) => ({ t, k: 'ep', midi: sc[i % 2 ? 2 : i % 4 ? 1 : 0] - 12 })), { t: T(3), k: 'whoosh' }, { t: T(3, 1), k: 'bell', midi: m('D5') + tr }, ...ticks.map((t, i) => ({ t, k: 'pluck', midi: sc[i * 2] })), { t: ev.click1, k: 'click' }, { t: ev.click2, k: 'click' },
    { t: T(5), k: 'whoosh' }, ...rowsA.map((t, i) => ({ t, k: 'pluck', midi: sc[i] })), ...rowsB.map((t, i) => ({ t, k: 'ep', midi: sc[(i * 2) % 7] })), { t: T(7), k: 'whoosh' }, { t: T(7, 2.5), k: 'click' }, { t: T(8), k: 'whoosh' }, { t: T(8, 1), k: 'bell', midi: m('E5') + tr }, ...proms.map((t, i) => ({ t, k: 'ep', midi: sc[i * 2] })), { t: T(10, 2), k: 'pop' },
  ];
  const H1 = P.hooks, melody = [[2, 0], [3, 1], [5, 0], [7, 1], [8, 2], [9, 2]].flatMap(([bar, h]) => placeBar(clock, H1[h], bar)).map((n) => ({ ...n, midi: n.midi + tr }));
  const markers = { hook: 0.3, pile: T(1, 3), drop: { t: ev.drop, sync: 'av' }, preview: T(3, 2.5), approve: T(4, 2.7), feature: T(5, 3.5), feature2: T(6, 3.5), reply: T(7, 2.4), best: T(8, 2.5), free: T(9, 3), logo: { t: ev.logo, sync: 'av' } };
  const SCORE = { FPS, FORMAT, STYLE, W, H, SAFE, DURATION, clock, T, BEAT, BAR, chords, chordAt, ev, cards, rowsA, rowsB, ticks, proms, hits, melody, markers };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
