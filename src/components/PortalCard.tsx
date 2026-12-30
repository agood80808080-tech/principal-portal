import React from 'react';
import {
  ArrowUpLeft,
  Pencil,
  Link2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { PortalCardItem, SubAction } from '../types/portal';
import { normalizeUrlForOpen } from '../data/defaultPortalData';
import { PortalCardIcon } from './PortalIcons';

interface PortalCardProps {
  card: PortalCardItem;
  editMode: boolean;
  onEditCard: (cardId: string) => void;
  onMissingLink: (card: PortalCardItem, subActionLabel?: string) => void;
}

const SPAN_CLASSES: Record<PortalCardItem['bentoSpan'], string> = {
  quarter: 'md:col-span-6 lg:col-span-3',
  third: 'md:col-span-6 lg:col-span-4',
  half: 'md:col-span-6 lg:col-span-6',
  wide: 'md:col-span-12 lg:col-span-8',
};

export const PortalCard: React.FC<PortalCardProps> = ({
  card,
  editMode,
  onEditCard,
  onMissingLink,
}) => {
  const hasSubActions = Boolean(card.subActions && card.subActions.length > 0);
  const hasMainLink = Boolean(card.url.trim());
  const linkedSubCount = card.subActions
    ? card.subActions.filter((s) => s.url.trim()).length
    : 0;
  const isConfigured = hasSubActions
    ? linkedSubCount === (card.subActions?.length ?? 0)
    : hasMainLink;
  const isPartiallyConfigured =
    hasSubActions && linkedSubCount > 0 && linkedSubCount < (card.subActions?.length ?? 0);

  const openUrl = (rawUrl: string, subActionLabel?: string) => {
    const trimmed = rawUrl.trim();
    if (!trimmed) {
      onMissingLink(card, subActionLabel);
      return;
    }
    const targetUrl = normalizeUrlForOpen(trimmed);
    const link = document.createElement('a');
    link.href = targetUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCardSurfaceClick = () => {
    if (editMode) {
      onEditCard(card.id);
      return;
    }
    if (hasSubActions) {
      const firstLinked = card.subActions?.find((s) => s.url.trim());
      if (firstLinked) {
        openUrl(firstLinked.url, firstLinked.label);
      } else {
        onMissingLink(card, card.subActions?.[0]?.label);
      }
      return;
    }
    openUrl(card.url);
  };

  const handleSubActionClick = (e: React.MouseEvent, sub: SubAction) => {
    e.stopPropagation();
    if (editMode) {
      onEditCard(card.id);
      return;
    }
    openUrl(sub.url, sub.label);
  };

  const handleEditButtonClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onEditCard(card.id);
  };

  return (
    <article
      className={`${SPAN_CLASSES[card.bentoSpan]} group relative flex flex-col justify-between h-full min-h-[172px] rounded-2xl p-5 sm:p-6 overflow-hidden cursor-pointer select-none transition-all duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 ${
        editMode ? 'ring-2 ring-dashed ring-white/75' : ''
      }`}
      style={{
        background: `linear-gradient(135deg, ${card.color} 0%, ${card.colorDark} 100%)`,
        boxShadow: `0 12px 26px -10px ${card.colorDark}99, inset 0 1px 0 rgba(255,255,255,0.22)`,
      }}
      onClick={handleCardSurfaceClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCardSurfaceClick();
        }
      }}
      aria-label={editMode ? `تعديل رابط ${card.title}` : card.title}
    >
      {/* Soft top-right luminous sheen */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 82% 14%, rgba(255,255,255,0.20) 0%, rgba(255,255,255,0) 56%)',
        }}
        aria-hidden="true"
      />

      {/* Top Row (if badge or editMode active) */}
      {(card.badge || editMode) && (
        <div className="relative z-10 flex items-center justify-between gap-2 mb-3">
          <div>
            {card.badge && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/22 backdrop-blur-sm border border-white/30 text-[11px] font-heading font-bold text-white whitespace-nowrap">
                {card.badge}
              </span>
            )}
          </div>

          {editMode && (
            <div className="flex items-center gap-2 shrink-0">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-white/95 whitespace-nowrap">
                {isConfigured ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>مفعّل</span>
                  </>
                ) : isPartiallyConfigured ? (
                  <>
                    <Link2 className="w-3.5 h-3.5" />
                    <span>{linkedSubCount}/{card.subActions?.length}</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-3.5 h-3.5 text-white/80" />
                    <span>غير مرتبط</span>
                  </>
                )}
              </span>
              <button
                type="button"
                onClick={handleEditButtonClick}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white text-[#1E3A4C] hover:bg-[#F1F5F9] text-[11px] font-heading font-bold shadow-sm transition-colors cursor-pointer"
                aria-label={`تعديل ${card.title}`}
              >
                <Pencil className="w-3 h-3" />
                <span>تعديل</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* Main Horizontal Split: RTL Right = Title & Desc | RTL Left = Big Frosted Icon Box */}
      <div className="relative z-10 flex items-center justify-between gap-4 flex-1">
        {/* Text Content (RTL Start / Right Side) */}
        <div className="flex-1 min-w-0 text-right flex flex-col justify-center">
          <h3 className="font-heading text-lg sm:text-[21px] font-extrabold text-white leading-snug drop-shadow-xs">
            {card.title}
          </h3>

          <p className="mt-1.5 text-xs sm:text-[13.5px] text-white/88 leading-relaxed">
            {card.description}
          </p>

          {/* Subtle Action Link matching the screenshot style */}
          {!hasSubActions && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleCardSurfaceClick();
              }}
              className="mt-3.5 inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-heading font-bold text-white hover:text-white/85 self-start cursor-pointer transition-opacity whitespace-nowrap"
            >
              <span>
                {editMode
                  ? hasMainLink
                    ? 'تعديل الرابط'
                    : 'إضافة رابط'
                  : card.actionLabel || 'فتح الملف'}
              </span>
              {editMode ? (
                <Pencil className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <ArrowUpLeft
                  className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2.5}
                />
              )}
            </button>
          )}
        </div>

        {/* Large Translucent Frosted Icon Square (RTL End / Left Side) */}
        <div
          className="w-[74px] h-[74px] sm:w-[86px] sm:h-[86px] rounded-2xl bg-white/18 border border-white/28 backdrop-blur-sm flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]"
          aria-hidden="true"
        >
          <PortalCardIcon
            iconKey={card.iconKey}
            className="w-10 h-10 sm:w-12 sm:h-12"
            color="#FFFFFF"
            filled={false}
          />
        </div>
      </div>

      {/* Visual Progress Bar for Operational Plan Execution Card */}
      {typeof card.progress === 'number' && (
        <div className="relative z-10 mt-4 pt-3 border-t border-white/20">
          <div className="flex items-center justify-between text-[11px] font-heading font-bold text-white/95 mb-1.5">
            <span>مؤشر الإنجاز الكلي للخطة</span>
            <span className="tabular-nums">{card.progress}%</span>
          </div>
          <div className="h-2 w-full rounded-full bg-white/25 overflow-hidden">
            <div
              className="h-full rounded-full bg-white transition-all duration-500 ease-out"
              style={{ width: `${card.progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Dual Translucent Sub-Action Buttons for Assignments Card */}
      {hasSubActions && card.subActions && (
        <div className="relative z-10 mt-4 pt-3 border-t border-white/20 grid grid-cols-2 gap-2.5">
          {card.subActions.map((sub) => (
            <button
              key={sub.id}
              type="button"
              onClick={(e) => handleSubActionClick(e, sub)}
              className="inline-flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white/18 hover:bg-white/28 border border-white/30 backdrop-blur-sm text-xs sm:text-[13px] font-heading font-bold text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <span className="tabular-nums truncate">{sub.label}</span>
              {editMode ? (
                <Pencil className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <ArrowUpLeft className="w-4 h-4 shrink-0" strokeWidth={2.4} />
              )}
            </button>
          ))}
        </div>
      )}
    </article>
  );
};
