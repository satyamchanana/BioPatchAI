import React, { useState } from 'react';
import { User, ChevronDown, ChevronUp } from 'lucide-react';
import { PATIENT_INFO, MEDICAL_HISTORY, TIMELINE_MILESTONES, RECENT_MEASUREMENTS } from '../data/mockData';
import { StatusBadge, DemoDataBadge } from '../components/common/Badge';

export const PatientPage = () => {
  const [openAccordions, setOpenAccordions] = useState({
    'Chronic Conditions': false,
    'Wound History': false,
    'Allergies & Medications': false,
  });

  const toggleAccordion = (title) => {
    setOpenAccordions(prev => ({
      ...prev,
      [title]: !prev[title]
    }));
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Patient Overview</h1>
          <p className="text-sm text-slate-400 mt-0.5">Demo patient profile and monitoring history</p>
        </div>
        <DemoDataBadge />
      </div>

      {/* Patient Profile Card */}
      <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          {/* Avatar Icon */}
          <div className="w-16 h-16 rounded-full bg-slate-800 border-2 border-slate-700 flex items-center justify-center text-slate-300 shrink-0">
            <User className="w-8 h-8" />
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-y-4 gap-x-8 text-sm flex-1">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">NAME</div>
              <div className="text-white font-medium mt-0.5">{PATIENT_INFO.name}</div>
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">PATIENT ID</div>
              <div className="text-white font-medium font-mono mt-0.5">{PATIENT_INFO.id}</div>
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">AGE</div>
              <div className="text-white font-medium mt-0.5">{PATIENT_INFO.age}</div>
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">GENDER</div>
              <div className="text-white font-medium mt-0.5">{PATIENT_INFO.gender}</div>
            </div>

            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">CONDITION</div>
              <div className="text-white font-medium mt-0.5">{PATIENT_INFO.condition}</div>
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">WOUND LOCATION</div>
              <div className="text-white font-medium mt-0.5">{PATIENT_INFO.woundLocation}</div>
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">MONITORING START</div>
              <div className="text-white font-medium mt-0.5">{PATIENT_INFO.monitoringStart}</div>
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">MONITORING DURATION</div>
              <div className="text-white font-medium mt-0.5">{PATIENT_INFO.monitoringDuration}</div>
            </div>

            <div className="col-span-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">BIOPATCH</div>
              <div className="text-white font-mono font-medium mt-0.5">{PATIENT_INFO.biopatchId}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Medical History Section */}
      <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-6">
        <h2 className="text-base font-semibold text-white tracking-tight mb-4">Medical History</h2>
        
        <div className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
          {MEDICAL_HISTORY.map((item) => {
            const isOpen = openAccordions[item.title];
            return (
              <div key={item.title} className="py-3.5">
                <button
                  onClick={() => toggleAccordion(item.title)}
                  className="w-full flex items-center justify-between text-left text-sm font-medium text-slate-300 hover:text-white transition-colors"
                >
                  <span>{item.title}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-slate-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  )}
                </button>
                {isOpen && (
                  <p className="mt-2.5 text-xs text-slate-400 leading-relaxed pr-6">
                    {item.content}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Monitoring Timeline Section */}
      <div className="space-y-3">
        <h2 className="text-xs font-semibold tracking-wider uppercase text-slate-400">
          Monitoring Timeline
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TIMELINE_MILESTONES.map((milestone, idx) => (
            <div 
              key={milestone.day}
              className="bg-[#121824] border border-white/[0.07] rounded-2xl p-5 space-y-3.5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-blue-600/30 text-blue-400 text-xs font-bold flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <span className="text-sm font-semibold text-white">{milestone.day}</span>
                </div>
                <span className="text-[11px] text-slate-400 font-medium">{milestone.date}</span>
              </div>

              <div className="grid grid-cols-2 gap-y-2 text-xs">
                <div className="flex justify-between pr-2 text-slate-400">
                  <span>pH</span>
                  <span className="text-slate-200 font-medium">{milestone.pH}</span>
                </div>
                <div className="flex justify-between pl-2 text-slate-400">
                  <span>Temp</span>
                  <span className="text-slate-200 font-medium">{milestone.temp}</span>
                </div>
                <div className="flex justify-between pr-2 text-slate-400">
                  <span>Moist</span>
                  <span className="text-slate-200 font-medium">{milestone.moist}</span>
                </div>
                <div className="flex justify-between pl-2 text-slate-400">
                  <span>HR</span>
                  <span className="text-slate-200 font-medium">{milestone.hr}</span>
                </div>
                <div className="flex justify-between pr-2 text-slate-400">
                  <span>SpO₂</span>
                  <span className="text-slate-200 font-medium">{milestone.spo2}</span>
                </div>
                <div className="flex justify-between pl-2 text-slate-400">
                  <span>Area</span>
                  <span className="text-slate-200 font-medium">{milestone.area}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Measurements Table */}
      <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-6">
        <h2 className="text-base font-semibold text-white tracking-tight mb-4">
          Recent Measurements
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-white/[0.08] text-slate-400 font-medium">
                <th className="pb-3 font-semibold">Parameter</th>
                <th className="pb-3 font-semibold">Current</th>
                <th className="pb-3 font-semibold">Previous</th>
                <th className="pb-3 font-semibold">Change</th>
                <th className="pb-3 font-semibold">Status</th>
                <th className="pb-3 font-semibold text-right">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {RECENT_MEASUREMENTS.map((row) => (
                <tr key={row.parameter} className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-3.5 text-white font-medium">{row.parameter}</td>
                  <td className="py-3.5 text-slate-200">{row.current}</td>
                  <td className="py-3.5 text-slate-400">{row.previous}</td>
                  <td className={`py-3.5 font-medium ${
                    row.change.startsWith('-') ? 'text-emerald-400' : row.change.startsWith('+') ? 'text-amber-400' : 'text-slate-400'
                  }`}>
                    {row.change}
                  </td>
                  <td className="py-3.5">
                    <StatusBadge status={row.status} />
                  </td>
                  <td className="py-3.5 text-slate-400 text-right">{row.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Global Disclaimer */}
      <div className="text-center pt-6 pb-2 text-[11px] text-slate-500 leading-relaxed max-w-4xl mx-auto">
        BioPatch AI is a research and demonstration prototype for experimental wound and skin monitoring. It is not a certified medical diagnostic device. Sensor measurements, AI-assisted observations, and simulated ECG data should not be used as a substitute for professional medical evaluation or diagnosis.
      </div>
    </div>
  );
};
