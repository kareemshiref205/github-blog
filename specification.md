# Technical Blog & Portfolio — Project Specification

**Read this entire file before writing any code. This document is self-contained: do not ask the project owner clarifying questions about design, colors, layout, or technology choices. All decisions are final. Where a detail is not specified, use your own professional judgment and make it configurable via the theme config described below.**

---

## 1. Project Vision

A personal technology blog and portfolio, deployed on GitHub Pages, that:

- Presents the owner as a technology professional without committing to one specialization (cybersecurity, backend, DevOps, AI, etc. may all be published here over time).
- Hosts a growing, organized collection of technical writeups and educational content, organized into **categories**, each with its own visual theme.
- Delivers an exceptional reading experience for deeply technical content: code blocks, HTTP request/response pairs, terminal output, diagrams, tables.
- Is architected so that adding a new category or a new article never requires touching the core layout, navigation system, or design tokens.

The homepage must NOT display a specific job title or lock the identity to one field. It presents the site's content and categories, not a résumé headline.

---

## 2. Technology Stack (final — do not substitute)

| Concern | Choice | Why |
|---|---|---|
| Site generator | **Astro** (latest stable) | Static output, component islands, content collections, MDX support, ideal for GitHub Pages |
| Styling | **Tailwind CSS** | Utility-first, enables per-category design tokens cleanly via CSS variables + Tailwind theme extension |
| Content format | **MDX** (Markdown + embeddable components) via Astro Content Collections | Lets articles embed custom components (collapsible sections, HTTP-request blocks, terminal blocks) without breaking plain Markdown authoring for simple posts |
| Syntax highlighting | **Shiki** (Astro's built-in default) | Best-in-class, no client-side JS needed for highlighting itself |
| Code block enhancements | Custom Astro component wrapping Shiki output | Adds copy-to-clipboard button, language label, optional filename label |
| Icons | **lucide-astro** (or lucide static SVGs) | Consistent, lightweight icon set |
| Fonts | **Inter** (body/UI) + **JetBrains Mono** (code, nav accents, terminal elements) via self-hosted `@font-face` or Google Fonts | Clean professional sans + distinct technical monospace |
| Deployment | **GitHub Actions → GitHub Pages** | Astro is not natively built by GitHub Pages like Jekyll is, so a workflow file is required (provided below) |
| Package manager | npm | Default, no reason to deviate |

Do not use Bootstrap (generic, hard to achieve a distinctive identity), Jekyll/Hugo (blog-first, awkward for per-category theming), or Decap CMS (adds an unnecessary layer; the owner is comfortable editing Markdown/MDX files directly in Git).

---

## 3. Design Direction (agent's own proposal — implement this)

### 3.1 Overall identity

A dark-first, editorial-technical aesthetic — closer to a polished engineering documentation site (e.g., Stripe docs, Vercel blog) than a "hacker" aesthetic. This is the better design than a generic terminal/matrix theme: it reads as senior and credible across *any* technical field, not just security, which directly satisfies the "flexible identity" requirement. Terminal/hacking visual motifs are reserved specifically for the Web App Pentesting category (see 3.3), not the global site shell.

- Background: near-black `#0a0a0f`, not pure black.
- Primary text: off-white `#e4e4e7`.
- Global accent (used in nav, links, focus states, default category color): electric indigo `#6366f1`.
- Secondary neutral accents: zinc grays (`#27272a`, `#3f3f46`) for borders/cards.
- Typography: Inter for all UI and body text; JetBrains Mono for code, nav logo/wordmark, and small technical labels (tags, metadata).
- Generous whitespace, max article content width ~720px for readability, full-bleed only for homepage hero and category landing headers.
- Motion: subtle fade/slide-in on scroll (content cards), smooth hover states (card lift + border glow), no particle effects, no autoplay animation loops. Respect `prefers-reduced-motion`.

### 3.2 Homepage layout (agent's redesign — do not implement a traditional "hero + about blurb" layout)

Rather than a conventional hero banner, use a **split identity + content hub** layout:

1. **Top nav bar** (sticky): wordmark/logo (text-based, monospace, e.g. a stylized initial or short mark — no job title), nav links (Writeups, Web App Pentesting, About), and social icons (GitHub, LinkedIn, X) right-aligned. Icons link out via configurable URLs (see 6.2).
2. **Identity strip** (not a full-screen hero): a compact, asymmetric two-column section —
   - Left: a short rotating/typed one-line statement cycling through technology domains relevant to the owner (e.g., "exploring web security", "building backend systems" — content-driven via config, not hardcoded job title), plus a 2-3 line intro and a "Read the latest" CTA button.
   - Right: the profile image, NOT a circle/square — integrated as an angled/clipped panel with a subtle gradient border and a soft glow matching the accent color, partially overlapping the text column on desktop (stacks cleanly on mobile). If no image is provided, this panel renders as an abstract geometric placeholder (gradient mesh) so the layout never looks broken.
3. **Category grid**: large, visually distinct cards — one per category (Writeups, Web App Pentesting initially). Each card uses that category's own accent color and icon, a one-line description, and an article count. This grid is generated from the category registry (6.1), not hardcoded — adding a category automatically adds a card.
4. **Recent articles strip**: latest 3-4 articles across all categories, shown as compact cards (title, category badge, date, read-time).
5. **Footer**: social links repeated, copyright, "Built with Astro" (optional, can be removed).

### 3.3 Category-specific theming system

Each category has a small **theme config object** (see 6.1) defining:
- `accentColor` (hex)
- `icon` (lucide icon name)
- `codeBlockStyle`: `"standard"` or `"terminal"`
- `description`

This is applied via a CSS custom property scoped to the category layout wrapper (e.g. `--category-accent`), so shared components (card, badge, button) automatically re-theme per category without duplicating component code.

**Web Application Penetration Testing** category specifics:
- `accentColor`: terminal green `#22d97a`.
- `codeBlockStyle: "terminal"` — code blocks in this category render with a simulated terminal window chrome (three dot traffic-light icons, monospace header bar showing a fake path or prompt).
- A dedicated `<HttpExchange>` MDX component for displaying HTTP request/response pairs side-by-side (stacked on mobile) with method-colored badges (GET=blue, POST=green, DELETE=red, etc.) and syntax-highlighted headers/body.
- A `<SeverityBadge level="Critical|High|Medium|Low" />` component with standard color coding (Critical=red, High=orange, Medium=yellow, Low=gray) for use at the top of writeups.

**Writeups** category (general, not pentesting-specific): standard theming using the global indigo accent, standard (non-terminal) code block style, since writeups here may span any technical field.

Any future category simply registers a new entry in the theme config; no component changes required unless it needs a genuinely new content primitive (like `<HttpExchange>` was for pentesting).

### 3.4 Article reading experience

- Sticky table-of-contents sidebar on desktop (generated from headings), collapses to a top dropdown on mobile.
- Code blocks: language label top-left, copy-to-clipboard button top-right, line numbers optional per-block via frontmatter/component prop.
- `<Collapsible title="...">` MDX component for optional expand/collapse sections (e.g., "Full raw request" or "Show full script") — used sparingly, only where the author opts in, never auto-applied.
- Callout component: `<Callout type="note|warning|tip">` with icon + colored left border, for inline notes distinct from body text.
- Tables: styled with alternating row backgrounds, horizontal scroll on overflow (mobile-safe).
- Reading progress indicator (thin bar under sticky nav) on article pages only.

---

## 4. Site Structure & Routes

```
/                           → Homepage
/about                      → About page (bio, certifications, full social links)
/contact                    → Contact page (email, form optional — static mailto link is sufficient)
/writeups                   → Writeups category landing (list/grid of all writeup articles, filterable by tag)
/writeups/[slug]            → Individual writeup article
/web-app-pentesting         → Category landing page
/web-app-pentesting/[slug]  → Individual article in this category
```

Future categories follow the same pattern: `/[category-slug]` and `/[category-slug]/[article-slug]`, auto-derived from the content collection + category registry — the agent must implement routing generically (e.g., a single `[category]/[slug].astro` dynamic route driven by collection + registry data), NOT one hardcoded route file per category.

---

## 5. Content Architecture

### 5.1 Astro Content Collections schema

Define a single `articles` collection (not one collection per category) with a required `category` frontmatter field referencing the category registry slug. This is what makes adding categories trivial.

```ts
// src/content/config.ts
import { defineCollection, z } from 'astro:content';

const articles = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(), // must match a slug in the category registry
    tags: z.array(z.string()).default([]),
    date: z.date(),
    updated: z.date().optional(),
    severity: z.enum(['Critical', 'High', 'Medium', 'Low']).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles };
```

Articles live at `src/content/articles/<slug>.mdx`, one flat directory; category is metadata, not folder structure — this avoids restructuring directories every time an article's category is reconsidered.

### 5.2 Category registry (single source of truth)

```ts
// src/config/categories.ts
export const categories = [
  {
    slug: 'writeups',
    name: 'Writeups',
    description: 'Technical writeups across security, development, and research.',
    accentColor: '#6366f1',
    icon: 'file-text',
    codeBlockStyle: 'standard',
  },
  {
    slug: 'web-app-pentesting',
    name: 'Web Application Penetration Testing',
    description: 'Concepts, techniques, and methodology for web app security testing.',
    accentColor: '#22d97a',
    icon: 'terminal',
    codeBlockStyle: 'terminal',
  },
  // Add future categories here only — no other file needs to change
  // for a category with purely standard content primitives.
];
```

The homepage category grid, nav menu (optional, or keep nav to just the top 2-3), and routing all read from this array.

### 5.3 Example article frontmatter

```mdx
---
title: "IDOR in Booking API Leading to Full Account Takeover"
description: "A sanitized walkthrough of an IDOR vulnerability found in a booking platform's API."
category: "web-app-pentesting"
tags: ["idor", "api-security", "access-control"]
date: 2026-12-05
severity: "High"
---

import { HttpExchange } from '../../components/HttpExchange.astro';
import { SeverityBadge } from '../../components/SeverityBadge.astro';

<SeverityBadge level="High" />

## Summary
...

<HttpExchange
  request={`GET /api/v2/bookings/10452 HTTP/1.1
Host: target.com
Authorization: Bearer <redacted>`}
  response={`HTTP/1.1 200 OK
Content-Type: application/json

{ "bookingId": 10452, "user": "victim@example.com" }`}
/>
```

---

## 6. Configuration & Social Links

### 6.1 `src/config/site.ts`

Central configuration file for everything the owner needs to update without touching components:

```ts
export const siteConfig = {
  wordmark: "K.", // short monospace mark, not a job title
  taglineRotation: [
    "exploring web application security",
    "building backend systems",
    "documenting what I learn",
  ],
  intro: "I write about the technical problems I work through — security research, backend engineering, and whatever I'm learning next.",
  social: {
    github: "https://github.com/REPLACE_ME",
    linkedin: "https://linkedin.com/in/REPLACE_ME",
    x: "https://x.com/REPLACE_ME",
  },
  profileImage: null, // set to "/images/profile.jpg" once available; layout handles null gracefully
  email: "REPLACE_ME@example.com",
};
```

### 6.2 Profile image handling

The hero panel component must check `siteConfig.profileImage`; if null, render the gradient-mesh placeholder described in 3.2 rather than breaking layout or showing a broken image icon.

---

## 7. Component Inventory (build these as reusable Astro components)

- `Nav.astro`
- `Footer.astro`
- `CategoryCard.astro` (theme-aware via props from registry)
- `ArticleCard.astro`
- `CodeBlock.astro` (standard + terminal variants, copy button, language label)
- `HttpExchange.astro` (pentesting-specific, usable in any category's MDX if relevant)
- `SeverityBadge.astro`
- `Callout.astro`
- `Collapsible.astro`
- `TableOfContents.astro`
- `ReadingProgressBar.astro`
- `TagBadge.astro`
- `HeroIdentityPanel.astro` (the asymmetric homepage hero described in 3.2)

All components must consume category theme values via CSS custom properties set on a wrapping layout element (e.g., `<div style={`--category-accent: ${category.accentColor}`}>`), not via hardcoded Tailwind color classes per category — this is what keeps the system scalable.

---

## 8. Responsiveness & Accessibility

- Mobile-first Tailwind breakpoints; test at 375px, 768px, 1280px minimum.
- All interactive elements (collapsibles, copy buttons, nav toggle) keyboard-accessible with visible focus states.
- Sufficient color contrast for body text against the dark background (verify AA at minimum).
- `prefers-reduced-motion` respected for all transitions/animations.
- Semantic HTML (`<nav>`, `<main>`, `<article>`, `<time>`, heading hierarchy preserved).

---

## 9. GitHub Pages Deployment

Astro requires a build step; GitHub Pages does not build Astro natively, so use GitHub Actions.

### 9.1 `astro.config.mjs`

```js
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://<username>.github.io',
  base: '/', // change to '/<repo-name>/' if NOT deploying to a <username>.github.io root repo
  integrations: [tailwind(), mdx()],
});
```

### 9.2 `.github/workflows/deploy.yml`

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - name: Install dependencies
        run: npm ci
      - name: Build
        run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

### 9.3 Repo setup instructions (include in final output to the owner)

1. Create repo (either `<username>.github.io` for root deploy, or any name + set `base` in config accordingly).
2. Push project; GitHub Actions runs automatically on push to `main`.
3. In repo Settings → Pages, set Source to "GitHub Actions" (not "Deploy from branch").
4. Confirm deploy succeeds in the Actions tab; site goes live at the configured URL.

---

## 10. Project Structure

```
/
├── .github/workflows/deploy.yml
├── src/
│   ├── components/
│   ├── config/
│   │   ├── site.ts
│   │   └── categories.ts
│   ├── content/
│   │   ├── config.ts
│   │   └── articles/
│   │       └── *.mdx
│   ├── layouts/
│   │   ├── BaseLayout.astro
│   │   └── ArticleLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── contact.astro
│   │   └── [category]/
│   │       ├── index.astro
│   │       └── [slug].astro
│   └── styles/global.css
├── public/
│   └── images/
├── astro.config.mjs
├── tailwind.config.mjs
├── package.json
└── development.md   (see below — add to .gitignore)
```

---

## 11. `development.md` Requirements

Create `development.md` at project root, **add it to `.gitignore`** (it must exist locally but never be committed). It must cover, in practical detail:

- Stack summary and why each tool was chosen.
- Full directory structure with purpose of each folder/file.
- How the category registry + content collection schema work together, and the exact steps to add a new category (edit `categories.ts`, no other file required unless a new content primitive is needed).
- Exact steps to publish a new article (create `.mdx` file, required frontmatter fields, where images for that article go).
- How category-specific theming is resolved via CSS custom properties, and how to add a new theme variant to `CodeBlock.astro` if a future category needs one.
- How to update social links, email, tagline rotation, and profile image via `site.ts`.
- Build/preview/deploy commands (`npm run dev`, `npm run build`, `npm run preview`) and how the GitHub Actions workflow triggers deployment.
- Explicit list of conventions to preserve: category theming via CSS vars (not hardcoded classes), flat article directory with `category` frontmatter (not per-category folders), generic `[category]/[slug]` routing (not one route file per category).

---

## 12. Execution Instruction for the Implementing Agent

Read this entire specification before writing code. Implement the complete project as described — all pages, all components, full theming system, working MDX content pipeline, and the two initial categories populated with at least one real placeholder/example article each so the templates are verifiably functional. Configure for GitHub Pages deployment exactly as specified in Section 9. Produce `development.md` as specified in Section 11 and ensure it is listed in `.gitignore`. Do not leave placeholder sections, TODO comments in place of real implementation, or unfinished routing. Do not ask the project owner for design approval or additional preferences — all necessary decisions are final in this document. When finished, output clear instructions for the owner to push the repository and enable GitHub Pages (Section 9.3).
