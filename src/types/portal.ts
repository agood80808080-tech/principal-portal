export type CardCategory = 'all' | 'planning' | 'noor' | 'staff' | 'reports';

export type IconKey =
  | 'users-round'
  | 'target'
  | 'clipboard-list'
  | 'user-check'
  | 'image'
  | 'trending-up'
  | 'graduation-cap'
  | 'eye'
  | 'sparkles'
  | 'database'
  | 'book-open'
  | 'bar-chart';

export interface SubAction {
  id: string;
  label: string;
  url: string;
}

export interface PortalCardItem {
  id: string;
  order: number;
  title: string;
  description: string;
  category: Exclude<CardCategory, 'all'>;
  categoryLabel: string;
  iconKey: IconKey;
  color: string;
  colorDark: string;
  colorSoft: string;
  actionLabel?: string;
  badge?: string;
  url: string;
  subActions?: SubAction[];
  progress?: number;
  bentoSpan: 'quarter' | 'third' | 'half' | 'wide';
}

export interface PortalStats {
  completionRate: number;
  teachersCount: number;
  adminsCount: number;
  studentsCount: number;
  academicYear: string;
}

export interface PortalConfig {
  version: number;
  updatedAt: string;
  stats: PortalStats;
  cards: PortalCardItem[];
}
