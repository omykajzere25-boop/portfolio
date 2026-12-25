export type PedagogicalFilterId =
  | 'all'
  | 'process'
  | 'projects'
  | 'open-lessons'
  | 'tech'
  | 'teamwork';

export interface PedagogicalFilterTab {
  id: PedagogicalFilterId;
  label: string;
}

export interface PedagogicalPhotoItem {
  id: string;
  slotRole: 'left' | 'hero' | 'stack-top' | 'stack-bottom' | 'right';
  imageSrc: string;
  imageAlt: string;
  label: string;
  badgeText?: string;
  categories: Exclude<PedagogicalFilterId, 'all'>[];
  year: string;
  description: string;
  impact: string;
}

export interface PedagogicalTimelineNode {
  year: string;
  label: string;
  linkedPhotoId: string;
}

export const PEDAGOGICAL_BG_IMAGE =
  '/assets/aistudio/____________________________________118aeb44.png';

export const PEDAGOGICAL_FILTERS: PedagogicalFilterTab[] = [
  { id: 'all', label: 'Барлығы' },
  { id: 'process', label: 'Сабақ үдерісі' },
  { id: 'projects', label: 'Жобалар' },
  { id: 'open-lessons', label: 'Ашық сабақтар' },
  { id: 'tech', label: 'Технологиялар' },
  { id: 'teamwork', label: 'Топтық жұмыс' },
];

export const PEDAGOGICAL_PHOTOS: PedagogicalPhotoItem[] = [
  {
    id: 'individual-work',
    slotRole: 'left',
    imageSrc: '/assets/aistudio/___________________________________________018e799a.png',
    imageAlt: 'Оқушылармен компьютерлік сыныптағы жеке жұмыс сәті',
    label: 'Жеке жұмыс',
    categories: ['process'],
    year: '2021',
    description:
      'Оқушылардың жеке қабілеттері мен деңгейіне сәйкес алгоритмдік ойлау және бағдарламалау дағдыларын дамыту бағытындағы дараланған тәжірибелік сабақтар.',
    impact: 'Әр оқушының дербес оқу траекториясы мен олимпиадалық дайындығы',
  },
  {
    id: 'teaching-process',
    slotRole: 'hero',
    imageSrc: '/assets/aistudio/__________________________________2f880586.png',
    imageAlt: 'Интерактивті тақта арқылы желілік байланыстар тақырыбын түсіндіру сабағы',
    label: 'Сабақ беру үдерісі',
    badgeText: 'Жаңа',
    categories: ['process', 'open-lessons'],
    year: '2024',
    description:
      '«Желілік байланыстар: сымды байланыс» тақырыбында заманауи интерактивті тақта мен 3D визуалды модельдерді қолдана отырып өткізілген сабақ үдерісі.',
    impact: 'Күрделі техникалық ұғымдарды интерактивті модельдеу арқылы меңгерту',
  },
  {
    id: 'student-projects',
    slotRole: 'stack-top',
    imageSrc: '/assets/aistudio/_______________________________e50ad088.png',
    imageAlt: 'Информатика мұғалімі мен оқушылардың топтық IT жоба үстіндегі жұмысы',
    label: 'Оқушылар жобалары',
    categories: ['projects', 'teamwork'],
    year: '2022',
    description:
      'Оқушылардың командалық IT жобаларын әзірлеу, код құрылымын талдау және STEM бағытындағы ғылыми байқауларға бірлесе дайындық жұмыстары.',
    impact: 'Командалық жобалық менеджмент және қолданбалы бағдарламалау',
  },
  {
    id: 'open-lessons',
    slotRole: 'stack-bottom',
    imageSrc: '/assets/aistudio/____________________________________5a5c75f2.png',
    imageAlt: 'Кең сыныпта интерактивті тақтада ашық сабақ өткізу',
    label: 'Ашық сабақтар',
    categories: ['open-lessons', 'process'],
    year: '2024',
    description:
      '«Желілік байланыстар: Интернет, бұлтты технологиялар және ақпараттық қауіпсіздік» тақырыбындағы қалалық деңгейдегі үлгілі ашық сабақ.',
    impact: 'Әдістемелік тәжірибе алмасу және заманауи оқыту форматы',
  },
  {
    id: 'digital-tech',
    slotRole: 'right',
    imageSrc: '/assets/aistudio/__________________________7f9bdbd7.png',
    imageAlt: 'VR көзілдірік пен голографиялық интерфейс арқылы оқыту',
    label: 'Цифрлық технологиялар',
    categories: ['tech', 'projects'],
    year: '2025',
    description:
      'Виртуалды шындық (VR) пен голографиялық деректер визуализациясын сабақ барысына енгізу арқылы оқушылардың цифрлық сауаттылығын арттыру.',
    impact: 'VR және иммерсивті цифрлық ортада тәжірибелік тапсырмалар орындау',
  },
];

export const PEDAGOGICAL_TIMELINE: PedagogicalTimelineNode[] = [
  { year: '2021', label: 'Жаңа әдістер', linkedPhotoId: 'individual-work' },
  { year: '2022', label: 'Оқушылар жобалары', linkedPhotoId: 'student-projects' },
  { year: '2023', label: 'Цифрлық білім', linkedPhotoId: 'teaching-process' },
  { year: '2024', label: 'Инновациялық сабақтар', linkedPhotoId: 'open-lessons' },
  { year: '2025', label: 'Жаңа мүмкіндіктер', linkedPhotoId: 'digital-tech' },
];
