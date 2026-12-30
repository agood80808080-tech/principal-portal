import React from 'react';
import { Download, Settings2 } from 'lucide-react';
import { SPECTRUM_COLORS } from '../data/defaultPortalData';

interface PortalFooterProps {
  academicYear: string;
  onOpenSettings: () => void;
  onExportJson: () => void;
}

export const PortalFooter: React.FC<PortalFooterProps> = ({
  academicYear,
  onOpenSettings,
  onExportJson,
}) => {
  return (
    <footer className="bg-white border-t border-[#DCE1E5]">
      <div className="flex w-full h-1" aria-hidden="true">
        {SPECTRUM_COLORS.map((hex) => (
          <div key={hex} className="flex-1 h-full" style={{ backgroundColor: hex }} />
        ))}
      </div>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="text-right">
            <p className="font-heading text-sm font-bold text-[#1E3A4C]">
              بوابة ملفات مدير المدرسة - {academicYear}
            </p>
            <p className="text-xs text-[#64748B] mt-0.5">
              مدارس ابن رشد · مدارس شروق المعرفة النموذجية · إدارة المدرسة: عبدالسلام العمري
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-heading font-semibold text-[#475569]">
            <button
              type="button"
              onClick={onOpenSettings}
              className="inline-flex items-center gap-1.5 hover:text-[#1E3A4C] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Settings2 className="w-3.5 h-3.5" />
              <span>إدارة الروابط</span>
            </button>
            <span className="h-3.5 w-px bg-[#DCE1E5]" aria-hidden="true" />
            <button
              type="button"
              onClick={onExportJson}
              className="inline-flex items-center gap-1.5 hover:text-[#167B6E] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>تصدير الإعدادات (JSON)</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
