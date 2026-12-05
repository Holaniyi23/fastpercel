/**
 * Centralized site configuration and placeholders.
 *
 * Everything in [square brackets] in the content doc lives here so it can be
 * replaced in one place before launch. Keep generated sample testimonials clearly
 * identified and replace them with verified customer feedback before launch.
 */
export const SITE_CONFIG = {
  name: 'FastPercel',
  tagline: 'Fast. Reliable. Transparent.',
  category: 'USA-based logistics company',
  domain: '[DOMAIN]',
  url: 'https://www.fastpercel.com',

  contact: {
    phone: '+1 327-208-2592',
    email: '[EMAIL]',
    hrEmail: '[HR_EMAIL]',
    address: '[ADDRESS]',
    hours: '9:00 AM – 5:00 PM',
  },

  credentials: {
    usdot: '[USDOT_NUMBER]',
    mc: '[MC_NUMBER]',
  },

  stats: [
    { value: '250K+', label: 'parcels delivered' },
    { value: '98.5%', label: 'on-time rate' },
    { value: '48', label: 'states served' },
    { value: '24/7', label: 'customer support' },
  ],

  testimonials: [
    {
      quote: 'FastPercel gave our team reliable tracking and updates on every shipment. Our customers noticed the improvement right away.',
      author: 'Olivia Martinez',
    },
    {
      quote: 'The pickup was on time, communication was clear, and the freight arrived exactly as promised.',
      author: 'James Thompson',
    },
    {
      quote: 'We needed a dependable last-mile partner during our busiest season. FastPercel handled the volume without missing a beat.',
      author: 'Sophia Nguyen',
    },
    {
      quote: 'Their fulfillment team made it easy to keep inventory organized and get orders out the door quickly.',
      author: 'Michael Carter',
    },
    {
      quote: 'From the quote to final delivery, everything was straightforward. That kind of transparency saves us hours.',
      author: 'Emma Wilson',
    },
    {
      quote: 'We ship sensitive products across several states, and FastPercel has been consistent every step of the way.',
      author: 'Daniel Hernandez',
    },
  ],

  social: {
    instagram: 'https://www.instagram.com/fastpercelcompany/',
    linkedin: '[LINKEDIN_URL]',
    twitter: '[TWITTER_URL]',
    facebook: '[FACEBOOK_URL]',
  },

  legal: {
    year: new Date().getFullYear(),
  },

  showPay: true,
} as const;

export type SiteConfig = typeof SITE_CONFIG;