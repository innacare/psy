import {LINKS, PAGE_URL, PERSON_NAME, PRICE, QUALIFICATION_SHORT, SITE_ORIGIN, withBase} from 'config/site';
import {Landing as LandingData, landings} from 'config/landings';

import 'components/Faq/style.css';
import './style.css';

const personId = `${PAGE_URL}#person`;

// Нерозривний пробіл після однолітерних прийменників і сполучників, щоб вони не висіли в кінці рядка.
const nbsp = (text: string) => text.replace(/(?<=^|[\s(«])([уівзаоїУІВЗАО])\s/g, '$1\u00A0');

const jsonLd = (landing: LandingData, url: string) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: landing.h1,
      description: landing.description,
      url,
      serviceType: 'Психологічна консультація онлайн',
      ...(landing.slug === 'psykholoh-za-kordonom' ? {} : {areaServed: 'UA'}),
      availableChannel: {'@type': 'ServiceChannel', serviceUrl: LINKS.bookingTelegram},
      provider: {'@type': 'Person', '@id': personId, name: PERSON_NAME, url: PAGE_URL},
      offers: {
        '@type': 'Offer',
        price: PRICE.amount,
        priceCurrency: PRICE.currency,
        url: `${PAGE_URL}#conditions`,
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: landing.faq.map(({question, answer}) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: {'@type': 'Answer', text: answer},
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {'@type': 'ListItem', position: 1, name: 'Головна', item: PAGE_URL},
        {'@type': 'ListItem', position: 2, name: landing.nav, item: url},
      ],
    },
  ],
});

const Landing = ({landing}: {landing: LandingData}) => {
  const url = `${SITE_ORIGIN}${withBase(`/${landing.slug}/`)}`;
  const related = landings.filter(({slug}) => slug !== landing.slug);

  return (
    <main className="landing">
      <div className="wrap">
        <nav className="crumbs" aria-label="Навігаційний ланцюжок">
          <a href={withBase('/')}>Головна</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{landing.nav}</span>
        </nav>

        <header className="landing__hero">
          <a className="landing__author" href={withBase('/#about')}>
            <img src={withBase('/images/about-480.webp')} alt="" width={56} height={56} />
            <span>
              <b>{PERSON_NAME}</b>
              {QUALIFICATION_SHORT}
            </span>
          </a>
          <h1>{nbsp(landing.h1)}</h1>
          <p className="lead">{landing.lead}</p>
          <div className="landing__cta">
            <a className="btn" href={LINKS.bookingTelegram} target="_blank" rel="noreferrer" data-track="click_booking">
              Записатися на консультацію
            </a>
            <a className="form-link" href={LINKS.form} target="_blank" rel="noreferrer" data-track="click_form">
              {'Залишити заявку, я зв’яжуся з\u00A0вами'}
            </a>
          </div>
          <p className="landing__facts">
            <span>
              {`Онлайн · ${PRICE.minutes}\u00A0хв · `}
              <a href={withBase('/#conditions')}>{`${PRICE.amount}\u00A0грн`}</a>
            </span>
            <span>{'Telegram, Zoom, Meet чи\u00A0Viber'}</span>
          </p>
        </header>

        <article className="landing__body">
          {landing.sections.map(({title, paragraphs, list}) => (
            <section key={title}>
              <h2>{nbsp(title)}</h2>
              {paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
              {list && (
                <ul>
                  {list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>

        <aside className="landing__midcta">
          <p>Впізнали себе? Напишіть мені, і ми домовимося про першу зустріч.</p>
          <a className="btn" href={LINKS.bookingTelegram} target="_blank" rel="noreferrer" data-track="click_booking">
            Записатися
          </a>
        </aside>

        <section className="landing__steps" aria-labelledby="steps-title">
          <h2 id="steps-title">{nbsp(landing.stepsTitle)}</h2>
          <ol>
            {landing.steps.map(({title, text}) => (
              <li key={title}>
                <b>{nbsp(title)}</b>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="landing__faq" aria-labelledby="faq-title">
          <h2 id="faq-title">Часті питання</h2>
          <div className="faq">
            {landing.faq.map(({question, answer}) => (
              <details key={question}>
                <summary>
                  <h3>{question}</h3>
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        {landing.crisis && (
          <aside className="support">
            <svg viewBox="0 0 32 32" aria-hidden="true">
              <path d="M16 27S5 20 5 12.5A5.5 5.5 0 0116 9a5.5 5.5 0 0111 3.5C27 20 16 27 16 27z" />
              <path d="M11 15h3l1.5-3 2 6 1.5-3h2" />
            </svg>
            <div>
              <b>Якщо вам потрібна допомога просто зараз</b>
              <p>
                Консультація не замінює невідкладну допомогу. У кризовій ситуації зверніться на лінію підтримки Lifeline
                Ukraine:
                <a href="tel:7333" className="support__tel">
                  7333
                </a>
                (безкоштовно) або за номером
                <a href="tel:112" className="support__tel">
                  112
                </a>
                .
              </p>
            </div>
          </aside>
        )}

        <section className="landing__final">
          <h2>Зробіть перший крок</h2>
          <p>
            {`Перша консультація: ${PRICE.minutes}\u00A0хвилин знайомства і розмови про ваш запит. Продовжувати чи ні, вирішуєте ви.`}
          </p>
          <a className="btn" href={LINKS.bookingTelegram} target="_blank" rel="noreferrer" data-track="click_booking">
            Записатися на консультацію
          </a>
          {landing.slug !== 'persha-konsultatsiia' && (
            <a className="form-link landing__first" href={withBase('/persha-konsultatsiia/')}>
              Як проходить перша консультація
            </a>
          )}
        </section>

        <nav className="landing__related" aria-label="Інші теми">
          <h2>Інші теми</h2>
          <ul>
            {related.map(({slug, nav}) => (
              <li key={slug}>
                <a href={withBase(`/${slug}/`)} data-track="click_related">
                  {nav}
                </a>
              </li>
            ))}
            <li>
              <a href={withBase('/')}>Про мене та вартість</a>
            </li>
          </ul>
        </nav>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd(landing, url))}} />
    </main>
  );
};

export default Landing;
