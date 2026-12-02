/**
 * Sends events to Google Analytics (only when GA is switched on in
 * src/config.yaml; otherwise these calls do nothing).
 *
 * Events you will see in GA (Reports → Engagement → Events):
 *   whatsapp_click, call_click, directions_click   (param "branch")
 *   generate_lead                                   (params "form", "method")
 */
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export const track = (name: string, params: Record<string, string> = {}) => {
  try {
    window.gtag?.('event', name, params);
  } catch {
    /* analytics must never break the page */
  }
};

/** Any element with data-track="whatsapp|call|directions" (+ data-branch) is counted when tapped. */
export function initContactTracking() {
  document.addEventListener(
    'click',
    (e) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>('[data-track]');
      if (!el) return;
      track(`${el.dataset.track}_click`, { branch: el.dataset.branch || 'unknown' });
    },
    { capture: true }
  );
}
