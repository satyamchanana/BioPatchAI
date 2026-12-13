import React from 'react';

export const Footer = ({ onNavigate, onOpenSettings }) => {
  return (
    <footer className="bg-[#DFE7EA] border-t border-[#846A6A]/25 mt-20 pt-12 pb-8 px-4 sm:px-8 text-xs text-[#38382E]">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1: BioPatch Mission */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#949D6A]"></span>
              <span className="font-serif-heading font-bold text-lg text-[#23231A]">
                BioPatch
              </span>
            </div>
            <p className="max-w-md text-[#56564B] leading-relaxed">
              An optical skin lesion screening prototype uniting ESP32-CAM macro-dermoscopy with convolutional neural network screening (ISIC 2019 dataset). Designed for rapid frontline triage and lesion tracking.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-2">
            <h4 className="font-semibold uppercase tracking-wider text-[11px] text-[#23231A]">
              Navigation
            </h4>
            <ul className="space-y-1.5">
              <li>
                <button onClick={() => onNavigate('landing')} className="hover:text-[#23231A] transition-colors">
                  Overview &amp; Method
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('scan')} className="hover:text-[#23231A] transition-colors">
                  Camera &amp; Scan Page
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('history')} className="hover:text-[#23231A] transition-colors">
                  Saved Scan History
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-[#23231A] transition-colors">
                  Model &amp; Research Team
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Hardware & Judging Tools */}
          <div className="space-y-2">
            <h4 className="font-semibold uppercase tracking-wider text-[11px] text-[#23231A]">
              Developer &amp; Hardware
            </h4>
            <ul className="space-y-1.5">
              <li>
                <button onClick={onOpenSettings} className="hover:text-[#23231A] transition-colors">
                  ESP32 Link Settings
                </button>
              </li>
              <li>
                <span className="text-[#56564B]">Round 2: ESP32-CAM MJPEG</span>
              </li>
              <li>
                <span className="text-[#56564B]">Model: EfficientNet-B0</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Clinical Disclaimer Banner */}
        <div className="border-t border-[#846A6A]/20 pt-6 text-[11px] text-[#56564B] leading-relaxed">
          <p>
            <strong>Research Prototype Notice:</strong> BioPatch is developed as a hackathon engineering demonstration and clinical screening prototype. It does not provide medical diagnoses or replace histological pathology. Any atypical lesion should be examined in person by a licensed healthcare professional.
          </p>
        </div>
      </div>
    </footer>
  );
};
