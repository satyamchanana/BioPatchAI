import React from 'react';

export const SkinCrossSectionSvg = ({ className = 'w-full h-auto max-w-md' }) => {
  return (
    <svg
      viewBox="0 0 440 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Cross-section diagram of skin layers showing epidermal stratum, dermal junction, and patch optical focus"
    >
      {/* Background tint */}
      <rect width="440" height="280" rx="8" fill="#DFE7EA" />

      {/* Layer 1: Stratum Corneum & Epidermis (Top) */}
      <path
        d="M 20 60 Q 80 56, 140 60 T 260 58 T 380 62 L 420 60 L 420 100 Q 360 106, 300 98 T 180 104 T 60 98 L 20 100 Z"
        fill="#949D6A"
        fillOpacity="0.25"
        stroke="#846A6A"
        strokeWidth="1.5"
      />

      {/* Epidermal Rete Ridges (Dermal-Epidermal Junction) */}
      <path
        d="M 20 100 Q 40 115, 60 98 Q 80 118, 100 100 Q 120 120, 140 98 Q 160 118, 180 102 Q 200 120, 220 99 Q 240 120, 260 100 Q 280 120, 300 98 Q 320 118, 340 100 Q 360 118, 380 100 Q 400 116, 420 100"
        stroke="#846A6A"
        strokeWidth="1.75"
        strokeDasharray="1 0"
      />

      {/* Layer 2: Dermis (Middle) */}
      <rect x="20" y="100" width="400" height="95" fill="#846A6A" fillOpacity="0.08" />
      <line x1="20" y1="195" x2="420" y2="195" stroke="#846A6A" strokeWidth="1.5" strokeDasharray="3 3" />

      {/* Collagen fiber lines */}
      <path d="M 50 130 C 90 120, 120 150, 170 135" stroke="#846A6A" strokeWidth="1" strokeOpacity="0.4" />
      <path d="M 230 145 C 270 135, 300 165, 360 145" stroke="#846A6A" strokeWidth="1" strokeOpacity="0.4" />
      <path d="M 90 170 C 140 160, 180 180, 240 168" stroke="#846A6A" strokeWidth="1" strokeOpacity="0.4" />

      {/* Capillary Loop in Dermal Papilla */}
      <path d="M 136 140 L 138 112 Q 140 106, 142 112 L 144 140" stroke="#846A6A" strokeWidth="1.5" fill="none" />
      <path d="M 256 140 L 258 112 Q 260 106, 262 112 L 264 140" stroke="#846A6A" strokeWidth="1.5" fill="none" />

      {/* Layer 3: Subcutaneous Fat Lobules (Bottom) */}
      <circle cx="50" cy="225" r="14" stroke="#846A6A" strokeWidth="1.25" fill="#DFE7EA" strokeOpacity="0.6" />
      <circle cx="80" cy="235" r="16" stroke="#846A6A" strokeWidth="1.25" fill="#DFE7EA" strokeOpacity="0.6" />
      <circle cx="115" cy="225" r="13" stroke="#846A6A" strokeWidth="1.25" fill="#DFE7EA" strokeOpacity="0.6" />
      <circle cx="148" cy="238" r="17" stroke="#846A6A" strokeWidth="1.25" fill="#DFE7EA" strokeOpacity="0.6" />
      <circle cx="185" cy="226" r="14" stroke="#846A6A" strokeWidth="1.25" fill="#DFE7EA" strokeOpacity="0.6" />
      <circle cx="220" cy="238" r="15" stroke="#846A6A" strokeWidth="1.25" fill="#DFE7EA" strokeOpacity="0.6" />
      <circle cx="255" cy="224" r="14" stroke="#846A6A" strokeWidth="1.25" fill="#DFE7EA" strokeOpacity="0.6" />
      <circle cx="290" cy="236" r="16" stroke="#846A6A" strokeWidth="1.25" fill="#DFE7EA" strokeOpacity="0.6" />
      <circle cx="325" cy="225" r="13" stroke="#846A6A" strokeWidth="1.25" fill="#DFE7EA" strokeOpacity="0.6" />
      <circle cx="360" cy="238" r="16" stroke="#846A6A" strokeWidth="1.25" fill="#DFE7EA" strokeOpacity="0.6" />
      <circle cx="395" cy="226" r="14" stroke="#846A6A" strokeWidth="1.25" fill="#DFE7EA" strokeOpacity="0.6" />

      {/* Optical Macro Target Focal Cone */}
      <polygon points="180,20 260,20 235,90 205,90" fill="#949D6A" fillOpacity="0.3" stroke="#949D6A" strokeWidth="1" strokeDasharray="3 3" />
      
      {/* Target Skin Lesion / Nevus Representation */}
      <ellipse cx="220" cy="78" rx="20" ry="8" fill="#846A6A" fillOpacity="0.8" stroke="#23231A" strokeWidth="1.5" />

      {/* BioPatch Surface Rim Indicator */}
      <rect x="170" y="15" width="100" height="8" rx="3" fill="#23231A" />
      <circle cx="220" cy="19" r="2.5" fill="#949D6A" />

      {/* Labels */}
      <text x="35" y="44" fill="#23231A" fontSize="11" fontFamily="DM Sans, sans-serif" fontWeight="600">
        EPIDERMIS
      </text>
      <text x="35" y="132" fill="#574444" fontSize="11" fontFamily="DM Sans, sans-serif" fontWeight="600">
        DERMIS
      </text>
      <text x="35" y="262" fill="#574444" fontSize="11" fontFamily="DM Sans, sans-serif" fontWeight="600">
        SUBCUTIS
      </text>
      <text x="285" y="22" fill="#23231A" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="500">
        BIOPATCH OPTICAL FIELD
      </text>
      <line x1="280" y1="20" x2="265" y2="20" stroke="#23231A" strokeWidth="1" />
    </svg>
  );
};
