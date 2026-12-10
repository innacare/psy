// slug — посадкова сторінка теми (config/landings.ts).
export const scopeItems: {text: string; details: string; icon: string; slug?: string}[] = [
  {
    text: 'Тривога та панічні атаки',
    details: "Нав'язливі думки, постійна напруга",
    icon: '/images/anxiety.webp',
    slug: 'tryvoga',
  },
  {
    text: 'Вигорання та стрес',
    details: 'Хронічна втома, втрата мотивації',
    icon: '/images/burnout.webp',
    slug: 'vyhorannia',
  },
  {text: 'Низька самооцінка', details: 'Страх засудження, труднощі', icon: '/images/esteem.webp', slug: 'samootsinka'},
  {
    text: 'Депресивні стани',
    details: 'Апатія, втрата сенсів, самокритика',
    icon: '/images/depression.webp',
    slug: 'depresiia',
  },
  {
    text: 'Прокрастинація та перфекціонізм',
    details: 'Страх помилки, труднощі з початком справ',
    icon: '/images/procrastination.webp',
    slug: 'prokrastynatsiia-rdug',
  },
  {
    text: 'Глибокі схеми та життєві пастки',
    details: 'Повторювані сценарії у стосунках, відчуття неповноцінності',
    icon: '/images/scheme.webp',
  },
  {
    text: 'Менеджмент РДУГ',
    details: 'Труднощі з фокусом, імпульсивність, організація',
    icon: '/images/rdug.webp',
    slug: 'prokrastynatsiia-rdug',
  },
  {
    text: 'Робота з емоціями та гнівом',
    details: 'Придушення почуттів або вибухові реакції',
    icon: '/images/emotion.webp',
  },
];
