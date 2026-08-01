import React, { useEffect } from 'react';
import { businessInfo } from '../config/businessInfo';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string[];
  canonical?: string;
  ogType?: 'website' | 'article' | 'service';
  ogImage?: string;
  noindex?: boolean;
  schema?: React.ReactNode;
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  keywords = [],
  canonical,
  ogType = 'website',
  ogImage = '/u2121276263_black_mercedes-benz_v-class_luxury_private_transf_62fe5fc5-7f96-4550-83d6-36800f919f7e_3.png',
  noindex = false,
  schema
}) => {
  const fullTitle = `${title} | ${businessInfo.name}`;
  const fullUrl = canonical ? `${businessInfo.website}${canonical}` : businessInfo.website;
  const allKeywords = [...businessInfo.keywords, ...keywords].join(', ');

  useEffect(() => {
    document.title = fullTitle;

    const metaTags = [
      { name: 'description', content: description },
      { name: 'keywords', content: allKeywords },
      { name: 'author', content: businessInfo.name },

      { name: 'geo.region', content: businessInfo.address.addressCountry + '-' + businessInfo.address.addressRegion },
      { name: 'geo.placename', content: businessInfo.address.addressLocality },
      { name: 'geo.position', content: `${businessInfo.location.latitude};${businessInfo.location.longitude}` },
      { name: 'ICBM', content: `${businessInfo.location.latitude}, ${businessInfo.location.longitude}` },

      { property: 'og:title', content: fullTitle },
      { property: 'og:description', content: description },
      { property: 'og:type', content: ogType },
      { property: 'og:url', content: fullUrl },
      { property: 'og:image', content: `${businessInfo.website}${ogImage}` },
      { property: 'og:site_name', content: businessInfo.name },
      { property: 'og:locale', content: 'en_US' },
      { property: 'og:phone_number', content: businessInfo.contact.phone },

      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: fullTitle },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: `${businessInfo.website}${ogImage}` },

      { name: 'business:contact_data:street_address', content: businessInfo.address.streetAddress },
      { name: 'business:contact_data:locality', content: businessInfo.address.addressLocality },
      { name: 'business:contact_data:region', content: businessInfo.address.addressRegion },
      { name: 'business:contact_data:postal_code', content: businessInfo.address.postalCode },
      { name: 'business:contact_data:country_name', content: 'Italy' },
      { name: 'business:contact_data:phone_number', content: businessInfo.contact.phone },
      { name: 'business:contact_data:email', content: businessInfo.contact.email },
    ];

    if (noindex) {
      metaTags.push({ name: 'robots', content: 'noindex, nofollow' });
    }

    metaTags.forEach(({ name, property, content }) => {
      const selector = name ? `meta[name="${name}"]` : `meta[property="${property}"]`;
      let element = document.querySelector(selector);

      if (!element) {
        element = document.createElement('meta');
        if (name) element.setAttribute('name', name);
        if (property) element.setAttribute('property', property);
        document.head.appendChild(element);
      }

      element.setAttribute('content', content);
    });

    let canonicalElement = document.querySelector('link[rel="canonical"]');
    if (!canonicalElement) {
      canonicalElement = document.createElement('link');
      canonicalElement.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalElement);
    }
    canonicalElement.setAttribute('href', fullUrl);

  }, [fullTitle, description, allKeywords, fullUrl, ogType, ogImage, noindex]);

  return <>{schema}</>;
};

export default SEO;
