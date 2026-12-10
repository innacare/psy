import type {Metadata} from 'next';
import Header from 'components/Header';
import Contacts from 'components/Contacts';
import {LINKS, PERSON_NAME, withBase} from 'config/site';

import './not-found.css';

export const metadata: Metadata = {
  title: `Сторінку не знайдено — ${PERSON_NAME}`,
  robots: {index: false, follow: true},
};

const NotFound = () => (
  <>
    <Header />
    <main className="nf wrap">
      <p className="nf__code" aria-hidden="true">
        404
      </p>
      <h1>Такої сторінки немає</h1>
      <p className="nf__text">
        Можливо, посилання застаріло або в адресі є помилка. Усе потрібне є на головній сторінці.
      </p>
      <nav className="nf__actions" aria-label="Куди перейти">
        <a className="btn" href={LINKS.bookingTelegram} target="_blank" rel="noreferrer" data-track="click_booking">
          Записатися на консультацію
        </a>
        <a className="btn btn--soft" href={withBase('/')}>
          На головну
        </a>
      </nav>
    </main>
    <Contacts />
  </>
);

export default NotFound;
