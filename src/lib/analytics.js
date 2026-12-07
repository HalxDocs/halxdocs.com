import { track } from "@vercel/analytics";

// Best-effort product analytics. Tracking failures must never break a click.
export function trackEvent(name, data = {}) {
  try {
    track(name, data);
  } catch {
    /* analytics is optional */
  }
}
