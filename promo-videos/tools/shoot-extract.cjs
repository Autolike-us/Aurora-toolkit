// Real Aurora Extract dashboard, run with a stubbed chrome API and invented sample data.
const { chromium } = require('playwright');
const path = require('path'), V = path.join(__dirname, '..'), E = V + '/build/ext', OUT = V + '/shots';
require('child_process').execFileSync('unzip', ['-qo', V + '/../aurora-site/public/downloads/aurora-extract-latest.zip', '-d', E]);
const A = require(E + '/core/audit.js');
const now = Date.now(), D = 864e5;
const people = [['Maya Lopez', 'maya.lopez', 'Do you deliver on Sundays?', 12], ['Tom Baker', 'tom.baker', 'How much is the lemon cake?', 9], ['Priya Nair', 'priya.nair', 'Any gluten-free options?', 8], ['Leo Martin', 'leo.martin', 'Best croissants in town!', 7], ['Ana Silva', 'ana.silva', 'Can I order for Friday?', 5], ['Chen Wu', 'chen.wu', 'Where is the shop?', 4], ['Nora Klein', 'nora.klein', 'Do you ship to Texas?', 4], ['Sam Reed', 'sam.reed', 'Is the sourdough back?', 3], ['Ivy Stone', 'ivy.stone', 'Loved the cinnamon rolls', 2], ['Omar Haddad', 'omar.haddad', 'What time do you open?', 2], ['Zoe Park', 'zoe.park', 'Birthday cakes too?', 1], ['Ben Cole', 'ben.cole', 'Saving this for later', 1]];
const rows = Array.from({ length: 200 }, (_, i) => people[i % 12]).map(([author, u, text, likes], i) => ({ id: 'c' + i, author, username: u, text, likes }));
const caps = ['Fresh sourdough at 7am. Which loaf is yours? #bread #sourdough #bakery', 'How we fold croissants, step by step. Save this for later! #croissant #baking', 'Lemon cake is back this week', 'Meet Ana, our new baker #team', 'Cinnamon rolls every Friday. Who is coming? #cinnamonrolls', 'New opening hours', 'Rye day', 'Order your holiday box. Link in bio #holiday #bakery'];
const posts = caps.map((caption, i) => ({ caption, likes: 180 + 40 * (i % 3), comments: 9 + i, postedAt: new Date(now - (1 + i * 3.1) * D).toISOString(), type: i % 3 ? 'photo' : 'reel' }));
const prof = { name: 'Sunrise Bakery', username: 'sunrise.bakery', bio: 'Small-batch bread and cakes, baked every morning. Order below', category: 'Bakery', avatar: 'x', followers: 5240, website: 'https://example.com', email: '' };
const audit = A.toRow(A.analyze({ platform: 'instagram', profile: prof, posts, now }), prof);
const run = (o) => ({ platform: 'instagram', kind: 'comments', opts: { limit: 200 }, status: 'done', note: '', startedAt: now - 3600e3, ...o });
const R1 = run({ id: 'r1', label: 'Comments · Lemon cake', count: 200 }), R2 = run({ id: 'r2', kind: 'audit', label: 'Health check · sunrise.bakery', count: 1 }), R3 = run({ id: 'r3', platform: 'facebook', kind: 'members', label: 'Group members · Local Food Lovers', count: 340, startedAt: now - 2 * D });
const live = (n) => run({ id: 'rl', label: 'Comments · Lemon cake', count: n, status: 'running' });
const tabs = [{ id: 1, platform: 'instagram', title: 'Sunrise Bakery on Instagram: “Lemon cake is back”', url: 'https://www.instagram.com/p/sample/', lastAccessed: 3 }, { id: 2, platform: 'instagram', title: 'Sunrise Bakery (@sunrise.bakery)', url: 'https://www.instagram.com/sunrise.bakery/', lastAccessed: 2 }];
const desc = { page: { label: 'Post', primary: 'comments', kinds: [{ id: 'comments', label: 'Comments' }, { id: 'commenters', label: 'People who commented' }, { id: 'post', label: 'Post details' }] } };
(async () => {
  const b = await chromium.launch();
  const open = async (hash, data, height = 822) => {
    const p = await b.newPage({ viewport: { width: 1250, height }, deviceScaleFactor: 2 });
    p.on('pageerror', (e) => console.log('ERR', e.message)); await p.route(/^https?:/, (r) => r.abort());
    await p.addInitScript(({ data, tabs, desc }) => { const st = { prefs: { onboarded: true, seen: '0.5.11' }, ...data }; window.chrome = { storage: { local: { get: async (k) => { const ks = Array.isArray(k) ? k : [k]; return Object.fromEntries(ks.filter((x) => st[x] !== undefined).map((x) => [x, st[x]])); }, set: async (o) => Object.assign(st, o) }, onChanged: { addListener() {} } }, runtime: { sendMessage: (m, cb) => cb && cb({}), getManifest: () => ({ version: '0.5.11' }) }, tabs: { query: async ({ url }) => /instagram/.test([].concat(url)[0]) ? tabs : [], sendMessage: async () => desc, create() {}, onUpdated: { addListener() {} } } }; }, { data, tabs, desc });
    await p.goto('file://' + E + '/dashboard.html#' + hash); await p.waitForTimeout(900); return p;
  };
  const box = async (p, name, sel) => { const r = await p.locator(sel).first().boundingBox(); console.log(name, sel, r && Object.values(r).map((v) => Math.round(v * 2)).join(',')); };
  const snap = (p, n) => p.screenshot({ path: `${OUT}/extract-${n}.png` });
  const base = { runs: [R1, R2, R3], 'rows:r1': rows, 'rows:r2': [audit], 'rows:r3': [] };
  let p = await open('extract', base, 1450); await snap(p, 'start');
  for (const s of ['.tabrow', '#kinds', '#goBtn', '#platforms']) await box(p, 'start', s);
  for (const n of [12, 38, 74, 121, 163, 200]) { p = await open('extract', { ...base, runs: [live(n), R1, R2, R3], 'rows:rl': rows }, 1300); await snap(p, 'live' + n); await box(p, 'live', '#liveCard'); }
  p = await open('results', base); await snap(p, 'results'); for (const s of ['.vhead', '[data-x=csv]', '[data-x=xlsx]', '[data-x=json]', 'table']) await box(p, 'results', s);
  p = await open('results', { ...base, runs: [R2, R1, R3] }); await snap(p, 'health'); for (const s of ['.ahero', '.agauge', '.afixes']) await box(p, 'health', s);
  console.log(audit.score, audit.grade, audit.verdict); await b.close();
})();
