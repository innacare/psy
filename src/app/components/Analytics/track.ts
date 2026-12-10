// Події GA4. Поки відвідувач не дав згоду, gtag не завантажений і track нічого не робить.
type Params = Record<string, string | number | boolean>;
type Gtag = (command: 'event', name: string, params?: Params) => void;

export const CONSENT_KEY = 'cookie-consent';
export const CONSENT_RESET_EVENT = 'cookie-consent-reset';

export type Consent = 'granted' | 'denied';

export const readConsent = (): Consent | null => {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === 'granted' || value === 'denied' ? value : null;
  } catch {
    return null;
  }
};

export const track = (name: string, params?: Params) => {
  const {gtag} = window as unknown as {gtag?: Gtag};
  gtag?.('event', name, params);
};
