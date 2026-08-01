import React from 'react';
import { businessInfo } from '../config/businessInfo';

interface BlogPostingData {
  title: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  author: string;
  image?: string;
  url: string;
}

interface StructuredDataProps {
  type?: 'organization' | 'service' | 'breadcrumb' | 'blogPosting';
  breadcrumbs?: Array<{ name: string; url: string }>;
  serviceName?: string;
  serviceDescription?: string;
  blogPosting?: BlogPostingData;
}

export const StructuredData: React.FC<StructuredDataProps> = ({
  type = 'organization',
  breadcrumbs,
  serviceName,
  serviceDescription,
  blogPosting
}) => {
  const getSchema = () => {
    switch (type) {
      case 'organization':
        return {
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "@id": businessInfo.website,
          "name": businessInfo.name,
          "legalName": businessInfo.legalName,
          "description": businessInfo.description,
          "url": businessInfo.website,
          "telephone": businessInfo.contact.phone,
          "email": businessInfo.contact.email,
          "priceRange": businessInfo.priceRange,
          "address": {
            "@type": "PostalAddress",
            "streetAddress": businessInfo.address.streetAddress,
            "addressLocality": businessInfo.address.addressLocality,
            "addressRegion": businessInfo.address.addressRegion,
            "postalCode": businessInfo.address.postalCode,
            "addressCountry": businessInfo.address.addressCountry
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": businessInfo.location.latitude,
            "longitude": businessInfo.location.longitude
          },
          "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday"
            ],
            "opens": businessInfo.businessHours.opens,
            "closes": businessInfo.businessHours.closes
          },
          "areaServed": businessInfo.serviceAreas.map(area => ({
            "@type": "City",
            "name": area
          })),
          "sameAs": [
            businessInfo.social.instagram,
            businessInfo.social.facebook
          ],
          "image": `${businessInfo.website}/u2121276263_black_mercedes-benz_v-class_luxury_private_transf_62fe5fc5-7f96-4550-83d6-36800f919f7e_3.png`,
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Transfer Services",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Venice to Trieste Transfer",
                  "description": "Private transfer service from Venice to Trieste with comfortable vehicles"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Airport Transfer Service",
                  "description": "Professional airport pickup and drop-off service"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Dolomites Transfers",
                  "description": "Scenic transfers to the Dolomites mountains"
                }
              }
            ]
          }
        };

      case 'service':
        return {
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": serviceName || "Private Transfer Service",
          "description": serviceDescription || businessInfo.description,
          "provider": {
            "@type": "LocalBusiness",
            "name": businessInfo.name,
            "telephone": businessInfo.contact.phone,
            "url": businessInfo.website
          },
          "areaServed": businessInfo.serviceAreas.map(area => ({
            "@type": "City",
            "name": area
          })),
          "offers": {
            "@type": "Offer",
            "availability": "https://schema.org/InStock",
            "priceRange": businessInfo.priceRange
          }
        };

      case 'blogPosting':
        return blogPosting ? {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": blogPosting.title,
          "description": blogPosting.description,
          "datePublished": blogPosting.datePublished,
          "dateModified": blogPosting.dateModified || blogPosting.datePublished,
          "author": {
            "@type": "Organization",
            "name": blogPosting.author,
            "url": businessInfo.website
          },
          "publisher": {
            "@type": "Organization",
            "name": businessInfo.name,
            "url": businessInfo.website,
            "logo": {
              "@type": "ImageObject",
              "url": `${businessInfo.website}/logo.png`
            }
          },
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": blogPosting.url
          },
          "image": blogPosting.image || `${businessInfo.website}/mercedes-v-class-coastal-road.webp`,
          "url": blogPosting.url
        } : null;

      case 'breadcrumb':
        return breadcrumbs ? {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": breadcrumbs.map((crumb, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "name": crumb.name,
            "item": crumb.url
          }))
        } : null;

      default:
        return null;
    }
  };

  const schema = getSchema();

  if (!schema) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

export const LocalBusinessStructuredData = () => <StructuredData type="organization" />;
export const ServiceStructuredData = (props: { name: string; description: string }) => (
  <StructuredData type="service" serviceName={props.name} serviceDescription={props.description} />
);
export const BreadcrumbStructuredData = (props: { breadcrumbs: Array<{ name: string; url: string }> }) => (
  <StructuredData type="breadcrumb" breadcrumbs={props.breadcrumbs} />
);
export const BlogPostingStructuredData = (props: {
  title: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  author: string;
  image?: string;
  url: string;
}) => (
  <StructuredData type="blogPosting" blogPosting={props} />
);
