/**
 * Browser-side helpers for branches: "open now" status (Cairo time) and
 * distance from the visitor. Used by the branch picker and branch cards.
 */

export type Hours = { days: number[]; open: string; close: string }[];
export type Coords = { lat: number; lng: number };

const DAY: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
const toMin = (s: string) => {
  const [h, m] = s.split(':').map(Number);
  return h * 60 + m;
};

/** Current weekday + minutes past midnight in Egypt, whatever the visitor's clock says. */
export function cairoNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Africa/Cairo',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  return { day: DAY[get('weekday')], mins: Number(get('hour')) * 60 + Number(get('minute')) };
}

export function isOpen(hours: Hours, now = cairoNow()) {
  return hours.some((h) => {
    const open = toMin(h.open);
    const close = toMin(h.close);
    if (close > open) return h.days.includes(now.day) && now.mins >= open && now.mins < close;
    // Closes after midnight
    const prev = (now.day + 6) % 7;
    return (h.days.includes(now.day) && now.mins >= open) || (h.days.includes(prev) && now.mins < close);
  });
}

/** Paint every [data-open-status] element inside `root` as open/closed. */
export function paintOpenStatus(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-open-status]').forEach((el) => {
    const hours = JSON.parse(el.dataset.hours || '[]') as Hours;
    const open = isOpen(hours);
    el.dataset.state = open ? 'open' : 'closed';
    const label = el.querySelector<HTMLElement>('[data-label]');
    if (label) label.textContent = (open ? el.dataset.openLabel : el.dataset.closedLabel) || '';
    el.hidden = false;
  });
}

/** Great-circle distance in km. */
export function distanceKm(a: Coords, b: Coords) {
  const R = 6371;
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

// ---------------------------------------------------------------------------
// Visitor location: asked only after a tap, kept in this tab for 10 minutes.

const KEY = 'visitor-coords';
const MAX_AGE = 10 * 60 * 1000;

export function cachedCoords(): Coords | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    const { lat, lng, t } = JSON.parse(raw);
    return Date.now() - t < MAX_AGE ? { lat, lng } : null;
  } catch {
    return null;
  }
}

export async function geoPermission(): Promise<PermissionState | 'unknown'> {
  try {
    const status = await navigator.permissions?.query({ name: 'geolocation' as PermissionName });
    return status?.state ?? 'unknown';
  } catch {
    return 'unknown';
  }
}

export function locate(): Promise<Coords> {
  return new Promise((resolve, reject) => {
    if (!('geolocation' in navigator)) return reject(new Error('unsupported'));
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        try {
          sessionStorage.setItem(KEY, JSON.stringify({ ...coords, t: Date.now() }));
        } catch {
          /* private mode: fine */
        }
        resolve(coords);
      },
      (err) => reject(err),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: MAX_AGE }
    );
  });
}
