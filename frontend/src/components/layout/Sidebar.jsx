import React from 'react';
import { 
  LayoutDashboard, 
  User, 
  Activity, 
  Scan, 
  Heart, 
  Sparkles, 
  FileText,
  ShieldAlert
} from 'lucide-react';

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'patient', label: 'Patient', icon: User },
  { id: 'live', label: 'Live Monitoring', icon: Activity },
  { id: 'wound', label: 'Wound & Skin Analysis', icon: Scan },
  { id: 'ecg', label: 'ECG', icon: Heart },
  { id: 'ai', label: 'AI Analysis', icon: Sparkles },
  { id: 'reports', label: 'Reports', icon: FileText },
];

export const Sidebar = ({ activeTab, onSelectTab }) => {
  return (
    <aside className="w-64 min-h-screen bg-[#080c13] border-r border-white/[0.08] flex flex-col justify-between p-4 shrink-0 no-print">
      <div>
        {/* Logo & App Title */}
        <div className="flex items-center gap-3 px-3 py-3 mb-6">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-blue-400 flex items-center justify-center text-white shadow-lg shadow-blue-500/25">
            <Heart className="w-5 h-5 fill-white" />
          </div>
          <div>
            <h1 className="font-bold text-white text-base tracking-tight leading-tight">BioPatch AI</h1>
            <p className="text-[11px] text-slate-400 font-medium">Cure. Care. Connect.</p>
          </div>
        </div>

        {/* Navigation List */}
        <nav className="space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#1a56db] text-white shadow-md shadow-blue-900/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Disclaimer */}
      <div className="px-3 py-4 border-t border-white/[0.06]">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 mb-1">
          <span>Research Prototype</span>
        </div>
        <p className="text-[11px] text-slate-500 leading-relaxed">
          Simulated data for demonstration only. Not a diagnostic device.
        </p>
      </div>
    </aside>
  );
};
