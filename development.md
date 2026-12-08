# development.md — Technical Reference & Project Map

Primary technical reference for any developer or AI agent working on this project.
Read this file before modifying anything; it maps every feature to the exact files
and functions that implement it. Last synced with the code: 2026-12-08.

---

## 1. Project Overview

A personal technology blog and portfolio published at
**https://kareemshiref205.github.io/github-blog/** (repo: `kareemshiref205/github-blog`,
deployed from the `main` branch via GitHub Actions).

**Architecture**: a fully static Astro site. Pages are `.astro` components rendered at
build time; articles are `.mdx` files in a content collection. There is no client-side
framework; the only client scripts are small inline `<script>` blocks (dropdown toggle,
typed tagline, TOC scroll-spy, copy buttons, tag filter, reveal-on-scroll, reading
progress bar).

**Core design principle**: a single **category registry** is the source of truth.
Adding a category there automatically updates the nav dropdown, homepage grid, footer,
category landing page, article routing, and per-category theming. No other file needs
to change (unless a category needs a brand-new content primitive component).

**Stack**: Astro 5 (static output, glob-loader content collections), Tailwind CSS 3
(`@astrojs/tailwind` + typography plugin), MDX, Shiki (build-time highlighting, imported
directly from the `shiki` package inside `CodeBlock.astro`), lucide-astro icons,
self-hosted Google Fonts (Inter + JetBrains Mono via `@import` in `global.css`).

**Dark editorial identity**: near-black base (`#0a0a0f`), off-white ink (`#e4e4e7`),
global accent electric indigo (`#6366f1`). Per-category accents are applied through the
CSS custom property `--category-accent`, never through hardcoded Tailwind color classes.

**Style rules to preserve** (deliberate owner decisions, do not violate):
- No em dashes (`—`) in any user-visible text; use commas or colons.
- Wordmark is the full name "Kareem Shiref", not initials.
- Categories are never listed flat in the nav; they live in the Categories dropdown.
- No third-party branding ("Built with Astro") in the footer.

---

## 2. Directory and File Map

```
/
├── .github/workflows/deploy.yml       # Build + deploy to GitHub Pages on push to main
├── astro.config.mjs                   # site: 'https://kareemshiref205.github.io', base: '/github-blog', integrations: [tailwind(), mdx()]
├── tailwind.config.mjs                # Design tokens: colors (base/surface/raised/line/ink/accent), fonts, prose width (45rem), typography plugin
├── public/
│   └── images/profile.png             # Owner profile photo (referenced by site.ts profileImage)
├── src/
│   ├── components/                    # All reusable UI (see §3 Feature Mapping)
│   │   ├── Nav.astro                  # Sticky top bar, Categories dropdown, mobile menu
│   │   ├── Footer.astro               # 3-column footer (brand+socials / categories / pages)
│   │   ├── HeroIdentityPanel.astro    # Homepage hero: tagline rotation, headline, CTA, profile panel
│   │   ├── CategoryCard.astro         # Homepage category grid card
│   │   ├── ArticleCard.astro          # Article card (full + compact variants)
│   │   ├── CodeBlock.astro            # Shiki code block, copy button, standard/terminal variants, line numbers
│   │   ├── HttpExchange.astro         # HTTP request/response pair panes (MDX primitive)
│   │   ├── SeverityBadge.astro        # Critical/High/Medium/Low badge (MDX primitive)
│   │   ├── Callout.astro              # note/warning/tip callout (MDX primitive)
│   │   ├── Collapsible.astro          # <details> expand/collapse section (MDX primitive)
│   │   ├── TableOfContents.astro      # Desktop sidebar + mobile dropdown TOC with scroll-spy
│   │   ├── ReadingProgressBar.astro   # Fixed thin progress bar under nav (article pages only)
│   │   ├── TagBadge.astro             # Monospace #tag pill
│   │   └── XIcon.astro                # X (Twitter) logo SVG; replaces lucide's old bird icon
│   ├── config/
│   │   ├── site.ts                    # OWNER CONFIG: wordmark, taglineRotation, intro, social, profileImage, email
│   │   └── categories.ts              # CATEGORY REGISTRY (single source of truth) + CategoryTheme type + getCategory()
│   ├── content.config.ts              # `articles` collection: glob loader over src/content/articles, zod schema
│   ├── content/articles/              # FLAT directory of .mdx articles (currently EMPTY; owner adds real articles here)
│   ├── layouts/
│   │   ├── BaseLayout.astro           # Page shell: <head>/meta, skip link, Nav, Footer, --category-accent on <body>
│   │   └── ArticleLayout.astro        # Article shell: header (category link, severity, dates, tags), prose body, TOC aside
│   ├── lib/
│   │   └── base.ts                    # withBase(path): prefixes import.meta.env.BASE_URL — REQUIRED for all internal hrefs
│   ├── pages/
│   │   ├── index.astro                # Homepage: HeroIdentityPanel, category grid, recent-articles strip (hidden when empty)
│   │   ├── about.astro                # "Next Update" placeholder panel + Elsewhere social links
│   │   ├── contact.astro              # mailto contact + disclosure note
│   │   └── [category]/                # GENERIC routes for every registry slug
│   │       ├── index.astro            # Category landing: full-bleed header, tag filter, article grid, empty state
│   │       └── [slug].astro           # Article page: render() + headings → ArticleLayout
│   └── styles/global.css              # Tailwind layers, fonts @import, prose overrides, reveal animation,
│                                      # TOC styles, severity/method CSS variables, line-number CSS
├── dist/                              # Build output (gitignored)
├── development.md                     # THIS FILE
└── specification.md                   # Original project spec (historical reference)
```

---

## 3. Feature Mapping (feature → implementing files)

| Feature | Files / functions |
|---|---|
| **Category registry** | `src/config/categories.ts` — exported `categories` array, `CategoryTheme` interface (slug, name, description, accentColor, icon, codeBlockStyle), `getCategory()` |
| **Articles collection** | `src/content.config.ts` — `defineCollection` + `glob({ base: './src/content/articles' })`; zod schema: title, description, category, tags, date, updated, severity (Critical\|High\|Medium\|Low), draft |
| **Nav + Categories dropdown** | `src/components/Nav.astro` — reads `categories` + article counts via `getCollection`; dropdown open/close in the `<script>` block: `setOpen()`, button click handler, outside-click and Escape handlers; mobile menu via `#nav-toggle` button. **Note:** visibility is controlled by `data-open="true|false"` with Tailwind `data-[open=true]:` variants — the plain `data-[open]:` variant is a bug (matches attribute presence, so the dropdown never closes) |
| **Homepage** | `src/pages/index.astro` — hero (`HeroIdentityPanel`), category grid (`CategoryCard` × `categories`), recent-articles strip (whole `<section>` wrapped in `{recent.length > 0 && ...}`), reveal-on-scroll IntersectionObserver script |
| **Hero / tagline** | `src/components/HeroIdentityPanel.astro` — h1: "Computing & Engineering" + accent line "Solutions, Insights & Innovation."; CTA "Explore the Latest" (`ctaHref` defaults to `withBase('/writeups/')`); typed rotation script driven by `taglineRotation` serialized into `<script type="application/json" id="tagline-data">`; profile panel: uses `profileImageSrc` (site.ts `profileImage` run through `withBase`) or gradient-mesh placeholder when null |
| **Per-category theming** | `BaseLayout.astro` sets `style={`--category-accent: ${accent}`}` on `<body>`; `[category]/index.astro` sets it on section wrappers; `CategoryCard.astro` sets it per card. Consumed via `color-mix()`/inline styles in `CategoryCard`, `ArticleCard`, `SeverityBadge`, `Callout`, TOC active styles in `global.css` |
| **Category landing page** | `src/pages/[category]/index.astro` — `getStaticPaths()` maps every registry entry; `Icon` registry object maps `category.icon` names → lucide components; tag filter script toggles `.article-item` visibility by `data-tags` |
| **Article rendering** | `src/pages/[category]/[slug].astro` — `getStaticPaths()` over non-draft articles whose `category` resolves via `getCategory()`; `render(article)` provides `Content` + `headings`; `tocHeadings` filters depth 2–3; passes `ArticleLayout` |
| **Article layout** | `src/layouts/ArticleLayout.astro` — header (category pill, h1, description, `SeverityBadge`, published/updated `<time>`, tags), prose `<slot />`, sticky TOC aside |
| **TOC scroll-spy** | `src/components/TableOfContents.astro` — `IntersectionObserver` sets `data-active` on `[data-toc-link]` elements |
| **Code blocks** | `src/components/CodeBlock.astro` — `await codeToHtml(code, { lang, theme: 'one-dark-pro' })` from `shiki`; `variant` prop `standard\|terminal`; line numbers via regex-injected `.line-numbered` spans (CSS in `global.css`); copy button script reads `data-code` JSON |
| **HTTP exchanges** | `src/components/HttpExchange.astro` — `highlightHttp()` local function colors request/status lines and headers; method/status colors from CSS vars in `global.css` |
| **Reading progress** | `src/components/ReadingProgressBar.astro` — scroll listener sets width on `#reading-progress > div` |
| **Base-path handling** | `src/lib/base.ts` — `withBase()`. **Every internal href must use it** (Nav, Footer, Hero CTA, CategoryCard, ArticleCard hrefs are passed pre-prefixed by pages, index.astro, [category] pages) |
| **Social icons** | Nav/Footer/about: lucide `Github`, `Linkedin` + `src/components/XIcon.astro` (custom SVG, lucide's `Twitter` bird is NOT used) |
| **Contact** | `src/pages/contact.astro` — mailto to `siteConfig.email` |
| **About** | `src/pages/about.astro` — placeholder "Next Update" panel + Elsewhere social links (owner will supply real content later) |
| **Footer** | `src/components/Footer.astro` — brand column, Categories column (from registry), Pages column; no "Built with Astro" branding |

---

## 4. Modification Guide

**Change the navigation bar** → `src/components/Nav.astro`. Links: `navLinks`-equivalent markup is inline (About/Contact anchors + dropdown button). Add a top-level link by adding an `<a>` in the desktop block AND the mobile menu block. Dropdown behavior lives in the `<script>` block; if you touch `data-open`, keep `data-[open=true]:` variants.

**Add a category** (most common task):
1. Append to `categories` in `src/config/categories.ts` (slug, name, description, accentColor, icon, codeBlockStyle).
2. If its `icon` name is not in the `icons` registry objects in `CategoryCard.astro`, `Nav.astro`, AND `[category]/index.astro`, add one line mapping it to a lucide component in each (3 places; this is the only manual sync point).
3. Nothing else: nav dropdown, homepage grid, footer, landing page, routing, and theming update automatically.

**Publish an article** → create `src/content/articles/<slug>.mdx` (filename = URL slug → `/github-blog/<category>/<slug>/`). Required frontmatter: `title`, `description`, `category` (must match a registry slug), `date`. Optional: `tags`, `updated`, `severity`, `draft: true`. Import primitives with `import CodeBlock from '../../components/CodeBlock.astro';` (default imports, not named). Images go in `public/images/<slug>/` and are referenced with paths that must include the base: use `/github-blog/images/<slug>/fig.png` or compute via withBase in components.

**Change taglines / intro / socials / email / wordmark / profile image** → `src/config/site.ts` only. `profileImage: null` renders the gradient placeholder; a path like `/images/profile.png` is automatically prefixed with the base by `HeroIdentityPanel.astro`.

**Change the hero headline or CTA** → `src/components/HeroIdentityPanel.astro` (h1 + "Explore the Latest" anchor).

**Style a component per category** → never hardcode colors; use `var(--category-accent)` (e.g. `color-mix(in srgb, var(--category-accent) 10%, transparent)` for tints). Set the variable with an inline `style` on the component root if needed (see `CategoryCard.astro`).

**Add a new MDX content primitive** → create `src/components/<Name>.astro`, then authors import it explicitly in article frontmatter. Follow the pattern of `HttpExchange.astro`/`SeverityBadge.astro` (props-driven, CSS-var theming).

**Edit global design tokens** → `tailwind.config.mjs` (colors/fonts) and `src/styles/global.css` (fonts, prose, CSS variables for severity `--severity-*` and HTTP methods `--method-*`).

**Change About content** → `src/pages/about.astro` (currently a "Next Update" placeholder; replace the placeholder panel div).

---

## 5. Dependencies and Relationships (what breaks what)

- `categories.ts` → consumed by `Nav.astro`, `Footer.astro`, `index.astro`, `CategoryCard.astro` (type), `[category]/index.astro`, `[category]/[slug].astro`. A slug rename orphans existing articles (their `category` frontmatter would fail `getCategory()` and be silently excluded from routes) and desyncs counts.
- `content.config.ts` schema → any new required frontmatter field makes every existing article fail collection validation (build error listing the file). Keep new fields optional.
- `base` in `astro.config.mjs` ↔ `withBase()` usage: if `base` changes, ONLY `base.ts` logic needs updating (it derives from `import.meta.env.BASE_URL`), but any hardcoded absolute href in article MDX (e.g. image `src`) breaks. Always route internal links through `withBase()`.
- `ArticleLayout.astro` ↔ `[category]/[slug].astro`: layout expects `headings` prop (filtered depth 2–3); TOC renders from it.
- `global.css` line-number CSS (`.line-numbered`, counter `shiki-line`) ↔ `CodeBlock.astro`'s regex on `class="line"` (Shiki output format; if Shiki changes its markup, update the replace).
- `site.ts` `taglineRotation` ↔ `HeroIdentityPanel.astro` JSON serialization (`#tagline-data`): empty array safely disables the typing animation.
- Removing the last article: homepage Recent section auto-hides, category pages show the built-in empty state. No breakage.

---

## 6. Configuration and Build

**Config files**
- `astro.config.mjs`: `site: 'https://kareemshiref205.github.io'`, `base: '/github-blog'` (project-repo deploy; a root `<username>.github.io` deploy would set `base: '/'`), integrations `tailwind()` + `mdx()`.
- `tailwind.config.mjs`: `content: ['./src/**/*']`, token colors under `theme.extend.colors`, fonts `sans`/`mono`, `maxWidth.prose: '45rem'`, `@tailwindcss/typography` plugin.
- `.github/workflows/deploy.yml`: on push to `main` + manual dispatch; Node 20, `npm ci`, `npm run build`, uploads `./dist` via `actions/upload-pages-artifact@v3`, deploys via `actions/deploy-pages@v4`. Pages source is already set to "GitHub Actions" (done once via API).

**Commands**
- `npm run dev` → http://localhost:4321
- `npm run build` → `dist/`
- `npm run preview` → serve `dist/`

**Windows/npm notes**
- npm blocks postinstall scripts: run `npm approve-scripts esbuild sharp` then `npm rebuild esbuild sharp` after a fresh install, or the build fails on esbuild.
- If article deletions cause stale-entry build errors ("Unexpected error while rendering → <id>"), clear caches: `rm -rf .astro node_modules/.astro dist`.

**Deployment flow**: push to `main` → workflow builds → Pages updates in ~1–2 min. Verify with the Actions tab or `GET https://api.github.com/repos/kareemshiref205/github-blog/actions/runs?per_page=1`. Git identity/credentials are stored in Windows Credential Manager (no gh CLI installed).

---

## 7. Latest Implementation Status (as of 2026-12-08, commit 5c6cd5e)

Implemented and live:
- Spec-compliant base build (Astro 5 + Tailwind 3 + MDX + Shiki, registry-driven categories, generic `[category]` routes, CSS-var theming). Note: content collection uses the Astro 5 `src/content.config.ts` + glob loader instead of the spec's legacy `src/content/config.ts` path.
- Spec-required demo articles were REMOVED at owner request; collection is currently empty. Empty states exist on category pages and the homepage (Recent section hides itself).
- Nav redesign: wordmark "Kareem Shiref", Categories dropdown (icon/description/count per entry), About + Contact links, social icons in the bar, mobile accordion menu. Dropdown open/close bug fixed via `data-[open=true]:` variants (outside-click and Escape close it too).
- Footer redesign: brand / Categories / Pages columns, socials, copyright; Astro branding removed.
- Hero: headline "Computing & Engineering" + accent "Solutions, Insights & Innovation.", typed tagline rotation, CTA "Explore the Latest", clipped gradient-border profile panel.
- Profile photo live: `public/images/profile.png` (owner-provided, actually PNG data; original was misnamed `.jpg` and renamed). `site.ts profileImage: '/images/profile.png'`.
- X (Twitter) logo replaces the bird icon everywhere (`XIcon.astro`).
- All em dashes removed from user-visible text (owner rule; see §1).
- Subpath deployment fixed: `withBase()` helper; all internal links base-prefixed; homepage recent-strip bug fixed (`article.id`, not the nonexistent `article.slug`).
- About page: "Next Update" placeholder panel (real content pending from owner).
- Known pending owner input: LinkedIn/X profile URLs in `site.ts` (still REPLACE_ME), About page content, Certifications section.
