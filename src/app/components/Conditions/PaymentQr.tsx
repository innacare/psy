import QRCode from 'qrcode';
import {LINKS} from 'config/site';

// QR генерується під час збирання сайту: готовий SVG без JavaScript у браузері.
const PaymentQr = async () => {
  const svg = await QRCode.toString(LINKS.payment, {
    type: 'svg',
    errorCorrectionLevel: 'M',
    margin: 1,
    color: {dark: '#2e3552', light: '#ffffff'},
  });

  return (
    <figure className="pay-qr">
      <div
        className="pay-qr__code"
        role="img"
        aria-label="QR-код для оплати консультації"
        dangerouslySetInnerHTML={{__html: svg}}
      />
      <figcaption>Відскануйте в застосунку банку</figcaption>
    </figure>
  );
};

export default PaymentQr;
