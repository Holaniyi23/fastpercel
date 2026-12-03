import { useEffect } from 'react';
import { SITE_CONFIG } from '@/constants/siteConfig';
import { getSeo, ORGANIZATION_JSONLD } from '@/constants/seo';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`,
  );
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function upsertJsonLd(id: string, data: unknown) {
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement('script');
    el.id = id;
    el.setAttribute('type', 'application/ld+json');
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

interface SeoProps {
  path: string;
  title?: string;
  description?: string;
  jsonLd?: unknown;
}

/**
 * Per-page SEO: title, meta description, canonical, Open Graph, Twitter and
 * JSON-LD structured data. Organization JSON-LD is added on every page.
 */
export function Seo({ path, title, description, jsonLd }: SeoProps) {
  const meta = getSeo(path);
  const pageTitle = title ?? meta.title;
  const pageDescription = description ?? meta.description;
  const canonical = `${SITE_CONFIG.url}${path === '/' ? '' : path}`;

  useEffect(() => {
    document.title = pageTitle;
    upsertMeta('name', 'description', pageDescription);
    upsertLink('canonical', canonical);

    upsertMeta('property', 'og:title', pageTitle);
    upsertMeta('property', 'og:description', pageDescription);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:image', `${SITE_CONFIG.url}/og-image.svg`);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', pageTitle);
    upsertMeta('name', 'twitter:description', pageDescription);

    upsertJsonLd('fp-jsonld-org', ORGANIZATION_JSONLD);
    if (jsonLd) {
      upsertJsonLd('fp-jsonld-page', jsonLd);
    }
  }, [pageTitle, pageDescription, canonical, jsonLd]);

  return null;
}