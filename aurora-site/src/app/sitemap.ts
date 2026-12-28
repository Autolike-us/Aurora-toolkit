import type { MetadataRoute } from 'next';
export const dynamic = 'force-static';

import { ES_PAGES } from '@/lib/lang';

const BASE = 'https://getaurorastudios.com';
const PAGES = ['', '/pricing', '/extract', '/reply', '/download', '/support', '/about', '/whats-new', '/openshorts', '/audit-ai', '/products/facebook', '/products/instagram', '/products/tiktok', '/signup', '/login', '/legal/terms', '/legal/privacy', '/legal/refunds', '/legal/disclaimer'];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [...PAGES, ...ES_PAGES.map((p) => '/es' + p.replace(/\/$/, ''))].map((p) => ({ url: `${BASE}${p}${p ? '/' : '/'}`.replace(/\/\/$/, '/'), lastModified: now, changeFrequency: p === '' || p === '/extract' ? 'weekly' : 'monthly', priority: p === '' || p === '/es' ? 1 : p === '/extract' || p === '/pricing' ? 0.9 : 0.6 }));
}
