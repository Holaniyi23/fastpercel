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
    {
      quote: 'The live tracking helped our support team answer customer questions before they even had to ask.',
      author: 'Ava Robinson',
    },
    {
      quote: 'FastPercel understood our delivery windows and helped us build a shipping plan that actually works.',
      author: 'William Davis',
    },
    {
      quote: 'Our small business has grown, but we never worry about our parcels falling behind. The service scales with us.',
      author: 'Isabella Clark',
    },
    {
      quote: 'Their drivers were professional, the packaging stayed secure, and proof of delivery arrived immediately.',
      author: 'Benjamin Walker',
    },
    {
      quote: 'We consolidated multiple carriers into one partner and gained a much clearer view of our logistics.',
      author: 'Mia Anderson',
    },
    {
      quote: 'The pricing was easy to understand, and there were no surprises at pickup or delivery.',
      author: 'Henry Lewis',
    },
    {
      quote: 'FastPercel helped us serve customers in rural areas with the same level of care as major cities.',
      author: 'Charlotte Moore',
    },
    {
      quote: 'Customer support was quick to respond and gave us a real person to work with, not a complicated process.',
      author: 'Alexander Hall',
    },
    {
      quote: 'Our returns are faster and easier now because the tracking and delivery process is so well organized.',
      author: 'Harper Allen',
    },
    {
      quote: 'The freight team communicated delays early and helped us adjust before they became a problem.',
      author: 'Ethan Young',
    },
    {
      quote: 'We rely on FastPercel for repeat shipments, and their consistency has made planning much simpler.',
      author: 'Amelia King',
    },
    {
      quote: 'Their fulfillment process helped us reduce packing mistakes and ship more accurately.',
      author: 'Lucas Wright',
    },
    {
      quote: 'FastPercel made a complicated multi-stop route feel manageable from beginning to end.',
      author: 'Evelyn Scott',
    },
    {
      quote: 'The combination of speed, service, and clear updates has made them a trusted part of our operations.',
      author: 'Jackson Green',
    },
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