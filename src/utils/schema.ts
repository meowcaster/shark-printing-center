/**
 * Schema.org data so Google understands the business and each branch
 * (name, address, phone, hours, map pin). Built only from src/data/business.ts.
 */
import { SITE } from 'astrowind:config';
import { business, type Branch } from '~/data/business';
import { href, type Lang } from '~/i18n/ui';
import { hoursSchema } from '~/utils/biz';

import ogImage from '~/assets/images/og-shark.png';

const abs = (path: string) => new URL(path, SITE.site).toString();
const orgId = `${abs(href('/', 'ar'))}#organization`;

const intlPhone = (p: string) => (p.startsWith('0') ? `+20${p.slice(1)}` : p);

/** Every name people might search for, in both languages. */
const allNames = () => [
  ...new Set([business.fullName.ar, business.fullName.en, business.name.ar, ...business.seo.alternateNames]),
];

/** What the shop does, in the page's language (helps "printing" and "مطبعة" searches match). */
const searchInfo = (lang: Lang) => ({
  description: business.seo.homeDescription[lang],
  keywords: business.seo.keywords[lang].join(', '),
  knowsAbout: business.services.map((s) => s.title[lang]),
  image: abs(ogImage.src),
  sameAs: [business.social.facebook].filter(Boolean),
});

export const branchSchema = (b: Branch, lang: Lang) => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${abs(href(`/branches/${b.slug}`, 'ar'))}#place`,
  name: `${business.name[lang]} – ${b.name[lang]}`,
  alternateName: allNames(),
  url: abs(href(`/branches/${b.slug}`, lang)),
  ...searchInfo(lang),
  parentOrganization: { '@id': orgId },
  ...(b.phone ? { telephone: intlPhone(b.phone) } : {}),
  address: {
    '@type': 'PostalAddress',
    streetAddress: b.address[lang],
    addressLocality: lang === 'ar' ? 'بورفؤاد' : 'Port Fouad',
    addressRegion: lang === 'ar' ? 'بورسعيد' : 'Port Said',
    addressCountry: 'EG',
  },
  ...(b.geo ? { geo: { '@type': 'GeoCoordinates', latitude: b.geo.lat, longitude: b.geo.lng }, hasMap: b.mapUrl } : {}),
  openingHoursSpecification: hoursSchema(b.hours),
  areaServed: business.city[lang],
  paymentAccepted: business.payments.map((p) => p.label.en).join(', '),
});

export const organizationSchema = (lang: Lang) => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': orgId,
  name: business.fullName[lang],
  alternateName: allNames(),
  url: abs(href('/', lang)),
  ...searchInfo(lang),
  ...(business.email ? { email: business.email } : {}),
  department: business.branches.map((b) => ({ '@id': `${abs(href(`/branches/${b.slug}`, 'ar'))}#place` })),
});
