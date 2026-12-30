/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Download,
  Upload,
  Settings2,
  BarChart3,
  CheckCircle2,
  AlertCircle,
  SearchX,
  Link2,
  X,
} from 'lucide-react';
import {
  CardCategory,
  PortalCardItem,
  PortalConfig,
} from './types/portal';
import {
  createDefaultConfig,
  formatHijriDate,
  loadPortalConfig,
  savePortalConfig,
} from './data/defaultPortalData';
import { HeroBanner } from './components/HeroBanner';
import { StatsSearchBar } from './components/StatsSearchBar';
import { PortalCard } from './components/PortalCard';
import { LinkManagerModal } from './components/LinkManagerModal';
import { PortalFooter } from './components/PortalFooter';

interface ToastState {
  message: string;
  tone: 'success' | 'info' | 'error';
  actionCardId?: string;
}

export default function App() {
  const [config, setConfig] = useState<PortalConfig>(() => loadPortalConfig());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CardCategory>('all');
  const [editMode, setEditMode] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState<'cards' | 'stats'>('cards');
  const [focusedCardId, setFocusedCardId] = useState<string | null>(null);

  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const toolbarFileInputRef = useRef<HTMLInputElement>(null);

  const hijriDate = useMemo(() => formatHijriDate(), []);

  useEffect(() => {
    savePortalConfig(config);
  }, [config]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (
    message: string,
    tone: ToastState['tone'] = 'info',
    actionCardId?: string
  ) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ message, tone, actionCardId });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, actionCardId ? 5200 : 3400);
  };

  const categoryCounts = useMemo<Record<CardCategory, number>>(() => {
    const counts: Record<CardCategory, number> = {
      all: config.cards.length,
      planning: 0,
      noor: 0,
      staff: 0,
      reports: 0,
    };
    config.cards.forEach((card) => {
      counts[card.category] += 1;
    });
    return counts;
  }, [config.cards]);

  const linkedCardsCount = useMemo(() => {
    return config.cards.filter((card) => {
      if (card.subActions && card.subActions.length > 0) {
        return card.subActions.some((s) => s.url.trim().length > 0);
      }
      return card.url.trim().length > 0;
    }).length;
  }, [config.cards]);

  const filteredCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return config.cards.filter((card) => {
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
  }, [config.cards, searchQuery, selectedCategory]);

  const handleSaveConfig = (next: PortalConfig, message?: string) => {
    setConfig(next);
    if (message) {
      showToast(message, 'success');
    }
  };

  const handleOpenCardEditor = (cardId: string) => {
    setFocusedCardId(cardId);
    setModalTab('cards');
    setModalOpen(true);
  };

  const handleOpenBulkManager = (tab: 'cards' | 'stats' = 'cards') => {
    setFocusedCardId(null);
    setModalTab(tab);
    setModalOpen(true);
  };

  const handleMissingLink = (card: PortalCardItem, subActionLabel?: string) => {
    const targetName = subActionLabel ? `${card.title} — ${subActionLabel}` : card.title;
    showToast(
      `لم يُضف رابط بعد لبطاقة "${targetName}". يمكنك إضافته وحفظه الآن.`,
      'info',
      card.id
    );
  };

  const handleExportJson = () => {
    try {
      const exportPayload: PortalConfig = {
        ...config,
        updatedAt: new Date().toISOString(),
      };
      const blob = new Blob([JSON.stringify(exportPayload, null, 2)], {
        type: 'application/json;charset=utf-8',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const safeYear = config.stats.academicYear.replace(/\s+/g, '-') || '1448';
      a.download = `school-portal-links-${safeYear}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('تم تصدير ملف الإعدادات والروابط (JSON) بنجاح.', 'success');
    } catch {
      showToast('تعذّر تصدير ملف الإعدادات. يرجى المحاولة مرة أخرى.', 'error');
    }
  };

  const handleImportJson = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const text = String(reader.result || '');
        const parsed = JSON.parse(text) as Partial<PortalConfig>;
        if (!parsed || !Array.isArray(parsed.cards)) {
          showToast('صيغة ملف JSON غير صالحة. يرجى اختيار ملف صادر من هذه البوابة.', 'error');
          return;
        }

        const defaults = createDefaultConfig();
        const mergedCards = defaults.cards.map((defCard) => {
          const imported = parsed.cards?.find((c) => c.id === defCard.id);
          if (!imported) return defCard;
          return {
            ...defCard,
            title:
              typeof imported.title === 'string' && imported.title.trim()
                ? imported.title
                : defCard.title,
            description:
              typeof imported.description === 'string' && imported.description.trim()
                ? imported.description
                : defCard.description,
            url: typeof imported.url === 'string' ? imported.url : '',
            progress:
              typeof imported.progress === 'number' && !Number.isNaN(imported.progress)
                ? Math.min(100, Math.max(0, Math.round(imported.progress)))
                : defCard.progress,
            subActions: defCard.subActions?.map((defSub) => {
              const impSub = imported.subActions?.find((s) => s.id === defSub.id);
              return impSub
                ? {
                    ...defSub,
                    label:
                      typeof impSub.label === 'string' && impSub.label.trim()
                        ? impSub.label
                        : defSub.label,
                    url: typeof impSub.url === 'string' ? impSub.url : '',
                  }
                : defSub;
            }),
          };
        });

        const nextStats = {
          completionRate:
            typeof parsed.stats?.completionRate === 'number'
              ? Math.min(100, Math.max(0, Math.round(parsed.stats.completionRate)))
              : defaults.stats.completionRate,
          teachersCount:
            typeof parsed.stats?.teachersCount === 'number'
              ? Math.max(0, Math.round(parsed.stats.teachersCount))
              : defaults.stats.teachersCount,
          adminsCount:
            typeof parsed.stats?.adminsCount === 'number'
              ? Math.max(0, Math.round(parsed.stats.adminsCount))
              : defaults.stats.adminsCount,
          studentsCount:
            typeof parsed.stats?.studentsCount === 'number'
              ? Math.max(0, Math.round(parsed.stats.studentsCount))
              : defaults.stats.studentsCount,
          academicYear:
            typeof parsed.stats?.academicYear === 'string' && parsed.stats.academicYear.trim()
              ? parsed.stats.academicYear
              : defaults.stats.academicYear,
        };

        setConfig({
          version: 1,
          updatedAt: new Date().toISOString(),
          stats: nextStats,
          cards: mergedCards,
        });
        showToast('تم استيراد ملف الإعدادات والروابط وتحديث البوابة بنجاح.', 'success');
      } catch {
        showToast('تعذّر قراءة ملف JSON. تأكد من سلامة الملف.', 'error');
      }
    };
    reader.readAsText(file, 'utf-8');
  };

  const handleResetDefaults = () => {
    const fresh = createDefaultConfig();
    setConfig(fresh);
    showToast('تمت استعادة الإعدادات الافتراضية للبوابة.', 'info');
  };

  return (
    <div className="min-h-screen flex flex-col canvas-sheen text-[#1E293B]">
      {/* Unified Header with Integrated Logos, School Building & Principal Portrait */}
      <HeroBanner
        academicYear={config.stats.academicYear}
        editMode={editMode}
        onToggleEditMode={() => setEditMode((prev) => !prev)}
      />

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
              stats={config.stats}
              resultCount={filteredCards.length}
              totalCount={config.cards.length}
            />

            {/* Contextual Edit Mode Toolbar */}
            {editMode && (
              <section
                className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 mt-4 animate-slide-down"
                aria-label="أدوات وضع التعديل"
              >
                <div className="bg-[#1E3A4C]/95 backdrop-blur-md text-white rounded-2xl p-4 sm:px-5 sm:py-3.5 flex flex-col md:flex-row md:items-center md:justify-between gap-3.5 shadow-lg">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-[#26A99A]/25 flex items-center justify-center shrink-0">
                      <Link2 className="w-4 h-4 text-[#7BE0D4]" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-heading text-sm font-bold text-white leading-snug">
                        وضع التعديل وإدارة الروابط مفعّل
                      </p>
                      <p className="text-xs text-white/75 mt-0.5 tabular-nums">
                        اضغط على أي بطاقة لتعديل رابطها · ({linkedCardsCount} من {config.cards.length} ملف مرتبط برابط حالياً)
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <input
                      ref={toolbarFileInputRef}
                      type="file"
                      accept=".json,application/json"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          handleImportJson(file);
                          e.target.value = '';
                        }
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => handleOpenBulkManager('cards')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-[#1E3A4C] hover:bg-[#F1F5F9] text-xs font-heading font-bold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Settings2 className="w-3.5 h-3.5" />
                      <span>جميع الروابط</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenBulkManager('stats')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-heading font-bold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <BarChart3 className="w-3.5 h-3.5" />
                      <span>تعديل الإحصائيات</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleExportJson}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#26A99A] hover:bg-[#1E8E81] text-white text-xs font-heading font-bold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>تصدير JSON</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toolbarFileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-heading font-bold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>استيراد JSON</span>
                    </button>
                  </div>
                </div>
              </section>
            )}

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
                      editMode={editMode}
                      onEditCard={handleOpenCardEditor}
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
                    عرض جميع البطاقات ({config.cards.length})
                  </button>
                </div>
              )}
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <PortalFooter
        academicYear={config.stats.academicYear}
        onOpenSettings={() => handleOpenBulkManager('cards')}
        onExportJson={handleExportJson}
      />

      {/* Link & Settings Manager Modal */}
      <LinkManagerModal
        isOpen={modalOpen}
        initialTab={modalTab}
        focusedCardId={focusedCardId}
        config={config}
        onClose={() => setModalOpen(false)}
        onSaveConfig={handleSaveConfig}
        onExportJson={handleExportJson}
        onImportJson={handleImportJson}
        onResetDefaults={handleResetDefaults}
      />

      {/* Non-blocking Toast Notification */}
      {toast && (
        <div
          className="fixed bottom-5 right-5 left-5 sm:left-auto sm:max-w-md z-50 animate-slide-down"
          role="status"
          aria-live="polite"
        >
          <div className="flex items-start gap-3 bg-[#1E3A4C] text-white px-4 py-3.5 rounded-xl shadow-xl border border-white/10">
            <div className="shrink-0 mt-0.5">
              {toast.tone === 'success' ? (
                <CheckCircle2 className="w-5 h-5 text-[#5EEAD4]" />
              ) : toast.tone === 'error' ? (
                <AlertCircle className="w-5 h-5 text-[#FCA5A5]" />
              ) : (
                <Link2 className="w-5 h-5 text-[#7DD3FC]" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium leading-snug">{toast.message}</p>
              {toast.actionCardId && (
                <button
                  type="button"
                  onClick={() => {
                    const id = toast.actionCardId!;
                    setToast(null);
                    handleOpenCardEditor(id);
                  }}
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#7BE0D4] hover:text-white underline underline-offset-4 cursor-pointer"
                >
                  إضافة الرابط الآن
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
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
