import { getCookie, setCookie, deleteCookie } from "@/utils/cookies";

export const CONSENT_COOKIE_NAME = "wells_cookie_consent_v1";
export const ANALYTICS_COOKIE_NAME = "wells_analytics_enabled";
export const PREFERENCES_COOKIE_NAME = "wells_preferences_enabled";
export const MARKETING_COOKIE_NAME = "wells_marketing_enabled";
export const COOKIE_MAX_AGE = 365 * 24 * 60 * 60; // 1 year

export const DEFAULT_COOKIE_CATEGORIES = {
  necessary: true,
  preferences: false,
  analytics: false,
  marketing: false,
};

export const ALL_COOKIE_CATEGORIES = {
  necessary: true,
  preferences: true,
  analytics: true,
  marketing: true,
};

function normalizeCategories(categories, type) {
  if (categories && typeof categories === "object") {
    return {
      ...DEFAULT_COOKIE_CATEGORIES,
      ...categories,
      necessary: true,
    };
  }

  return type === "accepted" ? ALL_COOKIE_CATEGORIES : DEFAULT_COOKIE_CATEGORIES;
}

export function getSavedConsent() {
  const raw = getCookie(CONSENT_COOKIE_NAME);
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw);
    if (parsed && (parsed.type === "accepted" || parsed.type === "necessary" || parsed.type === "custom")) {
      return {
        ...parsed,
        categories: normalizeCategories(parsed.categories, parsed.type),
      };
    }
  } catch {
    // malformed cookie; ignore
  }

  return null;
}

export function applyCookieConsent(consent) {
  if (!consent) {
    return;
  }

  const categories = normalizeCategories(consent.categories, consent.type);

  if (categories.analytics) {
    setCookie(ANALYTICS_COOKIE_NAME, "true", COOKIE_MAX_AGE);
  } else {
    deleteCookie(ANALYTICS_COOKIE_NAME);
  }

  if (categories.preferences) {
    setCookie(PREFERENCES_COOKIE_NAME, "true", COOKIE_MAX_AGE);
  } else {
    deleteCookie(PREFERENCES_COOKIE_NAME);
  }

  if (categories.marketing) {
    setCookie(MARKETING_COOKIE_NAME, "true", COOKIE_MAX_AGE);
  } else {
    deleteCookie(MARKETING_COOKIE_NAME);
  }
}

export function saveCookieConsent(type, categories) {
  const normalizedCategories = normalizeCategories(categories, type);
  const payload = {
    type,
    categories: normalizedCategories,
    timestamp: new Date().toISOString(),
  };

  setCookie(CONSENT_COOKIE_NAME, JSON.stringify(payload), COOKIE_MAX_AGE);
  applyCookieConsent(payload);

  return payload;
}

export function clearCookieConsent() {
  deleteCookie(CONSENT_COOKIE_NAME);
  deleteCookie(ANALYTICS_COOKIE_NAME);
  deleteCookie(PREFERENCES_COOKIE_NAME);
  deleteCookie(MARKETING_COOKIE_NAME);
}

export function isAnalyticsAllowed() {
  const consent = getSavedConsent();
  return Boolean(consent?.categories?.analytics);
}
