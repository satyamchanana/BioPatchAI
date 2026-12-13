import React, { useState } from 'react';
import { Camera, History, Info, Settings, Menu, X, Wifi } from 'lucide-react';
import { getConfig } from '../../services/config';

export const Header = ({ activeRoute, onNavigate, onOpenSettings }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const config = getConfig();

  const navLinks = [
    { id: 'landing', label: 'Overview' },
    { id: 'scan', label: 'Scan & Camera' },
    { id: 'history', label: 'History' },
    { id: 'about', label: 'About Model' },
  ];

  const handleNav = (id) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="bg-[#DFE7EA] border-b border-[#846A6A]/25 sticky top-0 z-40 px-4 sm:px-8 py-3.5 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand / Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleNav('landing')}
            className="flex items-center gap-2.5 text-left group"
          >
            {/* Minimalist SVG Logo Icon */}
            <div className="w-8 h-8 rounded-md bg-[#23231A] flex items-center justify-center text-[#ACBCC3] border border-[#846A6A]/40 transition-transform group-hover:scale-105">
              <span className="w-3.5 h-3.5 rounded-full bg-[#949D6A]"></span>
            </div>
            <div>
              <span className="text-xl font-serif-heading font-bold text-[#23231A] tracking-tight">
                BioPatch
              </span>
              <span className="ml-2 inline-block px-1.5 py-0.5 rounded text-[10px] font-mono font-medium tracking-wide bg-[#ACBCC3] text-[#23231A] border border-[#846A6A]/30 uppercase">
                Screening Aid
              </span>
            </div>
          </button>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1.5 text-xs font-medium text-[#23231A]">
          {navLinks.map((link) => {
            const isActive = activeRoute === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                className={`px-3.5 py-2 rounded-md transition-colors ${
                  isActive
                    ? 'bg-[#ACBCC3] text-[#23231A] font-semibold border border-[#846A6A]/30'
                    : 'text-[#38382E] hover:text-[#23231A] hover:bg-[#ACBCC3]/50'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Right Utilities */}
        <div className="hidden sm:flex items-center gap-2.5">
          {/* Device Connection Status Pill */}
          <button
            onClick={onOpenSettings}
            title="Configure Device Link & Endpoints"
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-[#EBF0F2] border border-[#846A6A]/30 hover:border-[#23231A] text-xs text-[#23231A] transition-all"
          >
            <span
              className={`w-2 h-2 rounded-full ${
                config.useMock ? 'bg-[#846A6A]' : 'bg-[#949D6A] animate-pulse'
              }`}
            ></span>
            <span className="font-mono text-[11px] font-medium">
              {config.useMock ? 'Mock Mode' : 'ESP32 Live'}
            </span>
            <Settings className="w-3.5 h-3.5 text-[#56564B]" />
          </button>

          {/* Primary Call to Action */}
          <button
            onClick={() => handleNav('scan')}
            className="flex items-center gap-2 px-4 py-2 rounded-md bg-[#949D6A] hover:bg-[#838C5A] text-[#23231A] text-xs font-semibold transition-colors shadow-sm"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>Start a Scan</span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-md text-[#23231A] hover:bg-[#ACBCC3] transition-colors"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 pt-3 border-t border-[#846A6A]/25 space-y-2">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNav(link.id)}
              className={`w-full text-left px-3.5 py-2.5 rounded-md text-sm font-medium ${
                activeRoute === link.id
                  ? 'bg-[#ACBCC3] text-[#23231A] font-bold'
                  : 'text-[#38382E]'
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                onOpenSettings();
                setMobileMenuOpen(false);
              }}
              className="w-full py-2 px-3 rounded-md bg-[#EBF0F2] text-xs text-[#23231A] font-medium border border-[#846A6A]/30 flex items-center justify-center gap-2"
            >
              <Settings className="w-4 h-4" />
              <span>Configure Device &amp; API</span>
            </button>
            <button
              onClick={() => handleNav('scan')}
              className="w-full py-2.5 px-3 rounded-md bg-[#949D6A] text-[#23231A] text-xs font-bold flex items-center justify-center gap-2"
            >
              <Camera className="w-4 h-4" />
              <span>Start a Scan</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
