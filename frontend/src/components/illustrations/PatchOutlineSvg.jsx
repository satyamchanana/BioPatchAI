import React from 'react';

export const PatchOutlineSvg = ({ className = 'w-full h-auto max-w-sm' }) => {
  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="BioPatch hardware device outline diagram"
    >
      {/* Outer Hydrogel Adhesive Ring */}
      <circle cx="160" cy="160" r="140" stroke="#846A6A" strokeWidth="1.5" strokeDasharray="4 4" fill="#DFE7EA" fillOpacity="0.4" />

      {/* Main Medical Grade Enclosure */}
      <circle cx="160" cy="160" r="115" stroke="#23231A" strokeWidth="2.5" fill="#EBF0F2" />

      {/* Sensor Ring Trace */}
      <circle cx="160" cy="160" r="92" stroke="#846A6A" strokeWidth="1.25" strokeOpacity="0.6" />

      {/* Camera Lens Bezel */}
      <circle cx="160" cy="160" r="58" stroke="#23231A" strokeWidth="2" fill="#DFE7EA" />

      {/* Macro Optical Aperture */}
      <circle cx="160" cy="160" r="34" stroke="#846A6A" strokeWidth="2" fill="#23231A" />
      <circle cx="160" cy="160" r="18" fill="#846A6A" fillOpacity="0.8" />

      {/* Ring of 8 Diffused Optical LEDs */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const cx = 160 + Math.cos(rad) * 44;
        const cy = 160 + Math.sin(rad) * 44;
        return (
          <circle key={i} cx={cx} cy={cy} r="3" fill="#949D6A" stroke="#23231A" strokeWidth="1" />
        );
      })}

      {/* Hardware Alignment Notch */}
      <path d="M 152 45 L 168 45 L 160 55 Z" fill="#949D6A" stroke="#23231A" strokeWidth="1" />

      {/* ESP32-CAM Ribbon Cable & Antenna Port Silhouette */}
      <rect x="142" y="10" width="36" height="24" rx="4" fill="#846A6A" fillOpacity="0.3" stroke="#846A6A" strokeWidth="1.25" />
      <text x="160" y="25" textAnchor="middle" fill="#23231A" fontSize="8" fontFamily="JetBrains Mono, monospace" fontWeight="600">
        ESP32
      </text>

      {/* Technical Labels */}
      <text x="160" y="250" textAnchor="middle" fill="#23231A" fontSize="10" fontFamily="DM Sans, sans-serif" fontWeight="600">
        BIOPATCH OPTICAL SENSOR HEAD
      </text>
      <text x="160" y="266" textAnchor="middle" fill="#574444" fontSize="9" fontFamily="JetBrains Mono, monospace">
        DIAMETER: 42 mm · 8× POLARIZED LEDS
      </text>
    </svg>
  );
};
