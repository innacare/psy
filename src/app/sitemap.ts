import type {MetadataRoute} from 'next';
import {PAGE_URL} from 'config/site';

export const dynamic = 'force-static';

const sitemap = (): MetadataRoute.Sitemap => [
  {url: PAGE_URL, lastModified: new Date(), changeFrequency: 'monthly', priority: 1},
  {url: `${PAGE_URL}privacy/`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3},
];

export default sitemap;
