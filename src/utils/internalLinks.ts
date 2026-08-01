export interface InternalLink {
  title: string;
  path: string;
  description: string;
  keywords: string[];
}

export const siteLinks: Record<string, InternalLink> = {
  home: {
    title: 'Home',
    path: '/',
    description: 'Venice2Trieste premium private transfer service',
    keywords: ['home', 'main', 'venice', 'trieste', 'transfer'],
  },
  services: {
    title: 'Transfer Services',
    path: '/services',
    description: 'Airport transfers, cruise terminal pickups, and custom routes',
    keywords: ['services', 'airport', 'cruise', 'transfer', 'transportation'],
  },
  pricing: {
    title: 'Pricing & Rates',
    path: '/pricing',
    description: 'Transparent pricing for all transfer services',
    keywords: ['pricing', 'rates', 'cost', 'price', 'booking'],
  },
  dolomites: {
    title: 'Dolomites Transfers',
    path: '/dolomites',
    description: 'Private transfers to Dolomites mountain destinations',
    keywords: ['dolomites', 'mountains', 'cortina', 'skiing', 'hiking'],
  },
  contact: {
    title: 'Contact Us',
    path: '/contact',
    description: 'Get in touch for bookings and custom quotes',
    keywords: ['contact', 'booking', 'quote', 'email', 'phone'],
  },
};

export const relatedLinks: Record<string, string[]> = {
  '/': ['services', 'pricing', 'dolomites'],
  '/services': ['pricing', 'dolomites', 'contact'],
  '/pricing': ['services', 'dolomites', 'contact'],
  '/dolomites': ['services', 'pricing', 'contact'],
  '/contact': ['services', 'pricing', 'dolomites'],
};

export const getRelatedLinks = (currentPath: string): InternalLink[] => {
  const related = relatedLinks[currentPath] || [];
  return related.map(key => siteLinks[key]).filter(Boolean);
};

export const anchorTextVariations = {
  services: [
    'our transfer services',
    'professional transfer services',
    'available services',
    'transportation services',
    'private transfer options',
  ],
  pricing: [
    'view pricing',
    'transfer rates',
    'pricing information',
    'transparent rates',
    'get a quote',
  ],
  dolomites: [
    'Dolomites transfers',
    'mountain destinations',
    'Dolomites tours',
    'alpine transfers',
    'Cortina transfers',
  ],
  contact: [
    'contact us',
    'get in touch',
    'book now',
    'request a quote',
    'reach out',
  ],
};

export const keyPages = [
  {
    page: 'Home',
    path: '/',
    importance: 'High',
    currentLinks: ['Header navigation'],
    needsMoreLinks: true,
    suggestedSources: ['Footer', 'All page breadcrumbs', 'Service cards'],
  },
  {
    page: 'Services',
    path: '/services',
    importance: 'High',
    currentLinks: ['Header navigation'],
    needsMoreLinks: true,
    suggestedSources: ['Home hero CTA', 'Pricing page', 'Footer'],
  },
  {
    page: 'Pricing',
    path: '/pricing',
    importance: 'High',
    currentLinks: ['Header navigation'],
    needsMoreLinks: true,
    suggestedSources: ['Home hero', 'Services page', 'Contact page'],
  },
  {
    page: 'Dolomites',
    path: '/dolomites',
    importance: 'Medium',
    currentLinks: ['Header navigation'],
    needsMoreLinks: true,
    suggestedSources: ['Home destinations section', 'Services page', 'Footer'],
  },
  {
    page: 'Contact',
    path: '/contact',
    importance: 'High',
    currentLinks: ['Header navigation'],
    needsMoreLinks: true,
    suggestedSources: ['All pages footer', 'Pricing page', 'Services page'],
  },
];
