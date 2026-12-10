import {LINKS} from 'config/site';
import Door from './Door';

import './style.css';

const Final = () => (
  <section className="final" aria-labelledby="final-title">
    <div className="wrap final__grid">
      <div className="final__t">
        <div className="pill">Двері завжди відчинені</div>
        <h2 id="final-title">Зробіть перший крок до змін</h2>
        <p>
          Індивідуальні сесії онлайн, у зручному для вас месенджері. Перший крок завжди найважчий, але ви не залишитесь з
          ним наодинці.
        </p>
        <div className="final__cta">
          <a className="btn" href={LINKS.bookingTelegram} target="_blank" rel="noreferrer" data-track="click_booking">
            Записатися на консультацію
          </a>
          <a className="form-link" href={LINKS.form} target="_blank" rel="noreferrer" data-track="click_form">
            Залишити заявку, я зв&apos;яжуся з вами
          </a>
        </div>
      </div>
      <Door />
    </div>
  </section>
);

export default Final;
