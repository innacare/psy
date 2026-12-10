// Єдине місце з адресою сайту. Під домен: SITE_ORIGIN = 'https://example.com.ua', BASE_PATH = ''.
export const SITE_ORIGIN = 'https://innapsycare.com';
export const BASE_PATH = '';

export const SITE_URL = `${SITE_ORIGIN}${BASE_PATH}`;

// Картинка превью для сторінок, що задають свій openGraph (інакше Next не успадковує opengraph-image.png).
export const OG_IMAGE = {
  url: `${SITE_ORIGIN}${BASE_PATH}/opengraph-image.png`,
  width: 1200,
  height: 630,
  alt: 'Інна Ларіна — психолог онлайн, доказовий підхід (КПТ)',
};
export const PAGE_URL = `${SITE_URL}/`;

export const withBase = (path: string) => `${BASE_PATH}${path}`;

// Ціна та тривалість: усі блоки сайту і JSON-LD беруть значення тільки звідси.
export const PRICE = {amount: 1600, currency: 'UAH', minutes: 55};

export const SITE_NAME = 'Інна Ларіна — психолог';
export const PERSON_NAME = 'Інна Ларіна';
export const FOP_NAME = 'ФОП Ларіна Інна Миколаївна';

// Реквізити ФОП: блок «Реквізити» і посилання на оплату беруть значення тільки звідси.
export const FOP = {
  name: FOP_NAME,
  code: '3493112145',
  iban: 'UA633220010000026005370088611',
  purpose: 'за психологічні послуги',
};

// Платіжне посилання НБУ (постанова № 97 від 19.08.2025, формат 002): на телефоні відкриває застосунок банку
// з уже заповненими реквізитами й сумою. Той самий рядок кодується в QR для оплати з комп'ютера.
const toBase64Url = (text: string) => {
  let binary = '';
  new TextEncoder().encode(text).forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

const paymentData = [
  'BCD',
  '002',
  '1', // UTF-8
  'UCT',
  '', // BIC: зарезервовано
  FOP.name,
  FOP.iban,
  `UAH${PRICE.amount}`,
  FOP.code,
  '', // ціль: зарезервовано
  '', // reference: зарезервовано
  FOP.purpose,
  '', // дисплей: зарезервовано
]
  .map((line) => `${line}\n`)
  .join('');

const PAYMENT_LINK = `https://bank.gov.ua/qr/${toBase64Url(paymentData)}`;

// Кваліфікація: тільки ці формулювання (п. 6.2 ТЗ). Заборонені слова див. у ТЗ, розділ «На сайте не писать».
export const QUALIFICATION_SHORT = 'Психологиня КПТ · магістр психології';
export const JOB_TITLE = 'Психологиня КПТ, магістр психології';

export const SITE_TITLE = 'Інна Ларіна — психолог онлайн | КПТ, тривога, депресія, вигорання';
export const SITE_DESCRIPTION = `Психологиня КПТ Інна Ларіна, магістр психології. Онлайн-консультації (${PRICE.minutes} хв) при тривозі, депресії, вигоранні, РДУГ — у Telegram, Zoom, Meet чи Viber.`;

const TELEGRAM_USER = 'larinna21';
const BOOKING_TEXT = 'Вітаю! Хочу записатися на консультацію';

export const LINKS = {
  // Головна кнопка «Записатися»: особисті повідомлення в Telegram з готовим текстом.
  bookingTelegram: `https://t.me/${TELEGRAM_USER}?text=${encodeURIComponent(BOOKING_TEXT)}`,
  // Друга кнопка: форма заявки.
  form: 'https://forms.gle/sBYDg12JjqXixNGU8',
  payment: PAYMENT_LINK,
  instagram: 'https://www.instagram.com/innacare.psy/',
  telegram: `https://t.me/${TELEGRAM_USER}`,
  tiktok: 'https://www.tiktok.com/@innacare.psy',
  threads: 'https://www.threads.com/@innacare.psy',
  youtube: 'https://www.youtube.com/@Inna.CBT.',
  facebook: 'https://www.facebook.com/profile.php?id=61595066545689',
  unityClinic: 'https://www.unity-clinic.com.ua/about/larina-inna/',
  phone: '+380933076225',
};

// Телефон для показу: +380 93 307 62 25 (у tel: і JSON-LD — без пробілів).
export const PHONE_DISPLAY = LINKS.phone.replace(/^(\+380)(\d{2})(\d{3})(\d{2})(\d{2})$/, '$1 $2 $3 $4 $5');

// Офіційні сторінки: футер («Мої офіційні сторінки»), /links/ і JSON-LD sameAs.
export const SOCIALS = [
  {id: 'instagram', name: 'Instagram', href: LINKS.instagram},
  {id: 'telegram', name: 'Telegram', href: LINKS.telegram},
  {id: 'tiktok', name: 'TikTok', href: LINKS.tiktok},
  {id: 'threads', name: 'Threads', href: LINKS.threads},
  {id: 'youtube', name: 'YouTube', href: LINKS.youtube},
  {id: 'facebook', name: 'Facebook', href: LINKS.facebook},
] as const;
