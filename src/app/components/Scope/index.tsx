import {Fragment} from 'react';
import {LINKS, withBase} from 'config/site';
import {scopeItems} from './utils';

import './style.css';

const Scope = () => (
  <section id="scope" aria-labelledby="scope-title">
    <div className="wrap">
      <div className="center">
        <div className="pill">Моя експертність та напрямки</div>
        <h2 id="scope-title">З чим я допомагаю впоратися</h2>
        <p className="lead">Кожна тема це окрема «книга», яку ми можемо відкрити разом.</p>
      </div>
      <ul className="shelf">
        {scopeItems.map(({text, details, icon, slug}, i) => (
          <Fragment key={text}>
            <li className="book">
              <div className="ic">
                <img
                  src={withBase(icon.replace('.webp', '-128.webp'))}
                  srcSet={`${withBase(icon.replace('.webp', '-128.webp'))} 128w, ${withBase(icon)} 240w`}
                  sizes="64px"
                  alt=""
                  width={64}
                  height={64}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3>
                {slug ? (
                  <a className="book__link" href={withBase(`/${slug}/`)}>
                    {text}
                  </a>
                ) : (
                  text
                )}
              </h3>
              <p>{details}</p>
              {slug && (
                <span className="book__more" aria-hidden="true">
                  Детальніше →
                </span>
              )}
            </li>
            {(i + 1) % 4 === 0 && <li className="row-board" aria-hidden="true" />}
          </Fragment>
        ))}
      </ul>
      <p className="center scope__abroad">
        Живете за кордоном?{' '}
        <a className="form-link" href={withBase('/psykholoh-za-kordonom/')}>
          Консультації українською онлайн
        </a>
      </p>
      <div className="center">
        <a className="btn" href={LINKS.bookingTelegram} target="_blank" rel="noreferrer" data-track="click_booking">
          Почати роботу
        </a>
      </div>
    </div>
  </section>
);

export default Scope;
