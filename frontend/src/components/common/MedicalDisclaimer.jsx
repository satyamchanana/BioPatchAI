import React from 'react';
import { ShieldAlert } from 'lucide-react';

export const MedicalDisclaimer = ({ compact = false, className = '' }) => {
  if (compact) {
    return (
      <div className={`p-3 rounded-md bg-[#DFE7EA] border border-[#846A6A]/30 text-xs text-[#23231A] flex items-start gap-2.5 ${className}`}>
        <ShieldAlert className="w-4 h-4 text-[#846A6A] shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Screening Aid Notice:</strong> BioPatch assists preliminary assessment and does not provide a medical diagnosis. Please consult a dermatologist for any concerning skin lesion.
        </p>
      </div>
    );
  }

  return (
    <div className={`p-5 rounded-md bg-[#DFE7EA] border border-[#846A6A]/30 text-xs text-[#23231A] space-y-1.5 ${className}`}>
      <div className="flex items-center gap-2 font-semibold text-[#23231A] uppercase tracking-wider text-[11px]">
        <ShieldAlert className="w-4 h-4 text-[#846A6A]" />
        <span>Important Medical &amp; Clinical Safety Notice</span>
      </div>
      <p className="leading-relaxed text-[#38382E]">
        BioPatch is an optical screening aid and research prototype designed to support preliminary skin lesion examination. It is <strong>not</strong> a certified diagnostic medical device and cannot replace histopathological examination or clinical evaluation by a board-certified dermatologist. If an image is unclear or flagged as higher likelihood, clinical follow-up is strongly recommended.
      </p>
    </div>
  );
};
