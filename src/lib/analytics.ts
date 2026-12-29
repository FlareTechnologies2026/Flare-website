export type AnalyticsEvent =
  | 'generate_lead'
  | 'click_booking'
  | 'click_whatsapp'
  | 'click_call'
  | 'click_email'
  | 'form_start'
  | 'form_error'
  | 'click_cta'

export type AnalyticsParams = Record<string, string | number | boolean | undefined>

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
  }
}

/**
 * Push an event to the GTM dataLayer only.
 * GA4 is configured inside GTM, so do not call window.gtag here:
 * a direct gtag loader alongside GTM would double-count events.
 */
export function trackEvent(event: AnalyticsEvent, params: AnalyticsParams = {}) {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({
    event,
    ...params,
    page_path: window.location.pathname,
  })
}
