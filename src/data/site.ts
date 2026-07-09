// Single source of truth for NAP + global site data.
// Keep consistent everywhere — this feeds LocalBusiness/Dentist schema.

export const site = {
  name: 'Fernwood Dental',
  legalName: 'Fernwood Dental',
  tagline: 'Gentle dentistry, done right.',
  description:
    'Calm, modern dentistry for the whole family in South Austin. Same-day emergencies, most insurance accepted, and anxiety-friendly care.',
  url: 'https://fernwooddentalcare.com',
  lastUpdated: '2026-07-09',
  email: 'hello@fernwooddentalcare.com',
  phone: '(512) 555-0142',
  phoneHref: 'tel:+15125550142',
  address: {
    street: '1408 Larchmont Ave, Suite 5',
    locality: 'Austin',
    region: 'TX',
    postalCode: '78704',
    country: 'US',
  },
  geo: {
    latitude: 30.2451,
    longitude: -97.7686,
  },
  hours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], open: '08:00', close: '17:00' },
    { days: ['Friday'], open: '08:00', close: '14:00' },
  ],
  hoursHuman: [
    { label: 'Monday – Thursday', value: '8:00 AM – 5:00 PM' },
    { label: 'Friday', value: '8:00 AM – 2:00 PM' },
    { label: 'Saturday – Sunday', value: 'Closed' },
  ],
  rating: {
    value: 4.9,
    count: 120,
  },
  social: {
    facebook: '#',
    instagram: '#',
    google: '#',
  },
} as const;

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services/' },
  { label: 'About', href: '/about/' },
  { label: 'New Patients', href: '/new-patients/' },
  { label: 'Reviews', href: '/reviews/' },
  { label: 'Contact', href: '/contact/' },
];

export const services = [
  {
    title: 'General & Preventive',
    href: '/services/general-preventive/',
    icon: 'shield-check',
    summary:
      'Routine exams, cleanings, and honest advice that keep small problems from becoming big ones.',
  },
  {
    title: 'Cosmetic',
    href: '/services/cosmetic/',
    icon: 'sparkles',
    summary:
      'Whitening, veneers, and smile makeovers that look natural — never overdone.',
  },
  {
    title: 'Clear Aligners',
    href: '/services/clear-aligners/',
    icon: 'align-center',
    summary:
      'Straighter teeth with clear, removable aligners and no metal in sight.',
  },
  {
    title: 'Emergency Care',
    href: '/services/emergency/',
    icon: 'phone-call',
    summary:
      'Same-day slots for pain, chips, and lost fillings. Call us first thing.',
  },
];
