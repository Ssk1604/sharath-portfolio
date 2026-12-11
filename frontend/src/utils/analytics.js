import { api } from '../services/api';

const VISITOR_KEY = 'sharath_visitor_id';
const PAGE_VIEW_LOGGED_KEY = 'sharath_pv_logged';

function getVisitorId() {
  const generateId = () =>
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : `vis_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;

  try {
    let id = localStorage.getItem(VISITOR_KEY);
    if (!id) {
      id = generateId();
      localStorage.setItem(VISITOR_KEY, id);
    }
    return id;
  } catch {
    try {
      let id = sessionStorage.getItem(VISITOR_KEY);
      if (!id) {
        id = generateId();
        sessionStorage.setItem(VISITOR_KEY, id);
      }
      return id;
    } catch {
      return generateId();
    }
  }
}

function getDeviceType() {
  if (typeof window === 'undefined') return 'Desktop';
  const width = window.innerWidth;
  if (width < 768) return 'Mobile';
  if (width < 1024) return 'Tablet';
  return 'Desktop';
}

function getReferrerSource() {
  if (typeof document === 'undefined' || !document.referrer) return 'Direct';
  try {
    const refUrl = new URL(document.referrer);
    if (refUrl.origin === window.location.origin) return 'Direct';
    return refUrl.hostname.replace(/^www\./, '') || 'Direct';
  } catch {
    return 'Direct';
  }
}

function isAdminRoute() {
  if (typeof window === 'undefined') return true;
  return window.location.pathname.startsWith('/admin');
}

export function trackEvent(eventType, target = null) {
  if (isAdminRoute()) return;
  try {
    api
      .trackAnalytics({
        session_id: getVisitorId(),
        event_type: eventType,
        target: target || null,
        referrer: getReferrerSource(),
        device_type: getDeviceType(),
      })
      .catch(() => {
        // Silently ignore analytics failures so public UX is never affected
      });
  } catch {
    // No-op
  }
}

export function trackPageViewOnce() {
  if (isAdminRoute()) return;
  try {
    if (sessionStorage.getItem(PAGE_VIEW_LOGGED_KEY)) return;
    sessionStorage.setItem(PAGE_VIEW_LOGGED_KEY, '1');
  } catch {
    // Proceed even if sessionStorage is restricted
  }
  trackEvent('page_view', window.location.pathname || '/');
}
