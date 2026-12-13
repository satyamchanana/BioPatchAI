import React from 'react';
import { Cpu, Database, Eye, Shield, Users, Layers } from 'lucide-react';
import { MedicalDisclaimer } from '../components/common/MedicalDisclaimer';

export const AboutPage = () => {
  return (
    <div className="space-y-12 max-w-4xl mx-auto px-4 sm:px-8 py-8 text-[#23231A]">
      {/* Title */}
      <div className="space-y-2 border-b border-[#846A6A]/25 pb-6">
        <div className="text-xs font-mono font-semibold uppercase tracking-wider text-[#846A6A]">
          SYSTEM ARCHITECTURE
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif-heading font-bold text-[#23231A]">
          About the BioPatch Project
        </h1>
        <p className="text-sm text-[#56564B] leading-relaxed max-w-2xl">
          An end-to-end hackathon prototype exploring accessible frontline skin cancer screening by combining low-cost embedded optical sensors with state-of-the-art vision models.
        </p>
      </div>

      {/* Grid: 3 Core Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Hardware */}
        <div className="p-6 rounded-lg bg-[#EBF0F2] border border-[#846A6A]/30 space-y-3">
          <div className="w-8 h-8 rounded-md bg-[#23231A] text-[#949D6A] flex items-center justify-center">
            <Cpu className="w-4 h-4" />
          </div>
          <h3 className="font-serif-heading font-bold text-lg text-[#23231A]">
            ESP32-CAM Sensor
          </h3>
          <p className="text-xs text-[#38382E] leading-relaxed">
            The BioPatch enclosure houses an OV2640 2-megapixel image sensor with a 12mm macro lens. An array of 8 circularly polarized LEDs provides cross-polarized dermoscopy illumination that suppresses surface reflection without requiring immersion gel.
          </p>
        </div>

        {/* Model */}
        <div className="p-6 rounded-lg bg-[#EBF0F2] border border-[#846A6A]/30 space-y-3">
          <div className="w-8 h-8 rounded-md bg-[#23231A] text-[#949D6A] flex items-center justify-center">
            <Layers className="w-4 h-4" />
          </div>
          <h3 className="font-serif-heading font-bold text-lg text-[#23231A]">
            EfficientNet-B0
          </h3>
          <p className="text-xs text-[#38382E] leading-relaxed">
            The vision model utilizes compound scaling to balance parameters with diagnostic accuracy. The network processes 224×224 normalized dermoscopy patches, extracting morphological ABCDE lesion markers across deep convolutional feature maps.
          </p>
        </div>

        {/* Dataset */}
        <div className="p-6 rounded-lg bg-[#EBF0F2] border border-[#846A6A]/30 space-y-3">
          <div className="w-8 h-8 rounded-md bg-[#23231A] text-[#949D6A] flex items-center justify-center">
            <Database className="w-4 h-4" />
          </div>
          <h3 className="font-serif-heading font-bold text-lg text-[#23231A]">
            ISIC 2019 Benchmark
          </h3>
          <p className="text-xs text-[#38382E] leading-relaxed">
            Trained and validated on over 25,000 biopsy-verified clinical dermoscopy images from the International Skin Imaging Collaboration archive, spanning diverse patient skin types, anatomical sites, and lesion morphologies.
          </p>
        </div>
      </div>

      {/* Model Performance & Classification Details */}
      <div className="p-6 rounded-lg bg-[#DFE7EA] border border-[#846A6A]/30 space-y-4">
        <h2 className="font-serif-heading font-bold text-xl text-[#23231A]">
          Dual-Stage Screening Pipeline
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-md bg-white/80 border border-[#846A6A]/20 space-y-1.5">
            <div className="font-mono font-bold text-[#846A6A] text-[11px]">STAGE 1: TRIAGE</div>
            <div className="font-semibold text-sm text-[#23231A]">Binary Suspicion Screening</div>
            <p className="text-[#56564B]">
              Rapidly separates benign / common nevi from lesions exhibiting atypical pigment patterns or architectural disorder.
            </p>
          </div>
          <div className="p-4 rounded-md bg-white/80 border border-[#846A6A]/20 space-y-1.5">
            <div className="font-mono font-bold text-[#846A6A] text-[11px]">STAGE 2: TYPING</div>
            <div className="font-semibold text-sm text-[#23231A]">Neoplasm Subclassification</div>
            <p className="text-[#56564B]">
              Computes probability distributions across the three most clinically prevalent cutaneous malignancies: Melanoma, BCC, and SCC.
            </p>
          </div>
        </div>
      </div>

      {/* Team / Hackathon Context */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-[#846A6A]" />
          <h2 className="font-serif-heading font-bold text-xl text-[#23231A]">
            The BioPatch Hackathon Team
          </h2>
        </div>
        <p className="text-xs text-[#38382E] leading-relaxed">
          BioPatch was engineered for the Hackathon by a multidisciplinary team combining hardware prototyping (embedded ESP32-CAM &amp; optical casing), machine learning (PyTorch deep learning), and human-centered clinical UX design.
        </p>
      </div>

      {/* Medical Safety Disclaimer */}
      <MedicalDisclaimer />
    </div>
  );
};
