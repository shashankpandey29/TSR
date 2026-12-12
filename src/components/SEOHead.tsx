import React, { useEffect } from 'react';

interface SEOHeadProps {
  title: string;
  description: string;
  canonicalPath?: string;
  keywords?: string;
  jsonLd?: object;
  noIndex?: boolean;
}

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string) {
  let meta = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attrName, attrValue);
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
}

export const SEOHead: React.FC<SEOHeadProps> = ({
  title,
  description,
  canonicalPath = '',
  keywords,
  jsonLd,
  noIndex = false,
}) => {
  const jsonLdStr = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    // 1. Update Document Title (avoid duplicating TechSR Solution)
    const fullTitle = title.includes('TechSR Solution')
      ? title
      : `${title} | TechSR Solution`;
    document.title = fullTitle;

    // 2. Update Description, Keywords & Robots
    upsertMeta('name', 'description', description);
    if (keywords) {
      upsertMeta('name', 'keywords', keywords);
    }
    upsertMeta(
      'name',
      'robots',
      noIndex
        ? 'noindex, follow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );

    // 3. Dynamic Canonical & URL Resolution (SPA)
    const dynamicUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}`
        : `https://techsrsolution.in${canonicalPath || '/'}`;
    const imageUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}/logo.png`
        : 'https://techsrsolution.in/logo.png';

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', dynamicUrl);

    // 4. OpenGraph Social Tags
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', 'TechSR Solution');
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', dynamicUrl);
    upsertMeta('property', 'og:image', imageUrl);

    // 5. Twitter / X Card Tags
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:url', dynamicUrl);
    upsertMeta('name', 'twitter:image', imageUrl);

    // 6. Update JSON-LD Script
    const existingScript = document.getElementById('dynamic-jsonld');
    if (jsonLdStr) {
      if (existingScript) {
        existingScript.remove();
      }
      const script = document.createElement('script');
      script.id = 'dynamic-jsonld';
      script.type = 'application/ld+json';
      script.text = jsonLdStr;
      document.head.appendChild(script);
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [title, description, canonicalPath, keywords, jsonLdStr, noIndex]);

  return null;
};
