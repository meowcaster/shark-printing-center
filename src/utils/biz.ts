import type { Branch, OpeningHours } from '~/data/business';
import { LOCALE, num, type Lang } from '~/i18n/ui';

/** wa.me link with an optional pre-filled message. Empty string when no number. */
export const waLink = (number: string, text?: string) =>
  number ? `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}` : '';

/** tel: link in international format (Egyptian 01x… -> +201x…). */
export const telLink = (phone: string) => (phone ? `tel:${phone.startsWith('0') ? `+20${phone.slice(1)}` : phone}` : '');

/** Directions from wherever the visitor is to the branch. */
export const directionsLink = (branch: Branch) =>
  branch.geo
    ? `https://www.google.com/maps/dir/?api=1&destination=${branch.geo.lat},${branch.geo.lng}`
    : branch.mapUrl;

export const mapEmbed = (branch: Branch) =>
  branch.geo ? `https://maps.google.com/maps?q=${branch.geo.lat},${branch.geo.lng}&z=16&output=embed` : '';

/** "01010162020" -> "0101 016 2020" for display. */
export const prettyPhone = (phone: string, lang: Lang) =>
  num(phone.replace(/^(\d{4})(\d{3})(\d{4})$/, '$1 $2 $3'), lang);

// ---------------------------------------------------------------------------
// Opening hours

/** Egyptian week order: Saturday first. JS day numbers (0 = Sunday). */
const WEEK = [6, 0, 1, 2, 3, 4, 5];

const dayName = (day: number, lang: Lang) =>
  new Intl.DateTimeFormat(LOCALE[lang], { weekday: 'long', timeZone: 'UTC' }).format(
    new Date(Date.UTC(2024, 0, 7 + day)) // 7 Jan 2024 was a Sunday
  );

const timeLabel = (hhmm: string, lang: Lang) => {
  if (hhmm === '00:00') return lang === 'ar' ? 'منتصف الليل' : 'midnight';
  const [h, m] = hhmm.split(':').map(Number);
  return new Intl.DateTimeFormat(LOCALE[lang], {
    hour: 'numeric',
    minute: m ? '2-digit' : undefined,
    hour12: true,
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(2024, 0, 7, h, m)));
};

/** Collapse days into ranges in Egyptian week order: [6,0,1,2,3,4] -> "Saturday – Thursday". */
const dayRanges = (days: number[], lang: Lang) => {
  const idx = days.map((d) => WEEK.indexOf(d)).sort((a, b) => a - b);
  const ranges: string[] = [];
  let start = idx[0];
  let prev = idx[0];
  for (const i of [...idx.slice(1), Infinity]) {
    if (i === prev + 1) {
      prev = i;
      continue;
    }
    const a = dayName(WEEK[start], lang);
    const b = dayName(WEEK[prev], lang);
    ranges.push(start === prev ? a : `${a} – ${b}`);
    start = prev = i;
  }
  return ranges.join(lang === 'ar' ? '، ' : ', ');
};

export const formatHours = (hours: OpeningHours[], lang: Lang) =>
  hours.map((h) => ({
    days: dayRanges(h.days, lang),
    time: `${timeLabel(h.open, lang)} – ${timeLabel(h.close, lang)}`,
  }));

/** Schema.org openingHoursSpecification. */
export const hoursSchema = (hours: OpeningHours[]) => {
  const names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return hours.map((h) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: h.days.map((d) => `https://schema.org/${names[d]}`),
    opens: h.open,
    closes: h.close,
  }));
};
