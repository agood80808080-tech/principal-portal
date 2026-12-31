/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { SearchX, Link2, X } from 'lucide-react';
import { CardCategory, PortalCardItem } from './types/portal';
import {
  DEFAULT_CARDS,
  DEFAULT_STATS,
  formatHijriDate,
} from './data/defaultPortalData';
import { HeroBanner } from './components/HeroBanner';
import { StatsSearchBar } from './components/StatsSearchBar';
import { PortalCard } from './components/PortalCard';
import { PortalFooter } from './components/PortalFooter';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CardCategory>('all');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const hijriDate = useMemo(() => formatHijriDate(), []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (message: string) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToastMessage(message);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const categoryCounts = useMemo<Record<CardCategory, number>>(() => {
    const counts: Record<CardCategory, number> = {
      all: DEFAULT_CARDS.length,
      planning: 0,
      noor: 0,
      staff: 0,
      reports: 0,
    };
    DEFAULT_CARDS.forEach((card) => {
      counts[card.category] += 1;
    });
    return counts;
  }, []);

  const filteredCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DEFAULT_CARDS.filter((card) => {
      const matchesCat =
        selectedCategory === 'all' || card.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;

      const searchableText = [
        card.title,
        card.description,
        card.categoryLabel,
        card.badge ?? '',
        card.actionLabel ?? '',
        ...(card.subActions?.map((s) => s.label) ?? []),
      ]
        .join(' ')
        .toLowerCase();

      return searchableText.includes(q);
    });
  }, [searchQuery, selectedCategory]);

  const handleMissingLink = (card: PortalCardItem, subActionLabel?: string) => {
    const targetName = subActionLabel ? `${card.title} — ${subActionLabel}` : card.title;
    showToast(`لم يتم تعيين رابط لملف "${targetName}" بعد.`);
  };

  return (
    <div className="min-h-screen flex flex-col canvas-sheen text-[#1E293B]">
      {/* Unified Header with Integrated Logos, School Building & Principal Portrait */}
      <HeroBanner academicYear={DEFAULT_STATS.academicYear} />

      {/* Main Content */}
      <main className="flex-1">
        {/* Lower Workspace: Blurred School Building Backdrop behind Stats Bar & Bento Grid */}
        <div className="relative overflow-hidden pb-14">
          {/* Soft Blurred School Building Background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
            <img
              src="/assets/aistudio/_____________9e0831c4.jpg"
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center scale-110 blur-[10px] opacity-55"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(232, 237, 240, 0.80) 0%, rgba(236, 239, 241, 0.70) 50%, rgba(226, 232, 236, 0.84) 100%)',
              }}
            />
          </div>

          <div className="relative z-10">
            {/* Instant Search, Hijri Date, KPIs & Category Filter Tabs */}
            <StatsSearchBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              categoryCounts={categoryCounts}
              hijriDate={hijriDate}
              stats={DEFAULT_STATS}
              resultCount={filteredCards.length}
              totalCount={DEFAULT_CARDS.length}
            />

            {/* 11-Card Interactive Bento Grid */}
            <section
              className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 mt-7"
              aria-label="شبكة ملفات مدير المدرسة"
            >
              <div className="flex items-center gap-3 mb-5">
                <h2 className="font-heading text-base sm:text-lg font-extrabold text-[#162634] whitespace-nowrap">
                  الأقسام والملفات المدرسية
                </h2>
                <div className="flex-1 h-px bg-[#1E3A4C]/15" aria-hidden="true" />
              </div>

              {filteredCards.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6 items-stretch">
                  {filteredCards.map((card) => (
                    <PortalCard
                      key={card.id}
                      card={card}
                      onMissingLink={handleMissingLink}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-white/95 backdrop-blur-md rounded-2xl border border-white p-10 text-center max-w-lg mx-auto my-8 shadow-md">
                  <div className="w-12 h-12 rounded-full bg-[#EFF3F7] flex items-center justify-center mx-auto mb-3.5">
                    <SearchX className="w-6 h-6 text-[#5A7794]" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#1A2A38]">
                    لا توجد بطاقات مطابقة للبحث
                  </h3>
                  <p className="text-sm text-[#5A6A7A] mt-1.5">
                    جرّب البحث بكلمة أخرى أو أعِد تعيين عوامل التصفية لعرض جميع الملفات المدرسية.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                    }}
                    className="mt-5 px-5 py-2.5 rounded-lg bg-[#1E3A4C] hover:bg-[#152B39] text-white text-sm font-heading font-bold transition-colors cursor-pointer"
                  >
                    عرض جميع البطاقات ({DEFAULT_CARDS.length})
                  </button>
                </div>
              )}
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <PortalFooter academicYear={DEFAULT_STATS.academicYear} />

      {/* Non-blocking Notice Toast (when a card link hasn't been added in code yet) */}
      {toastMessage && (
        <div
          className="fixed bottom-5 right-5 left-5 sm:left-auto sm:max-w-md z-50 animate-slide-down"
          role="status"
          aria-live="polite"
        >
          <div className="flex items-start gap-3 bg-[#1E3A4C] text-white px-4 py-3.5 rounded-xl shadow-xl border border-white/10">
            <Link2 className="w-5 h-5 text-[#7DD3FC] shrink-0 mt-0.5" />
            <p className="flex-1 min-w-0 text-sm font-medium leading-snug">
              {toastMessage}
            </p>
            <button
              type="button"
              onClick={() => setToastMessage(null)}
              aria-label="إغلاق الإشعار"
              className="p-0.5 rounded text-white/60 hover:text-white transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
