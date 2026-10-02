import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';

type JsonLd = Record<string, unknown>;

type SEOOptions = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article' | 'product';
  jsonLd?: JsonLd | JsonLd[];
};

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useSEO({ title, description, path, image, type = 'website', jsonLd }: SEOOptions) {
  const jsonString = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    const fullTitle = title.includes(siteConfig.name) ? title : `${title} | ${siteConfig.name}`;
    const url = `${siteConfig.siteUrl}${path}`;
    const ogImage = image ?? siteConfig.logoUrl;

    document.title = fullTitle;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', type === 'product' ? 'website' : type);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', ogImage);
    setMeta('property', 'og:site_name', siteConfig.name);
    setMeta('name', 'twitter:card', 'summary_large_image');

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    const existing = document.getElementById('vv-jsonld');
    if (existing) existing.remove();
    if (jsonString) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = 'vv-jsonld';
      script.textContent = jsonString;
      document.head.appendChild(script);
    }
  }, [title, description, path, image, type, jsonString]);
}