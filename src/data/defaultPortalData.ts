import { PortalCardItem, PortalStats } from '../types/portal';

/**
 * =====================================================================
 * إعدادات البوابة وإحصائيات المدرسة (تُحدّث مباشرة من هذا الملف)
 * =====================================================================
 * لتحديث أي رابط، ضع الرابط داخل خاصية `url` لكل بطاقة أدناه
 * (مثال: url: 'https://drive.google.com/...' ).
 */
export const DEFAULT_STATS: PortalStats = {
  completionRate: 94,
  teachersCount: 25,
  adminsCount: 7,
  studentsCount: 343,
  academicYear: '1448هـ',
};

export const SPECTRUM_COLORS = [
  '#38AEE6', // Sky Blue
  '#EC8B63', // Coral Peach
  '#5A7794', // Slate Steel Blue
  '#EC5E10', // Vibrant Orange
  '#EE9B1B', // Golden Amber
  '#B92A7A', // Berry Magenta
  '#26A99A', // Mint Teal
];

export const CATEGORY_OPTIONS = [
  { id: 'all', label: 'الكل' },
  { id: 'planning', label: 'التخطيط والمتابعة' },
  { id: 'noor', label: 'نظام نور' },
  { id: 'staff', label: 'الكادر واللجان' },
  { id: 'reports', label: 'التقارير والسجلات' },
] as const;

/**
 * قائمة البطاقات الـ 11 وروابطها المباشرة:
 * عدّل قيمة `url` لأي بطاقة أو زر فرعي ليتم فتحها مباشرة في نافذة جديدة.
 */
export const DEFAULT_CARDS: PortalCardItem[] = [
  {
    id: 'committees',
    order: 1,
    title: 'الفرق واللجان',
    description: 'تشكيلات الفرق واللجان المدرسية',
    category: 'staff',
    categoryLabel: 'الكادر واللجان',
    iconKey: 'users-round',
    color: '#7B52D1',
    colorDark: '#5A36AC',
    colorSoft: '#F3EEFC',
    actionLabel: 'فتح الملف',
    url: '/assets/aistudio/_______________2___1__296a718c.pdf',
    bentoSpan: 'third',
  },
  {
    id: 'operational-plan-1448',
    order: 2,
    title: 'الخطة التشغيلية 1448',
    description: 'الخطة والأهداف التنفيذية',
    category: 'planning',
    categoryLabel: 'التخطيط والمتابعة',
    iconKey: 'target',
    color: '#109488',
    colorDark: '#0A6C63',
    colorSoft: '#E6F5F3',
    badge: 'معتمد',
    actionLabel: 'فتح الملف',
    url: '/assets/aistudio/_______________-_1448__1__530b47f8.pdf',
    bentoSpan: 'third',
  },
  {
    id: 'assignments',
    order: 3,
    title: 'التكاليف',
    description: 'ملفات التكليفات والمهام',
    category: 'staff',
    categoryLabel: 'الكادر واللجان',
    iconKey: 'clipboard-list',
    color: '#F39221',
    colorDark: '#DC730D',
    colorSoft: '#FEF4E6',
    url: '',
    subActions: [
      {
        id: 'assignments-1',
        label: 'التكاليف (5)',
        url: '/assets/aistudio/__________5__33555fbd.pdf',
      },
      {
        id: 'assignments-2',
        label: 'تكاليف ٢ (6)',
        url: '/assets/aistudio/__________6__71b6c7d2.pdf',
      },
      {
        id: 'assignments-3',
        label: 'التكليفات المدرسية',
        url: '/assets/aistudio/___________________4d2fc72d.pdf',
      },
    ],
    bentoSpan: 'third',
  },
  {
    id: 'noor-teachers',
    order: 4,
    title: 'بيانات المعلمين من نور',
    description: 'بيانات المعلمين من نظام نور',
    category: 'noor',
    categoryLabel: 'نظام نور',
    iconKey: 'user-check',
    color: '#1291C5',
    colorDark: '#086D99',
    colorSoft: '#E8F6FC',
    badge: 'نظام نور',
    actionLabel: 'فتح الملف',
    url: 'https://drive.google.com/drive/folders/1KoXqBwTjlkg-5t2Apzimy_C2iiQ9ZGAE?usp=drive_link',
    bentoSpan: 'third',
  },
  {
    id: 'plan-tracking-image',
    order: 5,
    title: 'متابعة الخطة التشغيلية (صورة)',
    description: 'عرض مرئي لمتابعة الخطة',
    category: 'planning',
    categoryLabel: 'التخطيط والمتابعة',
    iconKey: 'image',
    color: '#1B998B',
    colorDark: '#0F766B',
    colorSoft: '#E7F6F4',
    actionLabel: 'فتح الصورة',
    url: '/assets/aistudio/_______________________ee35cf92.jpeg',
    bentoSpan: 'third',
  },
  {
    id: 'plan-execution-tracking',
    order: 6,
    title: 'متابعة تنفيذ الخطة التشغيلية',
    description: 'متابعة الإنجاز ومراحل التنفيذ',
    category: 'planning',
    categoryLabel: 'التخطيط والمتابعة',
    iconKey: 'trending-up',
    color: '#F29A24',
    colorDark: '#D97A0C',
    colorSoft: '#FEF5E6',
    actionLabel: 'فتح الملف',
    progress: 94,
    url: '/assets/aistudio/______________________________1__745698e4.pdf',
    bentoSpan: 'third',
  },
  {
    id: 'noor-students',
    order: 7,
    title: 'بيانات الطلاب من نور',
    description: 'بيانات الطلاب من نظام نور',
    category: 'noor',
    categoryLabel: 'نظام نور',
    iconKey: 'graduation-cap',
    color: '#6C4EC8',
    colorDark: '#4E32A3',
    colorSoft: '#F1ECFC',
    badge: 'نظام نور',
    actionLabel: 'فتح الملف',
    url: 'https://drive.google.com/drive/folders/1eLoiXv0BZhUV9-6e37pGi0BtQ-i6LA6V?usp=drive_link',
    bentoSpan: 'third',
  },
  {
    id: 'classroom-visits',
    order: 8,
    title: 'الزيارات الصفية',
    description: 'الزيارات الصفية لمتابعة التنفيذ',
    category: 'reports',
    categoryLabel: 'التقارير والسجلات',
    iconKey: 'eye',
    color: '#0E8F84',
    colorDark: '#096860',
    colorSoft: '#E6F5F3',
    actionLabel: 'فتح الملف',
    url: '', // ضع رابط ملف الزيارات الصفية هنا
    bentoSpan: 'third',
  },
  {
    id: 'school-improvement-plan',
    order: 9,
    title: 'خطة تحسين المدرسة',
    description: 'مبادرات التطوير والتحسين',
    category: 'planning',
    categoryLabel: 'التخطيط والمتابعة',
    iconKey: 'sparkles',
    color: '#1A9689',
    colorDark: '#0E7167',
    colorSoft: '#E7F6F4',
    actionLabel: 'فتح الملف',
    url: '/assets/aistudio/__________________1448_ff2c4628.pdf',
    bentoSpan: 'third',
  },
  {
    id: 'staff-inventory',
    order: 10,
    title: 'حصر بيانات منسوبي المدرسة',
    description: 'بيانات الكادر ومنسوبي المدرسة',
    category: 'staff',
    categoryLabel: 'الكادر واللجان',
    iconKey: 'database',
    color: '#1090C4',
    colorDark: '#086A95',
    colorSoft: '#E7F5FB',
    actionLabel: 'فتح الملف',
    url: '', // ضع رابط حصر بيانات منسوبي المدرسة هنا
    bentoSpan: 'third',
  },
  {
    id: 'meetings-log',
    order: 11,
    title: 'سجل الاجتماعات',
    description: 'سجل الاجتماعات الدورية',
    category: 'reports',
    categoryLabel: 'التقارير والسجلات',
    iconKey: 'book-open',
    color: '#DA3360',
    colorDark: '#B51D46',
    colorSoft: '#FDECF1',
    actionLabel: 'فتح الملف',
    url: 'https://drive.google.com/drive/folders/1Jyv6cj4AUUfDyUiBZn6cHNoHoETQIg-J?usp=drive_link',
    bentoSpan: 'third',
  },
  {
    id: 'swot-analysis',
    order: 12,
    title: 'تحليل سوات',
    description: 'تحليل (SWOT) للعام الدراسي 1448هـ',
    category: 'planning',
    categoryLabel: 'التخطيط والمتابعة',
    iconKey: 'bar-chart',
    color: '#5B6FD6',
    colorDark: '#3F51B5',
    colorSoft: '#EEF0FC',
    actionLabel: 'فتح الملف',
    url: '/assets/aistudio/___________28c8de3f.pdf',
    bentoSpan: 'third',
  },
];

export function formatHijriDate(date: Date = new Date()): string {
  try {
    return new Intl.DateTimeFormat('ar-SA-u-ca-islamic', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date);
  } catch {
    return '1448هـ';
  }
}

export function normalizeUrlForOpen(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return '';
  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('./')
  ) {
    return trimmed;
  }
  return `https://${trimmed}`;
}
