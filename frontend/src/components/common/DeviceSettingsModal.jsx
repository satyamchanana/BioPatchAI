import React, { useState } from 'react';
import { X, Wifi, Server, Check, AlertCircle, RefreshCw, HelpCircle } from 'lucide-react';
import { getConfig, setConfig } from '../../services/config';
import { Esp32CamSource } from '../../services/camera/Esp32CamSource';

export const DeviceSettingsModal = ({ isOpen, onClose, onConfigSaved }) => {
  const currentConfig = getConfig();
  const [deviceUrl, setDeviceUrl] = useState(currentConfig.deviceUrl);
  const [apiUrl, setApiUrl] = useState(currentConfig.apiUrl);
  const [useMock, setUseMock] = useState(currentConfig.useMock);

  const [testStatus, setTestStatus] = useState(null); // { type: 'success' | 'error', message: '' }
  const [isTesting, setIsTesting] = useState(false);
  const [showTroubleshooting, setShowTroubleshooting] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e) => {
    e.preventDefault();
    setConfig({ deviceUrl, apiUrl, useMock });
    if (onConfigSaved) onConfigSaved();
    onClose();
  };

  const handleTestDevice = async () => {
    setIsTesting(true);
    setTestStatus(null);
    const espSource = new Esp32CamSource(deviceUrl);
    espSource.apiUrl = apiUrl;
    const result = await espSource.testConnection();

    setIsTesting(false);
    if (result.success) {
      setTestStatus({ type: 'success', message: result.message });
    } else {
      setTestStatus({ type: 'error', message: result.message });
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#23231A]/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div 
        role="dialog"
        aria-modal="true"
        aria-labelledby="device-settings-title"
        className="bg-[#EBF0F2] border border-[#846A6A]/40 rounded-lg max-w-lg w-full p-6 shadow-2xl relative space-y-6 text-[#23231A]"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#846A6A]/20 pb-4">
          <div className="flex items-center gap-2">
            <Wifi className="w-5 h-5 text-[#846A6A]" />
            <h2 id="device-settings-title" className="text-lg font-serif-heading font-semibold text-[#23231A]">
              Device &amp; Hardware Configuration
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close settings modal"
            className="p-1 rounded-md text-[#56564B] hover:text-[#23231A] hover:bg-[#DFE7EA] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="space-y-4 text-xs">
          {/* Mock Mode Switch */}
          <div className="p-3.5 rounded-md bg-[#DFE7EA] border border-[#846A6A]/25 flex items-center justify-between">
            <div>
              <span className="font-semibold text-sm text-[#23231A]">Use Mock / Offline Mode</span>
              <p className="text-[#56564B] mt-0.5">
                Enable for judging without physical ESP32-CAM or backend server connected.
              </p>
            </div>
            <input
              type="checkbox"
              id="mock-mode-toggle"
              checked={useMock}
              onChange={(e) => setUseMock(e.target.checked)}
              className="w-4 h-4 rounded text-[#949D6A] focus:ring-[#23231A] accent-[#949D6A] cursor-pointer"
            />
          </div>

          {/* ESP32-CAM Address */}
          <div className="space-y-1.5">
            <label htmlFor="device-url-input" className="block font-semibold uppercase tracking-wider text-[11px] text-[#56564B]">
              ESP32-CAM Device URL / IP
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                id="device-url-input"
                value={deviceUrl}
                onChange={(e) => setDeviceUrl(e.target.value)}
                placeholder="http://10.109.117.72"
                className="flex-1 px-3 py-2 rounded-md bg-white border border-[#846A6A]/40 text-[#23231A] font-mono text-xs focus:ring-1 focus:ring-[#23231A]"
              />
              <button
                type="button"
                onClick={handleTestDevice}
                disabled={isTesting}
                className="px-3 py-2 rounded-md bg-[#23231A] text-white font-medium hover:bg-[#38382E] transition-colors flex items-center gap-1.5 shrink-0"
              >
                {isTesting ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Wifi className="w-3.5 h-3.5" />}
                <span>Test Link</span>
              </button>
            </div>
            <p className="text-[11px] text-[#56564B]">
              Captures live optical frames via <code>/jpg</code> or <code>/capture</code>. Works directly or automatically relays via Python backend.
            </p>
          </div>

          {/* Connection Test Banner */}
          {testStatus && (
            <div
              className={`p-3 rounded-md text-xs flex items-start gap-2 border ${
                testStatus.type === 'success'
                  ? 'bg-[#EFF2E6] border-[#949D6A] text-[#23231A]'
                  : 'bg-[#F4ECEC] border-[#846A6A] text-[#574444]'
              }`}
            >
              {testStatus.type === 'success' ? (
                <Check className="w-4 h-4 text-[#949D6A] shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 text-[#846A6A] shrink-0 mt-0.5" />
              )}
              <div className="leading-relaxed">{testStatus.message}</div>
            </div>
          )}

          {/* Backend API Base URL */}
          <div className="space-y-1.5">
            <label htmlFor="api-url-input" className="block font-semibold uppercase tracking-wider text-[11px] text-[#56564B]">
              Inference Backend API Base URL
            </label>
            <input
              type="text"
              id="api-url-input"
              value={apiUrl}
              onChange={(e) => setApiUrl(e.target.value)}
              placeholder="http://127.0.0.1:8000"
              className="w-full px-3 py-2 rounded-md bg-white border border-[#846A6A]/40 text-[#23231A] font-mono text-xs focus:ring-1 focus:ring-[#23231A]"
            />
            <p className="text-[11px] text-[#56564B]">
              Endpoints queried: <code>/analyze</code> (POST multipart) and <code>/health</code>.
            </p>
          </div>

          {/* Wi-Fi Troubleshooting Accordion */}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setShowTroubleshooting(!showTroubleshooting)}
              className="text-xs text-[#846A6A] hover:text-[#574444] font-medium flex items-center gap-1 underline underline-offset-2"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{showTroubleshooting ? 'Hide Wi-Fi & CORS troubleshooting guide' : 'ESP32 Wi-Fi & CORS troubleshooting guide'}</span>
            </button>

            {showTroubleshooting && (
              <div className="mt-2.5 p-3 rounded-md bg-[#DFE7EA] border border-[#846A6A]/30 text-[11px] text-[#38382E] space-y-2 leading-relaxed">
                <p>
                  <strong>1. Local Wi-Fi Subnet:</strong> Connect both your computer and the ESP32-CAM to the same local 2.4GHz Wi-Fi (SSID: <code>satie</code>).
                </p>
                <p>
                  <strong>2. Finding the Device IP:</strong> Press Button 1 on your BioPatch hardware to switch to OLED Screen 2, or check the Arduino Serial Monitor (115200 baud) for <code>Dashboard IP: 192.168.x.x</code>.
                </p>
                <p>
                  <strong>3. Seamless Relay:</strong> The BioPatch Python backend automatically proxies camera frames if Chrome blocks private network access, guaranteeing zero CORS failures.
                </p>
              </div>
            )}
          </div>

          {/* Form Actions */}
          <div className="flex justify-end gap-2 pt-4 border-t border-[#846A6A]/20">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-md bg-[#DFE7EA] text-[#23231A] font-medium hover:bg-[#D5E0E5] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-md bg-[#949D6A] text-[#23231A] font-semibold hover:bg-[#838C5A] transition-colors shadow-sm"
            >
              Save Configuration
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
