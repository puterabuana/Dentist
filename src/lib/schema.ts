import { site } from '../data/site';

const SITE = site.url;

// LocalBusiness / Dentist — full NAP, hours, geo. Used on Home + Contact.
export function dentistSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    '@id': `${SITE}/#dentist`,
    name: site.name,
    description: site.description,
    url: SITE,
    telephone: site.phone,
    email: site.email,
    image: `${SITE}/images/og-default.png`,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    openingHoursSpecification: site.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days,
      opens: h.open,
      closes: h.close,
    })),
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: site.rating.value,
      reviewCount: site.rating.count,
    },
    areaServed: 'South Austin, TX',
    sameAs: [site.social.facebook, site.social.instagram, site.social.google].filter(
      (u) => u && u !== '#'
    ),
  };
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE}/#organization`,
    name: site.name,
    url: SITE,
    logo: `${SITE}/images/logo.svg`,
    email: site.email,
    telephone: site.phone,
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE}/#website`,
    name: site.name,
    url: SITE,
    publisher: { '@id': `${SITE}/#organization` },
    inLanguage: 'en-US',
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE}${item.href}`,
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function serviceSchema(name: string, description: string, href: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: `${SITE}${href}`,
    serviceType: name,
    provider: { '@id': `${SITE}/#dentist` },
    areaServed: 'South Austin, TX',
  };
}

export function articleSchema(a: {
  title: string;
  description: string;
  href: string;
  datePublished: string;
  author: string;
  image?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    author: { '@type': 'Person', name: a.author },
    publisher: { '@id': `${SITE}/#organization` },
    datePublished: a.datePublished,
    dateModified: a.datePublished,
    mainEntityOfPage: `${SITE}${a.href}`,
    image: a.image ? `${SITE}${a.image}` : `${SITE}/images/og-default.png`,
  };
}

export function reviewsSchema(reviews: { body: string; author: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    '@id': `${SITE}/#dentist`,
    name: site.name,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: site.rating.value,
      reviewCount: site.rating.count,
      bestRating: 5,
    },
    review: reviews.map((r) => ({
      '@type': 'Review',
      reviewRating: { '@type': 'Rating', ratingValue: 5, bestRating: 5 },
      author: { '@type': 'Person', name: r.author },
      reviewBody: r.body,
    })),
  };
}
