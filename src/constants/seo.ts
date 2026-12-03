import { SITE_CONFIG } from './siteConfig';

export interface SeoMeta {
  title: string;
  description: string;
  path: string;
}

export const SEO: Record<string, SeoMeta> = {
  '/': {
    title: 'FastPercel | Parcel, Freight, Last-Mile & Fulfillment',
    description:
      'Fast, reliable, transparent logistics across the USA. Get a quote in minutes.',
    path: '/',
  },
  '/services': {
    title: 'Services | FastPercel',
    description:
      'Parcel, freight, last-mile and fulfillment services built for speed and visibility.',
    path: '/services',
  },
  '/how-it-works': {
    title: 'How It Works | FastPercel',
    description: 'From pickup to delivery in four simple steps with full tracking.',
    path: '/how-it-works',
  },
  '/pricing': {
    title: 'Pricing & Quotes | FastPercel',
    description:
      'Get an illustrative shipping estimate instantly and a real quote from our team.',
    path: '/pricing',
  },
  '/track': {
    title: 'Track a Package | FastPercel',
    description: 'Enter up to 10 tracking numbers to see status and delivery progress.',
    path: '/track',
  },
  '/industries': {
    title: 'Industries | FastPercel',
    description: 'Logistics solutions for ecommerce, healthcare, manufacturing and more.',
    path: '/industries',
  },
  '/about': {
    title: 'About | FastPercel',
    description: 'Meet FastPercel, a USA-based logistics company focused on reliability.',
    path: '/about',
  },
  '/faq': {
    title: 'FAQ | FastPercel',
    description: 'Answers about shipping, tracking, quotes, and careers at FastPercel.',
    path: '/faq',
  },
  '/contact': {
    title: 'Contact | FastPercel',
    description: 'Talk to the FastPercel team about shipments, quotes, or partnerships.',
    path: '/contact',
  },
  '/careers': {
    title: 'Careers | FastPercel',
    description: 'Join a fast-growing logistics company. Browse open roles and apply online.',
    path: '/careers',
  },
  '/careers/apply': {
    title: 'Apply | Careers at FastPercel',
    description: 'Submit your application to FastPercel in a few guided steps.',
    path: '/careers/apply',
  },
  '/terms': {
    title: 'Terms of Service | FastPercel',
    description: 'Draft terms of service for FastPercel.',
    path: '/terms',
  },
  '/privacy': {
    title: 'Privacy Policy | FastPercel',
    description: 'How FastPercel handles personal data.',
    path: '/privacy',
  },
  '/shipping-policy': {
    title: 'Shipping Policy | FastPercel',
    description: 'Draft shipping policy for FastPercel.',
    path: '/shipping-policy',
  },
};

export function getSeo(path: string): SeoMeta {
  return (
    SEO[path] ?? {
      title: 'Page Not Found | FastPercel',
      description: 'The page you are looking for could not be found.',
      path,
    }
  );
}

export const ORGANIZATION_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_CONFIG.name,
  url: SITE_CONFIG.url,
  logo: `${SITE_CONFIG.url}/favicon.svg`,
  description:
    'FastPercel is a USA-based logistics company delivering parcel, freight, last-mile and fulfillment services.',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: SITE_CONFIG.contact.phone,
    contactType: 'customer service',
    email: SITE_CONFIG.contact.email,
  },
};