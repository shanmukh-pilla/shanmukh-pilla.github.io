import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One MDX file in src/content/work = one project.
// kind "case-study" gets the full page and a large card on the home page.
// kind "more" gets a page too, but a smaller card in "More work".
const work = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    outcome: z.string(),            // the headline: what the project achieved or asked
    summary: z.string(),            // one or two sentences for cards and the page intro
    cover: z.string(),              // path under /public, e.g. /images/louder/louder-1.webp
    coverAlt: z.string(),
    color: z.string().default('#2f5bff'),   // the project's colour field
    dark: z.boolean().default(true),        // true = white text on the colour
    frame: z.enum(['none', 'inset', 'browser']).default('none'), // how the cover sits on the colour
    ready: z.boolean().default(true),
    card: z.string().optional(),
    eyebrow: z.string().optional(),         // small line above the title on the home card
    thumb: z.string().optional(),           // cut-out image for the home card (no background)
    badge: z.string().optional(),           // small label on the home thumbnail, may use **bold**            // short line for the home card, may use **bold**
    shots: z.array(z.string()).default([]), // phone screens shown on the home card
    span: z.enum(['w2', 'w3', 'w4', 'w6']).default('w3'), // card width on the home grid       // false = card on the home page, no page yet
    kind: z.enum(['case-study', 'more']).default('case-study'),
    order: z.number().default(99),  // lower comes first
    context: z.string().optional(), // e.g. "Master's course, University of Oldenburg"
    role: z.array(z.string()).default([]),
    team: z.string().optional(),
    platform: z.string().optional(),
    tools: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    status: z.string().optional(),  // e.g. "Ongoing"
    year: z.string().optional(),    // not shown unless showYear is true
    showYear: z.boolean().default(false),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    draft: z.boolean().default(false),
    palette: z.array(z.string()).default([]), // colours for the diagrams, in order
  }),
});

export const collections = { work };
