import React from 'react';
import { SPECTRUM_COLORS } from '../data/defaultPortalData';

interface PortalFooterProps {
  academicYear: string;
}

export const PortalFooter: React.FC<PortalFooterProps> = ({ academicYear }) => {
  return (
    <footer className="bg-white border-t border-[#DCE1E5]">
      <div className="flex w-full h-1" aria-hidden="true">
        {SPECTRUM_COLORS.map((hex) => (
          <div key={hex} className="flex-1 h-full" style={{ backgroundColor: hex }} />
        ))}
      </div>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="text-right">
            <p className="font-heading text-sm font-bold text-[#1E3A4C]">
              بوابة ملفات مدير المدرسة - {academicYear}
            </p>
            <p className="text-xs text-[#64748B] mt-0.5">
              مدارس ابن رشد · مدارس شروق المعرفة النموذجية · إدارة المدرسة: عبدالسلام العمري
            </p>
          </div>

          <p className="text-xs font-medium text-[#64748B] whitespace-nowrap">
            جميع الحقوق محفوظة © {academicYear}
          </p>
        </div>
      </div>
    </footer>
  );
};
