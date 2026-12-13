import React, { useState, useEffect, useRef } from 'react';
import { 
  Camera, 
  Upload, 
  Wifi, 
  RefreshCw, 
  Settings, 
  AlertCircle, 
  CheckCircle2, 
  ArrowRight,
  Eye,
  Sliders,
  Sparkles,
  Sun
} from 'lucide-react';
import { MockSource } from '../services/camera/MockSource';
import { FileUploadSource } from '../services/camera/FileUploadSource';
import { Esp32CamSource } from '../services/camera/Esp32CamSource';
import { analyzeImage } from '../services/api';
import { saveScan } from '../services/storage';
import { getConfig } from '../services/config';

// Helper: Applies real-time brightness & contrast calibration to captured JPEG image
const applySurfaceCalibration = async (blob, brightness, contrast) => {
  if (brightness === 100 && contrast === 100) return blob;
  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(blob);
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth || img.width;
      canvas.height = img.naturalHeight || img.height;
      const ctx = canvas.getContext('2d');
      ctx.filter = `brightness(${brightness}%) contrast(${contrast}%)`;
      ctx.drawImage(img, 0, 0);
      URL.revokeObjectURL(url);
      canvas.toBlob((calibratedBlob) => {
        resolve(calibratedBlob || blob);
      }, 'image/jpeg', 0.95);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(blob);
    };
    img.src = url;
  });
};

export const ScanPage = ({ onScanComplete, onOpenSettings }) => {
  const [activeSourceType, setActiveSourceType] = useState('esp32'); // Default to real ESP32-CAM hardware
  const [sourceStatus, setSourceStatus] = useState('disconnected'); // 'disconnected' | 'connecting' | 'live' | 'capturing' | 'analyzing' | 'error'
  const [statusDetails, setStatusDetails] = useState('');
  const [capturedBlob, setCapturedBlob] = useState(null);
  const [capturedPreview, setCapturedPreview] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState(null);
  const [espSnapshotUrl, setEspSnapshotUrl] = useState(null);
  const [lastEspSync, setLastEspSync] = useState(null);

  // Surface Illumination & Calibration controls
  const [surfaceBrightness, setSurfaceBrightness] = useState(100); // 50% to 180%
  const [surfaceContrast, setSurfaceContrast] = useState(100); // 75% to 150%

  const handlePreset = (b, c) => {
    setSurfaceBrightness(b);
    setSurfaceContrast(c);
  };

  const handleResetCalibration = () => {
    setSurfaceBrightness(100);
    setSurfaceContrast(100);
  };

  // Sample selector for mock source
  const [selectedMockSample, setSelectedMockSample] = useState('/samples/ISIC_0000000.jpg');

  // References
  const videoRef = useRef(null);
  const sourceRef = useRef(null);

  const config = getConfig();

  // Polling loop for live snapshot in ESP32 mode
  useEffect(() => {
    if (activeSourceType !== 'esp32' || sourceStatus !== 'live') return;

    let timerId;
    let cancelled = false;

    const pollFrame = () => {
      if (sourceRef.current && sourceRef.current.getSnapshotUrl) {
        const nextUrl = sourceRef.current.getSnapshotUrl();
        setEspSnapshotUrl(nextUrl);
        setLastEspSync(new Date().toLocaleTimeString());
      }
      if (!cancelled) {
        timerId = setTimeout(pollFrame, 1500);
      }
    };

    pollFrame();

    return () => {
      cancelled = true;
      if (timerId) clearTimeout(timerId);
    };
  }, [activeSourceType, sourceStatus]);

  const handleRefreshEspFrame = () => {
    if (sourceRef.current && sourceRef.current.getSnapshotUrl) {
      setEspSnapshotUrl(sourceRef.current.getSnapshotUrl());
      setLastEspSync(new Date().toLocaleTimeString());
    }
  };

  // Initialize or switch camera source
  useEffect(() => {
    let active = true;

    const setupSource = async () => {
      // Disconnect prior source
      if (sourceRef.current) {
        await sourceRef.current.disconnect();
      }

      let newSource;
      if (activeSourceType === 'mock') {
        newSource = new MockSource(selectedMockSample);
      } else if (activeSourceType === 'upload') {
        newSource = new FileUploadSource();
      } else if (activeSourceType === 'esp32') {
        newSource = new Esp32CamSource(config.deviceUrl);
      }

      sourceRef.current = newSource;

      newSource.onStatusChange((status, details) => {
        if (!active) return;
        setSourceStatus(status);
        if (details?.message) setStatusDetails(details.message);
        else setStatusDetails('');
      });

      try {
        await newSource.connect();
      } catch (err) {
        console.error('Camera source connect error:', err);
      }
    };

    setupSource();

    return () => {
      active = false;
      if (sourceRef.current) {
        sourceRef.current.disconnect();
      }
    };
  }, [activeSourceType, selectedMockSample, config.deviceUrl]);

  // Handle Mock sample change
  const handleSelectMock = (path) => {
    setSelectedMockSample(path);
    if (sourceRef.current && activeSourceType === 'mock') {
      sourceRef.current.setSample(path);
    }
  };

  // Handle file upload
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      if (sourceRef.current instanceof FileUploadSource) {
        const previewUrl = sourceRef.current.setFile(file);
        setCapturedPreview(previewUrl);
        setCapturedBlob(file);
      }
    } catch (err) {
      alert(err.message);
    }
  };

  // Start Laptop Webcam
  const handleStartWebcam = async () => {
    if (sourceRef.current instanceof FileUploadSource) {
      try {
        await sourceRef.current.startWebcam(videoRef.current);
      } catch (err) {
        console.error('Webcam start failed:', err);
      }
    }
  };

  // Capture frame and trigger analysis
  const handleCaptureAndAnalyze = async () => {
    if (!sourceRef.current) return;
    setIsAnalyzing(true);
    setAnalysisError(null);

    try {
      let rawBlob;
      if (capturedBlob && activeSourceType === 'upload') {
        rawBlob = capturedBlob;
      } else {
        rawBlob = await sourceRef.current.captureFrame(videoRef.current);
      }

      // Apply surface illumination calibration directly to image pixels
      const blob = await applySurfaceCalibration(rawBlob, surfaceBrightness, surfaceContrast);

      const preview = URL.createObjectURL(blob);
      setCapturedPreview(preview);
      setCapturedBlob(blob);

      // Call analyze service
      const result = await analyzeImage(blob, selectedMockSample);

      // Save scan to local history
      const saved = saveScan({
        prediction: result.prediction,
        confidence: result.confidence,
        probabilities: result.probabilities,
        advisory: result.advisory,
        imageUrl: preview,
        sourceType: activeSourceType === 'esp32' ? 'ESP32-CAM' : activeSourceType === 'upload' ? 'Upload / Camera' : 'Preset Sample',
        notes: `Screening completed on ${new Date().toLocaleDateString()}`,
      });

      // Pass result to parent view
      onScanComplete(saved);
    } catch (err) {
      console.error('Scan failed:', err);
      setAnalysisError(err.message || 'Image analysis failed. Please retake the photo.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto px-4 sm:px-8 py-8">
      {/* Title & Mode Switcher Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#846A6A]/25 pb-6">
        <div>
          <div className="text-xs font-mono font-semibold uppercase tracking-wider text-[#846A6A]">
            OPTICAL ACQUISITION
          </div>
          <h1 className="text-3xl font-serif-heading font-bold text-[#23231A]">
            BioPatch Scan Station
          </h1>
          <p className="text-xs text-[#56564B] mt-1">
            Capture or import high-magnification skin dermoscopy for instant classification.
          </p>
        </div>

        {/* Source Mode Selector Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-md bg-[#DFE7EA] border border-[#846A6A]/30">
          <button
            onClick={() => setActiveSourceType('mock')}
            className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
              activeSourceType === 'mock'
                ? 'bg-[#23231A] text-white shadow-xs'
                : 'text-[#23231A] hover:bg-[#ACBCC3]'
            }`}
          >
            Preset Samples (Judges)
          </button>
          <button
            onClick={() => setActiveSourceType('upload')}
            className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
              activeSourceType === 'upload'
                ? 'bg-[#23231A] text-white shadow-xs'
                : 'text-[#23231A] hover:bg-[#ACBCC3]'
            }`}
          >
            Upload / Webcam
          </button>
          <button
            onClick={() => setActiveSourceType('esp32')}
            className={`px-3 py-1.5 rounded text-xs font-medium transition-colors flex items-center gap-1.5 ${
              activeSourceType === 'esp32'
                ? 'bg-[#23231A] text-white shadow-xs'
                : 'text-[#23231A] hover:bg-[#ACBCC3]'
            }`}
          >
            <span>ESP32-CAM Link</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#949D6A]"></span>
          </button>
        </div>
      </div>

      {/* Main Viewport Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Viewport with Framing Guide */}
        <div className="lg:col-span-8 space-y-4">
          <div className="relative w-full aspect-[4/3] rounded-lg bg-[#23231A] border-2 border-[#846A6A]/40 overflow-hidden shadow-sm flex items-center justify-center select-none">
            {/* Calibrated Surface Feed Container */}
            <div 
              className="w-full h-full flex items-center justify-center transition-all duration-150"
              style={{ filter: `brightness(${surfaceBrightness}%) contrast(${surfaceContrast}%)` }}
            >
              {/* 1. MOCK SOURCE VIEW */}
              {activeSourceType === 'mock' && (
                <img
                  src={selectedMockSample}
                  alt="Optical Dermoscopy Sample"
                  className="w-full h-full object-cover"
                />
              )}

              {/* 2. UPLOAD / WEBCAM VIEW */}
              {activeSourceType === 'upload' && (
                <>
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className={`w-full h-full object-cover ${sourceRef.current?.isWebcamActive ? 'block' : 'hidden'}`}
                  />
                  {!sourceRef.current?.isWebcamActive && capturedPreview && (
                    <img
                      src={capturedPreview}
                      alt="Uploaded lesion preview"
                      className="w-full h-full object-cover"
                    />
                  )}
                  {!sourceRef.current?.isWebcamActive && !capturedPreview && (
                    <div className="p-8 text-center text-white/80 space-y-3">
                      <Upload className="w-10 h-10 mx-auto text-[#949D6A]" />
                      <p className="text-xs">
                        Select an image file below or activate your laptop camera.
                      </p>
                    </div>
                  )}
                </>
              )}

              {/* 3. ESP32-CAM VIEW */}
              {activeSourceType === 'esp32' && (
                <div className="w-full h-full flex items-center justify-center relative bg-black">
                  {sourceStatus === 'live' ? (
                    <>
                      {espSnapshotUrl ? (
                        <img
                          key={espSnapshotUrl}
                          src={espSnapshotUrl}
                          alt="ESP32-CAM Live Feed"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="p-8 text-center text-white/80 space-y-3">
                          <RefreshCw className="w-8 h-8 mx-auto text-[#949D6A] animate-spin" />
                          <p className="text-xs">Awaiting optical frame from ESP32...</p>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="p-8 text-center text-white/80 space-y-4 max-w-sm">
                      <Wifi className="w-9 h-9 mx-auto text-[#846A6A] animate-pulse" />
                      <div className="space-y-1">
                        <div className="text-sm font-semibold text-white">
                          ESP32-CAM Link
                        </div>
                        <div className="text-xs font-mono text-[#ACBCC3]">
                          {config.deviceUrl}
                        </div>
                      </div>
                      <p className="text-xs text-[#ACBCC3]/80 leading-relaxed">
                        {statusDetails || 'Ensure laptop & ESP32 are both on Wi-Fi. Check OLED Screen 2 for the IP.'}
                      </p>
                      <div className="flex items-center justify-center gap-2 pt-2">
                        <button
                          onClick={onOpenSettings}
                          className="px-3.5 py-1.5 rounded bg-[#846A6A] hover:bg-[#574444] text-white text-xs font-medium transition-colors cursor-pointer"
                        >
                          Settings / Change IP
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (sourceRef.current) sourceRef.current.connect();
                          }}
                          className="px-3.5 py-1.5 rounded bg-[#23231A] hover:bg-black border border-white/20 text-white text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
                        >
                          <RefreshCw className="w-3 h-3" />
                          Retry Link
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSourceStatus('live');
                            if (sourceRef.current) {
                              setEspSnapshotUrl(sourceRef.current.getSnapshotUrl());
                            }
                          }}
                          className="px-3.5 py-1.5 rounded bg-[#949D6A] hover:bg-[#838C5A] text-[#23231A] text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
                          title="Bypass ping test and stream optical frames directly from IP"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Force Live Feed</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* HARDWARE FRAMING GUIDE OVERLAY */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
              {/* Circular Target Ring */}
              <div className="w-64 h-64 rounded-full border-2 border-dashed border-[#949D6A]/70 flex items-center justify-center relative">
                {/* Center Crosshairs */}
                <div className="w-6 h-0.5 bg-[#949D6A]/90"></div>
                <div className="h-6 w-0.5 bg-[#949D6A]/90 absolute"></div>

                {/* 4 Corner Framing Notches */}
                <div className="absolute top-0 w-3 h-1 bg-[#949D6A]"></div>
                <div className="absolute bottom-0 w-3 h-1 bg-[#949D6A]"></div>
                <div className="absolute left-0 h-3 w-1 bg-[#949D6A]"></div>
                <div className="absolute right-0 h-3 w-1 bg-[#949D6A]"></div>
              </div>

              {/* Status Header Badge in Viewport */}
              <div className="absolute top-4 left-4 px-2.5 py-1 rounded bg-[#23231A]/85 backdrop-blur-md border border-white/10 text-[11px] font-mono text-white flex items-center gap-2">
                <span
                  className={`w-2 h-2 rounded-full ${
                    sourceStatus === 'live'
                      ? 'bg-[#949D6A]'
                      : sourceStatus === 'connecting'
                      ? 'bg-[#846A6A] animate-pulse'
                      : 'bg-rose-500'
                  }`}
                ></span>
                <span className="uppercase">{sourceStatus}</span>
              </div>

              {/* ESP32 Live Refresh Indicator & Button */}
              {activeSourceType === 'esp32' && sourceStatus === 'live' && (
                <button
                  type="button"
                  onClick={handleRefreshEspFrame}
                  className="pointer-events-auto absolute top-4 right-4 px-2.5 py-1 rounded bg-[#23231A]/85 backdrop-blur-md border border-white/10 text-[11px] font-mono text-white hover:bg-black hover:text-[#949D6A] flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Click to force refresh optical frame"
                >
                  <RefreshCw className="w-3 h-3 text-[#949D6A]" />
                  <span>Sync {lastEspSync || '1.5s'}</span>
                </button>
              )}

              {/* Scale / Illumination tag */}
              <div className="absolute bottom-4 left-4 px-2 py-0.5 rounded bg-[#23231A]/80 text-[10px] font-mono text-[#ACBCC3]">
                OPTICAL FIELD: 12 mm · POLARIZED
              </div>

              {/* Live Surface Illumination Tag */}
              <div className="absolute bottom-4 right-4 px-2 py-0.5 rounded bg-[#23231A]/80 text-[10px] font-mono text-[#949D6A] flex items-center gap-1.5">
                <Sun className="w-3 h-3 text-[#949D6A]" />
                <span>ILLUM: {surfaceBrightness}% · CONTRAST: {surfaceContrast}%</span>
              </div>
            </div>

            {/* Analyzing Overlay */}
            {isAnalyzing && (
              <div className="absolute inset-0 bg-[#23231A]/80 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center space-y-3 z-30">
                <RefreshCw className="w-8 h-8 text-[#949D6A] animate-spin" />
                <div className="font-serif-heading font-semibold text-lg text-white">
                  Classifying Skin Lesion...
                </div>
                <p className="text-xs text-[#ACBCC3] max-w-xs">
                  Running dual-stage EfficientNet-B0 inference on lesion geometry and pigment structures.
                </p>
              </div>
            )}
          </div>

          {/* Surface Illumination & Optical Calibration Card */}
          <div className="p-4 rounded-lg bg-[#EBF0F2] border border-[#846A6A]/30 space-y-3.5 shadow-2xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sun className="w-4 h-4 text-[#846A6A]" />
                <span className="font-serif-heading font-semibold text-xs text-[#23231A]">
                  Surface Illumination &amp; Calibration
                </span>
                <span className="text-[10px] font-mono text-[#56564B] px-1.5 py-0.5 rounded bg-white/60 border border-[#846A6A]/20">
                  Live Sensor Tuning
                </span>
              </div>
              {(surfaceBrightness !== 100 || surfaceContrast !== 100) && (
                <button
                  type="button"
                  onClick={handleResetCalibration}
                  className="text-[11px] text-[#846A6A] hover:text-[#23231A] underline cursor-pointer"
                >
                  Reset to 100%
                </button>
              )}
            </div>

            {/* Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              {/* Brightness Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-[11px]">
                  <span className="font-medium text-[#56564B] flex items-center gap-1">
                    <Sun className="w-3 h-3 text-[#949D6A]" />
                    Surface Brightness
                  </span>
                  <span className="font-mono font-semibold text-[#23231A]">{surfaceBrightness}%</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="180"
                  step="5"
                  value={surfaceBrightness}
                  onChange={(e) => setSurfaceBrightness(Number(e.target.value))}
                  className="w-full accent-[#949D6A] cursor-pointer"
                />
                <div className="flex justify-between text-[9px] text-[#56564B]/70 font-mono">
                  <span>50% (Darken)</span>
                  <span>100% (Neutral)</span>
                  <span>180% (Boost)</span>
                </div>
              </div>

              {/* Contrast Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-[11px]">
                  <span className="font-medium text-[#56564B] flex items-center gap-1">
                    <Sliders className="w-3 h-3 text-[#846A6A]" />
                    Pigment Contrast
                  </span>
                  <span className="font-mono font-semibold text-[#23231A]">{surfaceContrast}%</span>
                </div>
                <input
                  type="range"
                  min="75"
                  max="150"
                  step="5"
                  value={surfaceContrast}
                  onChange={(e) => setSurfaceContrast(Number(e.target.value))}
                  className="w-full accent-[#846A6A] cursor-pointer"
                />
                <div className="flex justify-between text-[9px] text-[#56564B]/70 font-mono">
                  <span>75% (Soft)</span>
                  <span>100% (Standard)</span>
                  <span>150% (High Detail)</span>
                </div>
              </div>
            </div>

            {/* Quick Surface Presets */}
            <div className="pt-1 flex flex-wrap items-center gap-1.5 text-[11px]">
              <span className="text-[#56564B] text-[10px] font-semibold uppercase tracking-wider mr-1">Surface Presets:</span>
              <button
                type="button"
                onClick={() => handlePreset(100, 100)}
                className={`px-2 py-1 rounded text-[10px] font-medium transition-colors cursor-pointer ${
                  surfaceBrightness === 100 && surfaceContrast === 100
                    ? 'bg-[#23231A] text-white'
                    : 'bg-white border border-[#846A6A]/30 text-[#23231A] hover:bg-[#DFE7EA]'
                }`}
              >
                Normal
              </button>
              <button
                type="button"
                onClick={() => handlePreset(135, 105)}
                className={`px-2 py-1 rounded text-[10px] font-medium transition-colors cursor-pointer ${
                  surfaceBrightness === 135 && surfaceContrast === 105
                    ? 'bg-[#23231A] text-white'
                    : 'bg-white border border-[#846A6A]/30 text-[#23231A] hover:bg-[#DFE7EA]'
                }`}
              >
                Dark Skin / Shadow (+35%)
              </button>
              <button
                type="button"
                onClick={() => handlePreset(80, 110)}
                className={`px-2 py-1 rounded text-[10px] font-medium transition-colors cursor-pointer ${
                  surfaceBrightness === 80 && surfaceContrast === 110
                    ? 'bg-[#23231A] text-white'
                    : 'bg-white border border-[#846A6A]/30 text-[#23231A] hover:bg-[#DFE7EA]'
                }`}
              >
                Glare Reduction (-20%)
              </button>
              <button
                type="button"
                onClick={() => handlePreset(110, 130)}
                className={`px-2 py-1 rounded text-[10px] font-medium transition-colors cursor-pointer ${
                  surfaceBrightness === 110 && surfaceContrast === 130
                    ? 'bg-[#23231A] text-white'
                    : 'bg-white border border-[#846A6A]/30 text-[#23231A] hover:bg-[#DFE7EA]'
                }`}
              >
                Melanin Border (+30% Detail)
              </button>
            </div>
          </div>

          {/* Error Banner */}
          {analysisError && (
            <div className="p-3.5 rounded-md bg-[#F4ECEC] border border-[#846A6A] text-xs text-[#574444] flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-[#846A6A] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="font-semibold">Acquisition Warning</div>
                <p>{analysisError}</p>
              </div>
            </div>
          )}

          {/* Primary Action Controls */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              onClick={handleCaptureAndAnalyze}
              disabled={isAnalyzing}
              className="flex-1 py-3.5 px-6 rounded-md bg-[#949D6A] hover:bg-[#838C5A] disabled:opacity-50 text-[#23231A] font-bold text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
            >
              <Camera className="w-4 h-4" />
              <span>Capture &amp; Analyze Lesion</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {capturedPreview && (
              <button
                onClick={() => {
                  setCapturedPreview(null);
                  setCapturedBlob(null);
                }}
                className="py-3.5 px-4 rounded-md bg-[#DFE7EA] hover:bg-[#D5E0E5] text-[#23231A] text-xs font-semibold border border-[#846A6A]/30 transition-colors"
              >
                Retake
              </button>
            )}
          </div>
        </div>

        {/* Right: Source-Specific Controls & Presets */}
        <div className="lg:col-span-4 space-y-6">
          {/* MOCK SOURCE CONTROLS */}
          {activeSourceType === 'mock' && (
            <div className="p-5 rounded-lg bg-[#EBF0F2] border border-[#846A6A]/30 space-y-4">
              <div className="space-y-1">
                <h3 className="font-serif-heading font-semibold text-sm text-[#23231A]">
                  Validated ISIC 2019 Samples
                </h3>
                <p className="text-[11px] text-[#56564B]">
                  Select pre-validated dermoscopy samples to demonstrate model behavior to judges:
                </p>
              </div>

              <div className="space-y-2">
                {[
                  {
                    name: 'Sample 01: Suspected Melanoma',
                    file: '/samples/ISIC_0000000.jpg',
                    target: 'Melanoma',
                    badge: 'Malignant Neoplasm',
                  },
                  {
                    name: 'Sample 02: Basal Cell Carcinoma',
                    file: '/samples/ISIC_0000001.jpg',
                    target: 'BCC',
                    badge: 'Carcinoma Pattern',
                  },
                  {
                    name: 'Sample 03: Squamous Cell Carcinoma',
                    file: '/samples/ISIC_0000002.jpg',
                    target: 'SCC',
                    badge: 'Keratinocyte Neoplasm',
                  },
                ].map((sample) => (
                  <button
                    key={sample.file}
                    onClick={() => handleSelectMock(sample.file)}
                    className={`w-full text-left p-3 rounded-md border transition-all ${
                      selectedMockSample === sample.file
                        ? 'bg-[#DFE7EA] border-[#23231A] shadow-xs'
                        : 'bg-white border-[#846A6A]/20 hover:border-[#846A6A]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-semibold text-[#23231A]">
                      <span>{sample.target}</span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#ACBCC3]/60 text-[#23231A]">
                        {sample.badge}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#56564B] mt-0.5 font-mono truncate">
                      {sample.name}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* UPLOAD / WEBCAM CONTROLS */}
          {activeSourceType === 'upload' && (
            <div className="p-5 rounded-lg bg-[#EBF0F2] border border-[#846A6A]/30 space-y-4">
              <h3 className="font-serif-heading font-semibold text-sm text-[#23231A]">
                Input Methods
              </h3>

              <div className="space-y-3 text-xs">
                {/* File picker */}
                <label className="block p-3.5 rounded-md bg-white border border-dashed border-[#846A6A]/60 hover:border-[#23231A] cursor-pointer text-center space-y-1 transition-colors">
                  <Upload className="w-5 h-5 mx-auto text-[#846A6A]" />
                  <span className="font-semibold text-[#23231A] block">Choose Photo File</span>
                  <span className="text-[11px] text-[#56564B] block">JPG or PNG up to 15 MB</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>

                <div className="relative flex py-1 items-center">
                  <div className="flex-grow border-t border-[#846A6A]/20"></div>
                  <span className="flex-shrink mx-2 text-[10px] font-mono text-[#56564B] uppercase">OR</span>
                  <div className="flex-grow border-t border-[#846A6A]/20"></div>
                </div>

                {/* Webcam activator */}
                <button
                  type="button"
                  onClick={handleStartWebcam}
                  className="w-full py-2.5 px-3 rounded-md bg-[#DFE7EA] hover:bg-[#D5E0E5] text-[#23231A] font-semibold text-xs border border-[#846A6A]/30 transition-colors flex items-center justify-center gap-2"
                >
                  <Camera className="w-4 h-4 text-[#846A6A]" />
                  <span>Activate Laptop Camera</span>
                </button>
              </div>
            </div>
          )}

          {/* ESP32-CAM CONTROLS */}
          {activeSourceType === 'esp32' && (
            <div className="p-5 rounded-lg bg-[#EBF0F2] border border-[#846A6A]/30 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-serif-heading font-semibold text-sm text-[#23231A]">
                  ESP32-CAM Hardware Link
                </h3>
                <button
                  onClick={onOpenSettings}
                  title="Configure Link"
                  className="text-xs text-[#846A6A] hover:text-[#23231A]"
                >
                  <Settings className="w-4 h-4" />
                </button>
              </div>

              <div className="text-xs text-[#38382E] space-y-2 leading-relaxed">
                <div className="p-3 rounded bg-white border border-[#846A6A]/20 font-mono text-[11px] space-y-1">
                  <div>DEVICE: {config.deviceUrl}</div>
                  <div>STREAM: {config.deviceUrl}:81/stream</div>
                  <div>CAPTURE: {config.deviceUrl}/capture</div>
                </div>

                <p className="text-[11px] text-[#56564B]">
                  Round 2 Hardware Interface: Once the ESP32-CAM is powered and joined to your local Wi-Fi, the live macro video stream renders directly in the framing guide above.
                </p>

                <button
                  onClick={onOpenSettings}
                  className="w-full py-2 rounded-md bg-[#DFE7EA] text-[#23231A] font-semibold text-xs border border-[#846A6A]/30 hover:bg-[#D5E0E5] transition-colors"
                >
                  Test Connection &amp; Edit IP
                </button>
              </div>
            </div>
          )}

          {/* Guidelines Box */}
          <div className="p-5 rounded-lg bg-[#DFE7EA] border border-[#846A6A]/25 space-y-2 text-xs">
            <div className="font-semibold text-[#23231A] uppercase tracking-wider text-[10px]">
              TIPS FOR CLEAN SCREENING
            </div>
            <ul className="space-y-1.5 text-[11px] text-[#38382E] list-disc list-inside">
              <li>Ensure the entire lesion is inside the dotted ring guide.</li>
              <li>Clean the skin surface to remove oils or dust particles.</li>
              <li>Keep the device flat against the skin without tilting.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
