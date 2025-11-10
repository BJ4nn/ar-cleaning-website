const CONSENT_STORAGE_KEY = 'cookieConsent';
const GA_MEASUREMENT_ID = 'G-T8GQ2SB55P';
const GOOGLE_ADS_ID = 'AW-16566671427';
const GOOGLE_ADS_CONVERSION_ID = 'AW-16566671427/KWGHCKHxzM0ZEMOwzds9';

type ConsentPreference = {
  analytics: boolean;
  marketing: boolean;
};

type StoredConsent = ConsentPreference & {
  ts: number;
};

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
    gtag_report_conversion?: (url?: string) => boolean;
  }
}

let gtagInitialized = false;

const defaultConsent: ConsentPreference = {
  analytics: false,
  marketing: false
};

function ensureWindow(): Window | null {
  if (typeof window === 'undefined') {
    return null;
  }

  window.dataLayer = window.dataLayer || [];
  return window;
}

function ensureGtag() {
  const win = ensureWindow();
  if (!win) {
    return null;
  }

  if (!win.gtag) {
    win.gtag = (...args: unknown[]) => {
      win.dataLayer.push(args);
    };
  }

  return win.gtag;
}

export function getStoredConsent(): StoredConsent | null {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) {
      return null;
    }

    const parsed = JSON.parse(raw) as StoredConsent;

    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      typeof parsed.analytics === 'boolean' &&
      typeof parsed.marketing === 'boolean' &&
      typeof parsed.ts === 'number'
    ) {
      return parsed;
    }

    return null;
  } catch (error) {
    console.warn('[consent] Failed to parse stored consent', error);
    return null;
  }
}

export function getConsent(): ConsentPreference {
  const stored = getStoredConsent();
  if (!stored) {
    return { ...defaultConsent };
  }

  return {
    analytics: stored.analytics,
    marketing: stored.marketing
  };
}

export function saveConsent(preferences: ConsentPreference): StoredConsent | null {
  if (typeof window === 'undefined') {
    return null;
  }

  const stored: StoredConsent = {
    ...preferences,
    ts: Date.now()
  };

  window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(stored));
  return stored;
}

export function clearConsent() {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.removeItem(CONSENT_STORAGE_KEY);
}

export function loadScript(src: string, id: string): Promise<void> {
  if (typeof document === 'undefined') {
    return Promise.resolve();
  }

  return new Promise((resolve, reject) => {
    const existing = document.getElementById(id) as HTMLScriptElement | null;

    if (existing) {
      if (existing.hasAttribute('data-loaded')) {
        resolve();
        return;
      }

      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error(`Failed to load script ${src}`)), { once: true });
      return;
    }

    const script = document.createElement('script');
    script.src = src;
    script.id = id;
    script.async = true;

    script.addEventListener('load', () => {
      script.setAttribute('data-loaded', 'true');
      resolve();
    });

    script.addEventListener('error', () => {
      reject(new Error(`Failed to load script ${src}`));
    });

    document.head.appendChild(script);
  });
}

function configureMarketingHandlers(gtag: (...args: unknown[]) => void) {
  if (typeof window === 'undefined') {
    return;
  }

  if (!GOOGLE_ADS_ID || !GOOGLE_ADS_CONVERSION_ID) {
    return;
  }

  window.gtag_report_conversion = (url?: string) => {
    const callback = () => {
      if (typeof url !== 'undefined') {
        window.location.href = url;
      }
    };

    gtag('event', 'conversion', {
      send_to: GOOGLE_ADS_CONVERSION_ID,
      value: 1.0,
      currency: 'EUR',
      event_callback: callback
    });

    return false;
  };
}

function teardownMarketingHandlers() {
  if (typeof window === 'undefined') {
    return;
  }

  if (window.gtag_report_conversion) {
    delete window.gtag_report_conversion;
  }
}

async function ensureGtagLoaded() {
  await loadScript(
    `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`,
    'ga4-base-script'
  );

  const gtag = ensureGtag();

  if (gtag && !gtagInitialized) {
    gtag('js', new Date());
    gtagInitialized = true;
  }

  return gtag;
}

export async function applyConsent(preferences: ConsentPreference) {
  const gtag = ensureGtag();

  if (gtag) {
    gtag('consent', 'update', {
      ad_storage: preferences.marketing ? 'granted' : 'denied',
      ad_user_data: preferences.marketing ? 'granted' : 'denied',
      ad_personalization: preferences.marketing ? 'granted' : 'denied',
      analytics_storage: preferences.analytics ? 'granted' : 'denied'
    });
  }

  if (!preferences.analytics && !preferences.marketing) {
    teardownMarketingHandlers();
    return;
  }

  const loadedGtag = await ensureGtagLoaded();
  if (!loadedGtag) {
    return;
  }

  if (preferences.analytics && GA_MEASUREMENT_ID) {
    loadedGtag('config', GA_MEASUREMENT_ID, {
      anonymize_ip: true
    });
  }

  if (preferences.marketing && GOOGLE_ADS_ID) {
    loadedGtag('config', GOOGLE_ADS_ID);
    configureMarketingHandlers(loadedGtag);
  } else {
    teardownMarketingHandlers();
  }
}

export type { ConsentPreference, StoredConsent };
