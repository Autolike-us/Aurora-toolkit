const fs = require('fs'), path = require('path'), here = __dirname, A = path.join(here, '..'), REPO = path.join(A, '..');
const H1 = [[['F#5', 0, 1], ['A5', 1, 1], ['B5', 2, 2], ['A5', 4, 1], ['F#5', 5, 1], ['E5', 6, 2]], [['E5', 0, 1], ['A5', 1, 1], ['C#5', 2, 2], ['E5', 4, 1], ['D5', 5, 1], ['C#5', 6, 2]], [['D5', 0, 1], ['G5', 1, 1], ['B5', 2, 2], ['A5', 4, 1], ['G5', 5, 1], ['D5', 6, 2]]];
const H2 = [[['D5', 0, 2], ['F#5', 2, 1], ['A5', 3, 2], ['F#5', 5, 1], ['D5', 6, 2]], [['C#5', 0, 2], ['E5', 2, 1], ['A5', 3, 2], ['E5', 5, 1], ['C#5', 6, 2]], [['B4', 0, 2], ['D5', 2, 1], ['G5', 3, 2], ['D5', 5, 1], ['B4', 6, 2]]];
const P = {
  extract: { id: 'Extract', key: 2, chords: ['Bm', 'A', 'D', 'A', 'G', 'D', 'Bm', 'A', 'G', 'A'], hooks: H1, accent: '#0d9488', onAccent: '#fff', link: '#0b7f75', ink: '#10231f', muted: '#4f655f', bg: ['#f2fffb', '#d3f1f4'], blob: 'rgba(94,222,205,.30)', btn: '#0d9488', shirt: '#0d9488', skin: '#c68a5e', hair: 'curly', fill: '#f6f6fb',
    hook: ['200 comments.', 'Copying them by hand?'], cards: ['Maya Lopez', 'Tom Baker', 'Priya Nair', 'Leo Martin', 'Ana Silva', 'Chen Wu', 'Nora Klein', 'Sam Reed'].map((n) => [n, 'Copy. Paste.']),
    tag: 'Facebook, Instagram and TikTok to a spreadsheet.', img: ['start', 'live12', 'live38', 'live74', 'live121', 'live163', 'live200', 'results', 'health'],
    scenes: [
      { n: '1', title: 'Open a page, pick it', sub: 'Facebook, Instagram or TikTok.', tab: 'Aurora Extract', shots: [[[3, 0], 'start']], cams: [[[3, 0], [0, 0, 2500]], [[3, 0.75], [560, 1030, 1880]]], glows: [[[3, 1.5], 1202, 1146, 592, 242, [3, 2.5]], [[3, 2.5], 596, 1525, 1804, 161]] },
      { n: '2', title: 'Choose and start', sub: 'Comments, posts, followers and more.', tab: 'Aurora Extract', shots: [[[4, 0], 'start']], cams: [[[4, 0], [590, 2020, 1300]]], glows: [[[4, 0.5], 634, 2169, 232, 99, [4, 2.2]]], clicks: [[[4, 2.5], 800, 2603]] },
      { title: 'It collects for you', sub: 'Pause or stop any time.', tab: 'Aurora Extract', shots: [12, 38, 74, 121, 163, 200].map((n, i) => [[5, i * 0.5], 'live' + n]), cams: [[[5, 0], [570, 990, 1860]]], count: ['Comments collected', 'items'] },
      { title: 'A clean table', sub: 'Names, comments and likes. Search it too.', tab: 'Results', shots: [[[6, 0], 'results']], cams: [[[6, 0], [560, 240, 1880]], [[6, 0.75], [1230, 722, 1180]]], glows: [0, 1, 2, 3].map((i) => [[6, 1.5 + i * 0.5], 1246, 812 + i * 84, 1144, 82, [6, 2 + i * 0.5]]) },
      { n: '3', title: 'Download it', sub: 'CSV, Excel or JSON.', tab: 'Results', shots: [[[7, 0], 'results']], cams: [[[7, 0], [1230, 240, 1180]]], glows: [[[7, 0.5], 1838, 314, 152, 107, [7, 1]], [[7, 1], 2006, 314, 167, 107, [7, 1.5]], [[7, 1.5], 2189, 314, 171, 107, [7, 2]]], clicks: [[[7, 2.5], 2089, 372]] },
      { title: 'Free Health check', sub: 'A score for your profile, and what to fix.', tab: 'Health check', shots: [[[8, 0], 'health']], cams: [[[8, 0], [560, 240, 1880]], [[8, 0.75], [1250, 430, 1000]]], glows: [[[8, 1.5], 1272, 682, 320, 320]] },
    ],
    promT: 'No catch', proms: [['100% free', 'No account needed'], ['Private', 'Stays on your computer'], ['3 platforms', 'One extension']], cta: 'Add to Chrome, free', site: 'getaurorastudios.com/extract', fine: ['Works in Chrome on a computer. Collects public data from pages you can already see.', 'Independent product, not affiliated with Facebook, Instagram or TikTok.'] },
  reply: { id: 'Reply', key: -1, chords: ['Bm', 'G', 'D', 'G', 'A', 'D', 'Bm', 'G', 'D', 'A'], hooks: H2, accent: '#f97316', onAccent: '#1c1410', link: '#b93c08', ink: '#1c1410', muted: '#6f5d52', bg: ['#fffaf3', '#ffe6cc'], blob: 'rgba(255,190,100,.28)', btn: '#1c1410', shirt: '#f97316', skin: '#8d5a3b', hair: 'bun', fill: '#faf7f2',
    hook: ['100 comments.', 'No time to reply?'], cards: ['Do you deliver?', 'How much is it?', 'Are you open?', 'Gluten-free?', 'Where are you?', 'Friday order?', 'Any cakes left?', 'Hello? Anyone?'].map((n) => [n, 'No reply yet']),
    tag: 'Comment replies in your own voice.', img: ['big', 'page', 'list', 'drafts', 'used', 'sent', 'voice', 'quick', 'history'],
    scenes: [
      { n: '1', title: 'Pick a comment', sub: 'On Facebook, Instagram or TikTok.', tab: 'Your post', shots: [[[3, 0], 'page'], [[3, 1.6], 'list']], cams: [[[3, 0], [0, 0, 2560]], [[3, 2], [1420, 870, 1120]]], clicks: [[[3, 1.5], 2300, 1600], [[3, 3.2], 1915, 1199]] },
      { n: '2', title: 'Choose a reply', sub: 'Up to 3 drafts in your voice.', tab: 'Your post', shots: [[[4, 0], 'drafts']], cams: [[[4, 0], [1420, 545, 1120]]], glows: [[[4, 0.5], 1772, 572, 720, 228, [4, 1]], [[4, 1], 1772, 816, 720, 228, [4, 1.5]], [[4, 1.5], 1772, 1060, 720, 228, [4, 2]]], clicks: [[[4, 2.5], 1906, 740]] },
      { n: '3', title: 'You press Send', sub: 'Read it and change anything first.', tab: 'Your post', shots: [[[5, 0], 'used'], [[5, 2.55], 'sent']], cams: [[[5, 0], [200, 420, 1120]]], clicks: [[[5, 2.5], 1146, 821]] },
      { title: 'It sounds like you', sub: 'Learns from your past replies and your facts.', tab: 'My voice', shots: [[[6, 0], 'voice']], cams: [[[6, 0], [0, 0, 2560]], [[6, 0.75], [540, 720, 1500]]], glows: [[[6, 1.5], 612, 851, 1838, 200, [6, 2.7]], [[6, 2.7], 612, 1175, 1838, 200]] },
      { title: 'Quick replies', sub: 'Saved answers for the questions you always get.', tab: 'Quick replies', shots: [[[7, 0], 'quick']], cams: [[[7, 0], [0, 0, 2560]], [[7, 0.5], [540, 690, 1500]]], glows: [0, 1, 2].map((i) => [[7, 1.5 + i * 0.5], 572, 1140 + i * 174, 1918, 164, [7, 2 + i * 0.5]]) },
      { title: 'Your history', sub: 'Every reply, saved in your browser.', tab: 'History', shots: [[[8, 0], 'history']], cams: [[[8, 0], [0, 0, 2560]], [[8, 0.75], [540, 400, 1500]]], glows: [[[8, 1.5], 568, 430, 1922, 430, [8, 2.5]], [[8, 2.5], 568, 878, 1922, 430]] },
    ],
    promT: 'Start free', proms: [['3-day free trial', 'No card needed'], ['10 free replies', 'Every month after that'], ['You stay in control', 'You press Send']], cta: 'Start your free trial', site: 'getaurorastudios.com/reply', fine: ['Works in Chrome and Edge on a computer. On TikTok it copies the reply and you paste it.', 'Independent product, not affiliated with Facebook, Instagram or TikTok.'] },
};
const EXTRACT_LOGO = "  const mark = (ctx, x, y, s, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100); const g = ctx.createLinearGradient(-50, -50, 50, 50);[[0, '#047857'], [.45, '#0d9488'], [.8, '#0891b2'], [1, '#22b8e8']].forEach((c) => g.addColorStop(...c)); K.rr(ctx, -50, -50, 100, 100, 22.5, g); K.star(ctx, -5, 6, 38, '#fff', rot); K.star(ctx, 25, -24, 14, '#fff', -rot); ctx.restore(); };\n";
const grab = (f) => fs.readFileSync(f, 'utf8');
for (const k of Object.keys(P)) {
  const d = `${A}/build/${k}`; for (const s of ['/img', '/out']) fs.mkdirSync(d + s, { recursive: true });
  fs.cpSync(`${A}/engine`, d + '/engine', { recursive: true });
  for (const f of ['kit.js', 'song.js', 'index.html']) fs.copyFileSync(`${A}/studios/${f}`, `${d}/${f}`);
  // sounds follow the picture: one click per cursor click, one pluck per highlight
  let sc = grab(`${A}/studios/score.js`); const a = sc.indexOf('  const hits = ['), b = sc.indexOf('  const H1 = P.hooks');
  sc = sc.slice(0, a) + `  const at = ([b, x]) => T(b, x), all = (key) => P.scenes.flatMap((s) => s[key] || []);
  const hits = [...cards.map((t, i) => ({ t, k: 'ep', midi: sc[i % 2 ? 2 : i % 4 ? 1 : 0] - 12 })), ...[3, 5, 6, 7, 8].map((b) => ({ t: T(b), k: 'whoosh' })), ...all('clicks').map(([w]) => ({ t: at(w), k: 'click' })), ...all('glows').map(([w], i) => ({ t: at(w), k: 'pluck', midi: sc[(i * 2) % 7] })), ...proms.map((t, i) => ({ t, k: 'ep', midi: sc[i * 2] })), { t: T(10, 2), k: 'pop' }].sort((a, b) => a.t - b.t);\n` + sc.slice(b);
  fs.writeFileSync(d + '/score.js', sc);
  let film = grab(here + '/film.js').replace('  LOGO\n', () => k === 'reply' ? "  const logo = (ctx, x, y, s) => { const d = s * 1.1; ctx.save(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(IMG.big, x - d / 2, y - d / 2, d, d); ctx.restore(); };\n" : EXTRACT_LOGO + '  const logo = (ctx, x, y, s) => mark(ctx, x, y, s, 0);\n');
  film = film.replace("UI.text(ctx, s1, 0, 13, { size: 36, weight: 700, color: '#fff'", "UI.text(ctx, s1, 0, 13, { size: 36, weight: 700, color: P.onAccent").replace("LX + 156, y - 114, { size: 46, weight: 800, color: '#fff'", "LX + 156, y - 114, { size: 46, weight: 800, color: P.onAccent").replace("align: 'center', color: K.accent, alpha: al", "align: 'center', color: P.link, alpha: al");
  fs.writeFileSync(d + '/film.js', film);
  const pre = k === 'extract' ? 'extract' : 'reply2'; for (const f of P[k].img) fs.copyFileSync(`${A}/shots/${pre}-${f}.png`, `${d}/img/${f}.png`);
  fs.copyFileSync(k === 'extract' ? `${A}/shots/extract-icon.png` : `${REPO}/extensions/reply/icons/icon128.png`, d + '/img/icon.png');
  fs.writeFileSync(d + '/package.json', JSON.stringify({ name: 'aurora-' + k, private: true }));
  fs.writeFileSync(d + '/config.js', `(function(){const P=${JSON.stringify(P[k])};if(typeof module!=='undefined')module.exports=P;else globalThis.P=P;})();\n`);
}
