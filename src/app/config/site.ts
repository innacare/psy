// Єдине місце з адресою сайту. Під домен: SITE_ORIGIN = 'https://example.com.ua', BASE_PATH = ''.
export const SITE_ORIGIN = 'https://innapsycare.com';
export const BASE_PATH = '';

export const SITE_URL = `${SITE_ORIGIN}${BASE_PATH}`;
export const PAGE_URL = `${SITE_URL}/`;

export const withBase = (path: string) => `${BASE_PATH}${path}`;

// Ціна та тривалість: усі блоки сайту і JSON-LD беруть значення тільки звідси.
export const PRICE = {amount: 1600, currency: 'UAH', minutes: 55};

export const SITE_NAME = 'Інна Ларіна — психолог';
export const PERSON_NAME = 'Інна Ларіна';
export const FOP_NAME = 'ФОП Ларіна Інна Миколаївна';

// Кваліфікація: тільки ці формулювання (п. 6.2 ТЗ). Заборонені слова див. у ТЗ, розділ «На сайте не писать».
export const QUALIFICATION_SHORT = 'Психологиня КПТ · магістр психології';
export const JOB_TITLE = 'Психологиня КПТ, магістр психології';

export const SITE_TITLE = 'Інна Ларіна — психолог онлайн | КПТ, тривога, депресія, вигорання';
export const SITE_DESCRIPTION = `Психологиня КПТ Інна Ларіна, магістр психології. Онлайн-консультації при тривозі, депресії, вигоранні, РДУГ. Сесія ${PRICE.minutes} хв у Telegram, Meet, Zoom чи Viber.`;

const TELEGRAM_USER = 'larinna21';
const BOOKING_TEXT = 'Вітаю! Хочу записатися на консультацію';

export const LINKS = {
  // Головна кнопка «Записатися»: особисті повідомлення в Telegram з готовим текстом.
  bookingTelegram: `https://t.me/${TELEGRAM_USER}?text=${encodeURIComponent(BOOKING_TEXT)}`,
  // Друга кнопка: форма заявки.
  form: 'https://forms.gle/sBYDg12JjqXixNGU8',
  payment: 'https://next.privat24.ua/payments/dashboard',
  instagram: 'https://www.instagram.com/innacare.psy/',
  telegram: `https://t.me/${TELEGRAM_USER}`,
  tiktok: 'https://www.tiktok.com/@innacare.psy',
  threads: 'https://www.threads.com/@innacare.psy',
  youtube: 'https://www.youtube.com/@Inna.CBT.',
  facebook: 'https://www.facebook.com/profile.php?id=61595066545689',
  unityClinic: 'https://www.unity-clinic.com.ua/about/larina-inna/',
  phone: '+380933076225',
};

// Офіційні сторінки: футер («Мої офіційні сторінки»), /links/ і JSON-LD sameAs.
export const SOCIALS = [
  {id: 'instagram', name: 'Instagram', href: LINKS.instagram},
  {id: 'telegram', name: 'Telegram', href: LINKS.telegram},
  {id: 'tiktok', name: 'TikTok', href: LINKS.tiktok},
  {id: 'threads', name: 'Threads', href: LINKS.threads},
  {id: 'youtube', name: 'YouTube', href: LINKS.youtube},
  {id: 'facebook', name: 'Facebook', href: LINKS.facebook},
] as const;
