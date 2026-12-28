export type ProductId = 'facebook' | 'instagram' | 'tiktok';

export interface Product {
  id: ProductId;
  slug: ProductId;
  name: string;
  short: string;
  tagline: string;
  /** One or two sentences under the headline of the studio's own page. */
  intro: string;
  /** What this studio offers besides its actions. */
  tools: { icon: string; title: string; text: string }[];
  accent: string;
  accent2: string;
  actions: string[];
  highlights: string[];
  site: string;
  /** file name of the private release zip in the `releases` storage bucket */
  zip: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'facebook', slug: 'facebook', name: 'Aurora for Facebook', short: 'Facebook', accent: '#1877f2', accent2: '#2bb673',
    tagline: 'Look after your posts, groups and customers on Facebook.',
    intro: 'React, comment, share and follow at a calm pace. See which group posts were published, who asked for a price and which posts work best. You approve the list before anything is sent.',
    actions: ['React (all 7 reactions)', 'Comment', 'Share', 'Follow', 'Unfollow', 'Send friend requests', 'Join groups', 'Prepare posts for your groups'],
    highlights: ['Works through pages, profiles, groups, hashtags and your home feed', 'Reads each group’s rules before you post there', 'Finds people in your groups who ask for what you offer'],
    tools: [
      { icon: '👥', title: 'Group notes and rules', text: 'Note which groups allow selling, and on which days. Aurora reads the group rules first and leaves out groups that ban promotion.' },
      { icon: '📬', title: 'Group results', text: 'See which of your group posts are published, waiting, declined or removed.' },
      { icon: '🔎', title: 'Customer finder', text: 'Looks in your own groups for words such as “looking for”, “busco” or “recommend”, and lists who asked.' },
      { icon: '💬', title: 'Reply helper', text: 'Lists new comments on your own profile or Page with a suggested answer. You check it, paste it and send it.' },
      { icon: '🏷️', title: 'Lead list', text: 'People who wrote “price”, “info” or your own words, in a list you can download.' },
      { icon: '📈', title: 'My best posts', text: 'Your 30 newest posts sorted by reactions, comments and shares, with a CSV download.' },
    ],
    site: 'facebook.com', zip: 'aurora-facebook-latest.zip',
  },
  {
    id: 'instagram', slug: 'instagram', name: 'Aurora for Instagram', short: 'Instagram', accent: '#d62976', accent2: '#ef8430',
    tagline: 'Like, comment and follow on Instagram, with care.',
    intro: 'Choose who and what: profiles, hashtags, places, or people who used certain words in a comment. Aurora shows you the list first, and you approve it.',
    actions: ['Like', 'Comment', 'Follow', 'Follow + like', 'Unfollow'],
    highlights: ['Sources: profiles, followers, following, hashtags, places, commenters, likers and your home feed', 'Shows who does not follow you back', 'Skips private accounts, big accounts and old posts if you want'],
    tools: [
      { icon: '↔️', title: 'Unfollow helper', text: 'Reads your two lists and shows who does not follow you back. You tick the names.' },
      { icon: '🗣️', title: 'Commenters by words', text: 'Only people who used your words in a comment. The preview shows what each person wrote.' },
      { icon: '🎯', title: 'Account filters', text: 'Skip private accounts, accounts without a photo or posts, and accounts with too many followers.' },
      { icon: '💬', title: 'Reply helper', text: 'Lists new comments on your newest posts with a suggested answer in English or Spanish. You send it yourself.' },
      { icon: '📈', title: 'My posts', text: 'Your newest posts by likes and comments, with a CSV download.' },
      { icon: '📅', title: 'No old posts', text: 'Skip posts older than the number of days you choose. Aurora says how many it left out, and why.' },
    ],
    site: 'instagram.com', zip: 'aurora-instagram-latest.zip',
  },
  {
    id: 'tiktok', slug: 'tiktok', name: 'Aurora for TikTok', short: 'TikTok', accent: '#fe2c55', accent2: '#25f4ee',
    tagline: 'Like, comment and follow on TikTok, at a calm pace.',
    intro: 'Work through creators, hashtags, the Explore page or the people in a comment section, and see which of your own videos do best. Aurora shows you the list first, and you approve it.',
    actions: ['Like', 'Comment', 'Follow', 'Follow + like', 'Unfollow'],
    highlights: ['Sources: profiles, followers, following, hashtags, Explore and video commenters', 'Your videos by views, likes and likes per 100 views', 'Skips private accounts, big accounts and old videos if you want'],
    tools: [
      { icon: '📈', title: 'My videos', text: 'Your videos by views, likes or likes per 100 views, with a CSV download.' },
      { icon: '🗣️', title: 'Commenters by words', text: 'Only people who used your words in a comment. The preview shows what each person wrote.' },
      { icon: '🎯', title: 'Account filters', text: 'Skip private accounts, accounts without a photo or videos, and accounts with too many followers.' },
      { icon: '💬', title: 'Reply helper', text: 'Lists new comments on your newest videos with a suggested answer in English or Spanish. You send it yourself.' },
      { icon: '📅', title: 'No old videos', text: 'Skip videos older than the number of days you choose. Aurora says how many it left out, and why.' },
      { icon: '🔁', title: 'A different comment each time', text: 'Write several comments. The preview shows which comment goes on which video.' },
    ],
    site: 'tiktok.com', zip: 'aurora-tiktok-latest.zip',
  },
];

export const PRODUCT_IDS = PRODUCTS.map(p => p.id);
export const getProduct = (id: string) => PRODUCTS.find(p => p.id === id);

export const COMMON_FEATURES = [
  { icon: '👁', title: 'Preview first', text: 'Every task starts in Preview. Aurora names each post, video or person it found, and sends nothing.' },
  { icon: '✅', title: 'You approve the list', text: 'Untick what you do not want and change a comment if you like. Only the lines you ticked are done.' },
  { icon: '🌱', title: 'Slow start', text: 'On by default: at most 10 live actions a day in week 1, then 15, 20 and 25. After that your own daily limit applies.' },
  { icon: '🛡', title: 'Stops on warnings', text: 'A captcha or security check stops the task, and live tasks stay off for 24 hours. No tool can remove platform risk, so keep your numbers low.' },
  { icon: '🚫', title: 'Never touch list', text: 'Friends, customers and competitors that every task leaves alone.' },
  { icon: '📊', title: 'What Aurora really did', text: 'Every real action with its date, person, text and result, on your computer, with a CSV download.' },
  { icon: '✚', title: 'Check the site', text: 'One button shows which parts of Facebook, Instagram or TikTok Aurora still recognises. It clicks nothing.' },
  { icon: '💾', title: 'Saved setups', text: 'Save a task, load it again in one click, or reset the whole form.' },
  { icon: '🔒', title: 'Your data stays yours', text: 'Everything runs in your own browser and signed-in tab. Aurora never asks for your social passwords. Only the licence check contacts our server.' },
];

/** The free 3-in-1 data extractor. Not part of the paid license; downloaded directly (no account needed). */
export const EXTRACT = {
  name: 'Aurora Extract',
  version: '0.5.11',
  zip: '/downloads/aurora-extract-latest.zip',
  /** The live Chrome Web Store listing. */
  store: 'https://chromewebstore.google.com/detail/aurora-extract-%E2%80%94-facebook/fdccaoajonfafbjjjoaobjohdgcflefb',
  tagline: 'Collect public data from Facebook, Instagram and TikTok — and download the photos and videos — into a clean spreadsheet.',
  platforms: [
    { id: 'facebook' as const, items: ['Pages & profiles with public email, phone and website', 'Group members and group info', 'Group, page and profile posts with photos and videos', 'Comments, people who commented, people who reacted', 'Friends, followers and following lists', 'Marketplace listings, prices, sellers and photos'] },
    { id: 'instagram' as const, items: ['Profiles with business email, phone and website', 'Posts and reels with full-size photos and real video files', 'Followers and following lists', 'Comments, people who commented, people who liked', 'Hashtag pages'] },
    { id: 'tiktok' as const, items: ['Profiles with bio contacts and stats', 'Videos with captions, hashtags, stats and the video file', 'Followers and following lists', 'Comments and people who commented', 'Hashtag and search pages'] },
  ],
  exports: ['CSV', 'Excel (.xlsx)', 'JSON', 'Photos & videos as ZIP'],
  /** Aurora Audit — the profile health check built into Extract. */
  audit: {
    title: 'Aurora Audit',
    tagline: 'A free health check for any profile or page: a 0–100 score and a short list of fixes.',
    checks: [
      { icon: '📝', title: 'Bio & profile', text: 'Is the bio clear, complete and ending with a next step?' },
      { icon: '🔗', title: 'Link & contact', text: 'Can people click through or reach you without a DM?' },
      { icon: '📅', title: 'Posting rhythm', text: 'How recent, how often, and how steady?' },
      { icon: '#️⃣', title: 'Captions & hashtags', text: 'Useful length, a call to action, the right number of hashtags.' },
      { icon: '💬', title: 'Engagement', text: 'Likes and comments compared with your audience, and whether people reply.' },
    ],
  },
};

/** Aurora Reply — AI comment replies in the owner's own voice. */
export const REPLY = {
  name: 'Aurora Reply',
  version: '1.2.9',
  zip: '/downloads/aurora-reply-latest.zip',
  /** The live Chrome Web Store listing (NEXT_PUBLIC_CWS_REPLY can override it). */
  store: process.env.NEXT_PUBLIC_CWS_REPLY || 'https://chromewebstore.google.com/detail/aurora-reply-%E2%80%94-comment-re/aedgckbfhmkifkhmgpiilpjfcbmeeknd',
  tagline: 'Answer your Facebook, Instagram and TikTok comments in your own voice — in seconds. You read, edit and press Send.',
  steps: [
    { n: '01', title: 'Open a post', text: 'A black ✦ Reply button appears in the corner of any post with comments.' },
    { n: '02', title: 'Pick a comment', text: 'Press “Draft a reply” and choose how many options you want — 1, 2 or 3.' },
    { n: '03', title: 'Use it, then send', text: 'The reply lands in that comment’s reply box. Edit it, and press Send yourself.' },
  ],
  features: [
    { icon: '✍️', title: 'Write your posts too', text: 'Describe a post and get captions, hooks and hashtags in your voice. “Ideas from your comments” turns the questions your followers keep asking into posts. You copy it and post it yourself.' },
    { icon: '🎙️', title: 'Sounds like you', text: 'Teach it your voice once with a few of your own replies, your tone and your business facts. It never invents prices or promises.' },
    { icon: '1️⃣', title: 'Choose 1, 2 or 3 options', text: 'Need just one reply? Ask for one and use fewer drafts. Want choice? Get three.' },
    { icon: '▶️', title: 'Reply to unanswered comments', text: 'Work through the comments nobody has answered, one at a time. You approve every reply.' },
    { icon: '⚡', title: 'Quick replies', text: 'Save your answers to common questions — one click, instant and free.' },
    { icon: '🕓', title: 'History of everything', text: 'Search, favourite, copy, reuse and export every draft. Stored on your computer only.' },
    { icon: '🏷️', title: 'Several brands', text: 'Voice profiles for each brand or account. Switch in a click.' },
    { icon: '🌍', title: 'Your language', text: 'Replies in the language of the comment. Comments are found in French, Spanish, German, Portuguese, Japanese and many more.' },
    { icon: '🛡️', title: 'Always your call', text: 'Flags spam and sensitive comments. It never presses Send and never reads private messages.' },
  ],
};
