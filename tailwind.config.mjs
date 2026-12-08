import type { Config } from 'tailwindcss';

/** Global design tokens (§3.1). Category accents are applied at runtime via
 * the `--category-accent` CSS custom property, not via Tailwind classes. */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        base: '#0a0a0f',
        surface: '#111116',
        raised: '#18181f',
        line: '#27272a',
        'line-strong': '#3f3f46',
        ink: '#e4e4e7',
        'ink-muted': '#a1a1aa',
        'ink-faint': '#71717a',
        accent: '#6366f1',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        prose: '45rem', // ~720px article width
      },
    },
  },
  plugins: [import('@tailwindcss/typography')],
} satisfies Config;
