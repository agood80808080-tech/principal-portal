import React from 'react';
import { SlidersHorizontal, Check } from 'lucide-react';
import { SPECTRUM_COLORS } from '../data/defaultPortalData';

const BUILDING_PHOTO = '/assets/aistudio/_____________9e0831c4.jpg';
const PRINCIPAL_PHOTO = '/assets/aistudio/WhatsApp_Image_2025-03-10_at_11.20.20_AM_9a7a8bf5.jpg';

const ETEC_LOGO = '/assets/aistudio/___________________________.svg_6bedc706.webp';
const IBN_ROSHD_LOGO = '/assets/aistudio/________________________12ce3e1e.png';
const SHROOQ_LOGO = '/assets/aistudio/________________7133da1e.png';

interface HeroBannerProps {
  academicYear: string;
  editMode: boolean;
  onToggleEditMode: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  academicYear,
  editMode,
  onToggleEditMode,
}) => {
  return (
    <header
      className="relative overflow-hidden bg-[#193242]"
      aria-label="رأس البوابة والشعارات الرسمية ومدير المدرسة"
    >
      {/* Crisp Unblurred School Building Background Blended Smoothly with Gradient */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src={BUILDING_PHOTO}
          alt="مبنى مدارس ابن رشد وشروق المعرفة النموذجية"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        {/* Smooth RTL Horizontal Gradient: deep slate-teal behind title fading across the visible building */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(270deg, rgba(16, 42, 54, 0.92) 0%, rgba(19, 49, 63, 0.78) 36%, rgba(22, 60, 72, 0.42) 66%, rgba(16, 42, 54, 0.30) 100%)',
          }}
        />
        {/* Soft Top Edge Scrim so Integrated Logos & Edit Button Sit Cleanly */}
        <div
          className="absolute inset-x-0 top-0 h-28"
          style={{
            background:
              'linear-gradient(to bottom, rgba(12, 34, 46, 0.50) 0%, rgba(12, 34, 46, 0) 100%)',
          }}
        />
        {/* Soft Bottom Edge Gradient */}
        <div
          className="absolute inset-x-0 bottom-0 h-24"
          style={{
            background:
              'linear-gradient(to top, rgba(16, 42, 54, 0.55) 0%, rgba(16, 42, 54, 0) 100%)',
          }}
        />
      </div>

      {/* Unified Header Content Container */}
      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-6 sm:pb-16 lg:pb-18">
        {/* Integrated Top Row inside Same Header: All 3 Official Logos + Edit Mode Button */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-8 sm:pb-10 lg:pb-12">
          {/* Frosted Integrated Logos Capsule (ETEC + Ibn Roshd + Shrooq Al Marefah) */}
          <div className="inline-flex items-center justify-around sm:justify-start gap-5 sm:gap-8 bg-white/94 backdrop-blur-md border border-white/80 rounded-2xl px-5 sm:px-8 py-3.5 sm:py-4 shadow-[0_12px_30px_-10px_rgba(15,23,42,0.35)] overflow-x-auto max-w-full">
            <img
              src={ETEC_LOGO}
              alt="شعار هيئة تقويم التعليم والتدريب"
              referrerPolicy="no-referrer"
              className="h-12 sm:h-[62px] lg:h-[68px] w-auto object-contain select-none shrink-0 mix-blend-multiply"
            />

            <span
              className="h-11 sm:h-12 w-px bg-[#CBD5E1] shrink-0"
              aria-hidden="true"
            />

            <img
              src={IBN_ROSHD_LOGO}
              alt="شعار مدارس ابن رشد"
              referrerPolicy="no-referrer"
              className="h-14 sm:h-[68px] lg:h-[74px] w-auto object-contain select-none shrink-0 mix-blend-multiply"
            />

            <span
              className="h-11 sm:h-12 w-px bg-[#CBD5E1] shrink-0"
              aria-hidden="true"
            />

            <img
              src={SHROOQ_LOGO}
              alt="شعار مدارس شروق المعرفة النموذجية"
              referrerPolicy="no-referrer"
              className="h-14 sm:h-[68px] lg:h-[74px] w-auto object-contain select-none shrink-0 mix-blend-multiply"
            />
          </div>

          {/* Primary Action: Edit Mode / Link Management integrated cleanly */}
          <div className="flex items-center shrink-0 self-end md:self-auto">
            <button
              type="button"
              onClick={onToggleEditMode}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-heading font-bold whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#193242] shadow-md ${
                editMode
                  ? 'bg-[#26A99A] border-[#5EEAD4]/50 text-white hover:bg-[#1E8E81]'
                  : 'bg-[#193242]/70 backdrop-blur-md border-white/35 text-white hover:bg-white hover:text-[#193242]'
              }`}
              aria-pressed={editMode}
            >
              {editMode ? (
                <>
                  <Check className="w-4 h-4 shrink-0" strokeWidth={2.5} />
                  <span>إنهاء التعديل</span>
                </>
              ) : (
                <>
                  <SlidersHorizontal className="w-4 h-4 shrink-0" strokeWidth={2.2} />
                  <span className="hidden sm:inline">وضع التعديل / إدارة الروابط</span>
                  <span className="sm:hidden">إدارة الروابط</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Main Hero Row: Title + Subtitle (Right) | Principal Frame (Left) */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-10">
          {/* Right (RTL): Title & Subtitle */}
          <div className="max-w-2xl text-right">
            <p className="text-xs sm:text-sm font-medium text-[#A6DCE8] tracking-wide mb-2.5 flex items-center gap-2 flex-wrap">
              <span>مدارس ابن رشد</span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span>مدارس شروق المعرفة النموذجية</span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span className="tabular-nums">العام الدراسي {academicYear}</span>
            </p>

            <h1 className="font-heading text-2xl sm:text-3xl lg:text-[42px] font-extrabold text-white leading-[1.28] tracking-tight text-balance drop-shadow-sm">
              بوابة ملفات مدير المدرسة - {academicYear}
            </h1>

            <p className="mt-3 text-base sm:text-lg text-white/90 font-normal leading-relaxed max-w-xl">
              المنصة الإلكترونية الشاملة لإدارة الملفات والتقارير المدرسية
            </p>
          </div>

          {/* Left (RTL): Principal Portrait Frame — Unaltered Features */}
          <div className="flex items-center gap-4 sm:gap-5 bg-white/12 backdrop-blur-md border border-white/25 rounded-2xl p-3.5 sm:p-4 self-start lg:self-auto shrink-0 shadow-xl">
            <div className="relative shrink-0">
              <div className="w-[88px] h-[98px] sm:w-[100px] sm:h-[112px] rounded-xl overflow-hidden bg-white ring-2 ring-white/90 shadow-md">
                <img
                  src={PRINCIPAL_PHOTO}
                  alt="عبدالسلام العمري - مدير المدرسة"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                  style={{ filter: 'none' }}
                />
              </div>
            </div>

            <div className="text-right pl-1 sm:pl-2">
              <h2 className="font-heading text-lg sm:text-xl font-bold text-white leading-snug whitespace-nowrap">
                عبدالسلام العمري
              </h2>
              <p className="text-sm sm:text-[15px] text-[#BCE8E2] font-medium mt-0.5 whitespace-nowrap">
                مدير المدرسة
              </p>
              <div className="mt-2.5 flex items-center gap-1.5" aria-hidden="true">
                {SPECTRUM_COLORS.slice(0, 5).map((hex) => (
                  <span
                    key={hex}
                    className="h-1 w-4 rounded-full"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Signature 7-Color Spectrum Bar */}
      <div className="relative z-10 flex w-full h-1.5" aria-hidden="true">
        {SPECTRUM_COLORS.map((color) => (
          <div
            key={color}
            className="flex-1 h-full"
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
    </header>
  );
};
