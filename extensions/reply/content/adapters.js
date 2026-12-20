/* Aurora Reply — reading comments and filling the reply box. No network, no UI: just the page.
   Every comment on Facebook, Instagram and TikTok has a "Reply" action, so comments are found from that instead of from
   site-specific class names (which change every few weeks). Site-specific code is limited to the post caption and the box. */
(function (root) {
  'use strict';
  const A = {};
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const txt = (el) => (el ? String(el.innerText || el.textContent || '').trim() : '');
  // "Reply" / "Like" in the languages Facebook, Instagram and TikTok are used in. Matched as the whole label, never inside a comment.
  const REPLY_WORDS = ['reply', 'répondre', 'responder', 'responder', 'antworten', 'rispondi', 'antwoorden', 'reageer', 'svara', 'svar', 'odpowiedz', 'odpowiedź', 'odpovědět', 'odpovedať', 'ответить', 'відповісти', 'yanıtla', 'cevapla', 'balas', 'trả lời', 'ตอบกลับ', 'vastaa', 'răspunde', 'απάντηση', 'válasz', 'valasz', '回复', '回覆', '回應', '返信', '返信する', '답글', '답글 달기', 'ردّ', 'رد', 'الرد', 'השב', 'उत्तर दें', 'जवाब दें', 'উত্তর দিন', 'tanggapi', 'responde', 'respondre', 'répondre', 'reply to', 'respuesta'];
  const LIKE_WORDS = ['like', 'liked', "j'aime", 'me gusta', 'gefällt mir', 'mi piace', 'curtir', 'curtiu', 'gostar', 'vind ik leuk', 'gilla', 'lubię to', 'нравится', 'подобається', 'beğen', 'suka', 'thích', 'ถูกใจ', 'tykkää', 'μου αρέσει', '赞', '讚', 'いいね', '좋아요', 'أعجبني', 'लाइक'];
  const escRe = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const REPLY_RE = new RegExp('^\\s*(?:' + REPLY_WORDS.map(escRe).join('|') + ')\\s*$', 'i');
  // "See original" in the languages the platforms use: shown on a comment the platform has translated for the viewer.
  const ORIG_WORDS = ['see original', 'show original', 'view original', 'voir l\'original', 'voir l’original', 'afficher l\'original', 'afficher l’original', 'ver original', 'mostrar original', 'original anzeigen', 'mostra originale', 'visualizza originale', 'origineel bekijken', 'toon origineel', 'visa original', 'zobacz oryginał', 'показать оригинал', 'orijinali göster', 'orijinalini gör', 'lihat asli', 'lihat aslinya', 'xem bản gốc', 'ดูต้นฉบับ', '원문 보기', '原文を表示', '原文を見る', '查看原文', '顯示原文', '显示原文', 'عرض الأصل'];
  const ORIG_RE = new RegExp('^\\s*(?:' + ORIG_WORDS.map(escRe).join('|') + ')\\s*$', 'i');
  const ACTION_BASE = /^(like|liked|reply|replied|share|hide|edit|edited|delete|report|pin|pinned|see translation|translate|see original|show original|view original|rate this translation|translated by [\p{L} ]+|view( all)? \d+ (more )?repl(y|ies)|view more repl(y|ies)|hide repl(y|ies)|author|top fan|creator|follow|following|verified|just now|yesterday|·|\d+[smhdwy]|\d+\s*(sec|secs|min|mins|hr|hrs|hour|hours|day|days|week|weeks|month|months|year|years)( ago)?|\d+ likes?|\d+ repl(y|ies)|liked by creator|more|\.\.\.|…|[\d.,]+[kKmM]?)$/iu;
  const ACTION = { test: (t) => ACTION_BASE.test(t) || ORIG_RE.test(t) || REPLY_RE.test(t) || LIKE_WORDS.includes(String(t).trim().toLowerCase().replace(/[’‘`]/g, "'").replace(/[!！.。]+$/, '')) || /^\d+\s*\p{L}{1,6}\.?$/u.test(t) };

  A.platformId = () => { const h = location.hostname; return /facebook\.com$/.test(h) ? 'facebook' : /instagram\.com$/.test(h) ? 'instagram' : /tiktok\.com$/.test(h) ? 'tiktok' : 'other'; };
  const visible = (el) => { if (!el || !el.getBoundingClientRect) return false; const r = el.getBoundingClientRect(); if (r.width < 1 || r.height < 1) return false; const cs = getComputedStyle(el); return cs.visibility !== 'hidden' && cs.display !== 'none'; };

  /* ---------- finding comments ---------- */
  function replyLabels(scope) {
    const out = [];
    for (const el of scope.querySelectorAll('span, div, a, button, [role="button"]')) {
      if (el.children.length > 1) continue;
      const t = (el.textContent || '');
      if (t.length > 14 || !REPLY_RE.test(t) || !visible(el)) continue;
      // keep the outermost element that is only the label
      let top = el; while (top.parentElement && REPLY_RE.test(top.parentElement.textContent || '') && top.parentElement !== scope) top = top.parentElement;
      if (!out.includes(top)) out.push(top);
    }
    return out;
  }
  // a date/time tooltip Facebook keeps inside the comment ("Friday, December 18, 2026 at 1:55 PM", "viernes, 18 de diciembre de 2026 a las 13:55")
  const STAMP = /^(?:(?:mon|tues|wednes|thurs|fri|satur|sun)day,?\s+)?(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+\d{1,2},?\s+\d{4},?\s+(?:at\s+)?\d{1,2}:\d{2}(?:\s*[ap]\.?\s?m\.?)?|^(?:(?:lunes|martes|mi[eé]rcoles|jueves|viernes|s[aá]bado|domingo),?\s+)?\d{1,2}\s+de\s+[a-zé]+\s+de\s+\d{4},?\s+(?:a las\s+)?\d{1,2}:\d{2}(?:\s*[ap]\.?\s?m\.?)?/i;
  A.stripStamp = (t) => String(t || '').replace(STAMP, '').replace(/^[\s,·]+/, '');
  /** The comment's own words: walk the text, skipping nested replies (parts that hold a different Reply button). */
  function parse(container, lab) {
    const others = replyLabels(container).filter((l) => l !== lab && !l.contains(lab) && !lab.contains(l));
    const foreign = (el) => !el.contains(lab) && others.some((o) => el.contains(o));
    const pieces = [];
    (function walk(n) {
      for (const ch of n.childNodes) {
        if (ch.nodeType === 3) { const t = ch.nodeValue.replace(/\s+/g, ' ').trim(); if (t) pieces.push({ t, node: ch }); }
        else if (ch.nodeType === 1) {
          if (/^(SCRIPT|STYLE|SVG|NOSCRIPT|TEXTAREA)$/i.test(ch.tagName) || foreign(ch) || getComputedStyle(ch).display === 'none') continue;
          walk(ch);
        }
      }
    })(container);
    const authorEl = Array.from(container.querySelectorAll('a[href]')).find((a) => { const t = txt(a); return t && t.length <= 80 && !ACTION.test(t) && !/^(https?:|www\.)/i.test(t) && !/^@/.test(t) && !(a.parentElement && Array.from(function* () { let p = a; while (p && p !== container) { yield p; p = p.parentElement; } }()).some(foreign)); });
    const author = txt(authorEl).replace(/\s+/g, ' ');
    const body = pieces.filter((p) => !(authorEl && authorEl.contains(p.node)) && p.t !== author && !ACTION.test(p.t)).map((p) => p.t);
    return { author, text: A.stripStamp(body.filter((t) => !(STAMP.test(t) && !A.stripStamp(t).trim())).join(' ').replace(/\s+/g, ' ').trim()) };
  }
  function containerFor(btn, scope) {
    for (let el = btn.parentElement, i = 0; el && el !== scope.parentElement && i < 10; el = el.parentElement, i++) {
      const p = parse(el, btn);
      if (p.author && p.text.length >= 2) return el;
    }
    return null;
  }
  /** The "See original" link of a comment the platform has translated for the viewer, or null. */
  function originalLink(container, lab) {
    const others = replyLabels(container).filter((l) => l !== lab && !l.contains(lab) && !lab.contains(l));
    for (const el of container.querySelectorAll('span, div, a, button, [role="button"]')) {
      if (el.children.length > 1) continue;
      const t = el.textContent || ''; if (t.length > 30 || !ORIG_RE.test(t) || !visible(el)) continue;
      if (others.some((o) => { let p = el; while (p && p !== container) { if (p.contains(o)) return true; p = p.parentElement; } return false; })) continue;
      return el.closest('[role="button"], button, a') || el;
    }
    return null;
  }
  /** Replies must be in the language the commenter wrote, so a translated comment is switched back to its original text first. */
  A.revealOriginal = async (c) => {
    if (!c || !c.orig || !document.contains(c.orig)) return c ? c.text : '';
    const link = c.orig; c.orig = null; try { link.click(); } catch (_) { return c.text; }
    for (let i = 0; i < 8; i++) { await sleep(150); const p = parse(c.el, c.lab); if (p.text && p.text !== c.text) { c.text = p.text; c.translated = true; return p.text; } }
    return c.text;
  };
  /** All comments currently on screen with their reply buttons. */
  A.findComments = (scope) => {
    scope = scope || document.body;
    const seen = new Set(), out = [];
    const me = (A.postContext().author || '').toLowerCase();
    for (const lab of replyLabels(scope).slice(0, 120)) {
      const el = containerFor(lab, scope); if (!el) continue;
      const { author, text } = parse(el, lab);
      const key = author + '|' + text.slice(0, 60);
      if (seen.has(key)) continue; seen.add(key);
      const replied = replyLabels(el).length > 1 || /\b(view|see|show|voir|afficher|ver|mostrar|anzeigen|visualizza)\b[^\n]{0,24}\b(repl|rép|resp|antwort|risposte)/i.test(el.textContent || '');
      out.push({ el, lab, btn: lab.closest('[role="button"], button, a') || lab, author, text, key, replied, orig: originalLink(el, lab) });
      out[out.length - 1].own = !!me && author.toLowerCase() === me;
      if (out.length >= 80) break;
    }
    return out;
  };
  /** The comment under a click (for "pick a comment"). */
  A.commentFromElement = (target) => {
    for (let el = target, i = 0; el && el !== document.body && i < 14; el = el.parentElement, i++) {
      const labs = replyLabels(el);
      if (labs.length === 1) { const c = A.findComments(el)[0]; if (c) return c; }
      if (labs.length > 1) return null;
    }
    return null;
  };

  /** Facts about the page's shape (no names, no comment text) for a "report a problem" message. */
  A.diagnose = () => ({ platform: A.platformId(), host: location.hostname, area: (location.pathname.split('/')[1] || '').slice(0, 20), lang: document.documentElement.lang || '', replyLabels: replyLabels(document.body).length, comments: A.findComments().length, editableBoxes: A.editables().length, dialog: !!document.querySelector('[role="dialog"]'), lastReplyAttempt: A.lastTrace });

  /** Only the words a person can see. Facebook hides decoy text (random letters and digits) inside posts to confuse scrapers:
      skip anything hidden, zero-sized or clipped, then drop any leftover token that looks like a random id. */
  function visibleText(el) {
    const out = [];
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    for (let n; (n = w.nextNode());) {
      if (n.nodeType === 1) { if (n.tagName === 'BR' || getComputedStyle(n).display !== 'inline') out.push(' '); continue; } // line and block breaks keep words apart
      const raw = n.nodeValue.replace(/\s+/g, ' ');
      if (!raw.trim()) { out.push(' '); continue; }
      let hide = false;
      for (let q = n.parentElement; q; q = q.parentElement) {
        if (q.getAttribute && q.getAttribute('aria-hidden') === 'true') { hide = true; break; }
        const cs = getComputedStyle(q);
        if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) < 0.05 || parseFloat(cs.fontSize) < 1 || (cs.position === 'absolute' && (/rect\(\s*0/.test(cs.clip) || /inset\(/.test(cs.clipPath || '') || (parseFloat(cs.width) <= 2 && parseFloat(cs.height) <= 2)))) { hide = true; break; }
        if (q === el) break;
      }
      if (!hide) { try { const r = document.createRange(); r.selectNodeContents(n); const b = r.getBoundingClientRect(); if (b.width < 1 || b.height < 1) hide = true; } catch (_) {} }
      if (hide) continue;
      out.push(raw);
    }
    return out.join('').replace(/\s+/g, ' ').split(' ').filter((t) => !(/^[A-Za-z0-9]{18,}$/.test(t) && /\d/.test(t) && /[A-Za-z]/.test(t))).join(' ').replace(/^[\s·•|]+/, '').trim();
  }
  /** Facebook shows a post's words in a plain text block (photo viewer, reels, shared posts) without a stable label.
      Take the first real paragraph that sits above the comments: not a comment, not a button label, not the box. */
  function fbBodyText(post) {
    const skip = (el) => { const a = el.closest('[role="article"]'); return (a && a !== post && a.getAttribute('aria-label')) || el.closest('form, [contenteditable], [role="textbox"], nav, [role="navigation"], [role="button"], button'); };
    const out = [];
    for (const el of post.querySelectorAll('div[dir="auto"], span[dir="auto"], div[style*="text-align"]')) {
      if (skip(el) || el.querySelector('div[dir="auto"]')) continue;
      const t = visibleText(el);
      if (t.length < 20 || ACTION.test(t) || REPLY_RE.test(t) || /^(write a (public )?comment|most relevant|all comments|see more)/i.test(t)) continue;
      out.push(t); if (out.join(' ').length > 500) break;
    }
    return out.join(' ');
  }
  /* ---------- the post ---------- */
  A.postContext = (scope) => {
    const p = A.platformId(); let caption = '', author = '';
    const first = (sels, sc) => { for (const s of sels) { const e = (sc || document).querySelector(s); const t = txt(e); if (t) return t; } return ''; };
    if (p === 'tiktok') { caption = first(['[data-e2e="browse-video-desc"]', '[data-e2e="video-desc"]']); author = first(['[data-e2e="browse-username"]', '[data-e2e="video-author-uniqueid"]']); }
    else if (p === 'instagram') { const sc = scope || document; caption = first(['article h1', 'main article ul li h1', 'div[role="dialog"] h1'], sc) || (scope ? first(['h1'], scope) : ''); author = first(['article header a[href^="/"]', 'div[role="dialog"] header a[href^="/"]', 'header a[href^="/"]'], sc); }
    else if (p === 'facebook') {
      const posts = Array.from(document.querySelectorAll('[role="article"]')).filter((a) => !/^(comment|reply)/i.test(a.getAttribute('aria-label') || '') && !a.parentElement.closest('[role="article"]'));
      // a post opened over the feed sits in a dialog: read that one, never the feed post behind it
      const dlg = Array.from(document.querySelectorAll('[role="dialog"]')).filter(visible).pop();
      const inDlg = dlg ? posts.filter((a) => dlg.contains(a)) : [];
      const post = scope || inDlg[0] || (dlg && !posts.some((a) => dlg.contains(a)) && dlg.querySelector('[role="article"]') ? dlg : null) || posts[0] || document;
      const firstV = (sels, sc) => { for (const q of sels) { const e = sc.querySelector(q); const t = e ? visibleText(e) : ''; if (t) return t; } return ''; };
      caption = firstV(['[data-ad-preview="message"]', '[data-ad-comet-preview="message"]', '[data-ad-rendering-role="story_message"]'], post) || fbBodyText(post); author = first(['h2 a', 'h3 a', 'strong a', 'h2', 'h3'], post);
    }
    // the page's own description, only where the page IS one post (a photo, video, reel or post page) — never on a feed
    if (!caption && (!scope || /\/(photo|photos|posts|videos|watch|reel|reels|permalink|story)\b|[?&](story_fbid|fbid|v)=/.test(location.pathname + location.search))) { const m = document.querySelector('meta[property="og:description"]'); caption = (m && m.content) || ''; }
    caption = caption.replace(/\s+/g, ' ').replace(/(?:^|\s)(?:\S\s){7,}\S(?=\s|$)/g, ' ');
    return { caption: caption.replace(/\s+/g, ' ').trim().slice(0, 800), author: author.replace(/\s+/g, ' ').trim().slice(0, 80) };
  };

  /* ---------- the main comment box (a new comment under the post, not a reply) ---------- */
  const COMMENT_HINT = /comment|commentaire|comentar|comentario|coment[aá]rio|kommentar|commento|reageer|reactie|kommentera|komentarz|комментар|коментар|yorum|bình luận|コメント|评论|評論|댓글|تعليق/i;
  const REPLY_HINT = /repl|répon|respon|antwort|rispond|svara|odpow|ответ|yanıt|cevap|返信|回复|回覆|답글|رد/i;
  /** Comment boxes that are not a reply box: every visible box that talks about "comment" and not about "reply", has no @mention in it. */
  A.postBoxes = () => A.editables().filter((e) => visible(e) && !hasMention(e) && ((COMMENT_HINT.test(hintOf(e)) && !REPLY_HINT.test(hintOf(e))) || (!!e.closest && !!e.closest('[data-e2e="comment-input"]'))));
  /** The one the person means: inside an open post window if there is one, otherwise the one nearest the middle of the screen. */
  A.findPostBox = () => {
    const boxes = A.postBoxes(); if (!boxes.length) return null;
    const mid = innerHeight / 2, dist = (e) => { const r = e.getBoundingClientRect(); return Math.abs((r.top + r.bottom) / 2 - mid); };
    const inDialog = boxes.filter((e) => e.closest('[role="dialog"]'));
    const pool = inDialog.length ? inDialog : boxes;
    return pool.slice().sort((a, b) => dist(a) - dist(b))[0];
  };
  /** The post a comment box belongs to (so the AI reads that post, even in a feed with many). */
  A.postScope = (box) => {
    for (let el = box && box.parentElement; el && el !== document.body; el = el.parentElement) {
      if (el.getAttribute('role') === 'article' && !/^(comment|reply)/i.test(el.getAttribute('aria-label') || '')) return el;
      if (el.tagName === 'ARTICLE') return el;
      if (el.getAttribute('role') === 'dialog') return el;
    }
    return null;
  };

  /** Bring a comment into view. On TikTok only the comment list itself is scrolled: scrollIntoView also scrolls the video feed
      around it, which moves TikTok to another video and closes the comments (and the reply box with them). */
  A.scrollTo = (el, smooth) => {
    if (!el) return;
    if (A.platformId() !== 'tiktok') { try { el.scrollIntoView({ block: 'center', behavior: smooth ? 'smooth' : 'auto' }); } catch (_) {} return; }
    for (let p = el.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) {
      const oy = getComputedStyle(p).overflowY;
      if ((oy === 'auto' || oy === 'scroll' || oy === 'overlay') && p.scrollHeight > p.clientHeight + 1) {
        const r = el.getBoundingClientRect(), pr = p.getBoundingClientRect();
        if (r.top < pr.top || r.bottom > pr.bottom) p.scrollTop += (r.top + r.height / 2) - (pr.top + pr.height / 2);
        return;
      }
    }
  };
  /* ---------- the reply box ---------- */
  const isEditable = (el) => !!el && (el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && /^(text|search|)$/i.test(el.type || '')) || el.isContentEditable);
  A.editables = (scope) => Array.from((scope || document).querySelectorAll('textarea, input, [contenteditable="true"], [contenteditable=""], [contenteditable="plaintext-only"], [role="textbox"], [data-lexical-editor="true"]')).filter((e) => isEditable(e) && visible(e));
  const valOf = (e) => (e.tagName === 'TEXTAREA' || e.tagName === 'INPUT' ? e.value : e.textContent) || '';
  const hintOf = (e) => (e.getAttribute('placeholder') || '') + ' ' + (e.getAttribute('aria-label') || '') + ' ' + (e.getAttribute('aria-placeholder') || '') + ' ' + (e.getAttribute('data-placeholder') || '');
  const hasMention = (e) => /^\s*@\S/.test(valOf(e)) || (!!e.querySelector && !!e.querySelector('a, [contenteditable="false"], [data-lexical-mention], [data-text="true"] a'));
  /** How likely is this box "the reply box of that comment, just opened by our click"? The plain main comment box scores low. */
  function score(e, c, snap) {
    const act = document.activeElement; let s = 0;
    const isAct = act === e || (e.contains && e.contains(act));
    const isNew = !snap.before.has(e), focusNow = isAct && snap.active !== act && snap.active !== e;
    const replHint = /repl|répon|respon|antwort|rispond/i.test(hintOf(e)), mention = hasMention(e);
    const v = valOf(e), changed = !!v.trim() && v !== snap.vals.get(e);
    if (!(isNew || focusNow || mention || changed || (replHint && isAct))) return 0; // nothing says our click did anything to this box
    if (isNew) s += 4;
    if (isAct) s += 3; if (focusNow) s += (A.platformId() === 'tiktok' ? 3 : 1);
    if (replHint) s += 3;
    if (mention) s += 3;
    if (changed) s += 2;
    for (let el = c.el, i = 0; el && i < 8; el = el.parentElement, i++) if (el.contains(e)) { s += i < 5 ? 2 : 1; break; }
    try { const r = e.getBoundingClientRect(), cr = c.el.getBoundingClientRect(); if (Math.abs(r.top - cr.bottom) < 420) s += 1; } catch (_) {}
    return s;
  }
  function findBox(c, snap) {
    let best = null, bs = 0;
    for (const e of A.editables()) { const s = score(e, c, snap); if (s > bs) { bs = s; best = e; } }
    return bs >= 5 ? best : null;
  }
  function realClick(el) {
    const r = el.getBoundingClientRect(), o = { bubbles: true, cancelable: true, composed: true, view: window, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, button: 0 };
    for (const t of ['pointerover', 'pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click']) {
      try { el.dispatchEvent(t.startsWith('pointer') ? new PointerEvent(t, { ...o, pointerType: 'mouse', isPrimary: true }) : new MouseEvent(t, o)); } catch (_) {}
    }
  }
  /** What a person would really be clicking: the innermost thing under the Reply label first, then the button around it, then the outer wrapper.
      (Clicking a wrapper does nothing when the site's click handler sits on the button inside it.) */
  function clickTargets(c) {
    const out = []; const add = (e) => { if (e && e.nodeType === 1 && !out.includes(e)) out.push(e); };
    const r = c.btn.getBoundingClientRect();
    let at = null; try { at = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); } catch (_) {}
    if (at && (c.btn.contains(at) || at.contains(c.btn))) add(at);
    let leaf = c.btn; while (leaf.children && leaf.children.length === 1) leaf = leaf.firstElementChild; add(leaf);
    add(((at && c.btn.contains(at) ? at : leaf)).closest('[role="button"], button, a')); add(c.btn);
    return out;
  }
  const kind = (e) => (e ? { tag: e.tagName.toLowerCase(), role: e.getAttribute('role') || '', ce: !!e.isContentEditable, hint: /repl/i.test(hintOf(e)), mention: hasMention(e), inDialog: !!(e.closest && e.closest('[role="dialog"]')) } : null);
  /** Click the comment's own Reply button and wait until that comment's reply box is ready. Returns null when it can't be sure
      (so nothing ever lands in the main comment box by mistake). Never sends anything. */
  A.lastTrace = null;
  A.openReply = async (c, { wait = 1500 } = {}) => {
    const eds = A.editables();
    const snap = { before: new Set(eds), vals: new Map(eds.map((e) => [e, valOf(e)])), active: document.activeElement };
    const trace = A.lastTrace = { platform: A.platformId(), editablesBefore: eds.length, btn: { tag: c.btn.tagName.toLowerCase(), role: c.btn.getAttribute('role') || '', w: Math.round(c.btn.getBoundingClientRect().width), h: Math.round(c.btn.getBoundingClientRect().height) }, tries: [], result: 'none' };
    A.scrollTo(c.el);
    await sleep(200);
    const targets = clickTargets(c).slice(0, 4);
    for (let i = 0; i < targets.length; i++) {
      const tg = targets[i]; const t = { target: tg.tagName.toLowerCase() + (tg.getAttribute('role') ? '[' + tg.getAttribute('role') + ']' : ''), box: null };
      trace.tries.push(t);
      try { tg.click(); } catch (_) {}
      for (let ms = 0; ms < wait; ms += 100) {
        await sleep(100);
        // a second, 'realer' click only when the first one visibly did nothing (clicking twice closes TikTok's reply box again)
        if (ms === 500 && A.editables().length === eds.length && document.activeElement === snap.active) realClick(tg);
        const box = findBox(c, snap);
        if (box) { t.box = kind(box); t.box.isNew = !snap.before.has(box); trace.result = 'found'; return box; }
      }
      t.after = { editables: A.editables().length, active: kind(document.activeElement && isEditable(document.activeElement) ? document.activeElement : null) };
    }
    return null;
  };
  /** Last resort: the person clicks inside the reply box themselves and we fill the first box they focus. */
  A.waitForBox = (ms = 30000) => new Promise((res) => {
    let done = false; const finish = (v) => { if (done) return; done = true; document.removeEventListener('focusin', on, true); clearTimeout(tm); A._cancelWait = null; res(v); };
    const on = (e) => { const el = e.target; if (isEditable(el) && visible(el)) finish(el); };
    const tm = setTimeout(() => finish(null), ms);
    if (A._cancelWait) A._cancelWait();
    A._cancelWait = () => finish(null);
    document.addEventListener('focusin', on, true);
  });
  /** Put text in the box the way a person typing would (frameworks listen for input events). Keeps an @mention the site added.
      ONE insertion only: rich editors (Facebook, Instagram) apply an edit a moment AFTER the event, so the box is given time to show the
      text before anything else is tried. Trying a second way at once is what used to type the reply two or three times inside the editor,
      leave it behind after Send, and look like "one text" on screen. */
  const RICH = '[data-lexical-editor],[data-slate-editor],.DraftEditor-root,.ProseMirror,[data-contents]';
  const waitFor = async (fn, ms) => { for (let t = 0; t < ms; t += 50) { if (fn()) return true; await sleep(50); } return fn(); };
  const count = (hay, needle) => { let n = 0, i = 0; while ((i = hay.indexOf(needle, i)) >= 0) { n++; i += needle.length; } return n; };
  /** Select the last `n` characters of the box's text, so they can be removed the way a person would (select + delete). */
  function selectTail(el, n) {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); const nodes = []; for (let t = w.nextNode(); t; t = w.nextNode()) nodes.push(t);
    let left = n, endNode = null, endOff = 0, startNode = null, startOff = 0;
    for (let i = nodes.length - 1; i >= 0 && left > 0; i--) {
      const len = nodes[i].nodeValue.length; if (!endNode) { endNode = nodes[i]; endOff = len; }
      if (len >= left) { startNode = nodes[i]; startOff = len - left; left = 0; } else { left -= len; startNode = nodes[i]; startOff = 0; }
    }
    if (!startNode || !endNode) return false;
    const r = document.createRange(); r.setStart(startNode, startOff); r.setEnd(endNode, endOff);
    const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); return true;
  }
  A._ins = null;
  A.setText = async (el, text) => {
    el.focus();
    if (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT') {
      const m = String(el.value || '').match(/^((?:@[\w.]+\s)+)/);
      const proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
      Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, (m ? m[1] : '') + text);
      el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true }));
      el.setSelectionRange && el.setSelectionRange(el.value.length, el.value.length);
      A._ins = { el, text };
      return el.value.indexOf(text) >= 0;
    }
    const rich = !!(el.closest && el.closest(RICH)) || el.hasAttribute('data-lexical-editor');
    const txt = () => el.textContent || '';
    // choosing another draft replaces the one Aurora put there before, instead of piling both up
    const prev = A._ins && A._ins.el === el ? A._ins.text : '';
    if (prev && txt().trimEnd().endsWith(prev)) {
      const tail = txt().length - txt().trimEnd().length + prev.length;
      if (selectTail(el, tail)) { try { document.execCommand('delete'); } catch (_) {} await waitFor(() => !txt().includes(prev), 400); }
    }
    const sel = getSelection(), range = document.createRange(); range.selectNodeContents(el); range.collapse(false); sel.removeAllRanges(); sel.addRange(range);
    const had = txt().trim();
    const ins = had && !/\s$/.test(txt()) ? ' ' + text : text;
    const base = count(txt(), text);
    const landed = () => count(txt(), text) > base;
    try { document.execCommand('insertText', false, ins); } catch (_) {}
    // execCommand may say "no" when the site handled the edit itself, and the page needs a moment to draw it: look before doing anything else
    let ok = await waitFor(landed, 600);
    if (!ok) { // nothing appeared: ONE paste, the other way editors accept text
      try { const dt = new DataTransfer(); dt.setData('text/plain', ins); el.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true })); } catch (_) {}
      ok = await waitFor(landed, 600);
    }
    if (!ok && !rich) { // plain editable boxes only: setting the text directly is safe there, never inside Facebook/Instagram's editors
      el.textContent = (had ? txt() : '') + ins; el.dispatchEvent(new InputEvent('input', { inputType: 'insertText', data: ins, bubbles: true }));
      ok = landed();
    }
    if (ok) A._ins = { el, text };
    return ok;
  };

  root.AuroraReplyAdapters = A;
})(typeof globalThis !== 'undefined' ? globalThis : this);
