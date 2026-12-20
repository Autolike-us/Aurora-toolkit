// The panel on the page: list comments, draft, tone, errors, pick mode, "Use this reply" — with the extension's messages stubbed.
const { launch, read, check, done } = require('./_pw.cjs');
const { FB, IG, TT } = require('./fixtures.cjs');
(async () => {
  const b = await launch(); const pg = await (await b.newContext({ viewport: { width: 1200, height: 900 } })).newPage(); pg.on('pageerror', (e) => { throw e; });
  const stub = (cfg) => {
    window.__msgs = []; window.__cfg = cfg;
    window.chrome = { runtime: { sendMessage: (m, cb) => { window.__msgs.push(m); const c = window.__cfg; setTimeout(() => {
      if (m.type === 'getState') cb(c.state);
      else if (m.type === 'draft') cb(typeof c.draft === 'function' ? c.draft(m) : c.draft);
      else if (m.type === 'setCount' || m.type === 'setUi') cb({ ok: true });
      else if (m.type === 'setProfile') { c.state = { ...c.state, profiles: { ...c.state.profiles, active: m.id } }; cb({ ok: true }); }
      else if (m.type === 'addSample') cb({ ok: true, count: 4 });
      else cb({ ok: true });
    }, 30); } } };
  };
  const OK = { ok: true, drafts: [{ text: 'Hi Maya! Sundays are pick-up only 🥖' }, { text: 'Great question — Tue to Sat we deliver!' }, { text: 'Thanks Maya, DM us your address.' }], flag: 'none', note: '', usage: { used: 4, limit: 1500, resetsAt: '2026-11-01T00:00:00Z' } };
  const STATE = { ok: true, hasKey: true, voiceReady: true, usage: { used: 3, limit: 1500 }, voice: { tone: 'warm' }, ui: { introDone: true, tiktokNote: true } };
  const open = async (url, html, cfg) => {
    await pg.unroute('**/*'); await pg.route('**/*', (r) => r.fulfill({ contentType: 'text/html; charset=utf-8', body: html }));
    await pg.goto(url); await pg.evaluate(stub, cfg);
    await pg.addScriptTag({ content: read('content/adapters.js') }); await pg.addScriptTag({ content: read('content/panel.js') }); await pg.waitForTimeout(150);
  };
  const msgs = (t) => pg.evaluate((t) => window.__msgs.filter((m) => m.type === t), t);

  await open('https://www.facebook.com/sunrisebakery/posts/1', FB, { state: STATE, draft: OK });
  check('the launcher appears only because there are comments, and shows how many', (await pg.textContent('button.pill')).replace(/\s+/g, ' ').includes('3'));
  await pg.click('button.pill'); await pg.waitForTimeout(150);
  check('opening the panel lists each comment with its author', (await pg.locator('.c').count()) === 3 && /Maya K/.test(await pg.locator('.c').first().textContent()) && /Drafts in your voice|3 of 1500/.test(await pg.textContent('.hd')));
  check('the panel says the person sends every reply', /read, edit and send every reply yourself/.test(await pg.textContent('.ft')));
  await pg.locator('[data-draft="0"]').click();
  check('asking for a draft shows a loading state', (await pg.locator('.sk').count()) === 3);
  await pg.waitForSelector('textarea.dt');
  check('three editable drafts appear and the usage meter updates', (await pg.locator('textarea.dt').count()) === 3 && /4 of 1500/.test(await pg.textContent('.hd')));
  const d1 = (await msgs('draft'))[0];
  check('the request carries the comment, its author, the post caption and the platform (and no tone unless chosen)', d1.comment.text === 'Do you deliver on Sundays?' && d1.comment.author === 'Maya K' && d1.post.caption === 'Fresh sourdough today!' && d1.platform === 'facebook' && d1.tone === undefined && d1.quality === 'standard');
  check('the saved tone is highlighted by default', /warm/i.test(await pg.locator('[data-tone].on').textContent()));
  await pg.locator('[data-tone="playful"]').click(); await pg.waitForTimeout(200);
  check('choosing a tone spends no credits by itself: it asks to press Write', (await msgs('draft')).length === 1 && /Style changed/.test(await pg.textContent('#stalenote')) && (await pg.locator('textarea.dt').count()) > 0);
  await pg.click('#again'); await pg.waitForSelector('textarea.dt'); await pg.waitForTimeout(100);
  const d2 = (await msgs('draft'))[1];
  check('pressing Write after choosing a tone writes drafts with that tone', d2.tone === 'playful' && (await pg.locator('#stalenote').count()) === 0);
  check('the draft view shows what Aurora read from the post', /From the post:.*Fresh sourdough today!/.test(await pg.textContent('#postread')));
  await pg.fill('#hint', 'mention Saturday'); await pg.locator('#best').check(); await pg.click('#again'); await pg.waitForSelector('textarea.dt');
  const d3 = (await msgs('draft'))[2];
  check('a hint and "Best quality" are sent along', d3.hint === 'mention Saturday' && d3.quality === 'best');
  await pg.locator('textarea.dt').nth(1).fill('Tue to Sat we deliver — Sundays are pick-up!');
  await pg.locator('[data-save="1"]').click(); await pg.waitForTimeout(120);
  check('"My style" saves the edited reply as an example of how you write', (await msgs('addSample')).length === 1 && (await msgs('addSample'))[0].text.startsWith('Tue to Sat we deliver — Sundays'));
  await pg.locator('[data-use="1"]').click(); await pg.waitForTimeout(500);
  const ins = await pg.evaluate(() => ({ box: document.getElementById('reply-box') && document.getElementById('reply-box').textContent.replace(/ /g, ' '), ev: window.__events, open: !!document.querySelector('#aurora-reply-host').shadowRoot.querySelector('.panel') }));
  check('"Use this reply" puts the (edited) text in Maya\'s reply box, after the @mention', /^Maya K\s+Tue to Sat we deliver — Sundays are pick-up!$/.test(ins.box), JSON.stringify(ins));
  check('it never sends: no Enter key, no submit — and the panel gets out of the way', ins.ev.length === 0 && ins.open === false);
  check('a confirmation tells the person to press Send themselves', /press Send yourself/.test(await pg.evaluate(() => document.querySelector('#aurora-reply-host').shadowRoot.getElementById('toast').textContent)));


  // ---- Comment on the post (V2): a new comment under the post, not a reply
  await open('https://www.facebook.com/sunrisebakery/posts/1', FB, { state: STATE, draft: { ...OK, drafts: [{ text: 'Those loaves look unreal 🥖' }, { text: 'Okay, I need one of these right now.' }] } });
  await pg.click('button.pill'); await pg.waitForTimeout(150);
  check('post mode: the list offers "Draft a comment" for the post and still lists every comment', !!(await pg.$('#postc')) && (await pg.locator('.c').count()) === 3);
  await pg.click('#postc'); await pg.waitForSelector('textarea.dt');
  const pm = (await msgs('draft'))[0];
  check('post mode: the request says mode "post", carries the post text and no comment', pm.mode === 'post' && pm.post.caption === 'Fresh sourdough today!' && pm.post.author === 'Sunrise Bakery' && pm.comment.text === '' && pm.platform === 'facebook');
  check('post mode: the style choices are Friendly, Funny, Serious, Professional, Supportive, Curious and the button says "Use this comment"', (await pg.locator('[data-tone]').allTextContents()).join(',') === 'Friendly,Funny,Serious,Professional,Supportive,Curious' && /Use this comment/.test(await pg.textContent('[data-use="0"]')) && /Post by Sunrise Bakery/.test(await pg.textContent('.q')));
  check('post mode: "warm" (a reply-only style) falls back to Friendly highlighted', /friendly/i.test(await pg.locator('[data-tone].on').textContent()));
  await pg.locator('[data-tone="funny"]').click(); await pg.waitForTimeout(100); await pg.click('#again'); await pg.waitForSelector('textarea.dt'); await pg.waitForTimeout(100);
  check('post mode: choosing Funny then Write writes new drafts with the funny style', (await msgs('draft'))[1].tone === 'funny' && (await msgs('draft'))[1].mode === 'post');
  await pg.locator('[data-use="0"]').click(); await pg.waitForTimeout(500);
  const pi = await pg.evaluate(() => ({ main: document.getElementById('main-box').textContent, reply: !!document.getElementById('reply-box'), ev: window.__events }));
  check('post mode: "Use this comment" fills the post\'s main comment box, opens no reply box and sends nothing', pi.main === 'Those loaves look unreal 🥖' && !pi.reply && pi.ev.length === 0, JSON.stringify(pi));
  await open('https://www.instagram.com/p/abc/', IG, { state: STATE, draft: OK });
  await pg.click('button.pill'); await pg.click('#postc'); await pg.waitForSelector('textarea.dt');
  check('post mode on Instagram reads the caption', (await msgs('draft'))[0].post.caption === 'Fresh sourdough today! #bread' && (await msgs('draft'))[0].post.author === 'sunrisebakery');
  await pg.locator('[data-use="0"]').click(); await pg.waitForTimeout(400);
  check('post mode on Instagram fills the "Add a comment" box', (await pg.evaluate(() => document.getElementById('box').value)).startsWith('Hi Maya!'));
  await open('https://www.tiktok.com/@chef/video/1', TT, { state: STATE, draft: OK });
  await pg.click('button.pill'); await pg.click('#postc'); await pg.waitForSelector('textarea.dt');
  check('post mode on TikTok reads the video description', (await msgs('draft'))[0].post.caption === 'Pasta in 60 seconds #food');
  await pg.evaluate(() => { window.__clipT = ''; Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (t) => { window.__clipT = t; } }, configurable: true }); window.__pageClicks = 0; window.__typed = 0; document.addEventListener('click', () => window.__pageClicks++, true); document.addEventListener('beforeinput', () => window.__typed++, true); });
  await pg.locator('[data-use="0"]').click(); await pg.waitForTimeout(400);
  const tk = await pg.evaluate(() => ({ clip: window.__clipT, clicks: window.__pageClicks, typed: window.__typed, boxes: Array.from(document.querySelectorAll('[contenteditable],textarea,input')).map((e) => e.value || e.textContent).join('|') }));
  check('TikTok: "Use" copies the text and never clicks or types in TikTok\'s page', !!tk.clip && tk.typed === 0 && !tk.boxes.includes(tk.clip) && /paste it on TikTok/.test(await pg.textContent('.bd')), JSON.stringify(tk));
  await pg.goto('about:blank'); await open('https://www.facebook.com/x', `<!doctype html><body><div role="main"><div role="article"><h3><a href="/p">Page</a></h3><div data-ad-preview="message">Hello</div><div role="article" aria-label="Comment by A"><a href="/a">A</a><div dir="auto">Nice</div><div><span role="button">Reply</span></div></div></div></div></body>`, { state: STATE, draft: OK });
  await pg.click('button.pill'); await pg.waitForTimeout(100);
  check('post mode: no comment box on the page means no "Draft a comment" card (nothing is guessed)', !(await pg.$('#postc')));

  // spam flag + errors
  await open('https://www.facebook.com/sunrisebakery/posts/1', FB, { state: STATE, draft: { ...OK, flag: 'spam', note: 'Looks like a scam link.' } });
  await pg.click('button.pill'); await pg.locator('[data-draft="2"]').click(); await pg.waitForSelector('textarea.dt');
  check('a spam flag is shown with the reason, and drafts are still offered', /looks like spam/i.test(await pg.textContent('.warn')) && /scam link/.test(await pg.textContent('.warn')) && (await pg.locator('textarea.dt').count()) === 3);
  await open('https://www.facebook.com/sunrisebakery/posts/1', FB, { state: { ...STATE, hasKey: false }, draft: { ok: false, status: 'no_key', message: 'Add your Aurora Reply key in the settings first.' } });
  await pg.click('button.pill'); await pg.waitForTimeout(150);
  check('without a key the panel says so up front and links to settings', /add your Aurora Reply key/i.test(await pg.textContent('.bd')) && !!(await pg.$('#optKey')));
  await pg.locator('[data-draft="0"]').click(); await pg.waitForSelector('.err');
  await pg.click('.err #optKey'); await pg.waitForTimeout(100);
  check('a refused draft shows the reason and "Open settings" works', /key in the settings/.test(await pg.textContent('.err')) && (await msgs('openOptions')).length >= 1);
  await open('https://www.facebook.com/sunrisebakery/posts/1', FB, { state: STATE, draft: { ok: false, status: 'quota', message: 'You have used all 1500 drafts for this month. They renew on November 1.', usage: { used: 1500, limit: 1500 } } });
  await pg.click('button.pill'); await pg.locator('[data-draft="0"]').click(); await pg.waitForSelector('.err');
  await pg.waitForFunction(() => /1500 of 1500/.test(document.querySelector('#aurora-reply-host').shadowRoot.querySelector('.hd').textContent), null, { timeout: 2000 }).catch(() => {});
  check('quota used up: a calm message with the renewal date, and no drafts', /renew on November 1/.test(await pg.textContent('.err')) && (await pg.locator('textarea.dt').count()) === 0 && /1500 of 1500/.test(await pg.textContent('.hd')));

  // Instagram + pick mode
  await open('https://www.instagram.com/p/ABC/', IG, { state: STATE, draft: OK });
  await pg.click('button.pill'); await pg.click('#pick'); await pg.waitForTimeout(100);
  check('pick mode hides the panel and highlights the comment under the mouse', !(await pg.$('.panel')));
  await pg.mouse.move(40, 40); await pg.hover('li.cm:nth-of-type(3) span[dir=auto]'); await pg.waitForTimeout(100);
  check('hovering a comment outlines it', (await pg.evaluate(() => document.querySelectorAll('li.cm')[1].style.outline)).includes('solid'));
  await pg.click('li.cm:nth-of-type(3) span[dir=auto]'); await pg.waitForSelector('textarea.dt');
  const dp = (await msgs('draft'))[0];
  check('clicking a comment drafts a reply for exactly that comment', dp.comment.author === 'tom_b' && /whole loaf/.test(dp.comment.text) && dp.platform === 'instagram');
  check('the pick did not press anything on the page (no Reply click, no submit)', await pg.evaluate(() => window.__events.length === 0 && document.getElementById('box').value === ''));
  await pg.locator('[data-use="0"]').click(); await pg.waitForTimeout(500);
  check('Instagram: the reply lands in the main box after "@tom_b "', await pg.evaluate(() => document.getElementById('box').value.startsWith('@tom_b Hi Maya!')) && await pg.evaluate(() => window.__events.length === 0));
  await pg.click('button.pill'); await pg.click('#pick'); await pg.keyboard.press('Escape'); await pg.waitForTimeout(100);
  check('Escape cancels pick mode', !!(await pg.$('.panel')));

  // queue of unanswered comments, shortcuts, report, profiles
  await open('https://www.instagram.com/p/ABC/', IG, { state: { ...STATE, profiles: { active: 'default', items: [{ id: 'default', label: 'Main' }, { id: 'p2', label: 'Shop' }] } }, draft: OK });
  await pg.click('button.pill'); await pg.waitForTimeout(150);
  check('profiles: a voice picker appears when there is more than one profile and switching it tells the extension', (await pg.locator('#profile option').count()) === 2 && await (async () => { await pg.selectOption('#profile', 'p2'); await pg.waitForTimeout(150); return (await msgs('setProfile'))[0].id === 'p2'; })());
  check('profiles: the voice picker is readable even on a dark page (dark text on a white box, both names visible)', await pg.evaluate(() => { document.documentElement.style.cssText = 'color:#fff;background:#111'; document.body.style.color = '#fff'; const sel = document.querySelector('aurora-reply-host, #aurora-reply-host') || Array.from(document.querySelectorAll('*')).find((e) => e.shadowRoot && e.shadowRoot.getElementById('profile')); const el = sel.shadowRoot.getElementById('profile'); const cs = getComputedStyle(el); const oc = getComputedStyle(el.options[0]); return cs.color === 'rgb(26, 22, 18)' && oc.color === 'rgb(26, 22, 18)' && oc.backgroundColor === 'rgb(255, 255, 255)'; }));
  check('queue: offers to reply to unanswered comments, with the count', /Reply to unanswered comments \(2\)/.test(await pg.textContent('#qstart')));
  await pg.click('#qstart'); await pg.waitForTimeout(80);
  check('queue: explains that it uses drafts, one at a time, and that the person sends', /at a time/.test(await pg.textContent('.q')) && /up to 2 of your drafts/.test(await pg.textContent('.bd')));
  await pg.click('#qgo'); await pg.waitForSelector('textarea.dt');
  check('queue: starts with the first comment and shows the position', /Queue 1 of 2/.test(await pg.textContent('.bd')) && (await msgs('draft')).length === 1 && (await msgs('draft'))[0].comment.author === 'maya.k');
  await pg.keyboard.press('Alt+Digit2'); await pg.waitForTimeout(500);
  check('shortcut Alt+2 inserts the second draft, nothing is sent, and the panel stays open for the next one', await pg.evaluate(() => document.getElementById('box').value.startsWith('@maya.k Great question') && window.__events.length === 0) && !!(await pg.$('#qnext')));
  await pg.click('#qnext'); await pg.waitForSelector('textarea.dt');
  check('queue: "Next" drafts the next comment only now (lazy, saves drafts)', (await msgs('draft')).length === 2 && (await msgs('draft'))[1].comment.author === 'tom_b' && /Queue 2 of 2/.test(await pg.textContent('.bd')));
  await pg.click('#qskip'); await pg.waitForTimeout(150);
  check('queue: finishing shows a done message and goes back to the list', /Queue finished/.test(await pg.textContent('.bd')) && !!(await pg.$('#pick')));
  await pg.keyboard.press('Alt+KeyR'); await pg.waitForTimeout(80);
  check('shortcut Alt+R closes and opens the panel', !(await pg.$('.panel')) && await (async () => { await pg.keyboard.press('Alt+KeyR'); await pg.waitForTimeout(100); return !!(await pg.$('.panel')); })());
  await open('https://www.facebook.com/x', '<!doctype html><body><p>No comments here</p></body>', { state: STATE, draft: OK });
  check('a page with nothing to reply to (no comments, no comment box) shows no floating button', !(await pg.$('button.pill')));
  await pg.keyboard.press('Alt+KeyR'); await pg.waitForTimeout(150);
  check('nothing found: the panel says so and offers "Report a problem" instead of staying silent', /No comments found/.test(await pg.textContent('.bd')) && !!(await pg.$('.bd #report')));
  const diag = await pg.evaluate(() => JSON.stringify(AuroraReplyAdapters.diagnose()));
  check('the report holds page facts only (no names, no comment text)', /"replyLabels":0/.test(diag) && !/Maya|Tom/.test(diag));

  // choose 1-3 replies, report via Telegram or email
  await open('https://www.facebook.com/sunrisebakery/posts/1', FB, { state: STATE, draft: OK });
  await pg.click('button.pill'); await pg.locator('[data-draft="0"]').click(); await pg.waitForSelector('textarea.dt');
  check('replies per comment: one by default (spends 1 credit), and the first request asks for one', (await msgs('draft'))[0].count === 1 && /uses 1 draft\b/.test(await pg.textContent('.bd')));
  await pg.locator('[data-count="3"]').click(); await pg.waitForTimeout(80);
  check('choosing 3 is remembered, says it uses 3 drafts, and the next request asks for three', /uses 3 drafts/.test(await pg.textContent('.bd')) && (await msgs('setUi'))[0].count === 3 && await (async () => { await pg.click('#again'); await pg.waitForSelector('textarea.dt'); return (await msgs('draft')).pop().count === 3; })());
  await pg.evaluate(() => { window.__opened = []; window.open = (u) => { window.__opened.push(u); return null; }; });
  await pg.click('#report'); await pg.waitForTimeout(80);
  check('report a problem offers Telegram and email', !!(await pg.$('#repTg')) && !!(await pg.$('#repMail')));
  await pg.click('#repTg'); await pg.waitForTimeout(100);
  check('the Telegram button opens the Aurora Studios Report channel and says the details are copied', (await pg.evaluate(() => window.__opened[0])) === 'https://t.me/+GqmNSvnMJxhhMzJh' && /Telegram is opening/.test(await pg.textContent('.bd')));

  // free plan: usage wording and the "get more replies" link
  await open('https://www.facebook.com/sunrisebakery/posts/1', FB, { state: STATE, draft: { ok: false, status: 'quota', message: 'You have used your 10 free replies for this month. They renew on November 1 — or get more replies at getaurorastudios.com/reply.', upgrade: 'https://getaurorastudios.com/reply/#plans', usage: { used: 10, limit: 10, plan: 'free', packs: 0 } } });
  await pg.evaluate(() => { window.__opened = []; window.open = (u) => { window.__opened.push(u); return null; }; });
  await pg.click('button.pill'); await pg.locator('[data-draft="0"]').click(); await pg.waitForSelector('.err');
  check('free plan: the panel header says "Free plan · 10 of 10 replies used" and the error offers "Get more replies"', /Free plan · 10 of 10 replies used/.test(await pg.textContent('.hd')) && !!(await pg.$('#upgrade')));
  await pg.click('#upgrade'); await pg.waitForTimeout(80);
  check('"Get more replies" opens the Aurora Reply page', (await pg.evaluate(() => window.__opened[0])) === 'https://getaurorastudios.com/reply/#plans');
  // choices stay chosen: how many replies and which style, separately for replies and for comments on a post
  await open('https://www.facebook.com/sunrisebakery/posts/1', FB, { state: { ...STATE, ui: { introDone: true, tiktokNote: true, count: 1, tone: 'funny', postTone: 'serious' } }, draft: OK });
  await pg.click('button.pill'); await pg.waitForTimeout(150); await pg.locator('[data-draft="0"]').click(); await pg.waitForSelector('textarea.dt');
  const k1 = (await msgs('draft'))[0];
  check('remembered choices: a new page starts with the saved number of replies and style (Funny, 1)', k1.count === 1 && k1.tone === 'funny' && /funny/i.test(await pg.locator('[data-tone].on').textContent()));
  await pg.click('#back'); await pg.locator('[data-draft="1"]').click(); await pg.waitForSelector('textarea.dt');
  const k2 = (await msgs('draft'))[1];
  check('remembered choices: the next reply keeps Funny and 1 without choosing again', k2.count === 1 && k2.tone === 'funny');
  await pg.click('#back'); await pg.click('#postc'); await pg.waitForSelector('textarea.dt');
  const k3 = (await msgs('draft'))[2];
  check('remembered choices: comments on a post keep their own style (Serious) and the same count', k3.mode === 'post' && k3.tone === 'serious' && k3.count === 1);
  await pg.locator('[data-tone="friendly"]').click(); await pg.waitForSelector('textarea.dt');
  check('remembered choices: changing the post style is saved (and does not touch the reply style)', (await msgs('setUi')).some((m) => m.postTone === 'friendly') && !(await msgs('setUi')).some((m) => m.tone === 'friendly'));
  await pg.click('#back'); await pg.locator('[data-draft="2"]').click(); await pg.waitForSelector('textarea.dt');
  check('remembered choices: back on a reply the style is still Funny', (await msgs('draft'))[3].tone === 'funny');

  // a comment with no readable text (photo, sticker, emoji): the hint box is how the person says what to answer
  await open('https://www.facebook.com/sunrisebakery/posts/1', FB, { state: STATE, draft: OK });
  await pg.click('button.pill'); await pg.waitForTimeout(150);
  await pg.evaluate(() => window.__auroraReplyTest.draft({ el: document.body, author: 'Zoe', text: '' })); await pg.waitForSelector('.err');
  check('no comment text: nothing is sent to the server yet, the panel asks what the reply should say and offers Write', (await msgs('draft')).length === 0 && /no text/i.test(await pg.textContent('.err')) && /Write/.test(await pg.textContent('#again')));
  await pg.fill('#hint', 'thank her for the photo'); await pg.click('#again'); await pg.waitForSelector('textarea.dt');
  const em = (await msgs('draft'))[0];
  check('no comment text: with a hint typed, drafts are written (the request carries the hint and a note that the comment has no text)', em.hint === 'thank her for the photo' && /no text/i.test(em.comment.text) && em.comment.author === 'Zoe');
  // the floating Reply button: drag it to another corner (remembered), hide it with the ×, bring it back from the toolbar popup setting
  await open('https://www.facebook.com/sunrisebakery/posts/1', FB, { state: STATE, draft: OK });
  const hostBox = () => pg.evaluate(() => { const r = document.getElementById('aurora-reply-host').getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; });
  let hb = await hostBox(); check('the Reply button starts in the bottom-right corner', hb.r > 1100 && hb.b > 800);
  const pb2 = await pg.locator('button.pill').boundingBox();
  await pg.mouse.move(pb2.x + pb2.width / 2, pb2.y + pb2.height / 2); await pg.mouse.down(); await pg.mouse.move(600, 400, { steps: 5 }); await pg.mouse.move(200, 120, { steps: 5 }); await pg.mouse.up(); await pg.waitForTimeout(100);
  hb = await hostBox(); check('dragging moves it to the top-left and does not open the panel', hb.l < 300 && hb.t < 200 && (await pg.locator('.panel').count()) === 0);
  const sp = (await msgs('setUi')).find((m) => m.pos);
  check('the new place is saved (nearest corner and distance)', sp && sp.pos.h === 'left' && sp.pos.v === 'top');
  await pg.click('button.pill'); await pg.waitForTimeout(150);
  const below = await pg.evaluate(() => { const w = document.getElementById('aurora-reply-host').shadowRoot; return w.querySelector('.panel').getBoundingClientRect().top >= 0 && w.querySelector('.panel').getBoundingClientRect().bottom < innerHeight; });
  check('at the top, the panel opens downwards and stays on screen', below);
  await pg.evaluate(() => { window.__auroraReplyTest.S.ui = { pos: { h: 'left', v: 'top', dx: 40, dy: 40 } }; window.__auroraReplyTest.render(); });
  await pg.click('#resetpos'); await pg.waitForTimeout(80); hb = await hostBox();
  await pg.click('#close'); await pg.waitForTimeout(80);
  check('"Reset button place" puts the button back in the corner (and forgets the saved place)', hb.r > 1100 && hb.b > 800 && (await msgs('setUi')).some((m) => 'pos' in m && m.pos === null));
  await pg.click('#hide'); await pg.waitForTimeout(80);
  check('× hides the button and remembers it', (await pg.evaluate(() => getComputedStyle(document.getElementById('aurora-reply-host')).display)) === 'none' && (await msgs('setUi')).some((m) => m.hidden === true));
  await pg.keyboard.press('Alt+KeyR'); await pg.waitForTimeout(150);
  check('Alt+R still opens Reply even when the button is hidden', (await pg.locator('.panel').count()) === 1);
  await open('https://www.facebook.com/sunrisebakery/posts/1', FB, { state: { ...STATE, ui: { introDone: true, tiktokNote: true, hidden: true } }, draft: OK });
  check('a hidden button stays hidden on the next page', (await pg.evaluate(() => getComputedStyle(document.getElementById('aurora-reply-host')).display)) === 'none');
  // TikTok closes its comments when it sees a click or focus change outside them: Aurora's buttons must not cause either
  await open('https://www.facebook.com/sunrisebakery/posts/1', FB, { state: STATE, draft: OK });
  await pg.evaluate(() => { const i = document.createElement('input'); i.id = 'pagebox'; document.body.append(i); i.focus(); window.__outside = 0; for (const ev of ['mousedown', 'click']) document.addEventListener(ev, () => { window.__outside++; }); });
  await pg.click('button.pill'); await pg.waitForTimeout(120);
  const guard = await pg.evaluate(() => ({ outside: window.__outside, focus: document.activeElement && document.activeElement.id }));
  check('clicking Aurora buttons is invisible to the page and keeps the page box focused (TikTok comments stay open)', guard.outside === 0 && guard.focus === 'pagebox');
  // ---- 1.2.8: first-time choices, facts shown, refused key, way back for a hidden button, TikTok note
  await open('https://www.facebook.com/sunrisebakery/posts/1', FB, { state: { ...STATE, ui: {}, voice: { tone: 'warm', about: 'Open Tue-Sat 8-4. Free delivery over $30.' } }, draft: OK });
  await pg.click('button.pill'); await pg.waitForTimeout(150);
  await pg.locator('[data-draft="0"]').click(); await pg.waitForTimeout(150);
  check('first time: picking a comment writes nothing yet; the style and count are shown with a Write button', (await msgs('draft')).length === 0 && !!(await pg.$('#write1')) && (await pg.locator('[data-count]').count()) === 3 && /\b1\b/.test(await pg.textContent('[data-count].on')));
  check('the panel shows that the owner\u2019s facts are used', /Your facts are used:.*Free delivery/.test(await pg.textContent('#factsnote')));
  await pg.click('#write1'); await pg.waitForSelector('textarea.dt');
  check('after Write the draft is asked for once, with 1 reply by default, and the choice is remembered', (await msgs('draft')).length === 1 && (await msgs('draft'))[0].count === 1 && (await msgs('setUi')).some((m) => m.introDone));
  await open('https://www.facebook.com/sunrisebakery/posts/1', FB, { state: { ...STATE, keyBad: { status: 'invalid', message: 'License key not found.' } }, draft: OK });
  await pg.click('button.pill'); await pg.waitForTimeout(150);
  check('a refused key is said plainly and the old trial numbers are not shown', /Your key was not accepted/.test(await pg.textContent('.bd')) && /Key not accepted/.test(await pg.textContent('.hd')) && !/trial|left today/i.test(await pg.textContent('.hd')));
  await open('https://www.facebook.com/sunrisebakery/posts/1', FB, { state: { ...STATE, ui: { introDone: true, hidden: true } }, draft: OK });
  await pg.keyboard.press('Alt+KeyR'); await pg.waitForTimeout(150);
  check('a hidden button can be brought back from the panel itself', !!(await pg.$('#unhide')) && await (async () => { await pg.click('#unhide'); await pg.waitForTimeout(100); return (await msgs('setUi')).some((m) => m.hidden === false); })());
  await open('https://www.tiktok.com/@chef/video/1', TT, { state: { ...STATE, ui: { introDone: true } }, draft: OK });
  await pg.click('button.pill'); await pg.waitForTimeout(150); await pg.locator('[data-draft="0"]').click(); await pg.waitForTimeout(150);
  check('TikTok: the first time, a note explains that you paste the reply yourself, and "Got it" hides it for good', /paste the reply yourself/.test(await pg.textContent('#tknote')) && await (async () => { await pg.click('#tkok'); await pg.waitForTimeout(80); return !(await pg.$('#tknote')) && (await msgs('setUi')).some((m) => m.tiktokNote); })());

  await b.close(); done();
})();
