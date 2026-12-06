/**
 * Schema.org JSON-LD Components
 * Schemas reutilizáveis para SEO
 */
import { siteConfig } from '../config/site';

const { url: siteUrl, schema, psychologist, contact, locations } = siteConfig;

// Schema base para todas as páginas
export const webPageSchema = (props: {
  title: string;
  description: string;
  canonicalURL: string;
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  section?: string;
  tags?: string[];
}) => {
  const {
    title,
    description,
    canonicalURL = '/',
    image = '/og-image.jpg',
    type = 'website',
    publishedTime,
    modifiedTime,
    author = psychologist.name,
    section = 'Psicologia',
    tags = ['psicologia', 'terapia', 'TCC', 'ansiedade', 'autoestima', 'depressão', 'conflitos'],
  } = props;

  const fullImageUrl = image.startsWith('http') ? image : `${siteUrl}${image}`;
  const pageUrl = canonicalURL.startsWith('http') ? canonicalURL : `${siteUrl}${canonicalURL}`;

  return {
    '@context': 'https://schema.org',
    '@type': type === 'article' ? 'Article' : 'WebPage',
    name: title,
    description: description,
    url: pageUrl,
    image: fullImageUrl,
    author: {
      '@type': 'Person',
      name: author,
      url: siteUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Claudete Nunes - Psicologia',
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/logo.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': pageUrl,
    },
    ...(publishedTime && { datePublished: publishedTime }),
    ...(modifiedTime && { dateModified: modifiedTime }),
    ...(type === 'article' && {
      articleSection: section,
      keywords: tags.join(', '),
    }),
  };
};

// Schema LocalBusiness / Psychologist para homepage
export const localBusinessSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Psychologist',
  name: psychologist.name,
  alternateName: `Psicóloga ${psychologist.name}`,
  description: `Psicóloga clínica com ${psychologist.experienceYears} anos de experiência. Terapia Cognitivo-Comportamental (TCC) para ansiedade, autoestima, depressão e conflitos. Atendimento online para todo o Brasil e presencial às quartas-feiras na Penha, Zona Leste SP.`,
  url: siteUrl,
  telephone: contact.telephone,
  image: `${siteUrl}/images/claudete-hero.jpeg`,
  logo: `${siteUrl}/logo.png`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: locations.presencial.neighborhood,
    addressLocality: locations.presencial.city,
    addressRegion: locations.presencial.state,
    addressCountry: locations.presencial.country,
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: locations.presencial.latitude,
    longitude: locations.presencial.longitude,
  },
  priceRange: schema.priceRange,
  currenciesAccepted: schema.currenciesAccepted,
  paymentAccepted: schema.paymentAccepted,
  areaServed: {
    '@type': 'GeoCircle',
    geoMidpoint: {
      '@type': 'GeoCoordinates',
      latitude: locations.presencial.latitude,
      longitude: locations.presencial.longitude,
    },
    geoRadius: schema.areaServedRadius,
  },
  knowsAbout: schema.knowsAbout,
  sameAs: [
    siteConfig.social?.instagram,
    siteConfig.social?.whatsapp,
  ].filter(Boolean),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Serviços de Psicoterapia',
    itemListElement: schema.services.map((service, index) => ({
      '@type': 'Offer',
      position: index + 1,
      itemOffered: {
        '@type': 'Service',
        name: service.name,
        description: service.description,
      },
    })),
  },
});

// Schema FAQPage
export const faqPageSchema = (faq: Array<{ q: string; a: string }>) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  })),
});

// Schema Service para página de psicóloga online
export const onlineServiceSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Psicoterapia Online',
  serviceType: 'Psicoterapia online',
  description: 'Atendimento psicológico online por videochamada para adultos, com base na Terapia Cognitivo-Comportamental (TCC).',
  provider: {
    '@type': 'Psychologist',
    name: psychologist.name,
    telephone: contact.telephone,
    url: siteUrl,
  },
  areaServed: {
    '@type': 'Country',
    name: 'Brasil',
  },
  availableChannel: {
    '@type': 'ServiceChannel',
    serviceUrl: `${siteUrl}/psicologaonline/`,
    servicePhone: contact.telephone,
  },
});