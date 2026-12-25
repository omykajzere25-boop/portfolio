export interface FloatingPanelItem {
  id: 'experience' | 'category' | 'school' | 'subject';
  navLabel: string;
  primaryValue: string;
  label: string;
  extraTitle: string;
  extraDescription: string;
  accentTone: 'cyan' | 'violet' | 'sky' | 'teal';
  floatClass: 'animate-float-a' | 'animate-float-b' | 'animate-float-c';
  side: 'left' | 'right';
  sizeClass: string;
  desktopPositionClass: string;
}

export const TEACHER_PROFILE = {
  brandTitle: 'USTAZ PORTFOLIO',
  fullName: 'Әлиева Айнұр Серікқызы',
  subtitle: 'ИНФОРМАТИКА ПӘНІНІҢ МҰҒАЛІМІ',
  welcomeMessage:
    'Цифрлық технологиялар мен алгоритмдік ойлау әлеміне қош келдіңіз. Болашақ мамандарды шабыттандыратын заманауи білім кеңістігі.',
  greetingButtonLabel: 'Сәлемдесу',
  greetingNote:
    'Сәлеметсіз бе! Менің цифрлық портфолиомнан педагогикалық тәжірибем, әдістемелік бағыттарым және оқушылар жетістігі туралы мәлімет таба аласыз.',
  scrollHint: 'Төмендегі портфолио бөлімдері · Толық ақпарат келесі бөлімде',
  scrollActionLabel: 'Келесі бөлімдер туралы',
} as const;

export const FLOATING_PANELS: FloatingPanelItem[] = [
  {
    id: 'experience',
    navLabel: 'Тәжірибе',
    primaryValue: '14 жыл',
    label: 'педагогикалық еңбек өтілі',
    extraTitle: 'Тұрақты кәсіби даму',
    extraDescription:
      'Оқушыларды пәндік олимпиадаларға, ғылыми-зерттеу жобаларына және цифрлық сауаттылық бағыттарына жүйелі дайындау тәжірибесі.',
    accentTone: 'cyan',
    floatClass: 'animate-float-a',
    side: 'left',
    sizeClass: 'lg:w-[252px] xl:w-[288px]',
    desktopPositionClass: 'lg:ml-0',
  },
  {
    id: 'category',
    navLabel: 'Санат',
    primaryValue: 'Педагог-зерттеуші',
    label: 'кәсіби санаты',
    extraTitle: 'Авторлық әдістеме',
    extraDescription:
      'Зерттеу сабақтарын жобалау, инновациялық оқыту технологияларын енгізу және қалалық тәжірибе алмасу алаңдарында бөлісу.',
    accentTone: 'violet',
    floatClass: 'animate-float-b',
    side: 'left',
    sizeClass: 'lg:w-[244px] xl:w-[274px]',
    desktopPositionClass: 'lg:ml-6 xl:ml-8',
  },
  {
    id: 'school',
    navLabel: 'Мектеп',
    primaryValue: '№32 мектеп-гимназия',
    label: 'жұмыс орны',
    extraTitle: 'Заманауи білім ордасы',
    extraDescription:
      'Цифрлық зертхана, интерактивті кабинет және STEM бағытындағы жобалық оқыту ортасы.',
    accentTone: 'sky',
    floatClass: 'animate-float-c',
    side: 'right',
    sizeClass: 'lg:w-[256px] xl:w-[292px]',
    desktopPositionClass: 'lg:mr-0',
  },
  {
    id: 'subject',
    navLabel: 'Пәні',
    primaryValue: 'Информатика',
    label: 'пәні',
    extraTitle: 'Негізгі оқыту бағыты',
    extraDescription:
      'Алгоритмдеу, программалау негіздері, деректер құрылымы және жасанды интеллект мәдениетін меңгерту.',
    accentTone: 'teal',
    floatClass: 'animate-float-a',
    side: 'right',
    sizeClass: 'lg:w-[238px] xl:w-[268px]',
    desktopPositionClass: 'lg:mr-6 xl:mr-8',
  },
];

export const UPCOMING_PORTFOLIO_SECTIONS = [
  {
    title: 'Кәсіби өмірбаян және біліктілік',
    detail: 'Білім жолы, сертификаттар және авторлық курстар',
  },
  {
    title: 'Оқушылар жетістігі мен жобалары',
    detail: 'Олимпиада жүлдегерлері және STEM зерттеулері',
  },
  {
    title: 'Сабақ әзірлемелері мен цифрлық ресурстар',
    detail: 'Интерактивті тапсырмалар және әдістемелік жинақ',
  },
] as const;
