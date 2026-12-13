import React from 'react';
import { Search, Bell, User } from 'lucide-react';
import { PATIENT_INFO } from '../../data/mockData';

export const Header = () => {
  return (
    <header className="h-14 border-b border-white/[0.08] bg-[#0c1017]/80 backdrop-blur-md sticky top-0 z-40 px-6 flex items-center justify-between">
      {/* Patient Status Indicator */}
      <div className="flex items-center gap-2 text-sm text-slate-300">
        <span className="font-semibold text-white">{PATIENT_INFO.name}</span>
        <span className="text-slate-500">·</span>
        <span className="text-slate-400 font-mono text-xs">{PATIENT_INFO.id}</span>
        <span className="text-slate-500">·</span>
        <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          {PATIENT_INFO.status}
        </span>
      </div>

      {/* Right Action Icons */}
      <div className="flex items-center gap-3">
        <button 
          title="Search"
          className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors"
        >
          <Search className="w-4 h-4" />
        </button>
        <button 
          title="Notifications"
          className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors relative"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-rose-500 rounded-full"></span>
        </button>
        <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 hover:border-slate-500 cursor-pointer transition-colors ml-1">
          <User className="w-4 h-4" />
        </div>
      </div>
    </header>
  );
};
