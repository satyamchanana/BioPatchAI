import React, { useState } from 'react';
import { Sparkles, RotateCw, CheckCircle, AlertTriangle } from 'lucide-react';
import { DemoDataBadge, StatusBadge, PrototypeTag } from '../components/common/Badge';

export const AiAnalysisPage = () => {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRerun = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 800);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">AI-Assisted Analysis</h1>
          <p className="text-sm text-slate-400 mt-0.5">AI-assisted observations across the current monitoring window</p>
        </div>
        <div className="flex items-center gap-3">
          <DemoDataBadge />
          <button
            onClick={handleRerun}
            disabled={isRefreshing}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1a56db] hover:bg-blue-600 disabled:bg-slate-800 text-white text-xs font-semibold transition-colors shadow-md shadow-blue-900/30"
          >
            <RotateCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>Re-run Analysis</span>
          </button>
        </div>
      </div>

      {/* AI-Assisted Health Monitoring Summary Card */}
      <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-base font-semibold text-white">
            <Sparkles className="w-5 h-5 text-blue-400" />
            <span>AI-Assisted Health Monitoring Summary</span>
          </div>
          <PrototypeTag label="PROTOTYPE ANALYSIS" />
        </div>

        <p className="text-sm text-slate-300 leading-relaxed">
          Wound pH has remained relatively stable over the monitoring period. Local wound temperature shows minimal variation. Moisture levels have increased moderately. Wound area shows an estimated reduction compared with the initial observation. Continued monitoring is recommended.
        </p>
      </div>

      {/* 2x2 Grid of Observation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 1. Trend Analysis */}
        <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-white">Trend Analysis</h3>
              <StatusBadge status="Stable" />
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Wound pH has remained within the 7.6–7.9 window across the current observation period. Local wound temperature shows minimal variation (±0.4°C). Heart rate and SpO₂ remain within expected simulated ranges.
            </p>
          </div>
        </div>

        {/* 2. Change Detection */}
        <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-white">Change Detection</h3>
              <StatusBadge status="Change Detected" />
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Wound area shows an estimated 18% reduction versus the initial 14-day reference image. Skin lesion image shows an approximate 12% area growth relative to the previous capture.
            </p>
          </div>
        </div>

        {/* 3. Healing Trend */}
        <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-white">Healing Trend</h3>
              <StatusBadge status="Stable" />
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              The combined wound environment signals (pH, temperature, area) trend in the direction consistent with a slow but positive healing trajectory in the simulated dataset.
            </p>
          </div>
        </div>

        {/* 4. Monitoring Alerts */}
        <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-white">Monitoring Alerts</h3>
              <StatusBadge status="Monitor" />
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Moisture index increased by 8% since the previous measurement window. This does not indicate deterioration on its own but warrants continued observation.
            </p>
          </div>
        </div>
      </div>

      {/* Review Recommendation Banner */}
      <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-white">Review Recommendation</h3>
          <StatusBadge status="Review Recommended" />
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          The observed change in the skin lesion image may warrant a professional dermatological evaluation. This platform does not diagnose skin cancer or infection.
        </p>
      </div>

      {/* AI Inputs Container */}
      <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-6 space-y-4">
        <h3 className="text-sm font-semibold text-white">AI Inputs</h3>

        <div className="flex flex-wrap gap-2.5">
          {[
            'pH trends',
            'Temperature trends',
            'Moisture trends',
            'Heart rate',
            'SpO₂',
            'ECG summary',
            'Wound image changes',
            'Skin lesion image changes',
          ].map((item) => (
            <div
              key={item}
              className="px-3 py-1.5 rounded-lg bg-slate-900/80 border border-white/[0.06] text-xs text-slate-300 flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="pt-3 text-[11px] text-slate-500">
          AI-Assisted Prototype Analysis. Does not provide medical diagnosis.
        </div>
      </div>

      {/* Global Disclaimer */}
      <div className="text-center pt-6 pb-2 text-[11px] text-slate-500 leading-relaxed max-w-4xl mx-auto">
        BioPatch AI is a research and demonstration prototype for experimental wound and skin monitoring. It is not a certified medical diagnostic device. Sensor measurements, AI-assisted observations, and simulated ECG data should not be used as a substitute for professional medical evaluation or diagnosis.
      </div>
    </div>
  );
};
