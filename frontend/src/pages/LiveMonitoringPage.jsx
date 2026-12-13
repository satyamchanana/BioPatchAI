import React, { useState, useEffect } from 'react';
import { 
  Pause, 
  Play, 
  Droplet, 
  Thermometer, 
  Waves, 
  Heart, 
  Activity, 
  TrendingUp,
  TrendingDown
} from 'lucide-react';
import { StatusBadge, DemoDataBadge } from '../components/common/Badge';

export const LiveMonitoringPage = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [activeMetric, setActiveMetric] = useState('Heart Rate');
  const [activeRange, setActiveRange] = useState('1H');
  const [currentTimeStr, setCurrentTimeStr] = useState('08:50:36 PM');

  // Live telemetry state
  const [telemetry, setTelemetry] = useState({
    ph: { val: 7.69, prev: 7.68, change: '+0.01', status: 'Stable', dir: 'up' },
    temp: { val: 32.2, prev: 32.2, change: '0.0', status: 'Stable', dir: 'neutral' },
    moisture: { val: 68, prev: 68, change: '0%', status: 'Monitor', dir: 'neutral' },
    hr: { val: 70, prev: 70, change: '0', status: 'Stable', dir: 'neutral' },
    spo2: { val: 98, prev: 98, change: '0%', status: 'Stable', dir: 'neutral' },
  });

  // Waveform points for live graph
  const [wavePoints, setWavePoints] = useState([
    70, 71, 72, 73, 72, 71, 70, 70, 73, 72, 71, 72, 70, 74, 71, 72, 73, 74, 72, 74, 74, 72, 73, 72, 71, 70, 70
  ]);

  // Simulate real-time ticking
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      const now = new Date();
      setCurrentTimeStr(now.toLocaleTimeString());

      setTelemetry(prev => {
        const phDelta = (Math.random() * 0.04 - 0.02);
        const newPh = +(prev.ph.val + phDelta).toFixed(2);
        const clampedPh = Math.max(7.5, Math.min(7.9, newPh));

        const tempDelta = (Math.random() * 0.2 - 0.1);
        const newTemp = +(prev.temp.val + tempDelta).toFixed(1);
        const clampedTemp = Math.max(31.5, Math.min(33.0, newTemp));

        const hrDelta = Math.floor(Math.random() * 3) - 1;
        const newHr = Math.max(68, Math.min(76, prev.hr.val + hrDelta));

        return {
          ph: {
            val: clampedPh,
            prev: prev.ph.val,
            change: phDelta >= 0 ? `+${phDelta.toFixed(2)}` : phDelta.toFixed(2),
            status: 'Stable',
            dir: phDelta >= 0 ? 'up' : 'down'
          },
          temp: {
            val: clampedTemp,
            prev: prev.temp.val,
            change: `${tempDelta >= 0 ? '+' : ''}${tempDelta.toFixed(1)}°C`,
            status: 'Stable',
            dir: tempDelta > 0 ? 'up' : tempDelta < 0 ? 'down' : 'neutral'
          },
          moisture: {
            val: 68 + (Math.random() > 0.8 ? 1 : 0),
            prev: prev.moisture.val,
            change: '0%',
            status: 'Monitor',
            dir: 'neutral'
          },
          hr: {
            val: newHr,
            prev: prev.hr.val,
            change: `${hrDelta >= 0 ? '+' : ''}${hrDelta}`,
            status: 'Stable',
            dir: hrDelta > 0 ? 'up' : hrDelta < 0 ? 'down' : 'neutral'
          },
          spo2: {
            val: 98 + (Math.random() > 0.9 ? 1 : 0),
            prev: prev.spo2.val,
            change: '0%',
            status: 'Stable',
            dir: 'neutral'
          }
        };
      });

      // Shift wave points
      setWavePoints(prev => {
        const nextVal = 70 + Math.floor(Math.sin(Date.now() / 800) * 3) + (Math.random() > 0.5 ? 1 : 0);
        return [...prev.slice(1), nextVal];
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [isPaused]);

  // SVG Chart rendering
  const width = 900;
  const height = 240;
  const paddingLeft = 40;
  const paddingRight = 20;
  const paddingTop = 20;
  const paddingBottom = 40;

  const chartW = width - paddingLeft - paddingRight;
  const chartH = height - paddingTop - paddingBottom;
  const minY = 70;
  const maxY = 74;

  const points = wavePoints.map((val, i) => {
    const x = paddingLeft + (i / (wavePoints.length - 1)) * chartW;
    const yRatio = (val - minY) / (maxY - minY);
    const y = paddingTop + (1 - yRatio) * chartH;
    return { x, y, val };
  });

  const pathD = points.reduce((acc, p, i) => {
    return i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
  }, '');

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Page Title & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Live Monitoring</h1>
          <p className="text-sm text-slate-400 mt-0.5">Real-time monitoring dashboard</p>
        </div>
        <div className="flex items-center gap-3">
          <DemoDataBadge />
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 border border-blue-500/40 text-xs font-medium transition-colors"
          >
            {isPaused ? <Play className="w-3.5 h-3.5 fill-current" /> : <Pause className="w-3.5 h-3.5 fill-current" />}
            <span>{isPaused ? 'Resume' : 'Pause'}</span>
          </button>
        </div>
      </div>

      {/* Sub-badge: LIVE DEMO */}
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold tracking-wider uppercase bg-amber-950/40 text-amber-400 border border-amber-800/40">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
          LIVE DEMO — SIMULATED DATA
        </span>
      </div>

      {/* 5 Live Telemetry Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* 1. Wound pH */}
        <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              <Droplet className="w-3.5 h-3.5 text-cyan-400" />
              <span>Wound pH</span>
            </div>
            <StatusBadge status={telemetry.ph.status} />
          </div>
          <div className="space-y-2">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-white">{telemetry.ph.val}</span>
              <span className="text-xs text-slate-400 font-medium">pH</span>
            </div>
            <div className="h-0.5 bg-slate-800 rounded-full w-full"></div>
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span className="flex items-center gap-0.5 text-cyan-400">
                <TrendingUp className="w-3 h-3" /> prev {telemetry.ph.prev}
              </span>
              <span className="font-mono text-[10px] text-slate-500">{currentTimeStr}</span>
            </div>
          </div>
        </div>

        {/* 2. Local Wound Temp */}
        <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              <Thermometer className="w-3.5 h-3.5 text-amber-400" />
              <span>Local Wound Temp</span>
            </div>
            <StatusBadge status={telemetry.temp.status} />
          </div>
          <div className="space-y-2">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-white">{telemetry.temp.val}</span>
              <span className="text-xs text-slate-400 font-medium">°C</span>
            </div>
            <div className="h-0.5 bg-slate-800 rounded-full w-full"></div>
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>- prev {telemetry.temp.prev}°C</span>
              <span className="font-mono text-[10px] text-slate-500">{currentTimeStr}</span>
            </div>
          </div>
        </div>

        {/* 3. Wound Moisture */}
        <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              <Waves className="w-3.5 h-3.5 text-blue-400" />
              <span>Wound Moisture</span>
            </div>
            <StatusBadge status={telemetry.moisture.status} />
          </div>
          <div className="space-y-2">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-white">{telemetry.moisture.val}</span>
              <span className="text-xs text-slate-400 font-medium">%</span>
            </div>
            <div className="h-0.5 bg-slate-800 rounded-full w-full"></div>
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>- prev {telemetry.moisture.prev}%</span>
              <span className="font-mono text-[10px] text-slate-500">{currentTimeStr}</span>
            </div>
          </div>
        </div>

        {/* 4. Heart Rate */}
        <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              <Heart className="w-3.5 h-3.5 text-rose-400" />
              <span>Heart Rate</span>
            </div>
            <StatusBadge status={telemetry.hr.status} />
          </div>
          <div className="space-y-2">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-white">{telemetry.hr.val}</span>
              <span className="text-xs text-slate-400 font-medium">BPM</span>
            </div>
            <div className="h-0.5 bg-slate-800 rounded-full w-full"></div>
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>- prev {telemetry.hr.prev}</span>
              <span className="font-mono text-[10px] text-slate-500">{currentTimeStr}</span>
            </div>
          </div>
        </div>

        {/* 5. SpO2 */}
        <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              <Activity className="w-3.5 h-3.5 text-emerald-400" />
              <span>SpO₂</span>
            </div>
            <StatusBadge status={telemetry.spo2.status} />
          </div>
          <div className="space-y-2">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-white">{telemetry.spo2.val}</span>
              <span className="text-xs text-slate-400 font-medium">%</span>
            </div>
            <div className="h-0.5 bg-slate-800 rounded-full w-full"></div>
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>- prev {telemetry.spo2.prev}%</span>
              <span className="font-mono text-[10px] text-slate-500">{currentTimeStr}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Real-Time Waveform Section */}
      <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h2 className="text-base font-semibold text-white tracking-tight">
            Real-Time Monitoring
          </h2>

          <div className="flex flex-wrap items-center gap-3">
            {/* Metric Selector Tabs */}
            <div className="flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-white/[0.06]">
              {['pH', 'Temperature', 'Moisture', 'Heart Rate', 'SpO2'].map((m) => (
                <button
                  key={m}
                  onClick={() => setActiveMetric(m)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-colors ${
                    activeMetric === m
                      ? 'bg-slate-800 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>

            {/* Range Selector */}
            <div className="flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-white/[0.06]">
              {['1H', '6H', '24H', '7D'].map((r) => (
                <button
                  key={r}
                  onClick={() => setActiveRange(r)}
                  className={`px-2 py-1 text-xs font-medium rounded-lg transition-colors ${
                    activeRange === r
                      ? 'bg-slate-800 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live SVG Graph */}
        <div className="relative w-full overflow-x-auto select-none">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto min-w-[650px]">
            {/* Horizontal Grid lines */}
            {[70, 71, 72, 73, 74].map((tick) => {
              const yRatio = (tick - minY) / (maxY - minY);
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
                    y={y + 3}
                    textAnchor="end"
                    fill="#64748b"
                    fontSize="10"
                  >
                    {tick}
                  </text>
                </g>
              );
            })}

            {/* Trace Line */}
            <path
              d={pathD}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* X Axis Time Labels */}
            {points.map((p, i) => {
              if (i % 3 === 0) {
                return (
                  <text
                    key={i}
                    x={p.x}
                    y={height - 12}
                    textAnchor="middle"
                    fill="#64748b"
                    fontSize="9.5"
                    fontFamily="monospace"
                  >
                    {`08:${49 + Math.floor(i / 10)}:${(20 + i * 2) % 60 < 10 ? '0' : ''}${(20 + i * 2) % 60} PM`}
                  </text>
                );
              }
              return null;
            })}
          </svg>
        </div>
      </div>

      {/* Global Disclaimer */}
      <div className="text-center pt-6 pb-2 text-[11px] text-slate-500 leading-relaxed max-w-4xl mx-auto">
        BioPatch AI is a research and demonstration prototype for experimental wound and skin monitoring. It is not a certified medical diagnostic device. Sensor measurements, AI-assisted observations, and simulated ECG data should not be used as a substitute for professional medical evaluation or diagnosis.
      </div>
    </div>
  );
};
