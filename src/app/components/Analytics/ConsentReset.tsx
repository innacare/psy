'use client';

import {CONSENT_KEY, CONSENT_RESET_EVENT} from './track';

const ConsentReset = () => {
  const reset = () => {
    try {
      localStorage.removeItem(CONSENT_KEY);
    } catch {
      return;
    }
    window.dispatchEvent(new Event(CONSENT_RESET_EVENT));
  };

  return (
    <button type="button" className="btn btn--soft" onClick={reset}>
      Змінити налаштування cookies
    </button>
  );
};

export default ConsentReset;
