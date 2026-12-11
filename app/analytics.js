// Sends an event to Google Analytics 4 if the gtag snippet has loaded.
// Safe to call anywhere on the client: it does nothing when GA is blocked.
export function trackEvent(name, params = {}) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', name, params);
  }
}
