import React from 'react';
import { FileText, Download, Printer, RefreshCw } from 'lucide-react';
import { DemoDataBadge, StatusBadge } from '../components/common/Badge';
import { PATIENT_INFO } from '../data/mockData';

export const ReportsPage = () => {
  const handlePrint = () => {
    window.print();
  };

  const handleExportPDF = () => {
    window.print();
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Page Header & Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Reports</h1>
          <p className="text-sm text-slate-400 mt-0.5">Professional monitoring report preview</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <DemoDataBadge />
          <button
            onClick={() => alert("Report regenerated with latest telemetry logs.")}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1a56db] hover:bg-blue-600 text-white text-xs font-semibold transition-colors shadow-md shadow-blue-900/30"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Generate Report</span>
          </button>
          <button
            onClick={handleExportPDF}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors border border-white/[0.08]"
          >
            <Download className="w-3.5 h-3.5 text-slate-400" />
            <span>Export PDF</span>
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors border border-white/[0.08]"
          >
            <Printer className="w-3.5 h-3.5 text-slate-400" />
            <span>Print Report</span>
          </button>
        </div>
      </div>

      {/* Main Clinical Report Document Container */}
      <div className="bg-[#121824] border border-white/[0.08] rounded-2xl p-8 space-y-8 text-sm">
        {/* Document Header */}
        <div className="border-b border-white/[0.08] pb-6">
          <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium mb-3">
            <span>BIOPATCH AI · RESEARCH PROTOTYPE</span>
            <span>Report ID: BP-RPT-2026-021 &nbsp;|&nbsp; Generated: 21/11/2026</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Wound &amp; Skin Monitoring Report
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Monitoring period: 01 July 2026 — 21 Jul 2026 (21 Days)
          </p>
        </div>

        {/* 1. PATIENT INFORMATION */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-blue-400">
            PATIENT INFORMATION
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-xs bg-slate-900/60 p-4 rounded-xl border border-white/[0.05]">
            <div>
              <div className="text-slate-400 text-[10px] uppercase">NAME</div>
              <div className="text-white font-medium mt-0.5">{PATIENT_INFO.name}</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px] uppercase">PATIENT ID</div>
              <div className="text-white font-mono font-medium mt-0.5">{PATIENT_INFO.id}</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px] uppercase">AGE</div>
              <div className="text-white font-medium mt-0.5">{PATIENT_INFO.age}</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px] uppercase">GENDER</div>
              <div className="text-white font-medium mt-0.5">{PATIENT_INFO.gender}</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px] uppercase">CONDITION</div>
              <div className="text-white font-medium mt-0.5">{PATIENT_INFO.condition}</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px] uppercase">WOUND LOCATION</div>
              <div className="text-white font-medium mt-0.5">{PATIENT_INFO.woundLocation}</div>
            </div>
          </div>
        </div>

        {/* 2. WOUND INFORMATION */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-blue-400">
            WOUND INFORMATION
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs bg-slate-900/60 p-4 rounded-xl border border-white/[0.05]">
            <div>
              <div className="text-slate-400 text-[10px] uppercase">ESTIMATED AREA</div>
              <div className="text-white font-bold font-mono text-sm mt-0.5">142 mm²</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px] uppercase">MAX DIAMETER</div>
              <div className="text-white font-bold font-mono text-sm mt-0.5">13.4 mm</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px] uppercase">AREA CHANGE</div>
              <div className="text-emerald-400 font-bold text-sm mt-0.5">-18% over 14 Days</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px] uppercase">HEALING TREND</div>
              <div className="text-emerald-400 font-bold text-sm mt-0.5">Improving</div>
            </div>
          </div>
        </div>

        {/* 3. TREND SUMMARY */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-blue-400">
            TREND SUMMARY
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 text-xs bg-slate-900/60 p-4 rounded-xl border border-white/[0.05]">
            <div>
              <div className="text-slate-400 text-[10px] uppercase">PH (30D AVG)</div>
              <div className="text-white font-semibold font-mono text-sm mt-0.5">7.78</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px] uppercase">TEMP AVG</div>
              <div className="text-white font-semibold font-mono text-sm mt-0.5">32.7 °C</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px] uppercase">MOISTURE AVG</div>
              <div className="text-white font-semibold font-mono text-sm mt-0.5">71%</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px] uppercase">HR AVG</div>
              <div className="text-white font-semibold font-mono text-sm mt-0.5">72 BPM</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px] uppercase">SPO2 AVG</div>
              <div className="text-white font-semibold font-mono text-sm mt-0.5">98%</div>
            </div>
          </div>
        </div>

        {/* 4. 60-SECOND ECG SUMMARY */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-blue-400">
            60-SECOND ECG SUMMARY
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-4 text-xs bg-slate-900/60 p-4 rounded-xl border border-white/[0.05]">
            <div>
              <div className="text-slate-400 text-[10px] uppercase">HEART RATE</div>
              <div className="text-white font-semibold text-sm mt-0.5">72 BPM</div>
            </div>
            <div className="col-span-2">
              <div className="text-slate-400 text-[10px] uppercase">RHYTHM</div>
              <div className="text-white font-semibold text-sm mt-0.5">Normal Sinus Rhythm</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px] uppercase">PR</div>
              <div className="text-white font-mono text-sm mt-0.5">160 ms</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px] uppercase">QRS</div>
              <div className="text-white font-mono text-sm mt-0.5">88 ms</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px] uppercase">QTC</div>
              <div className="text-white font-mono text-sm mt-0.5">420 ms</div>
            </div>
          </div>
        </div>

        {/* 5. SKIN LESION OBSERVATION */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-blue-400">
            SKIN LESION OBSERVATION
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs bg-slate-900/60 p-4 rounded-xl border border-white/[0.05]">
            <div>
              <div className="text-slate-400 text-[10px] uppercase">AREA</div>
              <div className="text-white font-bold font-mono text-sm mt-0.5">46 mm²</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px] uppercase">MAX DIAMETER</div>
              <div className="text-white font-bold font-mono text-sm mt-0.5">8.2 mm</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px] uppercase">AREA GROWTH</div>
              <div className="text-amber-400 font-bold text-sm mt-0.5">+12%</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px] uppercase">REDNESS INDEX</div>
              <div className="text-white font-bold font-mono text-sm mt-0.5">0.32</div>
            </div>
          </div>
        </div>

        {/* 6. AI-ASSISTED OBSERVATIONS */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-blue-400">
            AI-ASSISTED OBSERVATIONS
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-4 rounded-xl border border-white/[0.05]">
            Wound pH has remained relatively stable over the monitoring period. Local wound temperature shows minimal variation. Moisture levels have increased moderately. Wound area shows an estimated reduction compared with the initial observation. Continued monitoring is recommended.
          </p>
        </div>

        {/* 7. ALERTS */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-blue-400">
            ALERTS
          </h3>
          <div className="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-white/[0.05]">
            <div className="flex items-center gap-3">
              <StatusBadge status="Stable" />
              <span className="text-xs text-slate-300">pH trend stable across the last 14 days.</span>
            </div>
            <div className="flex items-center gap-3">
              <StatusBadge status="Monitor" />
              <span className="text-xs text-slate-300">Moisture increased by 8% since last reading.</span>
            </div>
            <div className="flex items-center gap-3">
              <StatusBadge status="Review Recommended" />
              <span className="text-xs text-slate-300">Skin lesion size changed over monitoring period.</span>
            </div>
          </div>
        </div>

        {/* 8. MONITORING TIMELINE */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-blue-400">
            MONITORING TIMELINE
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            {[
              { day: 'Day 1', date: '01 Jul', line: 'Area 177 mm² · pH 7.9 · Temp 33.2°C' },
              { day: 'Day 7', date: '07 Jul', line: 'Area 169 mm² · pH 7.9 · Temp 32.9°C' },
              { day: 'Day 14', date: '14 Jul', line: 'Area 160 mm² · pH 7.8 · Temp 32.6°C' },
              { day: 'Day 21', date: '21 Jul', line: 'Area 152 mm² · pH 7.8 · Temp 32.5°C' },
            ].map((box) => (
              <div key={box.day} className="bg-slate-900/60 p-3.5 rounded-xl border border-white/[0.05] space-y-1">
                <div className="flex justify-between font-semibold text-white">
                  <span>{box.day}</span>
                  <span className="text-slate-400 text-[10px]">{box.date}</span>
                </div>
                <div className="text-[11px] text-slate-400">{box.line}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Note */}
        <div className="border-t border-white/[0.08] pt-4 text-[11px] text-slate-500">
          BioPatch AI is a research and demonstration prototype. Not a certified medical diagnostic device.
        </div>
      </div>

      {/* Global Disclaimer */}
      <div className="text-center pt-6 pb-2 text-[11px] text-slate-500 leading-relaxed max-w-4xl mx-auto no-print">
        BioPatch AI is a research and demonstration prototype for experimental wound and skin monitoring. It is not a certified medical diagnostic device. Sensor measurements, AI-assisted observations, and simulated ECG data should not be used as a substitute for professional medical evaluation or diagnosis.
      </div>
    </div>
  );
};
