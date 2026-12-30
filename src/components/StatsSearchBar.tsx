import React from 'react';
import {
  Search,
  X,
  CalendarDays,
  ArrowUp,
  Users,
  UserCog,
  GraduationCap,
} from 'lucide-react';
import { CardCategory, PortalStats } from '../types/portal';
import { CATEGORY_OPTIONS } from '../data/defaultPortalData';

interface StatsSearchBarProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  selectedCategory: CardCategory;
  onCategoryChange: (cat: CardCategory) => void;
  categoryCounts: Record<CardCategory, number>;
  hijriDate: string;
  stats: PortalStats;
  resultCount: number;
  totalCount: number;
}

export const StatsSearchBar: React.FC<StatsSearchBarProps> = ({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  categoryCounts,
  hijriDate,
  stats,
  resultCount,
  totalCount,
}) => {
  return (
    <section
      className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 relative z-20"
      aria-label="الإحصائيات والبحث الفوري"
    >
      {/* Main Unified Strip: Search + 5 KPIs */}
      <div className="bg-white/95 backdrop-blur-md rounded-2xl border border-white shadow-[0_12px_32px_-14px_rgba(15,23,42,0.18)] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x lg:divide-x-reverse divide-[#E5EAEE]">
          {/* Search Input Zone */}
          <div className="lg:col-span-4 p-4 sm:px-5 sm:py-4 flex items-center">
            <div className="relative w-full">
              <Search
                className="w-4 h-4 text-[#5A7794] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={2.2}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="ابحث باسم الملف أو القسم..."
                aria-label="البحث الفوري لتصفية البطاقات"
                className="w-full pr-10 pl-9 py-2.5 bg-[#F4F6F8] border border-transparent focus:border-[#38AEE6] focus:bg-white rounded-xl text-sm text-[#1E293B] placeholder:text-[#6B7C8D] transition-colors focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="مسح البحث"
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#64748B] hover:text-[#0F172A] hover:bg-[#E2E8F0]/70 transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* 5 KPI Cells */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 divide-x divide-x-reverse divide-y xl:divide-y-0 divide-[#E5EAEE]">
            {/* Hijri Date */}
            <div className="col-span-2 sm:col-span-1 px-3.5 py-3.5 sm:py-4 flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-[#EFF3F7] flex items-center justify-center shrink-0">
                <CalendarDays className="w-4 h-4 text-[#5A7794]" strokeWidth={2} />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-medium text-[#64748B] whitespace-nowrap">التاريخ الهجري</div>
                <div className="font-heading text-xs font-bold text-[#1E293B] leading-snug truncate" title={hijriDate}>
                  {hijriDate}
                </div>
              </div>
            </div>

            {/* Completion Rate */}
            <div className="px-3.5 py-3.5 sm:py-4 flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-[#E8F7F5] flex items-center justify-center shrink-0">
                <ArrowUp className="w-4 h-4 text-[#26A99A]" strokeWidth={2.5} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-medium text-[#64748B] whitespace-nowrap">نسبة الإنجاز</div>
                <div className="flex items-center gap-1 mt-0.5">
                  <span className="font-heading text-lg font-extrabold text-[#167B6E] tabular-nums leading-none">
                    {stats.completionRate}%
                  </span>
                  <ArrowUp className="w-4 h-4 text-[#26A99A] shrink-0" strokeWidth={2.6} aria-hidden="true" />
                </div>
              </div>
            </div>

            {/* Teachers Count */}
            <div className="px-3.5 py-3.5 sm:py-4 flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-[#EBF7FD] flex items-center justify-center shrink-0">
                <Users className="w-4 h-4 text-[#2FA8E0]" strokeWidth={2} />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-medium text-[#64748B] whitespace-nowrap">عدد المعلمين</div>
                <div className="font-heading text-lg font-extrabold text-[#1E293B] tabular-nums leading-none mt-0.5">
                  {stats.teachersCount}
                </div>
              </div>
            </div>

            {/* Admins Count */}
            <div className="px-3.5 py-3.5 sm:py-4 flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-[#FAECF4] flex items-center justify-center shrink-0">
                <UserCog className="w-4 h-4 text-[#B92A7A]" strokeWidth={2} />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-medium text-[#64748B] whitespace-nowrap">عدد الإداريين</div>
                <div className="font-heading text-lg font-extrabold text-[#1E293B] tabular-nums leading-none mt-0.5">
                  {stats.adminsCount}
                </div>
              </div>
            </div>

            {/* Students Count */}
            <div className="px-3.5 py-3.5 sm:py-4 flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-[#FEF1EA] flex items-center justify-center shrink-0">
                <GraduationCap className="w-4 h-4 text-[#EC5E10]" strokeWidth={2} />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-medium text-[#64748B] whitespace-nowrap">عدد الطلاب</div>
                <div className="font-heading text-lg font-extrabold text-[#1E293B] tabular-nums leading-none mt-0.5">
                  {stats.studentsCount}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Clean Interactive Category Filter Tabs */}
      <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div
          className="flex items-center gap-1.5 p-1 bg-white/80 rounded-xl border border-[#DCE1E5] overflow-x-auto"
          role="tablist"
          aria-label="تصفية الملفات حسب الفئة"
        >
          {CATEGORY_OPTIONS.map((option) => {
            const isActive = selectedCategory === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(option.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-[13px] font-heading font-semibold whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#26A99A] ${
                  isActive
                    ? 'bg-[#1E3A4C] text-white shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-[#ECEEEF]'
                }`}
              >
                {option.label}{' '}
                <span
                  className={`tabular-nums text-[11px] ${
                    isActive ? 'text-white/75' : 'text-[#7A8A99]'
                  }`}
                >
                  ({categoryCounts[option.id]})
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-xs text-[#5A6A7A] whitespace-nowrap tabular-nums">
          عرض {resultCount} من أصل {totalCount} ملفات مدرسية
        </p>
      </div>
    </section>
  );
};
