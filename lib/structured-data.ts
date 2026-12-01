import { business, formatAddressLine, hasAddress, hasOpeningHours } from '../content/business.ts';
import { packages } from '../content/packages.ts';
import { absoluteUrl } from './paths.ts';
import { site } from './site.ts';

/** BicycleStore schema.org data derived from site.config.json, content/business.ts and content/packages.ts. */
export function businessStructuredData() {
  const url = absoluteUrl('/');
  const openDays = business.hours.filter(entry => entry.opens && entry.closes);

  return {
    '@context': 'https://schema.org',
    '@type': 'BicycleStore',
    name: site.name,
    ...(site.description ? { description: site.description } : {}),
    email: business.email,
    ...(business.phone.trim() ? { telephone: business.phone.trim() } : {}),
    ...(url ? { url } : {}),
    ...(hasAddress(business.address)
      ? { address: formatAddressLine(business.address) }
      : {}),
    ...(hasOpeningHours(business.hours)
      ? {
          openingHoursSpecification: openDays.map(entry => ({
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: `https://schema.org/${entry.day}`,
            opens: entry.opens,
            closes: entry.closes,
          })),
        }
      : {}),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Tune-up packages',
      itemListElement: packages.map(pkg => ({
        '@type': 'Offer',
        price: String(pkg.priceUsd),
        priceCurrency: 'USD',
        availability: pkg.available
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
        itemOffered: {
          '@type': 'Service',
          name: pkg.name,
          description: pkg.summary,
        },
      })),
    },
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
