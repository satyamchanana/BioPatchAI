import React from 'react';
import { Camera, ArrowRight, ShieldCheck, CheckCircle2, AlertCircle, HelpCircle } from 'lucide-react';
import { SkinCrossSectionSvg } from '../components/illustrations/SkinCrossSectionSvg';
import { PatchOutlineSvg } from '../components/illustrations/PatchOutlineSvg';
import { MedicalDisclaimer } from '../components/common/MedicalDisclaimer';

export const LandingPage = ({ onNavigate }) => {
  return (
    <div className="space-y-20 max-w-7xl mx-auto px-4 sm:px-8 py-8">
      {/* HERO SECTION — Editorial Asymmetrical Layout */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-4">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#DFE7EA] border border-[#846A6A]/30 text-xs font-mono font-medium text-[#23231A]">
            <span className="w-2 h-2 rounded-full bg-[#949D6A]"></span>
            <span>HACKATHON HARDWARE + AI PROTOTYPE</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif-heading font-bold text-[#23231A] leading-[1.08] tracking-tight">
            Early optical skin lesion screening, placed directly at the skin surface.
          </h1>

          <p className="text-base sm:text-lg text-[#38382E] leading-relaxed max-w-2xl">
            BioPatch combines an ESP32-CAM macro-dermoscopy sensor with a dual-stage convolutional neural network. It helps spot early signs of melanoma, squamous cell carcinoma, and basal cell carcinoma before lesions advance.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => onNavigate('scan')}
              className="px-6 py-3.5 rounded-md bg-[#949D6A] hover:bg-[#838C5A] text-[#23231A] font-semibold text-sm transition-colors shadow-sm flex items-center gap-2.5"
            >
              <Camera className="w-4 h-4" />
              <span>Start a Scan</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('about')}
              className="px-5 py-3.5 rounded-md bg-[#DFE7EA] hover:bg-[#D5E0E5] text-[#23231A] font-medium text-sm transition-colors border border-[#846A6A]/30"
            >
              How the Model Works
            </button>
          </div>

          {/* Quick Stats Bar */}
          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#846A6A]/25 max-w-lg">
            <div>
              <div className="font-mono text-xl sm:text-2xl font-bold text-[#23231A]">99%+</div>
              <div className="text-xs text-[#56564B] mt-0.5">5-year survival when detected early</div>
            </div>
            <div>
              <div className="font-mono text-xl sm:text-2xl font-bold text-[#23231A]">4 Classes</div>
              <div className="text-xs text-[#56564B] mt-0.5">Melanoma, BCC, SCC, Benign</div>
            </div>
            <div>
              <div className="font-mono text-xl sm:text-2xl font-bold text-[#23231A]">&lt;2 sec</div>
              <div className="text-xs text-[#56564B] mt-0.5">Rapid on-device screening</div>
            </div>
          </div>
        </div>

        {/* Hero Illustration: Patch Hardware Diagram */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full max-w-md p-6 rounded-lg bg-[#EBF0F2] border border-[#846A6A]/30 shadow-sm relative">
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#56564B] mb-3">
              FIG. 01 — BIOPATCH ENCLOSURE
            </div>
            <PatchOutlineSvg className="w-full h-auto" />
          </div>
        </div>
      </section>

      {/* 3-STEP FLOW SECTION */}
      <section className="space-y-8 border-t border-[#846A6A]/25 pt-16">
        <div className="max-w-xl space-y-2">
          <div className="text-xs font-mono font-semibold uppercase tracking-wider text-[#846A6A]">
            METHODOLOGY
          </div>
          <h2 className="text-3xl font-serif-heading font-bold text-[#23231A]">
            How BioPatch works in three steps
          </h2>
          <p className="text-sm text-[#56564B]">
            From skin placement to classification in under two minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Step 1 */}
          <div className="p-6 rounded-lg bg-[#DFE7EA] border border-[#846A6A]/30 space-y-3">
            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#23231A] text-white">
              01
            </span>
            <h3 className="font-serif-heading font-semibold text-lg text-[#23231A]">
              Place the Patch
            </h3>
            <p className="text-xs text-[#38382E] leading-relaxed">
              Position the circular aperture directly over the mole or atypical lesion. The internal ring of 8 diffused optical LEDs uniformly illuminates the dermis and eliminates specular glare.
            </p>
          </div>

          {/* Step 2 */}
          <div className="p-6 rounded-lg bg-[#DFE7EA] border border-[#846A6A]/30 space-y-3">
            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#23231A] text-white">
              02
            </span>
            <h3 className="font-serif-heading font-semibold text-lg text-[#23231A]">
              Capture Frame
            </h3>
            <p className="text-xs text-[#38382E] leading-relaxed">
              Trigger high-resolution optical acquisition via the connected ESP32-CAM module (or upload a dermatological photograph directly from your phone or laptop).
            </p>
          </div>

          {/* Step 3 */}
          <div className="p-6 rounded-lg bg-[#DFE7EA] border border-[#846A6A]/30 space-y-3">
            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#23231A] text-white">
              03
            </span>
            <h3 className="font-serif-heading font-semibold text-lg text-[#23231A]">
              Get Instant Screening
            </h3>
            <p className="text-xs text-[#38382E] leading-relaxed">
              Our trained deep-learning classifier evaluates pigment asymmetry, border irregularity, and atypical vascular structures, producing a four-class probability distribution.
            </p>
          </div>
        </div>
      </section>

      {/* WHAT IT DETECTS SECTION */}
      <section className="space-y-8 border-t border-[#846A6A]/25 pt-16">
        <div className="max-w-2xl space-y-2">
          <div className="text-xs font-mono font-semibold uppercase tracking-wider text-[#846A6A]">
            PATHOLOGY TARGETS
          </div>
          <h2 className="text-3xl font-serif-heading font-bold text-[#23231A]">
            Four-class classification architecture
          </h2>
          <p className="text-sm text-[#56564B]">
            Trained on tens of thousands of validated dermoscopy images from the ISIC (International Skin Imaging Collaboration) benchmark.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Melanoma */}
          <div className="p-5 rounded-lg bg-[#EBF0F2] border border-[#846A6A]/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-serif-heading font-bold text-base text-[#23231A]">Melanoma</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#846A6A] text-white font-semibold">
                High Risk
              </span>
            </div>
            <p className="text-xs text-[#56564B] leading-relaxed">
              Malignant neoplasm of melanocytes. Often presents with asymmetric borders, multi-hued pigment, and rapid evolution.
            </p>
          </div>

          {/* SCC */}
          <div className="p-5 rounded-lg bg-[#EBF0F2] border border-[#846A6A]/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-serif-heading font-bold text-base text-[#23231A]">SCC</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#846A6A]/80 text-white font-semibold">
                Moderate Risk
              </span>
            </div>
            <p className="text-xs text-[#56564B] leading-relaxed">
              Squamous Cell Carcinoma. Arises from epidermal keratinocytes, frequently presenting as scaly, indurated plaques.
            </p>
          </div>

          {/* BCC */}
          <div className="p-5 rounded-lg bg-[#EBF0F2] border border-[#846A6A]/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-serif-heading font-bold text-base text-[#23231A]">BCC</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#846A6A]/80 text-white font-semibold">
                Moderate Risk
              </span>
            </div>
            <p className="text-xs text-[#56564B] leading-relaxed">
              Basal Cell Carcinoma. The most common form of skin cancer, displaying pearly borders and arborizing telangiectasia.
            </p>
          </div>

          {/* Benign */}
          <div className="p-5 rounded-lg bg-[#EBF0F2] border border-[#846A6A]/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-serif-heading font-bold text-base text-[#23231A]">Benign / Nevus</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#949D6A] text-[#23231A] font-bold">
                Low Risk
              </span>
            </div>
            <p className="text-xs text-[#56564B] leading-relaxed">
              Common melanocytic nevi, lentigines, and seborrheic keratoses displaying symmetric architectural networks.
            </p>
          </div>
        </div>
      </section>

      {/* WHY EARLY DETECTION MATTERS — Asymmetrical Section with Skin Illustration */}
      <section className="border-t border-[#846A6A]/25 pt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full max-w-md p-6 rounded-lg bg-[#EBF0F2] border border-[#846A6A]/30 shadow-sm space-y-3">
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#56564B]">
              FIG. 02 — DERMAL OPTICAL FIELD PENETRATION
            </div>
            <SkinCrossSectionSvg className="w-full h-auto" />
          </div>
        </div>

        <div className="lg:col-span-7 space-y-5">
          <div className="text-xs font-mono font-semibold uppercase tracking-wider text-[#846A6A]">
            CLINICAL SIGNIFICANCE
          </div>
          <h2 className="text-3xl font-serif-heading font-bold text-[#23231A]">
            Why surface optical screening matters
          </h2>
          <p className="text-sm text-[#38382E] leading-relaxed">
            When melanoma is detected at the in-situ or localized epidermal stage (before invasion past the papillary dermis), the 5-year relative survival rate exceeds <strong>99%</strong>. Once it metastasizes deeper, survival falls below 35%.
          </p>
          <p className="text-sm text-[#38382E] leading-relaxed">
            BioPatch bridges the critical window between annual clinic visits by providing accessible, calibrated macro-optical lesion documentation with quantitative risk scoring.
          </p>

          <div className="pt-2">
            <button
              onClick={() => onNavigate('scan')}
              className="px-5 py-3 rounded-md bg-[#949D6A] hover:bg-[#838C5A] text-[#23231A] font-semibold text-xs flex items-center gap-2 transition-colors shadow-sm"
            >
              <Camera className="w-4 h-4" />
              <span>Capture a lesion now</span>
            </button>
          </div>
        </div>
      </section>

      {/* Medical Safety Disclaimer Banner */}
      <section className="pt-8">
        <MedicalDisclaimer />
      </section>
    </div>
  );
};
