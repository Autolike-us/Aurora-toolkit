# Aurora Web (web.getaurorastudios.com)

Plain HTML, CSS and JS. No build step. The main Aurora site links here; this site does not link back.

## Publish on HostGator
1. cPanel, *Domains*: create `web.getaurorastudios.com` and wait for its AutoSSL certificate.
2. Upload every file in this folder except README.md to the subdomain's folder (turn on "Show hidden files" so `.htaccess` is included).
3. Open https://web.getaurorastudios.com and try the contact form.
4. Only then publish the main site with its link to this one.

## Change settings
`config.js` holds the WhatsApp number, email and prices before IVA. If a price changes, also update the starting numbers in `index.html` (search for `$2,900`, `data-p` and `data-net`).
