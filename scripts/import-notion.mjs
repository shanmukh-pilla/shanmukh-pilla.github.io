// Re-runnable import of the public Notion pages.
// Writes raw text to notion-export/<slug>.md and images to public/images/<slug>/.
// Usage: npm run import:notion            (text + images)
//        npm run import:notion -- --no-images
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const BASE = 'https://shanmukh-pilla.notion.site';
const SPACE = 'dbb4d4f9-5dc5-414c-9862-b5fd0a28ca34';
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const withImages = !process.argv.includes('--no-images');

const PAGES = {
  home: '51a9d165-ed95-838d-a47e-01f795749b5c',
  'recipe-following-interfaces': '37e9d165-ed95-80c7-b401-fd6113056c0f',
  louder: '37e9d165-ed95-805d-a531-fa60a80897a7',
  vista: '3329d165-ed95-806b-ace0-d302ecbead8c',
  'set4npl-nepal': '3329d165-ed95-80b5-83c6-eeb5fa96af2f',
  'xai-assistant': '37e9d165-ed95-8094-87c6-c490615ec04f',
  'ai-solution-architect': '3809d165-ed95-8005-9efe-e565381860c9',
  'har-dashboard': '3809d165-ed95-80de-a1a7-eea9e4da3209',
  'food-nutrition-explorer': '3809d165-ed95-80b6-b375-ff3b4a9e622b',
  'graphic-designs': '3339d165-ed95-80e7-bbcb-d7a87da42989',
  'video-editing': '3339d165-ed95-806c-803e-f729ad0178b4',
  'short-films': '3339d165-ed95-80e8-9fa8-f113a16003da',
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function post(endpoint, body, tries = 5) {
  for (let i = 0; i < tries; i++) {
    const res = await fetch(`${BASE}/api/v3/${endpoint}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'user-agent': UA },
      body: JSON.stringify(body),
    });
    if (res.status === 429) { await sleep(2000 * (i + 1)); continue; }
    if (!res.ok) throw new Error(`${endpoint} ${res.status}`);
    return res.json();
  }
  throw new Error(`${endpoint} rate-limited`);
}

async function loadPage(pageId) {
  const blocks = {};
  let cursor = { stack: [] };
  for (let chunk = 0; chunk < 50; chunk++) {
    const data = await post('loadPageChunk', { pageId, limit: 100, cursor, chunkNumber: chunk, verticalColumns: false });
    Object.assign(blocks, data.recordMap?.block || {});
    cursor = data.cursor;
    if (!cursor?.stack?.length) break;
    await sleep(500);
  }
  return blocks;
}

// Some children are not returned in the first load; fetch missing ones.
async function fillMissing(blocks) {
  for (let round = 0; round < 5; round++) {
    const missing = new Set();
    for (const b of Object.values(blocks)) {
      for (const c of b.value?.value?.content || b.value?.content || []) if (!blocks[c]) missing.add(c);
    }
    if (!missing.size) return;
    const ids = [...missing];
    for (let i = 0; i < ids.length; i += 100) {
      let data;
      try {
        data = await post('getRecordValues', { requests: ids.slice(i, i + 100).map((id) => ({ table: 'block', id })) });
        (data.results || []).forEach((r, k) => { if (r?.value) blocks[ids[i + k]] = { value: r.value }; });
      } catch (e) {
        console.warn(`  ! could not load ${ids.length} nested blocks (${e.message})`);
        return;
      }
      await sleep(500);
    }
  }
}

const val = (b) => b?.value?.value || b?.value;
const text = (prop) => (prop || []).map((seg) => {
  let t = seg[0];
  const fmt = seg[1] || [];
  const link = fmt.find((f) => f[0] === 'a');
  if (fmt.some((f) => f[0] === 'b')) t = `**${t}**`;
  if (link) t = `[${t}](${link[1]})`;
  return t;
}).join('');

function render(blocks, id, depth, out, images, slug, isRoot = false) {
  const b = val(blocks[id]);
  if (!b || b.alive === false) return;
  const t = text(b.properties?.title);
  const ind = '  '.repeat(Math.max(0, depth));
  switch (b.type) {
    case 'page': if (isRoot) out.push(`# ${t}\n`); else { out.push(`${ind}[subpage: ${t}] (${b.id})`); return; } break;
    case 'header': out.push(`\n## ${t}`); break;
    case 'sub_header': out.push(`\n### ${t}`); break;
    case 'sub_sub_header': out.push(`\n#### ${t}`); break;
    case 'bulleted_list': out.push(`${ind}- ${t}`); break;
    case 'numbered_list': out.push(`${ind}1. ${t}`); break;
    case 'to_do': out.push(`${ind}- [ ] ${t}`); break;
    case 'quote': out.push(`> ${t}`); break;
    case 'callout': out.push(`> [callout] ${t}`); break;
    case 'toggle': out.push(`${ind}▸ ${t}`); break;
    case 'divider': out.push('---'); break;
    case 'code': out.push('```\n' + t + '\n```'); break;
    case 'image': {
      const src = b.properties?.source?.[0]?.[0] || b.format?.display_source;
      const name = `${slug}-${images.length + 1}`;
      images.push({ src, id: b.id, name });
      const cap = text(b.properties?.caption);
      out.push(`![${cap}](/images/${slug}/${name}.webp)`);
      break;
    }
    case 'video': case 'embed': case 'bookmark': case 'figma':
      out.push(`[${b.type}: ${b.properties?.source?.[0]?.[0] || b.format?.display_source || ''}]`); break;
    case 'column_list': case 'column': break;
    case 'table': break;
    case 'table_row': {
      const parent = val(blocks[b.parent_id]);
      const order = parent?.format?.table_block_column_order || Object.keys(b.properties || {});
      out.push('| ' + order.map((k) => text(b.properties?.[k]).replace(/\n/g, ' ')).join(' | ') + ' |');
      break;
    }
    case 'collection_view': case 'collection_view_page':
      out.push(`{{collection:${b.collection_id}:${(b.view_ids || [])[0] || ''}}}`); break;
    default: if (t) out.push(`${ind}${t}`);
  }
  for (const c of b.content || []) {
    const child = val(blocks[c]);
    const nested = ['bulleted_list', 'numbered_list', 'toggle', 'to_do'].includes(b.type);
    render(blocks, c, nested ? depth + 1 : depth, out, images, slug);
    if (child && !['bulleted_list', 'numbered_list', 'to_do', 'table_row'].includes(child.type)) out.push('');
  }
}

async function downloadImage(img, slug) {
  if (!img.src) return;
  const dir = path.join(ROOT, 'public/images', slug);
  await fs.mkdir(dir, { recursive: true });
  const file = path.join(dir, `${img.name}.webp`);
  try { await fs.access(file); return; } catch {}
  const url = img.src.startsWith('http') && !img.src.includes('amazonaws') && !img.src.includes('notion')
    ? img.src
    : `${BASE}/image/${encodeURIComponent(img.src)}?table=block&id=${img.id}&spaceId=${SPACE}&width=2000`;
  for (let i = 0; i < 4; i++) {
    const res = await fetch(url, { headers: { 'user-agent': UA } });
    if (res.status === 429) { await sleep(3000 * (i + 1)); continue; }
    if (!res.ok) { console.warn(`  ! image ${img.name}: ${res.status}`); return; }
    const buf = Buffer.from(await res.arrayBuffer());
    try {
      await sharp(buf, { animated: true }).resize({ width: 1800, withoutEnlargement: true }).webp({ quality: 80 }).toFile(file);
    } catch (e) { console.warn(`  ! convert ${img.name}: ${e.message}`); }
    return;
  }
}

async function renderCollection(collectionId, viewId, slug, images) {
  const data = await post('queryCollection', {
    collection: { id: collectionId, spaceId: SPACE },
    collectionView: { id: viewId, spaceId: SPACE },
    loader: { type: 'reducer', reducers: { collection_group_results: { type: 'results', limit: 100 } }, searchQuery: '', userTimeZone: 'Europe/Berlin' },
  });
  const rm = data.recordMap || {};
  const coll = val(rm.collection?.[collectionId]);
  const schema = coll?.schema || {};
  const ids = data.result?.reducerResults?.collection_group_results?.blockIds || [];
  const lines = [`\n### [database] ${text(coll?.name)}`];
  for (const id of ids) {
    const row = val(rm.block?.[id]);
    if (!row) continue;
    const parts = [];
    for (const [k, def] of Object.entries(schema)) {
      const v = row.properties?.[k];
      if (!v) continue;
      if (def.type === 'file') {
        for (const seg of v) {
          const src = seg[1]?.find((f) => f[0] === 'a')?.[1] || seg[0];
          const name = `${slug}-${images.length + 1}`;
          images.push({ src, id: row.id, name });
          parts.push(`${def.name}: /images/${slug}/${name}.webp`);
        }
      } else parts.push(`${def.name}: ${text(v)}`);
    }
    const cover = row.format?.page_cover;
    if (cover) { const name = `${slug}-${images.length + 1}`; images.push({ src: cover, id: row.id, name }); parts.push(`cover: /images/${slug}/${name}.webp`); }
    lines.push(`- (${row.id}) ` + parts.join(' ; '));
  }
  return lines.join('\n');
}

await fs.mkdir(path.join(ROOT, 'notion-export'), { recursive: true });
const only = process.argv.slice(2).filter((a) => !a.startsWith('--'));
for (const [slug, id] of Object.entries(PAGES)) {
  if (only.length && !only.includes(slug)) continue;
  console.log(`→ ${slug}`);
  const blocks = await loadPage(id);
  await fillMissing(blocks);
  const out = []; const images = [];
  render(blocks, id, 0, out, images, slug, true);
  let md = out.join('\n');
  for (const m of [...md.matchAll(/\{\{collection:([^:]+):([^}]*)\}\}/g)]) {
    let rendered;
    try { rendered = await renderCollection(m[1], m[2], slug, images); } catch (e) { rendered = `[database ${m[1]} failed: ${e.message}]`; }
    md = md.replace(m[0], rendered);
    await sleep(500);
  }
  await fs.writeFile(path.join(ROOT, 'notion-export', `${slug}.md`), md.replace(/\n{3,}/g, '\n\n'));
  console.log(`  ${Object.keys(blocks).length} blocks, ${images.length} images`);
  if (withImages) for (const img of images) { await downloadImage(img, slug); await sleep(1000); }
}
console.log('done');
