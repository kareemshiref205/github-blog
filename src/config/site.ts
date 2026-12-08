/**
 * Central site configuration (§6.1).
 * Update everything owner-specific here — no component edits required.
 */
export const siteConfig = {
  /** Full name shown as the site wordmark in the nav and footer. */
  wordmark: 'Kareem Shiref',
  /** One-liners cycled in the homepage identity strip. */
  taglineRotation: [
    'exploring web application security',
    'building backend systems',
    'documenting what I learn',
  ],
  intro:
    "I write about the technical problems I work through: security research, backend engineering, and whatever I'm learning next.",
  social: {
    github: 'https://github.com/kareemshiref205',
    linkedin: 'https://linkedin.com/in/REPLACE_ME',
    x: 'https://x.com/REPLACE_ME',
  },
  /** Place your photo at `public/images/profile.jpg`, then set this to
   * '/images/profile.jpg'. The base path is applied automatically.
   * While null, the hero panel renders a gradient-mesh placeholder. */
  profileImage: '/images/profile.png',
  email: 'kareemshiref187@gmail.com',
} as const;
