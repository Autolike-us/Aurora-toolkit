'use strict';
const $ = (s) => document.querySelector(s);
chrome.runtime.sendMessage({ aurora: 'reply', type: 'getState' }, (s) => {
  s = s || {}; $('#showBtn').checked = !(s.ui && s.ui.hidden);
  const u = s.usage;
  $('#st').innerHTML = !s.hasKey ? '<span class="pill warn">Add your key in the dashboard to start</span>' : s.keyBad ? '<span class="pill bad">Your key was not accepted</span><div style="margin-top:6px">Open the dashboard → Settings &amp; key and check it.</div>' : `<span class="pill ok">Ready</span> ${u ? `<span style="margin-left:6px">${u.used} of ${u.limit} drafts used this month</span>` : ''}${s.voiceReady ? '' : '<div style="margin-top:8px">💡 Teach it your voice in My voice for better replies.</div>'}`;
});
$('#opts').addEventListener('click', () => { chrome.runtime.openOptionsPage(); window.close(); });
$('#hist').addEventListener('click', () => { chrome.tabs ? chrome.tabs.create({ url: chrome.runtime.getURL('options.html#history') }) : chrome.runtime.openOptionsPage(); window.close(); });
$('#showBtn').addEventListener('change', () => chrome.runtime.sendMessage({ aurora: 'reply', type: 'setUi', hidden: !$('#showBtn').checked }));
