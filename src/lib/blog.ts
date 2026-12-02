import posts from '../data/blog.json';
import { formatPL, type ISODate } from './trading';

/** Blog posts: one long-tail informational intent each. Keywords are also read by the audit scripts. */
export interface Post {
  slug: string;
  title: string;
  h1: string;
  description: string;
  keyword: string;
  published: ISODate;
  modified: ISODate;
  excerpt: string;
}

export const POSTS: Post[] = [...(posts as Post[])].sort((a, b) => b.published.localeCompare(a.published));
export const postUrl = (slug: string) => `/blog/${slug}`;
export const postBySlug = (slug: string) => {
  const p = POSTS.find((x) => x.slug === slug);
  if (!p) throw new Error(`Unknown post: ${slug}`);
  return p;
};
/** "2 grudnia 2026" */
export const postDate = (d: ISODate) => formatPL(d);
