// builds the three project folders from this shared source
const fs = require('fs'), path = require('path'), here = __dirname, A = path.join(here, '..'), REPO = path.join(A, '..');
const A1 = [['D5', 0, 1], ['F#5', 1, 1], ['A5', 2, 2], ['F#5', 4, 1], ['E5', 5, 1], ['D5', 6, 2]], B1 = [['C#5', 0, 1], ['E5', 1, 1], ['A5', 2, 2], ['G5', 4, 1], ['F#5', 5, 1], ['E5', 6, 2]], D1 = [['B4', 0, 1], ['D5', 1, 1], ['G5', 2, 2], ['F#5', 4, 1], ['E5', 5, 1], ['D5', 6, 2]];
const A2 = [['A5', 0, 2], ['F#5', 2, 1], ['D5', 3, 2], ['E5', 5, 1], ['F#5', 6, 2]], B2 = [['E5', 0, 2], ['C#5', 2, 1], ['A4', 3, 2], ['B4', 5, 1], ['C#5', 6, 2]], D2 = [['G5', 0, 2], ['F#5', 2, 1], ['D5', 3, 2], ['B4', 5, 1], ['D5', 6, 2]];
const A3 = [['D5', 0, 1], ['D5', 1, 1], ['A5', 3, 1], ['B5', 4, 1], ['A5', 6, 2]], B3 = [['C#5', 0, 1], ['C#5', 1, 1], ['E5', 3, 1], ['A5', 4, 1], ['E5', 6, 2]], D3 = [['B4', 0, 1], ['B4', 1, 1], ['G5', 3, 1], ['F#5', 4, 1], ['D5', 6, 2]];
const P = {
  facebook: { id: 'Facebook', url: 'facebook.com', key: 0, chords: ['Bm', 'A', 'D', 'A', 'Bm', 'G', 'D', 'A', 'Bm', 'G'], hooks: [A1, B1, D1], accent: '#1877f2', ink: '#0f1b33', muted: '#55627c', bg: ['#f3f8ff', '#cfe2ff'], blob: 'rgba(90,155,255,.28)', btn: '#1877f2', shirt: '#1877f2', hair: 'short',
    hook: ['One post.', '8 groups to go.'], cards: [['Weekend Sellers', 'Paste again'], ['Local Food Lovers', 'Paste again'], ['Small Biz Network', 'Paste again'], ['City Market', 'Paste again'], ['Home Bakers', 'Paste again'], ['Neighbors Group', 'Paste again'], ['Event Planners', 'Paste again'], ['Cake Fans', 'Paste again']],
    tag: 'Your groups, comments and leads in one place.', feat: [['Post to your groups', 'Write it once, then pick the groups.'], ['See what went through', 'Published, waiting or declined.']], best: 'best', bestT: ['See your best posts', 'Learn what works and make more.'] },
  instagram: { id: 'Instagram', url: 'instagram.com', key: 3, chords: ['Bm', 'G', 'D', 'A', 'G', 'D', 'Bm', 'A', 'G', 'A'], hooks: [A2, B2, D2], accent: '#d62976', ink: '#2a1020', muted: '#7c5a6b', bg: ['#fff7f5', '#ffdbe6'], blob: 'rgba(255,150,110,.26)', btn: '#d62976', shirt: '#dc2743', hair: 'bun',
    hook: ['You follow them.', 'Do they follow you?'], cards: [['green.leaf.flowers', '?'], ['oakstreet.books', '?'], ['corner.coffee.co', '?'], ['peak.cycles', '?'], ['lemon.and.lace', '?'], ['nova.nailbar', '?'], ['casa.verde', '?'], ['pixel.printlab', '?']],
    tag: 'Like, comment and follow the right people.', feat: [['Unfollow helper', 'Shows who does not follow you back.'], ['You tick the names', 'Only the ones you choose.']], best: 'best', bestT: ['See your best posts', 'Learn what works and make more.'] },
  tiktok: { id: 'TikTok', url: 'tiktok.com', key: -2, chords: ['Bm', 'A', 'Bm', 'G', 'D', 'A', 'Bm', 'G', 'D', 'A'], hooks: [A3, B3, D3], accent: '#fe2c55', ink: '#121018', muted: '#5f5d6b', bg: ['#f5fffe', '#d3f5f4'], blob: 'rgba(37,244,238,.22)', btn: '#121018', shirt: '#121018', hair: 'curly',
    hook: ['You post every day.', 'What really works?'], cards: [['Folding croissants', '?'], ['Lemon cake in a minute', '?'], ['Cinnamon rolls', '?'], ['Meet Ana, our baker', '?'], ['A morning at work', '?'], ['Sourdough basics', '?'], ['New opening hours', '?'], ['Bread for beginners', '?']],
    tag: 'Engage steadily. Learn what works.', feat: [['My best videos', 'By views, likes or likes per 100 views.'], ['Spot the real winner', 'Fewer views, but more likes per 100.']], best: 'popup', bestT: ['Pause or stop any time', 'With a daily limit and a slow start.'] },
};
for (const k of Object.keys(P)) {
  const d = `${A}/build/${k}`; fs.mkdirSync(d + '/img', { recursive: true }); fs.mkdirSync(d + '/out', { recursive: true });
  fs.cpSync(`${A}/engine`, d + '/engine', { recursive: true });
  for (const f of ['kit.js', 'score.js', 'song.js', 'film.js', 'index.html']) fs.copyFileSync(path.join(here, f), `${d}/${f}`);
  for (const f of ['dashboard', 'replies', 'best', 'popup']) fs.copyFileSync(`${A}/shots/${k}-${f}.png`, `${d}/img/${f}.png`);
  fs.copyFileSync(`${REPO}/extensions/${k}/icons/icon128.png`, d + '/img/icon.png');
  fs.writeFileSync(d + '/package.json', JSON.stringify({ name: 'aurora-' + k, private: true }));
  fs.writeFileSync(d + '/config.js', `(function(){const P=${JSON.stringify(P[k])};if(typeof module!=='undefined')module.exports=P;else globalThis.P=P;})();\n`);
}
