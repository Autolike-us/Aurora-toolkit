import { launchEndLabel } from '@/lib/pricing';

export const FAQ: { q: string; a: string }[] = [
  { q: 'How does the free trial work?', a: 'Create an account with your email — no card needed. You get 3 full days with all three studios. When it ends, subscribe to keep going; nothing is charged automatically.' },
  { q: 'How much does it cost?', a: 'Launch offer: all 3 studios for $10/month for everyone who subscribes before ' + launchEndLabel() + ', and that price stays locked for as long as you stay subscribed. After the offer, each studio is $10/month, or $20/month for all three.' },
  { q: 'What happens to my launch price later?', a: 'If you subscribe during the launch window you keep the $10 all-3 price for as long as your subscription stays active. If you cancel and come back after the offer, the regular price applies.' },
  { q: 'Which payment methods can I use?', a: 'You can pay by card (through Stripe) or with PayPal (your PayPal balance, or a card where PayPal offers it). We never see or store your card details. You can cancel any time; access continues until the end of the period you paid for.' },
  { q: 'Will Aurora guarantee growth, or keep my accounts safe?', a: 'No tool can promise either. Aurora previews first, starts slowly (10 live actions a day in week 1) and stops for 24 hours after a captcha or security check. But Facebook, Instagram and TikTok restrict automated activity and can limit or suspend an account. Keep your numbers low and read our platform disclaimer.' },
  { q: 'Can I choose exactly what Aurora does?', a: 'Yes. A preview lists every post, video or person it found. Untick the lines you do not want, change a comment, and approve the rest. You can also keep a “never touch” list of friends, customers and competitors that every task leaves alone.' },
  { q: 'What is the difference between the Reply helper and Aurora Reply?', a: 'The Reply helper is part of every studio. It lists new comments on your own posts and suggests short answers from simple rules and your saved answers, without AI. Aurora Reply is a separate extension that writes drafts in your own voice with AI. Neither one sends an answer for you.' },
  { q: 'Does Aurora need my social passwords?', a: 'No. It runs inside your own browser, in the tab where you are already signed in. It never asks for or stores your social-network passwords, and your tasks and history stay in your browser.' },
  { q: 'What leaves my browser?', a: 'Studios: only a licence check (your licence key and a random install id) goes to our server. Your tasks, targets and history stay in your browser. Aurora Reply: the comment you choose to draft a reply for, the post caption and your voice settings go to our server and an AI service to write the drafts; your history stays in your browser. Aurora Extract: nothing is sent anywhere. See the privacy policy for the details.' },
  { q: 'Which browsers are supported?', a: 'Google Chrome and Chromium browsers (Edge, Brave) on desktop. Install from the Chrome Web Store where available, or use the private download in about a minute.' },
  { q: 'Which language should my Facebook, Instagram or TikTok be in?', a: 'Use the site in English: Aurora finds buttons by their names. Spanish is new, so preview first and read the results. Sharing and posting to groups with the Facebook Studio still need English. Your own posts and comments can be in any language.' },
  { q: 'Is there a free extension?', a: 'Yes — Aurora Extract is a free 3-in-1 extension that collects public data from Facebook, Instagram and TikTok (profiles, groups, Marketplace, posts, comments, followers and more) and downloads photos and videos. No account needed. See the Free extractor page.' },
  { q: 'Where do I report a bug or ask for a feature?', a: 'Join our Telegram channel “Aurora Studios Report” — it covers every Aurora extension and this website — or email support@getaurorastudios.com. Use the Copy debug report button inside the extension and paste it there.' },
  { q: 'Can I use it on more than one computer?', a: 'Yes. Each studio works on up to 3 browsers with one license, so you can use it on your laptop and desktop.' },
];

export function Faq({ items = FAQ }: { items?: { q: string; a: string }[] }) {
  return <div className="faq">{items.map(i => <details key={i.q}><summary>{i.q}</summary><p>{i.a}</p></details>)}</div>;
}
