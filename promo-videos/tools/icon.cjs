const { chromium } = require('playwright'), fs = require('fs');
const src = fs.readFileSync(__dirname + '/../../extensions/reply/scripts/make-icons.cjs', 'utf8'), svg = eval('(' + src.slice(src.indexOf('const svg = ') + 12, src.indexOf('</svg>`;') + 7) + ')');
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1024, height: 1024 } }); await p.setContent(`<body style="margin:0;background:transparent">${svg(1024)}</body>`); await p.screenshot({ path: __dirname + '/../shots/reply2-big.png', omitBackground: true }); await b.close(); })();
