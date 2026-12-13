import React from 'react';

export const StatusBadge = ({ status, className = "" }) => {
  const norm = (status || "").toLowerCase();

  if (norm.includes("stable") || norm.includes("normal") || norm.includes("improving")) {
    return (
      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-950/60 text-emerald-400 border border-emerald-800/50 ${className}`}>
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
        {status}
      </span>
    );
  }

  if (norm.includes("monitor")) {
    return (
      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-950/60 text-amber-400 border border-amber-800/50 ${className}`}>
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
        {status}
      </span>
    );
  }

  if (norm.includes("review") || norm.includes("suspicious") || norm.includes("deteriorat")) {
    return (
      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-950/60 text-rose-400 border border-rose-800/50 ${className}`}>
        <span className="w-1.5 h-1.5 rounded-full bg-rose-400"></span>
        {status}
      </span>
    );
  }

  if (norm.includes("change") || norm.includes("ready")) {
    return (
      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-cyan-950/60 text-cyan-400 border border-cyan-800/50 ${className}`}>
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
        {status}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700 ${className}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
      {status}
    </span>
  );
};

export const DemoDataBadge = ({ className = "" }) => (
  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider bg-[#221c13] text-[#f59e0b] border border-[#784c16]/50 uppercase ${className}`}>
    <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b]"></span>
    SIMULATED / DEMO DATA
  </span>
);

export const PrototypeTag = ({ label = "PROTOTYPE", className = "" }) => (
  <span className={`text-[10px] font-semibold tracking-wider text-slate-400 uppercase bg-slate-800/60 px-2 py-0.5 rounded border border-slate-700/60 ${className}`}>
    {label}
  </span>
);
