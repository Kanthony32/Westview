import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';

const contentDirectory = path.join(process.cwd(), 'content');

export interface ContentItem {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  heroImage: string;
  ctaLabel: string;
  ctaLink: string;
  content: string;
  [key: string]: unknown;
}

export function getContentItems(folder: string): ContentItem[] {
  const dir = path.join(contentDirectory, folder);
  if (!fs.existsSync(dir)) return [];
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md'));
  return files
    .map((filename) => {
      const filePath = path.join(dir, filename);
      const fileContents = fs.readFileSync(filePath, 'utf8');
      const { data, content } = matter(fileContents);
      return {
        slug: data.slug || filename.replace(/\.md$/, ''),
        title: data.title || '',
        summary: data.summary || '',
        tags: data.tags || [],
        heroImage: data.heroImage || '',
        ctaLabel: data.ctaLabel || '',
        ctaLink: data.ctaLink || '',
        content,
        ...data,
      } as ContentItem;
    })
    .sort((a, b) => {
      const dateA = a.publishedDate ? new Date(a.publishedDate as string).getTime() : 0;
      const dateB = b.publishedDate ? new Date(b.publishedDate as string).getTime() : 0;
      return dateB - dateA;
    });
}

export function getContentItem(folder: string, slug: string): ContentItem | null {
  const items = getContentItems(folder);
  return items.find((item) => item.slug === slug) || null;
}

export async function renderMarkdown(content: string): Promise<string> {
  const result = await remark().use(html).process(content);
  return result.toString();
}
