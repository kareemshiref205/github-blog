/**
 * Category registry — the single source of truth (§5.2).
 * Adding a category here is the ONLY change required for a category that uses
 * the standard content primitives: homepage grid, nav, routing, landing pages
 * and theming all derive from this array.
 */
export type CodeBlockStyle = 'standard' | 'terminal';

export interface CategoryTheme {
  slug: string;
  name: string;
  description: string;
  /** Hex accent color; injected as `--category-accent` on category wrappers. */
  accentColor: string;
  /** lucide-astro icon name (kebab-case). */
  icon: string;
  codeBlockStyle: CodeBlockStyle;
}

export const categories: CategoryTheme[] = [
  {
    slug: 'writeups',
    name: 'Writeups',
    description:
      'Technical writeups across security, development, and research.',
    accentColor: '#6366f1',
    icon: 'file-text',
    codeBlockStyle: 'standard',
  },
  {
    slug: 'web-app-pentesting',
    name: 'Web Application Penetration Testing',
    description:
      'Concepts, techniques, and methodology for web app security testing.',
    accentColor: '#22d97a',
    icon: 'terminal',
    codeBlockStyle: 'terminal',
  },
];

export function getCategory(slug: string): CategoryTheme | undefined {
  return categories.find((c) => c.slug === slug);
}
