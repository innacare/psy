import {LINKS, PRICE} from 'config/site';
import Clock from './Clock';
import PaymentQr from './PaymentQr';
import Requisites from './Requisites';
import Certificates from './Certificates';
import {educationItems} from './utils';

import './style.css';

const Conditions = () => (
  <section id="conditions" aria-labelledby="conditions-title">
    <div className="wrap">
      <div className="center">
        <div className="pill">Умови та сертифікація</div>
        <h2 id="conditions-title">Вартість та освіта</h2>
      </div>
      <div className="price-grid">
        <div className="clockbox">
          <Clock />
          <p>одна сесія, {PRICE.minutes} хвилин тільки для вас</p>
        </div>
        <div className="appt">
          <div className="appt__head">
            <div>
              <div className="l">Вартість</div>
              <h3>Онлайн консультація</h3>
              <div className="dur">Тривалість {PRICE.minutes} хв</div>
              <div className="sum">
                {PRICE.amount}
                <span>грн</span>
              </div>
            </div>
            <PaymentQr />
          </div>
          <a className="btn pay-link" href={LINKS.payment} target="_blank" rel="noreferrer" data-track="click_payment">
            Сплатити в застосунку банку
          </a>
          <Requisites />
        </div>
      </div>
      <div className="wall">
        <h3>Освіта</h3>
        <ul className="edu">
          {educationItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="lead">Дипломи та сертифікати. Натисніть, щоб збільшити.</p>
        <Certificates />
      </div>
    </div>
  </section>
);

export default Conditions;
