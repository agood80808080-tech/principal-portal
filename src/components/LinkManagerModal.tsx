import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  Save,
  Download,
  Upload,
  RotateCcw,
  ExternalLink,
  Link2,
  BarChart3,
  AlertCircle,
  Check,
} from 'lucide-react';
import { PortalCardItem, PortalConfig, PortalStats } from '../types/portal';
import { isValidUrl } from '../data/defaultPortalData';
import { PortalCardIcon } from './PortalIcons';

interface LinkManagerModalProps {
  isOpen: boolean;
  initialTab: 'cards' | 'stats';
  focusedCardId: string | null;
  config: PortalConfig;
  onClose: () => void;
  onSaveConfig: (next: PortalConfig, message?: string) => void;
  onExportJson: () => void;
  onImportJson: (file: File) => void;
  onResetDefaults: () => void;
}

export const LinkManagerModal: React.FC<LinkManagerModalProps> = ({
  isOpen,
  initialTab,
  focusedCardId,
  config,
  onClose,
  onSaveConfig,
  onExportJson,
  onImportJson,
  onResetDefaults,
}) => {
  const [activeTab, setActiveTab] = useState<'cards' | 'stats'>(initialTab);
  const [draftCards, setDraftCards] = useState<PortalCardItem[]>(config.cards);
  const [draftStats, setDraftStats] = useState<PortalStats>(config.stats);
  const [urlErrors, setUrlErrors] = useState<Record<string, string>>({});
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const focusedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setDraftCards(
        config.cards.map((c) => ({
          ...c,
          subActions: c.subActions?.map((s) => ({ ...s })),
        }))
      );
      setDraftStats({ ...config.stats });
      setActiveTab(focusedCardId ? 'cards' : initialTab);
      setUrlErrors({});
      setConfirmReset(false);
    }
  }, [isOpen, config, initialTab, focusedCardId]);

  useEffect(() => {
    if (isOpen && focusedCardId && focusedRef.current) {
      setTimeout(() => {
        focusedRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    }
  }, [isOpen, focusedCardId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const updateCardField = (
    cardId: string,
    field: 'url' | 'title' | 'description' | 'progress',
    value: string | number
  ) => {
    setDraftCards((prev) =>
      prev.map((c) => (c.id === cardId ? { ...c, [field]: value } : c))
    );
    if (field === 'url' && typeof value === 'string') {
      setUrlErrors((prev) => {
        const next = { ...prev };
        if (value.trim() && !isValidUrl(value)) {
          next[cardId] = 'يرجى إدخال رابط صحيح يبدأ بـ https:// أو http://';
        } else {
          delete next[cardId];
        }
        return next;
      });
    }
  };

  const updateSubActionField = (
    cardId: string,
    subId: string,
    field: 'label' | 'url',
    value: string
  ) => {
    setDraftCards((prev) =>
      prev.map((c) => {
        if (c.id !== cardId || !c.subActions) return c;
        return {
          ...c,
          subActions: c.subActions.map((s) =>
            s.id === subId ? { ...s, [field]: value } : s
          ),
        };
      })
    );
    if (field === 'url') {
      const errorKey = `${cardId}:${subId}`;
      setUrlErrors((prev) => {
        const next = { ...prev };
        if (value.trim() && !isValidUrl(value)) {
          next[errorKey] = 'يرجى إدخال رابط صحيح يبدأ بـ https:// أو http://';
        } else {
          delete next[errorKey];
        }
        return next;
      });
    }
  };

  const handleSave = () => {
    const errors: Record<string, string> = {};
    draftCards.forEach((c) => {
      if (c.url.trim() && !isValidUrl(c.url)) {
        errors[c.id] = 'يرجى إدخال رابط صحيح يبدأ بـ https:// أو http://';
      }
      c.subActions?.forEach((s) => {
        if (s.url.trim() && !isValidUrl(s.url)) {
          errors[`${c.id}:${s.id}`] = 'يرجى إدخال رابط صحيح يبدأ بـ https:// أو http://';
        }
      });
    });

    if (Object.keys(errors).length > 0) {
      setUrlErrors(errors);
      setActiveTab('cards');
      return;
    }

    // Keep overall completion rate synced if user edited the tracking card progress
    const nextConfig: PortalConfig = {
      version: 1,
      updatedAt: new Date().toISOString(),
      stats: {
        ...draftStats,
        completionRate: Math.min(100, Math.max(0, Math.round(draftStats.completionRate || 0))),
        teachersCount: Math.max(0, Math.round(draftStats.teachersCount || 0)),
        adminsCount: Math.max(0, Math.round(draftStats.adminsCount || 0)),
        studentsCount: Math.max(0, Math.round(draftStats.studentsCount || 0)),
      },
      cards: draftCards,
    };

    onSaveConfig(nextConfig, 'تم حفظ الروابط والإعدادات بنجاح في المتصفح.');
    onClose();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImportJson(file);
      e.target.value = '';
    }
  };

  const cardsToShow = focusedCardId
    ? draftCards.filter((c) => c.id === focusedCardId)
    : draftCards;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#0F2430]/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="link-manager-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in w-full max-w-3xl max-h-[90vh] bg-white rounded-2xl border border-[#D8DFE4] shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-[#E5EAEE] flex items-center justify-between gap-4 bg-[#F8FAFB]">
          <div>
            <h2
              id="link-manager-title"
              className="font-heading text-lg sm:text-xl font-bold text-[#1A2A38]"
            >
              {focusedCardId ? 'تعديل رابط البطاقة' : 'إدارة الروابط وإعدادات البوابة'}
            </h2>
            <p className="text-xs text-[#5A6A7A] mt-0.5">
              تُحفظ جميع التعديلات تلقائياً في متصفحك (localStorage) ويمكن تصديرها ومشاركتها كملف JSON.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق النافذة"
            className="p-2 rounded-lg text-[#5A6A7A] hover:text-[#0F172A] hover:bg-[#E5EAEE] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sub-toolbar: Tabs + Export / Import */}
        {!focusedCardId && (
          <div className="px-5 sm:px-6 py-3 border-b border-[#E5EAEE] flex flex-wrap items-center justify-between gap-3 bg-white">
            <div className="flex items-center gap-1 p-1 bg-[#F1F4F6] rounded-xl">
              <button
                type="button"
                onClick={() => setActiveTab('cards')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-heading font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'cards'
                    ? 'bg-white text-[#1E3A4C] shadow-sm'
                    : 'text-[#5A6A7A] hover:text-[#1E293B]'
                }`}
              >
                <Link2 className="w-3.5 h-3.5" />
                <span>روابط البطاقات ({draftCards.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('stats')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-heading font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'stats'
                    ? 'bg-white text-[#1E3A4C] shadow-sm'
                    : 'text-[#5A6A7A] hover:text-[#1E293B]'
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5" />
                <span>الإحصائيات العامة</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-heading font-bold text-[#1E3A4C] bg-[#EFF3F7] hover:bg-[#E1E9F0] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>استيراد JSON</span>
              </button>
              <button
                type="button"
                onClick={onExportJson}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-heading font-bold text-[#167B6E] bg-[#E8F7F5] hover:bg-[#D5EFEA] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                <span>تصدير JSON</span>
              </button>
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-4">
          {activeTab === 'cards' ? (
            cardsToShow.map((card) => (
              <div
                key={card.id}
                ref={card.id === focusedCardId ? focusedRef : undefined}
                className="rounded-xl border border-[#DCE1E5] p-4 bg-[#FCFDFE]"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 border-2 bg-white"
                    style={{ borderColor: card.color }}
                  >
                    <PortalCardIcon
                      iconKey={card.iconKey}
                      className="w-5 h-5"
                      color={card.colorDark}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-heading text-sm font-bold text-[#1A2A38]">
                        {card.order}. {card.title}
                      </span>
                      {card.badge && (
                        <span
                          className="text-[11px] font-heading font-semibold"
                          style={{ color: card.colorDark }}
                        >
                          · {card.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#64748B] truncate">{card.description}</p>
                  </div>
                </div>

                {/* Single URL Input or Dual Sub-Action URLs */}
                {card.subActions && card.subActions.length > 0 ? (
                  <div className="space-y-3 mt-3">
                    {card.subActions.map((sub) => {
                      const err = urlErrors[`${card.id}:${sub.id}`];
                      return (
                        <div
                          key={sub.id}
                          className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-start"
                        >
                          <div className="sm:col-span-4">
                            <label className="block text-[11px] font-medium text-[#5A6A7A] mb-1">
                              عنوان الزر الفرعي
                            </label>
                            <input
                              type="text"
                              value={sub.label}
                              onChange={(e) =>
                                updateSubActionField(card.id, sub.id, 'label', e.target.value)
                              }
                              className="w-full px-3 py-2 bg-white border border-[#CBD5E1] focus:border-[#26A99A] rounded-lg text-sm text-[#1E293B] focus:outline-none"
                            />
                          </div>
                          <div className="sm:col-span-8">
                            <label className="block text-[11px] font-medium text-[#5A6A7A] mb-1">
                              الرابط الإلكتروني
                            </label>
                            <div className="relative">
                              <input
                                type="url"
                                dir="ltr"
                                placeholder="https://drive.google.com/..."
                                value={sub.url}
                                onChange={(e) =>
                                  updateSubActionField(card.id, sub.id, 'url', e.target.value)
                                }
                                className={`w-full px-3 py-2 pl-9 bg-white border rounded-lg text-sm text-[#1E293B] placeholder:text-[#94A3B8] focus:outline-none ${
                                  err
                                    ? 'border-[#DC2626] focus:border-[#DC2626]'
                                    : 'border-[#CBD5E1] focus:border-[#26A99A]'
                                }`}
                              />
                              {sub.url.trim() && isValidUrl(sub.url) && (
                                <a
                                  href={sub.url.trim()}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title="تجربة فتح الرابط"
                                  className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#5A7794] hover:text-[#1E3A4C]"
                                >
                                  <ExternalLink className="w-4 h-4" />
                                </a>
                              )}
                            </div>
                            {err && (
                              <p className="mt-1 text-[11px] text-[#DC2626] flex items-center gap-1">
                                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                <span>{err}</span>
                              </p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    <div>
                      <label className="block text-[11px] font-medium text-[#5A6A7A] mb-1">
                        الرابط الإلكتروني (يُفتح في نافذة جديدة)
                      </label>
                      <div className="relative">
                        <input
                          type="url"
                          dir="ltr"
                          placeholder="https://drive.google.com/..."
                          value={card.url}
                          onChange={(e) => updateCardField(card.id, 'url', e.target.value)}
                          className={`w-full px-3 py-2.5 pl-10 bg-white border rounded-lg text-sm text-[#1E293B] placeholder:text-[#94A3B8] focus:outline-none ${
                            urlErrors[card.id]
                              ? 'border-[#DC2626] focus:border-[#DC2626]'
                              : 'border-[#CBD5E1] focus:border-[#26A99A]'
                          }`}
                        />
                        {card.url.trim() && isValidUrl(card.url) && (
                          <a
                            href={card.url.trim()}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="تجربة فتح الرابط"
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5A7794] hover:text-[#1E3A4C]"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                      {urlErrors[card.id] && (
                        <p className="mt-1 text-[11px] text-[#DC2626] flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{urlErrors[card.id]}</span>
                        </p>
                      )}
                    </div>

                    {typeof card.progress === 'number' && (
                      <div className="pt-2">
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <label className="font-medium text-[#475569]">
                            نسبة الإنجاز الظاهرة في شريط التقدم
                          </label>
                          <span className="font-heading font-bold text-[#167B6E] tabular-nums">
                            {card.progress}%
                          </span>
                        </div>
                        <input
                          type="range"
                          min={0}
                          max={100}
                          value={card.progress}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            updateCardField(card.id, 'progress', val);
                            setDraftStats((prev) => ({ ...prev, completionRate: val }));
                          }}
                          className="w-full accent-[#26A99A] cursor-pointer"
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-[#DCE1E5] p-4 bg-[#FCFDFE]">
                <label className="block text-xs font-heading font-bold text-[#334155] mb-1.5">
                  نسبة الإنجاز (%)
                </label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={draftStats.completionRate}
                  onChange={(e) => {
                    const val = Math.min(100, Math.max(0, Number(e.target.value) || 0));
                    setDraftStats((prev) => ({ ...prev, completionRate: val }));
                    setDraftCards((prev) =>
                      prev.map((c) =>
                        typeof c.progress === 'number' ? { ...c, progress: val } : c
                      )
                    );
                  }}
                  className="w-full px-3.5 py-2.5 bg-white border border-[#CBD5E1] focus:border-[#26A99A] rounded-lg text-base font-heading font-bold tabular-nums focus:outline-none"
                />
                <p className="text-[11px] text-[#64748B] mt-1.5">
                  يُحدّث تلقائياً شريط التقدم في بطاقة متابعة تنفيذ الخطة التشغيلية.
                </p>
              </div>

              <div className="rounded-xl border border-[#DCE1E5] p-4 bg-[#FCFDFE]">
                <label className="block text-xs font-heading font-bold text-[#334155] mb-1.5">
                  العام الدراسي
                </label>
                <input
                  type="text"
                  value={draftStats.academicYear}
                  onChange={(e) =>
                    setDraftStats((prev) => ({ ...prev, academicYear: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 bg-white border border-[#CBD5E1] focus:border-[#26A99A] rounded-lg text-base font-heading font-bold focus:outline-none"
                />
              </div>

              <div className="rounded-xl border border-[#DCE1E5] p-4 bg-[#FCFDFE]">
                <label className="block text-xs font-heading font-bold text-[#334155] mb-1.5">
                  عدد المعلمين
                </label>
                <input
                  type="number"
                  min={0}
                  value={draftStats.teachersCount}
                  onChange={(e) =>
                    setDraftStats((prev) => ({
                      ...prev,
                      teachersCount: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                  className="w-full px-3.5 py-2.5 bg-white border border-[#CBD5E1] focus:border-[#26A99A] rounded-lg text-base font-heading font-bold tabular-nums focus:outline-none"
                />
              </div>

              <div className="rounded-xl border border-[#DCE1E5] p-4 bg-[#FCFDFE]">
                <label className="block text-xs font-heading font-bold text-[#334155] mb-1.5">
                  عدد الإداريين
                </label>
                <input
                  type="number"
                  min={0}
                  value={draftStats.adminsCount}
                  onChange={(e) =>
                    setDraftStats((prev) => ({
                      ...prev,
                      adminsCount: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                  className="w-full px-3.5 py-2.5 bg-white border border-[#CBD5E1] focus:border-[#26A99A] rounded-lg text-base font-heading font-bold tabular-nums focus:outline-none"
                />
              </div>

              <div className="rounded-xl border border-[#DCE1E5] p-4 bg-[#FCFDFE] sm:col-span-2">
                <label className="block text-xs font-heading font-bold text-[#334155] mb-1.5">
                  عدد الطلاب
                </label>
                <input
                  type="number"
                  min={0}
                  value={draftStats.studentsCount}
                  onChange={(e) =>
                    setDraftStats((prev) => ({
                      ...prev,
                      studentsCount: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                  className="w-full px-3.5 py-2.5 bg-white border border-[#CBD5E1] focus:border-[#26A99A] rounded-lg text-base font-heading font-bold tabular-nums focus:outline-none"
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-5 sm:px-6 py-4 border-t border-[#E5EAEE] bg-[#F8FAFB] flex flex-wrap items-center justify-between gap-3">
          {!focusedCardId ? (
            confirmReset ? (
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-[#DC2626]">
                  استعادة الإعدادات الافتراضية؟
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onResetDefaults();
                    setConfirmReset(false);
                    onClose();
                  }}
                  className="px-2.5 py-1 rounded-md text-xs font-heading font-bold bg-[#DC2626] text-white hover:bg-[#B91C1C] cursor-pointer"
                >
                  تأكيد
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2.5 py-1 rounded-md text-xs font-heading font-bold text-[#475569] hover:bg-[#E2E8F0] cursor-pointer"
                >
                  إلغاء
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 text-xs font-heading font-semibold text-[#64748B] hover:text-[#DC2626] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>استعادة الإعدادات الافتراضية</span>
              </button>
            )
          ) : (
            <div className="flex items-center gap-1.5 text-xs text-[#64748B]">
              <Check className="w-3.5 h-3.5 text-[#26A99A]" />
              <span>يتم الحفظ تلقائياً عند الضغط على حفظ التغييرات</span>
            </div>
          )}

          <div className="flex items-center gap-2.5 mr-auto">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm font-heading font-semibold text-[#475569] hover:bg-[#E5EAEE] transition-colors cursor-pointer"
            >
              إلغاء
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-heading font-bold bg-[#1E3A4C] text-white hover:bg-[#152B39] transition-colors cursor-pointer shadow-sm"
            >
              <Save className="w-4 h-4" />
              <span>حفظ التغييرات</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
