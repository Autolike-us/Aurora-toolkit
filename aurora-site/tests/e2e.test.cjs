// End-to-end in a real browser: the exported site + the PHP API on a temporary SQLite database.
//   npm run build:e2e && node tests/e2e.test.cjs      (needs php and Chromium)
const { chromium } = require('playwright'), { spawn, execFileSync } = require('node:child_process'), fs = require('node:fs'), path = require('node:path'), os = require('node:os'), assert = require('node:assert/strict');
const ROOT = path.join(__dirname, '..'), port = 20000 + Math.floor(Math.random() * 9000), site = `http://127.0.0.1:${port}`;
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'aurora-e2e-'));
const cfg = execFileSync('php', [path.join(ROOT, 'hostgator/tests/setup.php'), dir, site]).toString().trim();
const srv = spawn('php', ['-S', `127.0.0.1:${port}`, '-t', path.join(ROOT, 'out'), path.join(ROOT, 'hostgator/tests/dev-router.php')], { env: { ...process.env, AURORA_CONFIG: cfg }, stdio: 'ignore' });
let passed = 0; const check = (n, v) => { assert(v, n); passed++; console.log('PASS ' + n); };
const mails = () => (fs.existsSync(dir + '/mail.log') ? fs.readFileSync(dir + '/mail.log', 'utf8').trim().split('\n').map(l => JSON.parse(l)) : []);
(async () => {
  await new Promise(r => setTimeout(r, 800));
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium', headless: true, args: ['--no-sandbox'] });
  try {
    const page = await (await browser.newContext()).newPage(); page.setDefaultTimeout(15000); page.on('pageerror', e => { throw e; });
    await page.goto(site + '/signup/');
    await page.fill('#email', 'e2e@example.com'); await page.fill('#password', 'a good passphrase 1'); await page.click('button.primary');
    await page.waitForSelector('.msg.ok');
    check('signing up shows "check your email"', /confirmation link/i.test(await page.textContent('.msg.ok')));
    const link = /(https?:\/\/[^\s]+\/verify\/\?token=[a-f0-9]+)/.exec(mails().pop().text)[1];
    await page.goto(link);
    await page.waitForURL('**/account/'); await page.waitForSelector('.key');
    check('the email link signs you in and shows the account page with the license key and trial', /AUR-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}/.test(await page.textContent('.key')) && /FREE TRIAL/i.test(await page.textContent('.status')));
    check('the nav shows "My account" when signed in', /My account/.test(await page.textContent('header.nav')));
    const key = (await page.textContent('.key span')).trim();
    check('the account page has an Aurora Reply card with the key, the trial that starts on first use, and install steps', (await page.locator('#reply').count()) === 1 && (await page.textContent('#reply .key span')).trim() === key && /starts the first time/i.test(await page.textContent('#reply')) && /Settings &\s*key/.test(await page.textContent('#reply')));
    fs.writeFileSync(dir + '/releases/aurora-instagram-latest.zip', 'PK-e2e');
    const [dl] = await Promise.all([page.waitForEvent('download'), page.click('.dl .item:nth-child(2) button')]);
    check('a trial user downloads the Instagram zip', fs.readFileSync(await dl.path(), 'utf8') === 'PK-e2e');
    await page.click('text=Log out'); await page.waitForURL(site + '/');
    check('logging out signs you out', /Sign in/.test(await page.textContent('header.nav')));
    await page.goto(site + '/account/'); await page.waitForURL('**/login/');
    check('the account page sends logged-out visitors to log in', true);
    await page.fill('#email', 'e2e@example.com'); await page.fill('#password', 'wrong password'); await page.click('button.primary');
    await page.waitForSelector('.msg.err'); check('a wrong password shows an error', /not right/i.test(await page.textContent('.msg.err')));
    await page.fill('#password', 'a good passphrase 1'); await page.click('button.primary'); await page.waitForURL('**/account/'); await page.waitForSelector('.key');
    check('logging in again shows the same license key', (await page.textContent('.key span')).trim() === key);
    // forgot + reset
    await page.click('text=Log out'); await page.goto(site + '/login/'); await page.fill('#email', 'e2e@example.com'); await page.click('text=Forgot password?'); await page.waitForSelector('.msg.ok');
    const reset = /(https?:\/\/[^\s]+\/reset\/\?token=[a-f0-9]+)/.exec(mails().pop().text)[1];
    await page.goto(reset); await page.fill('#pw', 'a brand new passphrase 2'); await page.click('button.primary'); await page.waitForURL('**/account/'); await page.waitForSelector('.key');
    check('the reset link lets you choose a new password and signs you in', true);
    // license check by an extension (plain HTTP, as the extension would)
    const res = await page.evaluate(async ([k]) => { const r = await fetch('/api/license/verify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key: k, product: 'tiktok', installId: 'e2e-install-1' }) }); return { status: r.status, body: await r.json() }; }, [key]);
    check('the extension license check accepts the trial key', res.status === 200 && res.body.status === 'trial' && res.body.token.split('.').length === 3);
    // no payment provider configured: the pricing page does not offer broken buttons
    await page.goto(site + '/pricing/'); await page.waitForSelector('.priceband .pricecard');
    await page.waitForFunction(() => /Subscriptions open very soon/.test(document.body.textContent));
    check('with no payment provider configured the pricing page says subscriptions open soon and shows no pay buttons', (await page.locator('.priceband .pricecard button:has-text("Subscribe")').count()) === 0);
    // PayPal configured (fake credentials): only the PayPal button shows, and checkout fails politely because PayPal cannot be reached here
    fs.writeFileSync(cfg, fs.readFileSync(cfg, 'utf8').replace('return array (', "return array ('paypal_client_id' => 'x', 'paypal_client_secret' => 'y', 'paypal_plan_bundle' => 'P-1', 'paypal_plan_bundle_launch' => 'P-2', 'paypal_plan_facebook' => 'P-3', "));
    await page.waitForTimeout(4500); // PHP's opcache re-reads a changed config file after 2 to 3 seconds
    await page.goto(site + '/pricing/'); await page.waitForSelector('.priceband .pricecard button:has-text("PayPal")');
    check('once PayPal is configured only the PayPal button is offered (no card button)', (await page.locator('.priceband .pricecard button:has-text("card")').count()) === 0);
    await page.click('.priceband .pricecard button:has-text("PayPal")'); await page.waitForSelector('.msg.err');
    console.log('MSG', await page.textContent('.msg.err')); check('checkout shows a friendly message when the payment provider cannot be reached', /temporarily unavailable/i.test(await page.textContent('.msg.err')));
    // ---- free extension + Telegram support channel
    const TG = 'https://t.me/+GqmNSvnMJxhhMzJh';
    await page.goto(site + '/extract/');
    check('the Aurora Extract page presents the free extension with a direct download link', /Aurora\s*Extract/.test(await page.textContent('h1')) && (await page.getAttribute('a[download]', 'href')) === '/downloads/aurora-extract-latest.zip' && /Free/.test(await page.textContent('.freetag')));
    check('the Extract page leads with "Add to Chrome" pointing to the live Chrome Web Store listing, with the zip as a backup', (await page.locator('a.btn.primary.lg[href^="https://chromewebstore.google.com/detail/aurora-extract"]').count()) === 1 && /fdccaoajonfafbjjjoaobjohdgcflefb/.test(await page.getAttribute('a.btn.primary.lg', 'href')) && !/planned/i.test(await page.textContent('#install')));
    const zres = await page.request.get(site + '/downloads/aurora-extract-latest.zip');
    const buf = await zres.body();
    check('the download is a real zip containing the extension manifest', zres.ok() && buf.slice(0, 2).toString() === 'PK' && buf.includes(Buffer.from('manifest.json')));
    check('the bundled extension includes the Health check (core/audit.js) and the page shows the current version', buf.includes(Buffer.from('core/audit.js')) && /v0\.5\.11/.test(await page.textContent('.cta')));
    check('the extract page features the Health check: five checks, a sample report image that loads, and it is linked from the top', (await page.locator('#health .auditx-item').count()) === 5 && (await page.locator('#health img').evaluate(async (i) => { i.scrollIntoView(); await i.decode(); return i.naturalWidth > 500; })) && (await page.locator('.xhero a[href="#health"]').count()) === 1);
    check('the extract FAQ explains the Health check and says it uses no AI service', /Health check/.test(await page.textContent('main')) && /no AI service/.test(await page.textContent('main')));
    check('the extract page lists all three platforms and the export formats', (await page.locator('.xcard').count()) === 3 && /Excel/.test(await page.textContent('.xexports')));
    await page.goto(site + '/');
    check('the home page features the free extension with an Add to Chrome button for the live store listing', (await page.locator('#free a[href^="https://chromewebstore.google.com/detail/aurora-extract"]').count()) === 1 && /Aurora Extract/.test(await page.textContent('#free')));
    check('the nav links to the free extractor', await page.locator('header.nav a[href="/extract/"]').count() === 1);
    check('the footer links to the Telegram channel, support page and extractor', (await page.locator(`footer.site a[href="${TG}"]`).count()) === 1 && (await page.locator('footer.site a[href="/support/"]').count()) === 1 && (await page.locator('footer.site a[href="/extract/"]').count()) === 1);
    await page.goto(site + '/support/');
    check('the support page offers the Telegram channel and the support email', (await page.getAttribute(`a[href="${TG}"]`, 'href')) === TG && /support@getaurorastudios.com/.test(await page.textContent('main')));
    await page.goto(site + '/reply/');
    check('Aurora Reply has its own page with the steps, the features, the privacy promise and the Telegram link', /Aurora/.test(await page.textContent('h1')) && (await page.locator('.rstep').count()) === 3 && (await page.locator('.rfeat .rf').count()) === 9 && /never presses Send/.test(await page.textContent('.rcallout >> nth=0')) && (await page.locator(`a[href="${TG}"]`).count()) >= 1);
    await page.waitForSelector('.rplans');
    check('the Reply page shows the plans from the server: free trial, 10 free replies, packs and subscriptions', /3-day free trial/.test(await page.textContent('#plans')) && /10\s*replies a month/.test(await page.textContent('#plans')) && (await page.locator('#plans .rpack').count()) === 4 && /150/.test(await page.textContent('#plans')) && /\$5/.test(await page.textContent('#plans')) && /\$12/.test(await page.textContent('#plans')));
    check('the Reply page leads with "Add to Chrome" and offers the free trial next to it', (await page.locator('.rhero a.btn.primary.lg[href*="chromewebstore.google.com"]').count()) === 1 && (await page.locator('.rhero a.btn.lg[href*="/signup/"]').count()) >= 1);
    check('the nav and the footer link to Aurora Reply, and the home page advertises it', (await page.locator('header.nav a[href="/reply/"]').count()) === 1 && (await page.locator('footer.site a[href="/reply/"]').count()) === 1 && await (async () => { await page.goto(site + '/'); return (await page.locator('#reply .replybanner').count()) === 1; })());
    await page.goto(site + '/download/');
    check('the download page offers Extract and Reply without needing an account', (await page.locator('.freebanner a[download]').count()) === 2);
    await page.goto(site + '/legal/privacy/');
    check('the privacy policy covers the free extension and no longer names old providers', /Aurora Extract/.test(await page.textContent('main')) && !/Supabase|Vercel/.test(await page.textContent('main')));
    // ---- theme switch, social-preview tags, robots/sitemap, mobile fit
    await page.goto(site + '/');
    check('the site starts in the LIGHT theme', await page.evaluate(() => document.documentElement.dataset.theme === undefined && getComputedStyle(document.documentElement).getPropertyValue('--paper').trim() === '#fbf9f6'));
    check('the header has a theme switch with an accessible name', /dark theme/i.test(await page.getAttribute('[data-theme-toggle]', 'aria-label')));
    await page.click('[data-theme-toggle]');
    check('clicking it switches to dark, remembers the choice, and the colours really change', await page.evaluate(() => document.documentElement.dataset.theme === 'dark' && localStorage.getItem('aurora-theme') === 'dark' && getComputedStyle(document.documentElement).getPropertyValue('--paper').trim() === '#0f0d19' && getComputedStyle(document.body).color !== 'rgb(29, 26, 38)'));
    await page.goto(site + '/pricing/');
    check('the dark choice persists on other pages and after navigation (no flash back to light)', await page.evaluate(() => document.documentElement.dataset.theme === 'dark') && /light theme/i.test(await page.getAttribute('[data-theme-toggle]', 'aria-label')));
    const contrast = await page.evaluate(() => { const v = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim(); const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; }; const cr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }; return ['--ink', '--muted', '--faint', '--accent'].map((t) => cr(v(t), v('--paper'))); });
    check('dark theme text colours meet 4.5:1 contrast on the page background', contrast.every((c) => c >= 4.5));
    await page.click('[data-theme-toggle]');
    check('switching back returns to light and remembers it', await page.evaluate(() => document.documentElement.dataset.theme === undefined && localStorage.getItem('aurora-theme') === 'light'));
    const lightContrast = await page.evaluate(() => { const v = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim(); const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; }; const cr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }; return ['--ink', '--muted', '--faint', '--accent'].map((t) => cr(v(t), v('--paper'))); });
    check('light theme text colours meet 4.5:1 contrast too (small grey text fixed)', lightContrast.every((c) => c >= 4.5));
    await page.goto(site + '/extract/');
    check('pages carry a canonical link and a social-preview image on the real domain', /^https:\/\/getaurorastudios\.com\/extract\/$/.test(await page.getAttribute('link[rel=canonical]', 'href')) && /^https:\/\/getaurorastudios\.com\/og-v2\.png$/.test(await page.getAttribute('meta[property="og:image"]', 'content')) && (await page.getAttribute('meta[name="twitter:card"]', 'content')) === 'summary_large_image');
    const robots = await (await page.request.get(site + '/robots.txt')).text(), smap = await (await page.request.get(site + '/sitemap.xml')).text();
    check('robots.txt hides account/API pages and points at the sitemap', /Disallow: \/account\//.test(robots) && /Sitemap: https:\/\/getaurorastudios\.com\/sitemap\.xml/.test(robots));
    check('the sitemap lists the public pages including the free extractor and support', /\/extract\//.test(smap) && /\/support\//.test(smap) && /\/pricing\//.test(smap) && !/\/account\//.test(smap));
    const og = await page.request.get(site + '/og.png');
    check('the social-preview image exists and is a PNG', og.ok() && (await og.body()).slice(1, 4).toString() === 'PNG');
    const mob = await (await browser.newContext({ viewport: { width: 390, height: 800 } })).newPage();
    for (const u of ['/', '/pricing/', '/support/', '/extract/', '/reply/', '/download/', '/signup/']) { await mob.goto(site + u); check(`no sideways scrolling on a phone: ${u}`, await mob.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)); }
    // the phone menu
    await mob.goto(site + '/');
    check('on a phone the menu is closed at first and its button says so', !(await mob.isVisible('#main-menu')) && (await mob.getAttribute('.menubtn', 'aria-expanded')) === 'false');
    await mob.click('.menubtn');
    const shown = await mob.$$eval('#main-menu a', a => a.filter(x => x.offsetParent).map(x => x.getAttribute('href')));
    check('the menu button opens every page: studios, Reply, Extract, pricing, download, help and sign in', ['/products/facebook/', '/products/instagram/', '/products/tiktok/', '/reply/', '/extract/', '/pricing/', '/download/', '/support/', '/login/'].every(h => shown.includes(h)));
    await mob.keyboard.press('Escape'); check('Escape closes the menu', !(await mob.isVisible('#main-menu')));
    await mob.click('.menubtn'); await mob.click('#main-menu a[href="/pricing/"]'); await mob.waitForURL('**/pricing/');
    check('choosing a page opens it and closes the menu', !(await mob.isVisible('#main-menu')));
    // the launch offer follows the visitor's calendar, not the day the site was built
    const at = async (iso) => { const c = await browser.newContext(); await c.clock.setFixedTime(new Date(iso)); const p = await c.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); const out = {}; for (const u of ['/', '/pricing/']) { await p.goto(site + u); await p.waitForTimeout(400); out[u] = (await p.evaluate(() => { const b = document.body.cloneNode(true); b.querySelectorAll('script,style').forEach(x => x.remove()); return b.textContent; })).replace(/\s+/g, ' '); } await c.close(); return { ...out, errs }; };
    const before = await at('2027-04-10T12:00:00Z'), after = await at('2027-05-10T12:00:00Z');
    check('during the launch offer the site shows it', /LAUNCH OFFER/.test(before['/']) && /for \$10\/month/.test(before['/pricing/']));
    check('after April 15, 2027 no page promises the launch price any more', ['/', '/pricing/'].every(u => !/LAUNCH OFFER|launch offer|Launch window|locked while/.test(after[u].replace(/What happens to my launch price later\?.*?regular price applies\./g, ''))) && /\$20\/month for all three/.test(after['/pricing/']));
    check('changing the date causes no page errors', before.errs.length === 0 && after.errs.length === 0);
    for (const u of ['/products/facebook/', '/products/instagram/', '/products/tiktok/']) { await page.goto(site + u); await page.evaluate(async () => { for (const i of document.images) { i.scrollIntoView(); await i.decode().catch(() => {}); } }); check('all pictures load on ' + u, await page.evaluate(() => document.images.length >= 4 && [...document.images].every(i => i.naturalWidth > 0))); }
    for (const [id, item] of [['facebook', 'mhgdggccedfkkjchioggkiofobpginhb'], ['instagram', 'mddjfdbegbpfijcacnijkjcelbjpfkpm'], ['tiktok', 'ofdfmbjiakddebphjcegggnebhaadbho']]) {
      const found = []; for (const u of ['/download/', `/products/${id}/`, '/es/download/', `/es/products/${id}/`]) { await page.goto(site + u); found.push(await page.locator(`main a[href="https://chromewebstore.google.com/detail/${item}"]`).count()); }
      check(`the ${id} studio has its own Chrome Web Store button on the download and studio pages, in both languages`, found.join() === '1,1,1,1');
    }
    for (const [u, name] of ['facebook', 'instagram', 'tiktok'].flatMap(p => [[`/products/${p}/`, `aurora-${p}-promo`], [`/es/products/${p}/`, `aurora-${p}-promo`]]).concat([['/extract/', 'aurora-extract-promo'], ['/es/extract/', 'aurora-extract-promo'], ['/reply/', 'aurora-reply-ad'], ['/es/reply/', 'aurora-reply-ad']])) {
      await page.goto(site + u); const v = await page.$eval('video', v => ({ src: v.querySelector('source').getAttribute('src'), poster: v.getAttribute('poster'), preload: v.preload }));
      const files = await Promise.all([v.src, v.poster].map(async f => { const r = await page.request.get(site + f); return r.ok() && (await r.body()).length > 10000; }));
      check('the right video is on ' + u + ', its files exist and it loads only on play', v.src === `/video/${name}.mp4` && v.preload === 'none' && files.every(Boolean));
    }
    const events = n => page.evaluate(n => (window.dataLayer || []).map(a => [...a]).filter(a => a[0] === 'event' && a[1] === n).map(a => a[2]), n);
    for (const [u, sel, product] of [['/products/tiktok/', 'main a[href*="chromewebstore"]', 'tiktok'], ['/reply/', 'main a[href*="chromewebstore"]', 'reply'], ['/es/extract/', 'main a[href*="chromewebstore"]', 'extract']]) {
      await page.goto(site + u); await page.waitForTimeout(300); await page.evaluate(() => document.addEventListener('click', e => e.preventDefault())); await page.locator(sel).first().click();
      const ev = await events('add_to_chrome'); check(`a click on Add to Chrome is counted once, as ${product} on ${u}`, ev.length === 1 && ev[0].product === product && ev[0].page === u);
    }
    await page.goto(site + '/products/facebook/'); await page.waitForTimeout(300); await page.$eval('video', v => { for (let i = 0; i < 2; i++) v.dispatchEvent(new Event('play')); });
    check('a video play is counted once per visit to the page', (await events('video_play')).map(e => e.video).join() === 'aurora-facebook-promo');
    // What's new, and the Spanish site
    const es = await (await browser.newContext()).newPage(); es.setDefaultTimeout(15000); es.on('pageerror', e => { throw e; });
    await es.goto(site + '/whats-new/'); check('the What’s new page lists the releases with dates, newest first', await es.evaluate(() => { const d = [...document.querySelectorAll('.newslist time')].map(t => t.dateTime); return d.length > 5 && d.join() === [...d].sort().reverse().join(); }));
    check('the menu, the footer and the home page lead to What’s new', (await es.locator('footer a[href="/whats-new/"]').count()) === 1 && (await es.goto(site + '/'), await es.locator('main a[href="/whats-new/"]').count()) === 1);
    await es.goto(site + '/pricing/'); await es.click('.langbtn'); await es.waitForURL(site + '/es/pricing/'); await es.waitForFunction(() => document.documentElement.lang === 'es');
    check('ES opens the same page in Spanish', /Empieza gratis/.test(await es.textContent('h1')));
    await es.click('.langbtn'); await es.waitForURL(site + '/pricing/'); await es.waitForFunction(() => document.documentElement.lang === 'en');
    check('EN goes back to the same page in English', /Start free/.test(await es.textContent('h1')));
    const ESP = ['', 'pricing/', 'products/facebook/', 'products/instagram/', 'products/tiktok/', 'reply/', 'extract/', 'download/', 'support/', 'about/', 'whats-new/', 'signup/', 'login/'], wrong = [], english = /\b(the|and|your|you|with|from|this|month|trial|start free|sign in|see|get)\b/i, ENGLISH_ONLY = /^\/(legal\/|account\/|openshorts\/|downloads\/)/;
    for (const p of ESP) {
      const r = await es.goto(site + '/es/' + p); await es.waitForTimeout(150);
      const d = await es.evaluate(() => { const o = [document.title], w = document.createTreeWalker(document.body, 4); while (w.nextNode()) if (!/SCRIPT|STYLE/.test(w.currentNode.parentElement.tagName)) o.push(w.currentNode.textContent.trim()); return { text: o, lang: document.documentElement.lang, h1: document.querySelectorAll('h1').length, alt: [...document.querySelectorAll('link[rel=alternate][hreflang]')].map(l => l.hreflang + ' ' + new URL(l.href).pathname), canon: new URL(document.querySelector('link[rel=canonical]').href).pathname, links: [...document.querySelectorAll('a[href^="/"]:not(.langbtn)')].map(a => a.getAttribute('href')) }; });
      if (r.status() !== 200 || d.lang !== 'es' || d.h1 !== 1 || d.canon !== '/es/' + p || !d.alt.includes('en /' + p) || !d.alt.includes('es /es/' + p)) wrong.push(p + ' ' + JSON.stringify({ ...d, text: 0, links: 0 }));
      // names of buttons inside the extensions stay in English: they are quoted, in bold, or in brackets
      for (const t of d.text) if (english.test(t.replace(/“[^”]*”|\([^)]*\)/g, ''))) wrong.push(p + ' english: ' + t);
      for (const l of d.links) if (!l.startsWith('/es/') && !ENGLISH_ONLY.test(l)) wrong.push(p + ' leaves Spanish: ' + l);
    }
    if (wrong.length) console.log(wrong.join('\n'));
    check('all 13 Spanish pages load, are marked as Spanish, point to their English twin, have no English text left and keep links in Spanish', wrong.length === 0);
    await es.goto(site + '/es/login/'); await es.fill('#email', 'e2e@example.com'); await es.fill('#password', 'wrong password'); await es.click('button.primary'); await es.waitForSelector('.msg.err');
    check('a wrong password is explained in Spanish', /no es correcto/.test(await es.textContent('.msg.err')));
    const esAt = async iso => { const c = await browser.newContext(); await c.clock.setFixedTime(new Date(iso)); const p = await c.newPage(); let o = ''; for (const u of ['/es/', '/es/pricing/']) { await p.goto(site + u); await p.waitForTimeout(400); o += await p.evaluate(() => document.body.innerText); } await c.close(); return o; };
    const esOn = await esAt('2027-04-10T12:00:00Z'), esOff = await esAt('2027-05-10T12:00:00Z');
    check('the Spanish pages also stop promising the launch price after April 15, 2027', /OFERTA DE LANZAMIENTO/.test(esOn) && /15 de abril de 2027/.test(esOn) && !/oferta de lanzamiento|15 de abril/i.test(esOff) && /\$20 al mes/.test(esOff));
    const small = await (await browser.newContext({ viewport: { width: 360, height: 740 } })).newPage(), wide = [];
    for (const p of ESP) { await small.goto(site + '/es/' + p); await small.waitForTimeout(100); const o = await small.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth); if (o > 0) wide.push(p + ' ' + o); }
    check('no Spanish page scrolls sideways on a small phone ' + wide.join(), wide.length === 0);
    console.log('\n' + passed + ' e2e checks passed');
  } finally { await browser.close(); srv.kill(); }
})().catch(e => { console.error(e); srv.kill(); process.exit(1); });
