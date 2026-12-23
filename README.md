# Shanmukh Pilla · Portfolio

A static portfolio site built with [Astro](https://astro.build) and MDX. Plain CSS, no UI kit.

## Run it on your Mac

1. Open Terminal and go to the folder:
   `cd ~/GitHub/shanmukh-portfolio`
2. The first time only, install the packages:
   `npm install`
3. Start the site:
   `npm run dev`
4. Open http://localhost:4321 in your browser. Edits show up as soon as you save a file.
5. Stop it with Ctrl + C.

`npm run build` makes the final site in `dist/`. `npm run preview` shows that build.

## Where things are

| What | Where |
|---|---|
| Colours, fonts, spacing (swap the look here) | `src/styles/tokens.css` |
| All other styles | `src/styles/global.css` |
| Your name, intro, links, testimonials, experience, education, UI shots | `src/data/site.ts` |
| Case studies and projects (one file each) | `src/content/work/*.mdx` |
| Images | `public/images/<project>/` |
| Home, About, CV pages | `src/pages/` |
| Case-study page layout | `src/layouts/CaseStudy.astro` |
| Building blocks for case studies | `src/components/` |
| Notion text as imported (reference only, not shown on the site) | `notion-export/` |

## Add a case study

1. Put the images in `public/images/<your-project>/` (WebP or JPG, about 1800 px wide).
2. Copy `src/content/work/recipe-following-interfaces.mdx` to `src/content/work/<your-project>.mdx`.
   The file name becomes the address: `/work/<your-project>/`.
3. Edit the block at the top (between the `---` lines):
   - `title`, `outcome` (the big headline), `summary` (one or two sentences)
   - `cover` and `coverAlt` (describe the picture for screen readers)
   - `kind: case-study` for a big card on the home page, or `kind: more` for a small card under "More work"
   - `order` (lower comes first), `role`, `team`, `context`, `platform`, `tools`, `tags`, `links`
   - `status: Ongoing` if it is not finished. Dates are hidden unless you set `year` and `showYear: true`.
   - `draft: true` hides it from the site.
4. Write the story below it. Every `## Heading` becomes a numbered section and appears in the side index.

Building blocks you can use in the text (no import needed):

```mdx
<Figure src="/images/x/1.webp" alt="What the picture shows" caption="Why it matters" n="1" framed />
<Gallery cols={2} items={[{ src: '...', alt: '...', caption: '...' }]} />
<Stats items={[{ v: '85.0', l: 'SUS score' }]} />
<Cards cols={3} items={[{ k: 'R1', title: 'Increase visibility', body: '...' }]} />
<Steps items={[{ k: '2 min', title: 'Briefing', body: '...' }]} />
<Trio need="..." question="How might we ...?" decision="..." />
<BarsRow>
  <Bars title="SUS" note="Higher is better" max={100} better="higher" items={[{ label: 'A', value: 85 }]} />
</BarsRow>
<Todo>Something still missing. Delete this line once it is filled in.</Todo>
```

Before sending the link to anyone, search the project for `<Todo>` and `TODO` and fill each one in or delete it.

## Re-import from Notion

`npm run import:notion` downloads the public Notion pages again into `notion-export/` and their images into `public/images/`. It never overwrites images that already exist. `npm run import:notion -- --no-images` fetches text only; add a page name (for example `louder`) to fetch just that page.

## Publish on GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.

1. Create a public GitHub repository named `shanmukh-pilla.github.io` (then the site lives at https://shanmukh-pilla.github.io with no extra path).
2. In the repository: Settings → Pages → Source: **GitHub Actions**.
3. Push this folder to it. The site goes live a minute or two later.

If you use a different repository name, set `base: '/<repo-name>'` in `astro.config.mjs` and change `site` to match.

## Case-study layout (redesign)

Each `## ` heading in a case study becomes one side-scrolling panel, and its name appears in the chapter bar at the bottom.

- `## Results :: Showing more **made the task feel easier.**` — the part before `::` is the short chapter name; the rest is the panel heading. Bold words show dark, the rest light.
- Add ` [wide]` or ` [narrow]` at the end of a heading to change the panel width.
- New components: `Phones` (screens in phone frames), `Flow` (study procedure), `TaskBar` (proportional timeline), `RQ` (research questions), `Embed` (live prototype).
- Home-card fields in the frontmatter: `card` (one line, may use **bold**), `shots` (phone screens for the card), `span: w6` for a full-width card.
