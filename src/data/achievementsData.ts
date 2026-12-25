export type AwardCategory = 'all' | 'gramota' | 'diplom' | 'alghys' | 'sertifikat';

export type DocumentTheme =
  | 'gold-royal'
  | 'azure-civic'
  | 'violet-innovation'
  | 'teal-tech'
  | 'indigo-stem'
  | 'sky-laurel'
  | 'pearl-method';

export interface AwardDocument {
  id: string;
  category: Exclude<AwardCategory, 'all'>;
  typeLabel: string;
  title: string;
  recipient: string;
  citation: string;
  year: string;
  direction: string;
  result?: string;
  issuer: string;
  serial: string;
  theme: DocumentTheme;
  tiltClass: string;
  relatedMilestoneId: string;
}

export interface AchievementCounter {
  value: string;
  label: string;
}

export interface ChronologyItem {
  id: string;
  year: string;
  title: string;
  description: string;
  featuredAwardId: string;
}

export const ACHIEVEMENT_COUNTERS: AchievementCounter[] = [
  { value: '15+', label: 'Марапаттар' },
  { value: '5+', label: 'Дипломдар' },
  { value: '10+', label: 'Алғыс хаттар' },
  { value: '100%', label: 'Жетістіктер көрсеткіші' },
];

export const AWARD_FILTER_TABS: { id: AwardCategory; label: string }[] = [
  { id: 'all', label: 'Барлығы' },
  { id: 'gramota', label: 'Грамоталар' },
  { id: 'diplom', label: 'Дипломдар' },
  { id: 'alghys', label: 'Алғыс хаттар' },
  { id: 'sertifikat', label: 'Сертификаттар' },
];

export const AWARD_DOCUMENTS: AwardDocument[] = [
  {
    id: 'kurmet-gramota-2024',
    category: 'gramota',
    typeLabel: 'ҚҰРМЕТ ГРАМОТАСЫ',
    title: 'Құрмет грамотасы',
    recipient: 'Әлиева Айнұр Серікқызы',
    citation:
      'Информатика пәнін оқытуда заманауи цифрлық технологияларды тиімді пайдаланып, білім беру сапасын арттыруға қосқан үлесі үшін марапатталады.',
    year: '2024',
    direction: 'Педагогикалық шеберлік',
    issuer: 'Қалалық білім басқармасы',
    serial: '№ ҚГ-2024/0418',
    theme: 'gold-royal',
    tiltClass: '-rotate-2',
    relatedMilestoneId: 'milestone-2024',
  },
  {
    id: 'diplom-digital-2025',
    category: 'diplom',
    typeLabel: 'ДИПЛОМ',
    title: 'ІІ дәрежелі диплом',
    recipient: 'Әлиева Айнұр Серікқызы',
    citation:
      '«Цифрлық білім беру: инновациялық идеялар мен заманауи әдістер» атты педагогикалық жобалар байқауында үздік нәтиже көрсеткені үшін марапатталады.',
    year: '2025',
    direction: 'Цифрлық педагогика',
    result: 'ІІ орын',
    issuer: 'Білім беруді жаңғырту орталығы',
    serial: '№ ДП-2025/0192',
    theme: 'violet-innovation',
    tiltClass: 'rotate-1',
    relatedMilestoneId: 'milestone-2025',
  },
  {
    id: 'alghys-hat-2025',
    category: 'alghys',
    typeLabel: 'АЛҒЫС ХАТ',
    title: 'Алғыс хат',
    recipient: 'Әлиева Айнұр Серікқызы',
    citation:
      'Оқушылардың шығармашылық қабілеттерін дамытуға, цифрлық сауаттылықты қалыптастыруға және мектептің қоғамдық өміріне белсенді қатысқаны үшін алғыс білдіріледі.',
    year: '2025',
    direction: 'Білім беру және тәрбие',
    issuer: '№32 мектеп-гимназия әкімшілігі',
    serial: '№ АХ-2025/0084',
    theme: 'azure-civic',
    tiltClass: 'rotate-2',
    relatedMilestoneId: 'milestone-2025',
  },
  {
    id: 'sertifikat-ai-2025',
    category: 'sertifikat',
    typeLabel: 'СЕРТИФИКАТ',
    title: 'Кәсіби біліктілік сертификаты',
    recipient: 'Әлиева Айнұр Серікқызы',
    citation:
      'Информатика сабақтарында интерактивті цифрлық тапсырмалар мен жасанды интеллект құралдарын жүйелі қолдану бағдарламасын сәтті аяқтағанын растайды.',
    year: '2025',
    direction: 'Цифрлық педагогика',
    result: '72 академиялық сағат',
    issuer: 'Педагогикалық шеберлік институты',
    serial: '№ СР-2025/1147',
    theme: 'teal-tech',
    tiltClass: '-rotate-1',
    relatedMilestoneId: 'milestone-2025',
  },
  {
    id: 'diplom-stem-2024',
    category: 'diplom',
    typeLabel: 'ДИПЛОМ',
    title: 'Жобалық жетекшілік дипломы',
    recipient: 'Әлиева Айнұр Серікқызы',
    citation:
      'Оқушылардың программалау және цифрлық шығармашылық бағытындағы ғылыми жобаларына жетекшілік етіп, жүлдегер дайындағаны үшін берілді.',
    year: '2024',
    direction: 'Оқушылардың жобалық жұмыстары',
    result: 'Үздік жетекші',
    issuer: 'Республикалық STEM орталығы',
    serial: '№ ДЖ-2024/0531',
    theme: 'indigo-stem',
    tiltClass: 'rotate-2',
    relatedMilestoneId: 'milestone-projects',
  },
  {
    id: 'gramota-olymp-2023',
    category: 'gramota',
    typeLabel: 'МАДАҚТАМА',
    title: 'Құрметті мадақтама',
    recipient: 'Әлиева Айнұр Серікқызы',
    citation:
      'Қалалық информатика олимпиадасына дарынды оқушыларды сапалы даярлап, жоғары зияткерлік нәтижеге қол жеткізгені үшін табысталды.',
    year: '2023',
    direction: 'Олимпиадалық дайындық',
    result: 'І дәрежелі дайындық',
    issuer: 'Дарынды балаларды қолдау орталығы',
    serial: '№ МД-2023/0719',
    theme: 'sky-laurel',
    tiltClass: '-rotate-2',
    relatedMilestoneId: 'milestone-method',
  },
  {
    id: 'alghys-method-2024',
    category: 'alghys',
    typeLabel: 'АЛҒЫС ХАТ',
    title: 'Әдістемелік алғыс хат',
    recipient: 'Әлиева Айнұр Серікқызы',
    citation:
      'Цифрлық құралдарды пайдалану арқылы ашық сабақтар мен тәжірибе алмасу шеберлік сыныптарын жоғары деңгейде ұйымдастырғаны үшін алғыс жарияланады.',
    year: '2024',
    direction: 'Әдістемелік тәжірибе алмасу',
    issuer: 'Қалалық әдістемелік кабинет',
    serial: '№ ӘА-2024/0309',
    theme: 'pearl-method',
    tiltClass: 'rotate-1',
    relatedMilestoneId: 'milestone-method',
  },
];

export const ACHIEVEMENT_CHRONOLOGY: ChronologyItem[] = [
  {
    id: 'milestone-2025',
    year: '2025',
    title: 'Цифрлық педагогика',
    description:
      'Информатика сабақтарына арналған интерактивті тапсырмалар мен цифрлық тренажерлер әзірлеу.',
    featuredAwardId: 'diplom-digital-2025',
  },
  {
    id: 'milestone-projects',
    year: '2024–2025',
    title: 'Оқушылардың жобалық жұмыстары',
    description:
      'Программалау және цифрлық шығармашылық бағытындағы оқушылар жобаларына жетекшілік ету.',
    featuredAwardId: 'diplom-stem-2024',
  },
  {
    id: 'milestone-2024',
    year: '2024',
    title: 'Педагогикалық шеберлік',
    description:
      'Заманауи цифрлық технологияларды оқыту үдерісіне енгізу арқылы білім сапасын арттыру.',
    featuredAwardId: 'kurmet-gramota-2024',
  },
  {
    id: 'milestone-method',
    year: '2023–2024',
    title: 'Әдістемелік тәжірибе алмасу',
    description:
      'Цифрлық білім беру құралдарын қолдана отырып ашық сабақтар мен шеберлік сыныптарын өткізу.',
    featuredAwardId: 'alghys-method-2024',
  },
];
