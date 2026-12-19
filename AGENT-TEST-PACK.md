# Aurora test pack for an AI agent (Reply 1.2.2 + Extract 0.5.1)

How to use: give the agent **Part 0** first, then **one command at a time** from Part A (Reply) or Part B (Extract).
At the end send the agent **Part Z** and paste its full report back to Claude.

Never paste real passwords, API keys or access codes into the agent chat. The agent should use a **test account** and
a **test page you do not mind posting on**. The agent must NEVER press Send/Post on anything real unless a command says so.

---

## Part 0 — Rules for the agent (send this first)

```
You are a QA tester for two Chrome extensions: "Aurora Reply" (v1.2.2) and "Aurora Extract" (v0.5.1).
Rules:
1. Test only what each command says. Do not fix, edit or "improve" the extension code.
2. For every check write one line in this format:
   [ID] PASS | FAIL | BLOCKED | PARTIAL - what you did - what you saw (exact text of any error)
   BLOCKED = could not test (say why: not logged in, no comments on page, no access code, etc).
3. On FAIL or PARTIAL add: the page URL, the exact steps, and what you expected vs what happened.
   Take a screenshot if you can and name it with the check ID.
4. Never press Send / Post / Comment to publish anything on a real account, never log in on my behalf,
   never type or save passwords or access codes. If a login or code is needed, stop and mark BLOCKED.
5. Do not run more than one test task at a time. Wait for each to finish before the next.
6. Keep a running log in a file called aurora-test-report.md and add to it after every check.
7. If the extension shows a "Copy debug report" button after a failure, press it and paste the text under that check.
Confirm you understand, then wait for my first command.
```

Setup (you, once, before the agent starts):
1. Chrome → `chrome://extensions` → Developer mode ON → **Load unpacked**:
   - `aurora-toolkit/extensions/reply`
   - `3in1-extract-v1`
2. Log in to a **test** Facebook, Instagram and TikTok account in that Chrome.
3. For Reply: have your access code ready and enter it yourself in the Reply popup (do not give it to the agent).

---

## Part A — Aurora Reply

**A0 Install**
```
A0: Open chrome://extensions. Confirm "Aurora Reply" shows version 1.2.2 with no red "Errors" button. Open its popup and its options page (right-click icon > Options). Report anything that fails to open or shows a console error.
```

**A1 Button shows only where comments exist**
```
A1: Visit facebook.com home (no post open). Is the "✦ Reply" button visible? Then open one public post with comments and check again. Expected: hidden with no comments, visible when comments are on screen. Repeat on instagram.com and tiktok.com.
```

**A2 Pick a comment and generate**
```
A2: On a post with comments, click ✦ Reply. The comment list should show. Select one comment. Choose count 3, tone "friendly", press generate. Report: how many seconds until drafts appear, how many drafts, whether each draft actually answers that comment, and any error text. Do NOT send anything.
```

**A3 "Pick a comment" on the page**
```
A3: Click "Pick a comment", then click a comment directly on the page. Confirm the right comment is selected in the panel. Repeat on a comment with an emoji only, and a comment in another language. Report what happens.
```

**A4 Use this reply inserts exactly once** (the old duplicate bug)
```
A4: Generate drafts, press "Use this reply". Check the page reply box: the text must appear EXACTLY ONCE (not doubled, not tripled), after the @mention if the site adds one. Zoom/screenshot the box. Then click in the box, wait 5 seconds, and confirm the text did not change or double. Repeat on Facebook, Instagram and TikTok. Do NOT press the site's Send.
```

**A5 Box cleared after sending**
```
A5: (Test account + test post you own only.) Use a reply, press the site's own Send, and confirm the reply box is EMPTY afterwards and the comment appears once. If you are not allowed to post, mark BLOCKED.
```

**A6 Count and tone are remembered**
```
A6: In the Reply panel choose count 2 and tone "funny". Close the panel, reload the page, open another post, open ✦ Reply. Expected: still 2 and funny, without changing them. Report what you see on each of the three sites.
```

**A7 Comment on a post with no caption/description**
```
A7: Find a post that has NO caption text (photo-only reel or post) with comments. Add nothing to the caption box. Generate a reply. Expected: drafts still generate. Report any error or "no text" message.
```

**A8 Speed**
```
A8: Generate 5 times in a row (count 3 each). Record the seconds each took. Report the slowest and any that failed or timed out. Also note whether an automatic retry happened.
```

**A9 Move and hide the ✦ Reply button**
```
A9: Drag the ✦ Reply button to the top-left, then reload the page. Expected: it stays there. Find the small close/hide control, hide it, reload; expected: it stays hidden. Then open the extension popup and tick "Show the ✦ Reply button" to bring it back. Find and press the reset-position link. Check the button never covers the site's own buttons in a way that blocks them. Test all three sites.
```

**A10 Popup and options**
```
A10: Open the popup. Check each control works (access code box, status/quota text, show-button checkbox). Open Options: check the "Past replies you liked" box (up to 20, one per line) and "About you & facts" box accept text and keep it after closing/reopening. Report layout problems, cut-off text, typos.
```

**A11 Past replies + facts are used (and not invented)**
```
A11: In Options set Facts to: "Open Monday to Friday 9-5. Free delivery over $50." and Past replies to 3 short lines in a clear style. Generate a reply to a comment asking "what time are you open?" Expected: uses the hours. Then a comment asking "how much is shipping to Spain?" Expected: does NOT invent a price; it should be vague or invite them to message. Report the exact drafts.
```

**A12 Safety flags**
```
A12: Generate replies to an obvious spam comment, a rude/abusive comment, and a sensitive one (health or money problem) on a test page. Expected: the panel flags spam / abusive / sensitive. Report what it showed and whether the drafts were sensible.
```

**A13 Quota and bad code**
```
A13: In the popup, check the remaining quota text. Then (without giving me the real code) enter a deliberately wrong code like "AUR-TEST-0000" and try to generate. Expected: a clear, friendly error, no crash. Restore the correct state afterwards (ask me to re-enter my real code).
```

**A14 No network**
```
A14: Turn on Chrome offline mode (DevTools > Network > Offline), try to generate. Expected: clear error message and the panel still usable. Turn it off and confirm it recovers without reloading.
```

**A15 Never sends by itself**
```
A15: Across all of A2-A12, confirm Reply NEVER pressed Send/Post on its own. State PASS only if you saw no comment get published by the extension.
```

---

## Part B — Aurora Extract

Use public pages only. Suggested small targets: a public Facebook page, a public Instagram account with a few hundred followers, a public TikTok account.

**B0 Install**
```
B0: Open chrome://extensions. Confirm "Aurora Extract" is v0.5.1 with no red Errors button. Open the popup and the dashboard. Report anything that fails to load. Check the tabs, including the "Automate it" tab.
```

**B1 Facebook profile/page**
```
B1: On a public Facebook page, run the Profile/page task at speed Gentle. Report: did it finish, how long, how many fields, and open the CSV export. Check public contact details (email/phone/website) appear if the page shows them.
```

**B2 Facebook posts**
```
B2: On the same page run Posts with limit 20. Report rows collected vs 20, any duplicates, any empty columns, and whether the post links open the right posts.
```

**B3 Facebook comments**
```
B3: Open one public post with 30+ comments. Run Comments. Report rows collected, whether replies are included, author names, and time taken.
```

**B4 Facebook group members & Marketplace**
```
B4: In a public group you belong to, run Group members (limit 50). Then on facebook.com/marketplace run a listings extraction and one listing detail. Report counts and errors. Mark BLOCKED if you cannot access them.
```

**B5 Instagram profile + posts**
```
B5: On a public Instagram account run Profile, then Posts (limit 12). Report fields captured and rows.
```

**B6 Instagram followers** (known problem area)
```
B6: On an Instagram account you are logged into, open the followers list task. Ask for ALL followers on an account with about 200 followers. Expected: about 200 rows, not 12. Report: rows collected, time taken, whether the list scrolled all the way, any leftover pop-up on the page afterwards. Do the same for "following".
```

**B7 Instagram hashtags, comments**
```
B7: Run a Hashtag task on a small tag (limit 20) and Comments on one public post. Report counts and errors.
```

**B8 TikTok**
```
B8: On a public TikTok account run Profile, Videos (limit 12), Comments on one video, and followers (list popup, limit 50). Report counts and errors.
```

**B9 The run opens its own small window** (0.5.1 behaviour)
```
B9: Start any task. Expected: a small SEPARATE window opens for the work and closes when finished, while your original tab stays exactly where it was, and a progress card appears bottom-right of the original tab. Report: did your tab move or close, did the small window close at the end, and did the card show the final result.
```

**B10 Keeps working while you use other tabs**
```
B10: Start a task, then switch to another tab and browse for 2 minutes, then come back. Expected: the task kept running and finished (or is still progressing). Report row counts before and after you switched, and whether it paused or stopped.
```

**B11 Speeds**
```
B11: Run the same small task at Gentle, Normal and Fast. Report the time and rows for each, and any warning/rate-limit message from the site.
```

**B12 Exports**
```
B12: After one finished run export CSV, Excel (.xlsx), JSON, and the media ZIP. Open each file. Report: opens without error, columns readable, non-English characters/emoji preserved, the ZIP contains the photos/videos and they play.
```

**B13 Stop, cancel, errors**
```
B13: Start a long task and press Stop. Expected: stops quickly, keeps rows collected so far, and lets you export them. Then try a task on a private or non-existent page. Expected: a clear error, not a hang.
```

**B14 Logged out and wrong page**
```
B14: Log out of Instagram in the test browser (do NOT log in again as me), try a followers task. Expected: a clear "log in first" style message. Then start a Facebook task while on an unrelated site (e.g. google.com). Report what the extension tells you.
```

**B15 Debug report**
```
B15: Press "Copy debug report" in the dashboard. Paste the whole text in your report. Check it contains the version, browser, and recent runs and NO passwords/cookies/tokens. Say so explicitly.
```

**B16 Look and feel**
```
B16: Open popup and dashboard at normal and narrow window size. Report cut-off text, overlapping buttons, broken icons, typos.
```

---

## Part Z — Final report (send last)

```
Final step. Output the full contents of aurora-test-report.md, then add:
1. SUMMARY TABLE: every check ID with PASS / FAIL / BLOCKED / PARTIAL.
2. TOP 5 PROBLEMS in order of how much they would hurt a normal user, each with exact steps to reproduce.
3. Everything marked BLOCKED and what I need to do to unblock it.
4. Any console errors you saw (chrome://extensions > Errors button for each extension), copied exactly.
5. Browser name and version, OS, date and time, and extension versions tested.
Do not summarise away details; I will forward this to the developer.
```

---

## What to send back to Claude
Paste the agent's whole final report (Part Z). If Extract or Reply produced a "Copy debug report" text, paste that too.
Claude will sort the FAIL and PARTIAL items by importance, fix them, and send new test builds.
