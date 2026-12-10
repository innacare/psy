import {LINKS} from 'config/site';

import './style.css';

const MobileCta = () => (
  <div className="mbar">
    <a className="btn" href={LINKS.bookingTelegram} target="_blank" rel="noreferrer" data-track="click_booking">
      Записатися на консультацію
    </a>
  </div>
);

export default MobileCta;
