import React, { useState } from 'react';
import { TREND_DATA } from '../../data/mockData';

export const WoundTrendChart = () => {
  const [activeMetric, setActiveMetric] = useState('ph');
  const [hoverIndex, setHoverIndex] = useState(2); // default hovering on 3rd point as in screenshot

  const metrics = [
    { key: 'ph', label: 'pH', unit: 'pH', minY: 0, maxY: 10, yTicks: [0, 2, 4, 6, 8, 10] },
    { key: 'temperature', label: 'Temperature', unit: '°C', minY: 28, maxY: 38, yTicks: [28, 30, 32, 34, 36, 38] },
    { key: 'moisture', label: 'Moisture', unit: '%', minY: 40, maxY: 100, yTicks: [40, 55, 70, 85, 100] },
    { key: 'wound', label: 'Wound', unit: 'mm²', minY: 100, maxY: 200, yTicks: [100, 125, 150, 175, 200] },
  ];

  const currentMetric = metrics.find(m => m.key === activeMetric) || metrics[0];

  // SVG dimensions
  const width = 900;
  const height = 240;
  const paddingLeft = 40;
  const paddingRight = 20;
  const paddingTop = 20;
  const paddingBottom = 40;

  const chartW = width - paddingLeft - paddingRight;
  const chartH = height - paddingTop - paddingBottom;

  const points = TREND_DATA.map((d, index) => {
    const val = d[currentMetric.key];
    const x = paddingLeft + (index / (TREND_DATA.length - 1)) * chartW;
    const yRatio = (val - currentMetric.minY) / (currentMetric.maxY - currentMetric.minY);
    const y = paddingTop + (1 - yRatio) * chartH;
    return { x, y, val, date: d.date, raw: d };
  });

  const pathD = points.reduce((acc, p, i) => {
    return i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
  }, '');

  const areaD = `${pathD} L ${points[points.length - 1].x} ${paddingTop + chartH} L ${points[0].x} ${paddingTop + chartH} Z`;

  const hoveredPoint = points[hoverIndex] || points[2];

  return (
    <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-6">
      {/* Header & Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h3 className="text-base font-semibold text-white tracking-tight">
          Wound Monitoring Trend — Last 30 Days
        </h3>

        <div className="flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-white/[0.06]">
          {metrics.map((m) => (
            <button
              key={m.key}
              onClick={() => setActiveMetric(m.key)}
              className={`px-3 py-1 text-xs font-medium rounded-lg transition-colors ${
                activeMetric === m.key
                  ? 'bg-slate-800 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive SVG Chart */}
      <div className="relative w-full overflow-x-auto select-none">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto min-w-[650px]"
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const relX = ((e.clientX - rect.left) / rect.width) * width;
            const clampedX = Math.max(paddingLeft, Math.min(paddingLeft + chartW, relX));
            const frac = (clampedX - paddingLeft) / chartW;
            const idx = Math.round(frac * (TREND_DATA.length - 1));
            setHoverIndex(idx);
          }}
        >
          <defs>
            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Horizontal Grid lines & Y-Axis Labels */}
          {currentMetric.yTicks.map((tick) => {
            const yRatio = (tick - currentMetric.minY) / (currentMetric.maxY - currentMetric.minY);
            const y = paddingTop + (1 - yRatio) * chartH;
            return (
              <g key={tick}>
                <line
                  x1={paddingLeft}
                  y1={y}
                  x2={paddingLeft + chartW}
                  y2={y}
                  stroke="rgba(255, 255, 255, 0.08)"
                  strokeDasharray="2 2"
                />
                <text
                  x={paddingLeft - 8}
                  y={y + 4}
                  textAnchor="end"
                  fill="#64748b"
                  fontSize="10"
                  fontFamily="sans-serif"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {/* Area Fill */}
          <path d={areaD} fill="url(#areaGradient)" />

          {/* Main Trend Line */}
          <path
            d={pathD}
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* X Axis Labels (Selected days) */}
          {points.map((p, i) => {
            // Show every other day or 1st, 2nd, 3rd, etc.
            if (i % 2 === 0 || i === points.length - 1) {
              return (
                <text
                  key={i}
                  x={p.x}
                  y={height - 12}
                  textAnchor="middle"
                  fill="#64748b"
                  fontSize="9.5"
                  fontFamily="sans-serif"
                >
                  {p.date}
                </text>
              );
            }
            return null;
          })}

          {/* Interactive Hover Vertical Guide & Indicator */}
          {hoveredPoint && (
            <g>
              <line
                x1={hoveredPoint.x}
                y1={paddingTop}
                x2={hoveredPoint.x}
                y2={paddingTop + chartH}
                stroke="#60a5fa"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <circle
                cx={hoveredPoint.x}
                cy={hoveredPoint.y}
                r="4.5"
                fill="#38bdf8"
                stroke="#0f172a"
                strokeWidth="2"
              />
            </g>
          )}
        </svg>

        {/* Tooltip Card Overlay matching screenshot */}
        {hoveredPoint && (
          <div
            className="absolute pointer-events-none bg-[#090d16] border border-slate-700/80 px-2.5 py-1.5 rounded-lg text-xs shadow-xl transition-all duration-75"
            style={{
              left: `${(hoveredPoint.x / width) * 100}%`,
              top: `${(hoveredPoint.y / height) * 100 - 15}%`,
              transform: 'translate(-50%, -100%)',
            }}
          >
            <div className="text-[10px] text-slate-400 font-medium">{hoveredPoint.date}</div>
            <div className="text-white font-semibold">
              {currentMetric.label}: <span className="text-cyan-400">{hoveredPoint.val} {currentMetric.unit}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
