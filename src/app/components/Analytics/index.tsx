'use client';

import {useEffect, useState} from 'react';
import Script from 'next/script';
import {useReportWebVitals} from 'next/web-vitals';
import {withBase} from 'config/site';
import {CONSENT_KEY, CONSENT_RESET_EVENT, Consent, readConsent, track} from './track';

import './style.css';

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID;

const gaInit = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`;
const clarityInit = `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");`;

// Кліки по елементах з data-track, faq_open, scroll_75.
const useEvents = (enabled: boolean) => {
  useEffect(() => {
    if (!enabled) return undefined;

    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element).closest<HTMLElement>('[data-track]');
      if (!el?.dataset.track) return;
      const href = el.getAttribute('href');
      track(el.dataset.track, href ? {link_url: href} : undefined);
    };

    const onToggle = (e: Event) => {
      const details = e.target as HTMLDetailsElement;
      if (details.tagName !== 'DETAILS' || !details.open || !details.closest('#faq')) return;
      track('faq_open', {question: details.querySelector('summary')?.textContent ?? ''});
    };

    const onScroll = () => {
      const {scrollHeight} = document.documentElement;
      if ((window.scrollY + window.innerHeight) / scrollHeight < 0.75) return;
      track('scroll_75');
      window.removeEventListener('scroll', onScroll);
    };

    document.addEventListener('click', onClick);
    document.addEventListener('toggle', onToggle, true);
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('toggle', onToggle, true);
      window.removeEventListener('scroll', onScroll);
    };
  }, [enabled]);
};

// Core Web Vitals реальних відвідувачів у GA4 (події LCP, INP, CLS). Без згоди track нічого не надсилає.
// Колбек поза компонентом: стабільне посилання, інакше хук перереєструє слухачів і події задвояться.
const VITALS = new Set(['LCP', 'INP', 'CLS']);

const reportVitals: Parameters<typeof useReportWebVitals>[0] = ({name, value, id, rating}) => {
  if (!VITALS.has(name)) return;
  track(name, {
    value: Math.round(name === 'CLS' ? value * 1000 : value),
    metric_id: id,
    metric_value: value,
    metric_rating: rating,
    non_interaction: true,
  });
};

const Analytics = () => {
  useReportWebVitals(reportVitals);

  const [consent, setConsent] = useState<Consent | null | undefined>(undefined);
  const enabled = Boolean(GA_ID || CLARITY_ID);
  const granted = enabled && consent === 'granted';

  useEffect(() => {
    setConsent(readConsent());
    const onReset = () => setConsent(null);
    window.addEventListener(CONSENT_RESET_EVENT, onReset);
    return () => window.removeEventListener(CONSENT_RESET_EVENT, onReset);
  }, []);

  useEvents(granted);

  const decide = (value: Consent) => {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch {
      // приватний режим: вибір діє до перезавантаження
    }
    // Скрипти аналітики вже на сторінці: вивантажити їх можна лише перезавантаженням.
    if (value === 'denied' && (window as unknown as {gtag?: unknown; clarity?: unknown}).gtag) {
      window.location.reload();
      return;
    }
    setConsent(value);
  };

  if (!enabled) return null;

  return (
    <>
      {granted && GA_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {gaInit}
          </Script>
        </>
      )}
      {granted && CLARITY_ID && (
        <Script id="clarity-init" strategy="afterInteractive">
          {clarityInit}
        </Script>
      )}
      {consent === null && (
        <div className="consent" role="dialog" aria-label="Згода на cookies">
          <p>
            Сайт використовує cookies для аналітики, щоб розуміти, що зручно відвідувачам. Без вашої згоди аналітика
            не вмикається. <a href={withBase('/privacy/')}>Детальніше</a>
          </p>
          <div className="consent__btns">
            <button type="button" className="btn btn--soft" onClick={() => decide('denied')}>
              Відхилити
            </button>
            <button type="button" className="btn" onClick={() => decide('granted')}>
              Прийняти
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Analytics;
