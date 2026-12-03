/**
 * Centralized site configuration and placeholders.
 *
 * Everything in [square brackets] in the content doc lives here so it can be
 * replaced in one place before launch. Never invent real-looking numbers,
 * credentials, or testimonials — keep them as clearly marked placeholders.
 */
export const SITE_CONFIG = {
  name: 'FastPercel',
  tagline: 'Fast. Reliable. Transparent.',
  category: 'USA-based logistics company',
  domain: '[DOMAIN]',
  url: 'https://www.fastpercel.com',

  contact: {
    phone: '[PHONE]',
    email: '[EMAIL]',
    hrEmail: '[HR_EMAIL]',
    address: '[ADDRESS]',
    hours: '[HOURS]',
  },

  credentials: {
    usdot: '[USDOT_NUMBER]',
    mc: '[MC_NUMBER]',
  },

  stats: [
    { value: '[STAT_PARCELS]', label: 'parcels delivered' },
    { value: '[STAT_ONTIME]', label: 'on-time rate' },
    { value: '[STAT_STATES]', label: 'states served' },
    { value: '[STAT_SUPPORT]', label: 'customer support' },
  ],

  testimonials: [
    { quote: '[TESTIMONIAL_1]', author: '[CUSTOMER_1]' },
    { quote: '[TESTIMONIAL_2]', author: '[CUSTOMER_2]' },
  ],

  social: {
    linkedin: '[LINKEDIN_URL]',
    twitter: '[TWITTER_URL]',
    facebook: '[FACEBOOK_URL]',
  },

  legal: {
    year: new Date().getFullYear(),
  },
} as const;

export type SiteConfig = typeof SITE_CONFIG;