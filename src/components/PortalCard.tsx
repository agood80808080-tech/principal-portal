import React from 'react';
import { ArrowUpLeft } from 'lucide-react';
import { PortalCardItem, SubAction } from '../types/portal';
import { normalizeUrlForOpen } from '../data/defaultPortalData';
import { PortalCardIcon } from './PortalIcons';

interface PortalCardProps {
  card: PortalCardItem;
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
  onMissingLink,
}) => {
  const hasSubActions = Boolean(card.subActions && card.subActions.length > 0);
  const directUrl = !hasSubActions ? normalizeUrlForOpen(card.url) : '';
  const firstLinkedSub = hasSubActions
    ? card.subActions?.find((s) => s.url.trim())
    : undefined;
  const cardTargetUrl = hasSubActions
    ? firstLinkedSub
      ? normalizeUrlForOpen(firstLinkedSub.url)
      : ''
    : directUrl;

  const handleMissingClick = (e: React.MouseEvent, sub?: SubAction) => {
    e.preventDefault();
    e.stopPropagation();
    onMissingLink(card, sub?.label);
  };

  const cardInner = (
    <>
      {/* Soft top-right luminous sheen */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 82% 14%, rgba(255,255,255,0.20) 0%, rgba(255,255,255,0) 56%)',
        }}
        aria-hidden="true"
      />

      {/* Optional Badge Row */}
      {card.badge && (
        <div className="relative z-10 flex items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/22 backdrop-blur-sm border border-white/30 text-[11px] font-heading font-bold text-white whitespace-nowrap">
            {card.badge}
          </span>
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

          {/* Action label */}
          {!hasSubActions && (
            <span className="mt-3.5 inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-heading font-bold text-white group-hover:text-white/90 self-start transition-opacity whitespace-nowrap">
              <span>{card.actionLabel || 'فتح الملف'}</span>
              <ArrowUpLeft
                className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={2.5}
              />
            </span>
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

      {/* Translucent Sub-Action Buttons for Assignments Card */}
      {hasSubActions && card.subActions && (
        <div className="relative z-10 mt-4 pt-3 border-t border-white/20 grid grid-cols-2 gap-2.5">
          {card.subActions.map((sub, idx) => {
            const subUrl = normalizeUrlForOpen(sub.url);
            const spanFull =
              card.subActions!.length % 2 === 1 && idx === card.subActions!.length - 1;
            const btnClass = `${
              spanFull ? 'col-span-2' : ''
            } inline-flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white/18 hover:bg-white/28 border border-white/30 backdrop-blur-sm text-xs sm:text-[13px] font-heading font-bold text-white transition-colors whitespace-nowrap`;

            if (subUrl) {
              return (
                <a
                  key={sub.id}
                  href={subUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className={btnClass}
                >
                  <span className="tabular-nums truncate">{sub.label}</span>
                  <ArrowUpLeft className="w-4 h-4 shrink-0" strokeWidth={2.4} />
                </a>
              );
            }
            return (
              <button
                key={sub.id}
                type="button"
                onClick={(e) => handleMissingClick(e, sub)}
                className={`${btnClass} cursor-pointer`}
              >
                <span className="tabular-nums truncate">{sub.label}</span>
                <ArrowUpLeft className="w-4 h-4 shrink-0" strokeWidth={2.4} />
              </button>
            );
          })}
        </div>
      )}
    </>
  );

  const commonClass = `${SPAN_CLASSES[card.bentoSpan]} group relative flex flex-col justify-between h-full min-h-[172px] rounded-2xl p-5 sm:p-6 overflow-hidden cursor-pointer select-none transition-all duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2`;
  const commonStyle: React.CSSProperties = {
    background: `linear-gradient(135deg, ${card.color} 0%, ${card.colorDark} 100%)`,
    boxShadow: `0 12px 26px -10px ${card.colorDark}99, inset 0 1px 0 rgba(255,255,255,0.22)`,
  };

  if (!hasSubActions && cardTargetUrl) {
    return (
      <a
        href={cardTargetUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={commonClass}
        style={commonStyle}
        aria-label={card.title}
      >
        {cardInner}
      </a>
    );
  }

  return (
    <article
      className={commonClass}
      style={commonStyle}
      onClick={(e) => {
        if (!hasSubActions) {
          handleMissingClick(e);
        } else if (firstLinkedSub) {
          const a = document.createElement('a');
          a.href = normalizeUrlForOpen(firstLinkedSub.url);
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        } else {
          handleMissingClick(e, card.subActions?.[0]);
        }
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (!hasSubActions) {
            onMissingLink(card);
          } else if (firstLinkedSub) {
            const a = document.createElement('a');
            a.href = normalizeUrlForOpen(firstLinkedSub.url);
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
          } else {
            onMissingLink(card, card.subActions?.[0]?.label);
          }
        }
      }}
      aria-label={card.title}
    >
      {cardInner}
    </article>
  );
};
