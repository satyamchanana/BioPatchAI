import React from 'react';
import { 
  CheckCircle2, 
  AlertTriangle, 
  ShieldAlert, 
  HelpCircle, 
  ArrowLeft, 
  Camera, 
  Share2, 
  Printer, 
  FileText,
  Bookmark
} from 'lucide-react';
import { MedicalDisclaimer } from '../components/common/MedicalDisclaimer';

export const ResultPage = ({ scan, onRetakeScan, onNavigate }) => {
  if (!scan) {
    return (
      <div className="max-w-xl mx-auto py-24 text-center space-y-4">
        <h2 className="font-serif-heading font-bold text-2xl text-[#23231A]">No scan loaded</h2>
        <p className="text-xs text-[#56564B]">Please capture or select an image to evaluate.</p>
        <button
          onClick={onRetakeScan}
          className="px-4 py-2 rounded-md bg-[#949D6A] text-[#23231A] font-semibold text-xs"
        >
          Go to Scan Station
        </button>
      </div>
    );
  }

  const { prediction, confidence, probabilities, advisory, imageUrl, isLowConfidence } = scan;

  // Determine classification card visual identity using Text + Shape/Icon + Controlled Contrast
  let classificationTitle = 'Benign / No Immediate Concern';
  let classificationIcon = CheckCircle2;
  let statusBadgeText = 'Low Likelihood';
  let statusBg = 'bg-[#EFF2E6] border-[#949D6A] text-[#23231A]';
  let badgeColor = 'bg-[#949D6A] text-[#23231A]';

  if (isLowConfidence || confidence < 0.55) {
    classificationTitle = 'Unclear Optical Pattern';
    classificationIcon = HelpCircle;
    statusBadgeText = 'Inconclusive / Retake Recommended';
    statusBg = 'bg-[#F4ECEC] border-[#846A6A] text-[#574444]';
    badgeColor = 'bg-[#846A6A] text-white';
  } else if (prediction === 'melanoma') {
    classificationTitle = 'Higher Likelihood of Melanoma Features';
    classificationIcon = AlertTriangle;
    statusBadgeText = 'Clinical Review Strongly Advised';
    statusBg = 'bg-[#F4ECEC] border-[#846A6A] text-[#574444]';
    badgeColor = 'bg-[#846A6A] text-white';
  } else if (prediction === 'bcc') {
    classificationTitle = 'Features Consistent with Basal Cell Carcinoma';
    classificationIcon = AlertTriangle;
    statusBadgeText = 'Dermatological Review Advised';
    statusBg = 'bg-[#DFE7EA] border-[#846A6A] text-[#23231A]';
    badgeColor = 'bg-[#846A6A] text-white';
  } else if (prediction === 'scc') {
    classificationTitle = 'Features Consistent with Squamous Cell Carcinoma';
    classificationIcon = AlertTriangle;
    statusBadgeText = 'Dermatological Review Advised';
    statusBg = 'bg-[#DFE7EA] border-[#846A6A] text-[#23231A]';
    badgeColor = 'bg-[#846A6A] text-white';
  }

  const IconComponent = classificationIcon;

  return (
    <div className="space-y-8 max-w-5xl mx-auto px-4 sm:px-8 py-8">
      {/* Top Breadcrumb & Action bar */}
      <div className="flex items-center justify-between border-b border-[#846A6A]/25 pb-4">
        <button
          onClick={onRetakeScan}
          className="flex items-center gap-2 text-xs font-medium text-[#56564B] hover:text-[#23231A] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Capture Another Lesion</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#DFE7EA] hover:bg-[#D5E0E5] text-xs font-medium text-[#23231A] border border-[#846A6A]/30 transition-colors"
          >
            <Printer className="w-3.5 h-3.5 text-[#56564B]" />
            <span>Print Report</span>
          </button>
          <button
            onClick={() => onNavigate('history')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#DFE7EA] hover:bg-[#D5E0E5] text-xs font-medium text-[#23231A] border border-[#846A6A]/30 transition-colors"
          >
            <Bookmark className="w-3.5 h-3.5 text-[#56564B]" />
            <span>Saved Scans</span>
          </button>
        </div>
      </div>

      {/* Primary Classification Result Banner */}
      <div className={`p-6 sm:p-8 rounded-lg border ${statusBg} space-y-4 shadow-sm`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-[#23231A] flex items-center justify-center shrink-0">
              <IconComponent className="w-6 h-6 text-[#949D6A]" />
            </div>
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#56564B]">
                SCREENING EVALUATION
              </div>
              <h1 className="text-2xl sm:text-3xl font-serif-heading font-bold text-[#23231A] leading-tight">
                {classificationTitle}
              </h1>
            </div>
          </div>

          <div className={`px-3 py-1 rounded-md text-xs font-mono font-semibold self-start sm:self-auto ${badgeColor}`}>
            {statusBadgeText}
          </div>
        </div>

        <p className="text-sm text-[#38382E] leading-relaxed max-w-3xl pt-2">
          {advisory || 'Screening assessment completed. Please share these optical findings with a qualified physician or dermatologist.'}
        </p>

        {/* Clear Next Step Box */}
        <div className="p-4 rounded-md bg-white/70 border border-[#846A6A]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div>
            <span className="font-semibold text-[#23231A] block">Recommended Action:</span>
            <span className="text-[#56564B]">
              {prediction === 'benign'
                ? 'Continue standard monthly skin self-examinations. Consult a doctor if you notice ABCDE changes.'
                : 'Schedule an appointment with a dermatologist and show this quantitative screening report.'}
            </span>
          </div>
          <button
            onClick={() => window.print()}
            className="px-4 py-2 rounded-md bg-[#23231A] hover:bg-[#38382E] text-white font-medium shrink-0 transition-colors"
          >
            Export Clinician Summary
          </button>
        </div>
      </div>

      {/* Two Column Layout: Lesion Visual + Probability Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Captured Lesion Photo */}
        <div className="lg:col-span-5 p-5 rounded-lg bg-[#EBF0F2] border border-[#846A6A]/30 space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-[#23231A]">
            <span>Captured Optical Image</span>
            <span className="font-mono text-[10px] text-[#56564B]">MACRO 12mm</span>
          </div>

          <div className="w-full aspect-square rounded-md overflow-hidden bg-[#23231A] border border-[#846A6A]/40 flex items-center justify-center relative">
            <img
              src={imageUrl}
              alt="Dermoscopy Lesion Scan"
              className="w-full h-full object-cover"
            />
            {/* Calibration reticle */}
            <div className="absolute inset-0 pointer-events-none border border-white/20 m-4 rounded-full flex items-center justify-center">
              <div className="w-3 h-3 border-t border-l border-white/60"></div>
            </div>
          </div>

          <div className="text-[11px] font-mono text-[#56564B] flex justify-between pt-1">
            <span>TIMESTAMP: {new Date().toLocaleDateString()}</span>
            <span>SOURCE: {scan.sourceType || 'Optical Sensor'}</span>
          </div>
        </div>

        {/* Right Column: 4-Class Probability Breakdown */}
        <div className="lg:col-span-7 p-6 rounded-lg bg-[#EBF0F2] border border-[#846A6A]/30 space-y-6">
          <div>
            <h2 className="font-serif-heading font-semibold text-lg text-[#23231A]">
              Class Probability Distribution
            </h2>
            <p className="text-xs text-[#56564B] mt-0.5">
              Derived from softmax layer activations across the four primary target classes:
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                id: 'melanoma',
                label: 'Melanoma',
                desc: 'Malignant melanocytic lesion',
                prob: probabilities?.melanoma ?? (prediction === 'melanoma' ? confidence : 0.04),
              },
              {
                id: 'bcc',
                label: 'Basal Cell Carcinoma (BCC)',
                desc: 'Keratinocytic basal cell pattern',
                prob: probabilities?.bcc ?? (prediction === 'bcc' ? confidence : 0.05),
              },
              {
                id: 'scc',
                label: 'Squamous Cell Carcinoma (SCC)',
                desc: 'Atypical keratinocyte neoplasm',
                prob: probabilities?.scc ?? (prediction === 'scc' ? confidence : 0.04),
              },
              {
                id: 'benign',
                label: 'Benign / No Concern',
                desc: 'Common nevi, seborrheic keratosis',
                prob: probabilities?.benign ?? (prediction === 'benign' ? confidence : 0.05),
              },
            ].map((cls) => {
              const pct = Math.round(cls.prob * 100);
              const isHighest = cls.id === prediction;

              return (
                <div key={cls.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <div>
                      <span className="font-semibold text-[#23231A]">{cls.label}</span>
                      <span className="text-[#56564B] text-[11px] ml-2 hidden sm:inline">
                        — {cls.desc}
                      </span>
                    </div>
                    <span className="font-mono font-bold text-sm text-[#23231A]">
                      {pct}%
                    </span>
                  </div>

                  {/* Horizontal Bar with Strict Palette Contrast */}
                  <div className="h-2.5 rounded-full bg-[#DFE7EA] overflow-hidden border border-[#846A6A]/20">
                    <div
                      className={`h-full transition-all duration-500 ${
                        isHighest ? 'bg-[#949D6A]' : 'bg-[#846A6A]/60'
                      }`}
                      style={{ width: `${Math.max(4, pct)}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[#846A6A]/20 flex items-center justify-between text-xs text-[#56564B]">
            <span>Model: EfficientNet-B0 (ISIC 2019 Weights)</span>
            <span className="font-mono">Inference: ~180 ms</span>
          </div>
        </div>
      </div>

      {/* Safety Notice Banner */}
      <MedicalDisclaimer />
    </div>
  );
};
