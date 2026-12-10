import type {Metadata} from 'next';
import Image from 'next/image';
import {FOP_NAME, LINKS, PAGE_URL, PERSON_NAME, PRICE, QUALIFICATION_SHORT, SOCIALS, withBase} from 'config/site';

import './style.css';

// Сторінка для шапок соцмереж (заміна Taplink/Linktree). Не індексується і не потрапляє в sitemap.
export const metadata: Metadata = {
  title: `${PERSON_NAME} — посилання`,
  description: `${QUALIFICATION_SHORT}. Онлайн-консультації, ${PRICE.minutes} хв.`,
  robots: {index: false, follow: true},
  alternates: {canonical: `${PAGE_URL}links/`},
};

const socials = SOCIALS.filter(({id}) => id !== 'telegram');

const Links = () => (
  <main className="links">
    <Image
      className="links__photo"
      src={withBase('/images/about.webp')}
      alt={`${PERSON_NAME}, психолог`}
      width={900}
      height={987}
      sizes="120px"
      priority
    />
    <h1>{PERSON_NAME}</h1>
    <p className="links__q">{QUALIFICATION_SHORT}</p>
    <p className="links__price">
      Онлайн-консультація · {PRICE.minutes} хв · {PRICE.amount}&nbsp;грн
    </p>

    <nav className="links__list" aria-label="Посилання">
      <a className="btn" href={LINKS.bookingTelegram} target="_blank" rel="noreferrer" data-track="click_booking">
        Записатися на консультацію
      </a>
      <a className="btn btn--soft" href={LINKS.form} target="_blank" rel="noreferrer" data-track="click_form">
        Залишити заявку
      </a>
      <a className="btn btn--soft" href={withBase('/')} data-track="click_about">
        Про мене
      </a>
      {socials.map(({id, name, href}) => (
        <a
          key={id}
          className="btn btn--soft"
          href={href}
          target="_blank"
          rel="noreferrer me"
          data-track={`click_${id}`}
        >
          <Image src={withBase(`/images/${id}_vector.svg`)} alt="" width={22} height={22} />
          {name}
        </a>
      ))}
    </nav>

    <p className="links__legal">
      {FOP_NAME} · <a href={withBase('/privacy/')}>Політика конфіденційності</a>
    </p>
  </main>
);

export default Links;
