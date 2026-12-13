import React from 'react';
import { 
  Droplet, 
  Thermometer, 
  Waves, 
  Heart, 
  Activity, 
  ArrowRight,
  TrendingDown,
  TrendingUp,
  Sparkles
} from 'lucide-react';
import { PATIENT_INFO } from '../data/mockData';
import { StatusBadge, DemoDataBadge, PrototypeTag } from '../components/common/Badge';
import { WoundTrendChart } from '../components/common/WoundTrendChart';

export const DashboardPage = ({ onNavigate }) => {
  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Page Title & Demo Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Command Center</h1>
          <p className="text-sm text-slate-400 mt-0.5">Real-time wound, skin and patient monitoring</p>
        </div>
        <DemoDataBadge />
      </div>

      {/* Patient Info Strip */}
      <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-5">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 text-sm">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">PATIENT</div>
            <div className="text-white font-medium mt-1">{PATIENT_INFO.name}</div>
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">PATIENT ID</div>
            <div className="text-white font-medium font-mono mt-1">{PATIENT_INFO.id}</div>
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">AGE</div>
            <div className="text-white font-medium mt-1">{PATIENT_INFO.age}</div>
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">CONDITION</div>
            <div className="text-white font-medium mt-1">{PATIENT_INFO.condition}</div>
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">MONITORING</div>
            <div className="text-emerald-400 font-semibold mt-1 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              {PATIENT_INFO.monitoring}
            </div>
          </div>
        </div>
      </div>

      {/* Wound Monitoring Status Banner */}
      <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-6 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="max-w-3xl space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            WOUND MONITORING STATUS
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Stable — Continuous Monitoring Active
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            The BioPatch sensor array is streaming wound environment and patient vital data. AI-assisted observations indicate a stable healing trajectory over the current monitoring window.
          </p>
        </div>

        {/* Pulsing Green Indicator Node */}
        <div className="w-16 h-16 rounded-2xl bg-emerald-950/30 border border-emerald-500/20 flex items-center justify-center shrink-0">
          <div className="w-5 h-5 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/50 animate-pulse"></div>
        </div>
      </div>

      {/* Section: WOUND ENVIRONMENT */}
      <div className="space-y-3">
        <div className="text-xs font-semibold tracking-wider uppercase text-slate-400">
          WOUND ENVIRONMENT
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 1: Wound pH */}
          <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                <Droplet className="w-4 h-4 text-cyan-400" />
                <span>Wound pH</span>
              </div>
              <StatusBadge status="Stable" />
            </div>
            <div className="space-y-3">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-white tracking-tight">7.7</span>
                <span className="text-sm font-semibold text-slate-400">pH</span>
              </div>
              {/* Sparkline line */}
              <div className="h-0.5 bg-slate-800 rounded-full w-full overflow-hidden">
                <div className="h-full bg-cyan-400/80 w-3/4"></div>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                <span className="text-emerald-400 font-medium flex items-center gap-0.5">
                  <TrendingDown className="w-3.5 h-3.5" /> -0.2
                </span>
                <span>Just now</span>
              </div>
            </div>
          </div>

          {/* Card 2: Local Wound Temp */}
          <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                <Thermometer className="w-4 h-4 text-amber-400" />
                <span>Local Wound Temperature</span>
              </div>
              <StatusBadge status="Stable" />
            </div>
            <div className="space-y-3">
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl font-bold text-white tracking-tight">32.1</span>
                <span className="text-sm font-semibold text-slate-400">°C</span>
              </div>
              <div className="h-0.5 bg-slate-800 rounded-full w-full overflow-hidden">
                <div className="h-full bg-amber-400/80 w-2/3"></div>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                <span className="text-slate-400 font-medium">- Stable</span>
                <span>Just now</span>
              </div>
            </div>
          </div>

          {/* Card 3: Wound Moisture */}
          <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                <Waves className="w-4 h-4 text-blue-400" />
                <span>Wound Moisture</span>
              </div>
              <StatusBadge status="Monitor" />
            </div>
            <div className="space-y-3">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-white tracking-tight">66</span>
                <span className="text-xs text-slate-400 font-medium">% · Prototype Index</span>
              </div>
              <div className="h-0.5 bg-slate-800 rounded-full w-full overflow-hidden">
                <div className="h-full bg-blue-400/80 w-4/5"></div>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                <span className="text-cyan-400 font-medium flex items-center gap-0.5">
                  <TrendingUp className="w-3.5 h-3.5" /> +8%
                </span>
                <span>Just now</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section: PATIENT VITALS */}
      <div className="space-y-3">
        <div className="text-xs font-semibold tracking-wider uppercase text-slate-400">
          PATIENT VITALS
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Heart Rate */}
          <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                <Heart className="w-4 h-4 text-rose-400" />
                <span>Heart Rate</span>
              </div>
              <StatusBadge status="Stable" />
            </div>
            <div className="space-y-3">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-white tracking-tight">70</span>
                <span className="text-sm font-semibold text-slate-400">BPM</span>
              </div>
              <div className="h-0.5 bg-slate-800 rounded-full w-full overflow-hidden">
                <div className="h-full bg-rose-400/80 w-3/5"></div>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                <span className="text-slate-400 font-medium">- Stable</span>
                <span>Just now</span>
              </div>
            </div>
          </div>

          {/* SpO2 */}
          <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                <Activity className="w-4 h-4 text-emerald-400" />
                <span>SpO₂</span>
              </div>
              <StatusBadge status="Stable" />
            </div>
            <div className="space-y-3">
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl font-bold text-white tracking-tight">98</span>
                <span className="text-sm font-semibold text-slate-400">%</span>
              </div>
              <div className="h-0.5 bg-slate-800 rounded-full w-full overflow-hidden">
                <div className="h-full bg-emerald-400/80 w-full"></div>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                <span className="text-slate-400 font-medium">- Stable</span>
                <span>Just now</span>
              </div>
            </div>
          </div>

          {/* ECG Status */}
          <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                <Activity className="w-4 h-4 text-blue-400" />
                <span>ECG Status</span>
              </div>
              <StatusBadge status="Ready" />
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Last ECG</span>
                <span className="text-white font-semibold">72 BPM</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Rhythm</span>
                <span className="text-white font-semibold">Normal Sinus</span>
              </div>
              <button
                onClick={() => onNavigate && onNavigate('ecg')}
                className="w-full mt-2 py-2 px-3 rounded-xl bg-[#1a56db] hover:bg-blue-600 text-white text-xs font-medium flex items-center justify-center gap-1.5 transition-colors shadow-md shadow-blue-900/30"
              >
                <span>Open ECG Monitor</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 30-Day Trend Chart */}
      <WoundTrendChart />

      {/* Lower Section (2 Columns) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Left Card: AI-Assisted Monitoring Summary */}
        <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Sparkles className="w-4 h-4 text-blue-400" />
                <span>AI-Assisted Monitoring Summary</span>
              </div>
              <PrototypeTag label="PROTOTYPE" />
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-6">
              Wound pH has remained relatively stable over the monitoring period. Local wound temperature shows minimal variation. Moisture levels have increased moderately. Wound area shows an estimated reduction compared with the initial observation. Continued monitoring is recommended.
            </p>
          </div>
          <button
            onClick={() => onNavigate && onNavigate('ai')}
            className="w-fit px-4 py-2 rounded-xl bg-[#1a56db] hover:bg-blue-600 text-white text-xs font-medium flex items-center gap-2 transition-colors shadow-md shadow-blue-900/30"
          >
            <span>View AI Analysis</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Right Card: Recent Alerts */}
        <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4">Recent Alerts</h3>
          <div className="space-y-3.5">
            <div className="flex items-start gap-3">
              <StatusBadge status="Stable" className="shrink-0 mt-0.5" />
              <p className="text-xs text-slate-300 leading-relaxed">
                pH trend stable across the last 14 days.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <StatusBadge status="Monitor" className="shrink-0 mt-0.5" />
              <p className="text-xs text-slate-300 leading-relaxed">
                Moisture increased by 8% since last reading.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <StatusBadge status="Review Recommended" className="shrink-0 mt-0.5" />
              <p className="text-xs text-slate-300 leading-relaxed">
                Skin lesion size changed over monitoring period.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Global Disclaimer */}
      <div className="text-center pt-6 pb-2 text-[11px] text-slate-500 leading-relaxed max-w-4xl mx-auto">
        BioPatch AI is a research and demonstration prototype for experimental wound and skin monitoring. It is not a certified medical diagnostic device. Sensor measurements, AI-assisted observations, and simulated ECG data should not be used as a substitute for professional medical evaluation or diagnosis.
      </div>
    </div>
  );
};
