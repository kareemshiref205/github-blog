/**
 * Central site configuration (§6.1).
 * Update everything owner-specific here — no component edits required.
 */
export const siteConfig = {
  /** Short monospace wordmark — not a job title. */
  wordmark: 'K.',
  /** One-liners cycled in the homepage identity strip. */
  taglineRotation: [
    'exploring web application security',
    'building backend systems',
    'documenting what I learn',
  ],
  intro:
    "I write about the technical problems I work through — security research, backend engineering, and whatever I'm learning next.",
  social: {
    github: 'https://github.com/kareemshiref205',
    linkedin: 'https://linkedin.com/in/REPLACE_ME',
    x: 'https://x.com/REPLACE_ME',
  },
  /** Set to '/images/profile.jpg' (place file in public/images/) once available;
   * when null the hero panel renders a gradient-mesh placeholder. */
  profileImage: null,
  email: 'REPLACE_ME@example.com',
} as const;
