// Wraps every "## Heading" and what follows it into a <section class="panel">,
// so a case study written as plain MDX becomes a row of side-scrolling panels.
// Write "## Label :: A full heading" to give the chapter a short name.
// Write "## Heading [wide]" or "## Heading [narrow]" to change a panel's width.
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const textOf = (n) => (n.type === 'text' ? n.value : (n.children || []).map(textOf).join(''));

export default function rehypePanels() {
  return (tree) => {
    const out = [];
    let cur = null;
    const open = (title, size, extra = '') => {
      const body = { type: 'element', tagName: 'div', properties: { className: ['body', 'prose'] }, children: [] };
      cur = {
        type: 'element', tagName: 'section',
        properties: { className: ['panel', size, extra].filter(Boolean), id: 's-' + slug(title || 'overview'), dataLabel: title || 'Overview' },
        children: [
          { type: 'element', tagName: 'p', properties: { className: ['lbl'], ariaHidden: 'true' }, children: [{ type: 'text', value: title || 'Overview' }] },
          body,
        ],
      };
      cur.body = body;
      out.push(cur);
    };
    for (const node of tree.children) {
      if (node.type === 'element' && node.tagName === 'h2') {
        let t = textOf(node).trim();
        let size = '';
        const m = t.match(/\s*\[(xwide|wide|narrow)\]\s*$/);
        if (m) {
          size = m[1] === 'xwide' ? 'w-xl' : m[1] === 'wide' ? 'w-l' : 'w-s';
          t = t.replace(m[0], '');
          const last = node.children[node.children.length - 1];
          if (last && last.type === 'text') last.value = last.value.replace(/\s*\[(xwide|wide|narrow)\]\s*$/, '');
        }
        // "## Label :: Heading" puts a short name on the chapter nav and a full sentence in the panel.
        let label = t;
        const k = t.indexOf('::');
        if (k > -1) {
          label = t.slice(0, k).trim();
          const strip = (n) => {
            if (n.type === 'text') {
              const i = n.value.indexOf('::');
              if (i > -1) { n.value = n.value.slice(i + 2).replace(/^\s+/, ''); return true; }
              n.value = '';
              return false;
            }
            for (const c of n.children || []) if (strip(c)) return true;
            return false;
          };
          strip(node);
        }
        open(label, size, /learned/i.test(label) ? 'learned-panel' : '');
        if (/learned/i.test(label)) cur.children[0].children[0].value = 'Behind the scenes';
        cur.body.children.push(node);
        continue;
      }
      if (!cur) {
        if (node.type === 'text' && !node.value.trim()) continue;
        open('Overview', '');
      }
      cur.body.children.push(node);
    }
    out.forEach((s) => delete s.body);
    tree.children = out;
  };
}
