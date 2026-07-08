import { site } from '../data/site';

const SITE = site.url;
const socialProfiles = [site.social.facebook, site.social.instagram, site.social.google].filter(
  (u) => u && u !== '#'
);

// LocalBusiness / Dentist — full NAP, hours, geo. Used on Home + Contact.
export function dentistSchema() {
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    '@id': `${SITE}/#dentist`,
    name: site.name,
    description: site.description,
    url: SITE,
    telephone: site.phone,
    image: `${SITE}/images/og-default.png`,
    priceRange: '$$',
    medicalSpecialty: 'Dentistry',
    currenciesAccepted: 'USD',
    paymentAccepted: 'Cash, Credit Card, Insurance',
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
      bestRating: 5,
      worstRating: 1,
    },
    areaServed: 'South Austin, TX',
  };

  if (socialProfiles.length > 0) {
    data.sameAs = socialProfiles;
  }

  return data;
}

export function organizationSchema() {
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE}/#organization`,
    name: site.name,
    url: SITE,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE}/images/logo.svg`,
      width: 260,
      height: 64,
    },
    telephone: site.phone,
  };

  if (socialProfiles.length > 0) {
    data.sameAs = socialProfiles;
  }

  return data;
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

export function webPageSchema(page: { title: string; description: string; pathname: string }) {
  const url = new URL(page.pathname, SITE).href;

  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    isPartOf: { '@id': `${SITE}/#website` },
    about: { '@id': `${SITE}/#dentist` },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: `${SITE}/images/og-default.png`,
    },
    dateModified: site.lastUpdated,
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
