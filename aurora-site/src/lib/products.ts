export type ProductId = 'facebook' | 'instagram' | 'tiktok';

export interface Point { title: string; text: string }

export interface Product {
  id: ProductId;
  slug: ProductId;
  name: string;
  short: string;
  tagline: string;
  accent: string;
  accent2: string;
  /** One sentence for search engines. */
  description: string;
  actions: Point[];
  extras: Point[];
  highlights: string[];
  priceLine: string;
  /** Name of the report page inside the studio. */
  best: string;
  site: string;
  /** file name of the private release zip in the `releases` storage bucket */
  zip: string;
  /** The live Chrome Web Store listing (NEXT_PUBLIC_CWS_<PLATFORM> can override it). */
  store: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'facebook', slug: 'facebook', name: 'Aurora for Facebook', short: 'Facebook', accent: '#1877f2', accent2: '#2bb673',
    tagline: 'React, comment, share and post to your groups — and find the people who are asking for what you sell.',
    description: 'Aurora for Facebook reacts, comments, shares and posts to your groups with a preview first, suggests answers to your comments and shows which of your group posts went through. 3-day free trial.',
    actions: [
      { title: 'React and comment', text: 'All 7 reactions and your own comments, on pages, profiles, groups, hashtags or your home feed.' },
      { title: 'Follow, unfollow, friend, join', text: 'Work through your own list of pages, people and groups.' },
      { title: 'Post to your groups', text: 'Write one post and choose the groups. Use the same text, or a different one for each group. Aurora can read each group’s rules first.' },
      { title: 'Share reels and posts', text: 'Share what you already published to your feed or to your groups.' },
    ],
    extras: [
      { title: 'Group results', text: 'See which of your group posts are published, waiting, declined or removed, and which groups are not worth your time.' },
      { title: 'Customer finder', text: 'Finds people in your own groups who ask for something you offer. You answer them yourself.' },
      { title: 'Lead list', text: 'People who wrote “price”, “info” or your own words under your posts, ready for a spreadsheet.' },
      { title: 'Group notes', text: 'Note where selling is allowed and on which days. Aurora warns you before you post on the wrong one.' },
    ],
    highlights: ['Post to your groups and see what was published', 'Reply helper, lead list and customer finder', 'Approve every action before it happens'],
    priceLine: 'Reactions, comments, groups, replies and leads', best: 'My best posts',
    site: 'facebook.com', zip: 'aurora-facebook-latest.zip',
    store: process.env.NEXT_PUBLIC_CWS_FACEBOOK || 'https://chromewebstore.google.com/detail/mhgdggccedfkkjchioggkiofobpginhb',
  },
  {
    id: 'instagram', slug: 'instagram', name: 'Aurora for Instagram', short: 'Instagram', accent: '#d62976', accent2: '#ef8430',
    tagline: 'Like, comment and follow the right people — and see who never followed you back.',
    description: 'Aurora for Instagram likes, comments and follows with a preview first, filters accounts, suggests answers to your comments and shows who does not follow you back. 3-day free trial.',
    actions: [
      { title: 'Like and comment', text: 'On profiles, hashtags, locations, your home feed or links you paste.' },
      { title: 'Follow, or follow + like', text: 'Choose people from followers, following, commenters or likers.' },
      { title: 'Commenters by word', text: 'Only people who wrote certain words, like “price”. The preview shows what each one wrote.' },
      { title: 'Unfollow', text: 'Work through your own list, or the names the Unfollow helper found.' },
    ],
    extras: [
      { title: 'Unfollow helper', text: 'Reads your followers and following lists and shows who does not follow you back. You tick the names.' },
      { title: 'Account filters', text: 'Skip private accounts, accounts without a photo or posts, and accounts that are too big.' },
      { title: 'Old posts stay alone', text: 'Skip posts older than the number of days you choose.' },
    ],
    highlights: ['See who does not follow you back', 'Skip private, empty or very large accounts', 'Reply helper and best-posts report'],
    priceLine: 'Likes, comments, follows, filters and replies', best: 'My best posts',
    site: 'instagram.com', zip: 'aurora-instagram-latest.zip',
    store: process.env.NEXT_PUBLIC_CWS_INSTAGRAM || 'https://chromewebstore.google.com/detail/mddjfdbegbpfijcacnijkjcelbjpfkpm',
  },
  {
    id: 'tiktok', slug: 'tiktok', name: 'Aurora for TikTok', short: 'TikTok', accent: '#fe2c55', accent2: '#25f4ee',
    tagline: 'Like, comment and follow with a steady rhythm — and learn which of your videos really work.',
    description: 'Aurora for TikTok likes, comments and follows with a preview first, filters accounts, suggests answers to your comments and ranks your videos by likes per 100 views. 3-day free trial.',
    actions: [
      { title: 'Like and comment', text: 'On creators, hashtags, the Explore feed or links you paste.' },
      { title: 'Follow, or follow + like', text: 'Choose people from followers, following or the comments of a video.' },
      { title: 'Commenters by word', text: 'Only people who wrote certain words, like “price”. The preview shows what each one wrote.' },
      { title: 'Unfollow', text: 'Work through your own list of accounts.' },
    ],
    extras: [
      { title: 'My best videos', text: 'Your videos by views, likes or likes per 100 views, so you know what to make more of.' },
      { title: 'Account filters', text: 'Skip private accounts, accounts without a photo or videos, and accounts that are too big.' },
      { title: 'Old videos stay alone', text: 'Skip videos older than the number of days you choose.' },
    ],
    highlights: ['Your videos ranked by likes per 100 views', 'Skip private, empty or very large accounts', 'Reply helper for comments on your videos'],
    priceLine: 'Likes, comments, follows, filters and replies', best: 'My best videos',
    site: 'tiktok.com', zip: 'aurora-tiktok-latest.zip',
    store: process.env.NEXT_PUBLIC_CWS_TIKTOK || 'https://chromewebstore.google.com/detail/ofdfmbjiakddebphjcegggnebhaadbho',
  },
];

export const PRODUCT_IDS = PRODUCTS.map(p => p.id);
export const getProduct = (id: string) => PRODUCTS.find(p => p.id === id);

export const COMMON_FEATURES = [
  { icon: '👁', title: 'Preview first', text: 'Every task starts in Preview: Aurora shows what it would do and sends nothing.' },
  { icon: '☑️', title: 'You approve the list', text: 'Untick what you do not want, change a comment if you like, and only the ticked lines are done.' },
  { icon: '🐢', title: 'Slow start', text: 'At most 10 live actions a day in the first week, then 15, 20 and 25, with random waits in between.' },
  { icon: '🛑', title: 'Full stop on a warning', text: 'A captcha or a security check ends the task and keeps live tasks off for 24 hours. No tool can remove platform risk.' },
  { icon: '🛡', title: 'Never touch list', text: 'Friends, customers and competitors that every task leaves alone.' },
  { icon: '💬', title: 'Reply helper', text: 'Finds new comments on your own posts and suggests an answer in English or Spanish. You send it yourself.' },
  { icon: '📈', title: 'Best posts report', text: 'Your own posts ranked by what people did with them, with a spreadsheet to download.' },
  { icon: '🧾', title: 'What Aurora really did', text: 'Every real action with its date, person and result, ready to download.' },
  { icon: '🔒', title: 'Your data stays yours', text: 'Tasks, lists and history stay in your browser. Aurora never asks for your social passwords.' },
  { icon: '✏️', title: 'A different comment each time', text: 'Write several comments. The preview shows which one goes where.' },
  { icon: '💾', title: 'Saved setups', text: 'Save a task you like and load it again in one click.' },
  { icon: '🩺', title: 'Check the site', text: 'One button shows which parts of Facebook, Instagram or TikTok Aurora still recognizes. It presses nothing.' },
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
    { id: 'facebook' as const, items: ['Pages & profiles with category, bio, followers and public email, phone and website', 'Group members and group info', 'Group, page and profile posts with photos and videos', 'Comments and replies with author and link, people who reacted', 'Friends, followers and following lists', 'Marketplace listings, prices, sellers and photos'] },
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
