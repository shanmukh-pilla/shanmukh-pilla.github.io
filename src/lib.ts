import { getCollection } from 'astro:content';
import sharp from 'sharp';
import path from 'node:path';

export async function getWork() {
  const all = (await getCollection('work', (e) => !e.data.draft)).sort((a, b) => a.data.order - b.data.order);
  const pages = all.filter((e) => e.data.ready);
  return {
    all,
    pages,
    caseStudies: all.filter((e) => e.data.kind === 'case-study'),
    more: all.filter((e) => e.data.kind === 'more'),
  };
}

// Text colour that sits on a project colour.
export const inkOn = (dark: boolean) => (dark ? '#ffffff' : '#16142b');

// Read an image's size at build time so the browser can reserve space (no layout jump).
const sizes = new Map<string, { width?: number; height?: number }>();
export async function imgSize(src: string) {
  if (!src.startsWith('/')) return {};
  if (!sizes.has(src)) {
    try {
      const m = await sharp(path.join(process.cwd(), 'public', src)).metadata();
      sizes.set(src, { width: m.width, height: m.height });
    } catch { sizes.set(src, {}); }
  }
  return sizes.get(src)!;
}
