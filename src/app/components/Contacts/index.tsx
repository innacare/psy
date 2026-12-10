import Image from 'next/image';
import {FOP_NAME, LINKS, PERSON_NAME, PHONE_DISPLAY, SOCIALS, withBase} from 'config/site';

import './style.css';

const Contacts = () => (
  <footer className="footer" id="contacts">
    <div className="wrap">
      <div className="foot__official">
        <div>
          <h2 className="foot__title">Мої офіційні сторінки</h2>
          <ul className="foot__soc">
            {SOCIALS.map(({id, name, href}) => (
              <li key={id}>
                <a href={href} target="_blank" rel="noreferrer me" aria-label={name} data-track={`click_${id}`}>
                  <Image src={withBase(`/images/${id}_vector.svg`)} alt="" width={22} height={22} />
                </a>
              </li>
            ))}
          </ul>
          <p className="foot__warn">
            Інших акаунтів у мене немає. Я не пишу першою з пропозицією консультації і не прошу передоплату на картку
            фізособи.
          </p>
        </div>
        <div className="foot__side">
          <span>{FOP_NAME}</span>
          <a href={withBase('/privacy/')}>Політика конфіденційності</a>
        </div>
      </div>
      <div className="foot">
        <a href={`tel:${LINKS.phone}`} className="foot__tel" data-track="click_phone">
          {PHONE_DISPLAY}
        </a>
        <div className="foot__legal">
          <span>
            © {new Date().getFullYear()} {PERSON_NAME}
          </span>
        </div>
      </div>
    </div>
  </footer>
);

export default Contacts;
