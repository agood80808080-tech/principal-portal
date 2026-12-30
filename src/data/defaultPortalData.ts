import { PortalCardItem, PortalConfig, PortalStats } from '../types/portal';

export const STORAGE_KEY = 'principal_portal_1448_config_v2';
const LEGACY_STORAGE_KEY = 'principal_portal_1448_config_v1';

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
    url: '',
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
    url: '',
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
      { id: 'assignments-1', label: 'التكاليف (5)', url: '' },
      { id: 'assignments-2', label: 'تكاليف ٢ (6)', url: '' },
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
    url: '',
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
    url: '',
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
    url: '',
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
    url: '',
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
    url: '',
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
    url: '',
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
    url: '',
    bentoSpan: 'half',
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
    url: '',
    bentoSpan: 'half',
  },
];

export function createDefaultConfig(): PortalConfig {
  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    stats: { ...DEFAULT_STATS },
    cards: DEFAULT_CARDS.map((card) => ({
      ...card,
      subActions: card.subActions?.map((sa) => ({ ...sa })),
    })),
  };
}

export function loadPortalConfig(): PortalConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const legacyRaw = !raw ? localStorage.getItem(LEGACY_STORAGE_KEY) : null;
    const sourceRaw = raw || legacyRaw;
    if (!sourceRaw) return createDefaultConfig();
    const parsed = JSON.parse(sourceRaw) as Partial<PortalConfig>;
    if (!parsed || !Array.isArray(parsed.cards)) {
      return createDefaultConfig();
    }

    const defaults = createDefaultConfig();
    const mergedCards = defaults.cards.map((defaultCard) => {
      const saved = parsed.cards?.find((c) => c.id === defaultCard.id);
      if (!saved) return defaultCard;

      const mergedSubActions = defaultCard.subActions?.map((defSub) => {
        const savedSub = saved.subActions?.find((s) => s.id === defSub.id);
        return savedSub
          ? {
              ...defSub,
              label: typeof savedSub.label === 'string' && savedSub.label.trim() ? savedSub.label : defSub.label,
              url: typeof savedSub.url === 'string' ? savedSub.url : '',
            }
          : defSub;
      });

      return {
        ...defaultCard,
        title: typeof saved.title === 'string' && saved.title.trim() ? saved.title : defaultCard.title,
        description:
          typeof saved.description === 'string' && saved.description.trim()
            ? saved.description
            : defaultCard.description,
        url: typeof saved.url === 'string' ? saved.url : '',
        progress:
          typeof saved.progress === 'number' && !Number.isNaN(saved.progress)
            ? Math.min(100, Math.max(0, Math.round(saved.progress)))
            : defaultCard.progress,
        subActions: mergedSubActions,
      };
    });

    const isMigratingFromV1 = Boolean(legacyRaw);
    const stats: PortalStats = {
      completionRate:
        typeof parsed.stats?.completionRate === 'number' && !Number.isNaN(parsed.stats.completionRate)
          ? Math.min(100, Math.max(0, Math.round(parsed.stats.completionRate)))
          : defaults.stats.completionRate,
      teachersCount:
        !isMigratingFromV1 &&
        typeof parsed.stats?.teachersCount === 'number' &&
        !Number.isNaN(parsed.stats.teachersCount)
          ? Math.max(0, Math.round(parsed.stats.teachersCount))
          : defaults.stats.teachersCount,
      adminsCount:
        !isMigratingFromV1 &&
        typeof parsed.stats?.adminsCount === 'number' &&
        !Number.isNaN(parsed.stats.adminsCount)
          ? Math.max(0, Math.round(parsed.stats.adminsCount))
          : defaults.stats.adminsCount,
      studentsCount:
        !isMigratingFromV1 &&
        typeof parsed.stats?.studentsCount === 'number' &&
        !Number.isNaN(parsed.stats.studentsCount)
          ? Math.max(0, Math.round(parsed.stats.studentsCount))
          : defaults.stats.studentsCount,
      academicYear:
        typeof parsed.stats?.academicYear === 'string' && parsed.stats.academicYear.trim()
          ? parsed.stats.academicYear
          : defaults.stats.academicYear,
    };

    return {
      version: 1,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
      stats,
      cards: mergedCards,
    };
  } catch {
    return createDefaultConfig();
  }
}

export function savePortalConfig(config: PortalConfig): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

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

export function isValidUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    try {
      new URL(trimmed);
      return true;
    } catch {
      return false;
    }
  }
  return false;
}

export function normalizeUrlForOpen(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  return `https://${trimmed}`;
}
