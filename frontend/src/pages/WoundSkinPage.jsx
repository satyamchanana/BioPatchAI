import React, { useState } from 'react';
import { 
  SplitSquareVertical, 
  FileText, 
  X, 
  Upload, 
  CheckCircle, 
  AlertTriangle, 
  ShieldAlert, 
  Sparkles,
  Loader2
} from 'lucide-react';
import { DemoDataBadge, StatusBadge } from '../components/common/Badge';

export const WoundSkinPage = () => {
  const [activeSubTab, setActiveSubTab] = useState('chronic'); // 'chronic' or 'lesion'
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [sliderPos, setSliderPos] = useState(50); // 0 to 100%
  const [showNotes, setShowNotes] = useState(false);

  // Skin Lesion analysis state
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('/samples/ISIC_0000000.jpg');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  // Run model analysis against backend
  const handleRunAnalysis = async (fileToAnalyze) => {
    setIsAnalyzing(true);
    setErrorMsg(null);
    setAnalysisResult(null);

    try {
      const formData = new FormData();
      
      if (fileToAnalyze instanceof File) {
        formData.append('file', fileToAnalyze);
      } else {
        // Fetch sample file from public
        const resp = await fetch(previewUrl);
        const blob = await resp.blob();
        formData.append('file', blob, 'sample_lesion.jpg');
      }

      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Inference API returned HTTP ${response.status}`);
      }

      const data = await response.json();
      setAnalysisResult(data.result);
    } catch (err) {
      console.error(err);
      setErrorMsg(
        'Could not reach backend inference server at /analyze. Ensure the FastAPI server is running at http://127.0.0.1:8000.'
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Page Header & Sub-Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Wound & Skin Analysis</h1>
          <p className="text-sm text-slate-400 mt-0.5">Chronic wound and skin lesion change monitoring</p>
        </div>
        <DemoDataBadge />
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-white/[0.08] pb-3">
        <button
          onClick={() => setActiveSubTab('chronic')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeSubTab === 'chronic'
              ? 'bg-[#1a56db] text-white shadow-md shadow-blue-900/30'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          Chronic Wound Monitoring
        </button>
        <button
          onClick={() => setActiveSubTab('lesion')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 ${
            activeSubTab === 'lesion'
              ? 'bg-[#1a56db] text-white shadow-md shadow-blue-900/30'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          <span>Skin Lesion Monitoring</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" title="Connected to PyTorch Model"></span>
        </button>
      </div>

      {activeSubTab === 'chronic' ? (
        /* CHRONIC WOUND VIEW */
        <div className="space-y-6">
          {/* Top 2 Columns: Wound Image Canvas vs Measurements */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Wound Image Card */}
            <div className="lg:col-span-8 bg-[#121824] border border-white/[0.07] rounded-2xl p-6 flex flex-col justify-between">
              <h2 className="text-base font-semibold text-white tracking-tight mb-4">
                Wound Image
              </h2>

              {/* Synthetic Wound Tissue Canvas */}
              <div className="relative w-full aspect-[16/9] max-h-[380px] bg-[#663b28] rounded-xl overflow-hidden flex items-center justify-center border border-white/[0.06] select-none">
                {/* Simulated Skin Texture & Wound Lesion */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#552e1c] via-[#75442f] to-[#5c3220] opacity-95"></div>

                {/* Outer Margins Ring */}
                <div className="relative w-72 h-44 rounded-[50%] bg-[#401f14] border-4 border-[#82442c]/60 shadow-2xl shadow-red-950/80 flex items-center justify-center">
                  {/* Central Ulcer Core */}
                  <div className="w-56 h-32 rounded-[50%] bg-gradient-to-br from-[#801b1b] via-[#5c1313] to-[#3a0a0a] shadow-inner flex items-center justify-center">
                    <div className="w-36 h-20 rounded-[50%] bg-[#6a1515] opacity-80 blur-[2px]"></div>
                  </div>
                </div>

                {/* Top Left Badge */}
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 border border-white/10">
                  Synthetic wound image
                </div>

                {/* Bottom Left Scale Indicator */}
                <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-mono text-slate-300 border border-white/10">
                  Scale: ~10 mm
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 mt-4">
                <button
                  onClick={() => setIsCompareModalOpen(true)}
                  className="px-4 py-2 rounded-xl bg-[#1a56db] hover:bg-blue-600 text-white text-xs font-medium flex items-center gap-2 transition-colors shadow-md shadow-blue-900/30"
                >
                  <SplitSquareVertical className="w-4 h-4" />
                  <span>Compare Images</span>
                </button>
                <button
                  onClick={() => setShowNotes(!showNotes)}
                  className="px-4 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-xs font-medium flex items-center gap-2 transition-colors border border-white/[0.06]"
                >
                  <FileText className="w-4 h-4 text-slate-400" />
                  <span>Image Notes</span>
                </button>
              </div>

              {showNotes && (
                <div className="mt-4 p-4 rounded-xl bg-slate-900/80 border border-white/[0.06] text-xs text-slate-300 space-y-1">
                  <div className="font-semibold text-white">Clinical Image Notes — 21 Jul 2026:</div>
                  <p className="text-slate-400">
                    Ulcer margins display epithelialization along peripheral rim. Granulation bed appears healthy with minimal slough. Continued compression therapy advised.
                  </p>
                </div>
              )}
            </div>

            {/* Right: Wound Measurements Panel */}
            <div className="lg:col-span-4 bg-[#121824] border border-white/[0.07] rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <h2 className="text-base font-semibold text-white tracking-tight mb-5">
                  Wound Measurements
                </h2>

                <div className="space-y-4 text-sm">
                  <div className="flex items-center justify-between pb-3 border-b border-white/[0.05]">
                    <span className="text-slate-400">Estimated Wound Area</span>
                    <span className="text-white font-semibold font-mono">142 mm²</span>
                  </div>

                  <div className="flex items-center justify-between pb-3 border-b border-white/[0.05]">
                    <span className="text-slate-400">Maximum Diameter</span>
                    <span className="text-white font-semibold font-mono">13.4 mm</span>
                  </div>

                  <div className="flex items-center justify-between pb-3 border-b border-white/[0.05]">
                    <span className="text-slate-400">Area Change</span>
                    <span className="text-emerald-400 font-semibold">-18% over 14 Days</span>
                  </div>

                  <div className="flex items-center justify-between pb-3 border-b border-white/[0.05]">
                    <span className="text-slate-400">Healing Trend</span>
                    <span className="text-emerald-400 font-semibold">Improving</span>
                  </div>

                  <div className="flex items-center justify-between pb-3 border-b border-white/[0.05]">
                    <span className="text-slate-400">pH</span>
                    <span className="text-white font-semibold font-mono">7.7</span>
                  </div>

                  <div className="flex items-center justify-between pb-3 border-b border-white/[0.05]">
                    <span className="text-slate-400">Temperature</span>
                    <span className="text-white font-semibold font-mono">32.2 °C</span>
                  </div>

                  <div className="flex items-center justify-between pb-1">
                    <span className="text-slate-400">Moisture</span>
                    <span className="text-white font-semibold font-mono">68%</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/[0.06] text-[11px] text-slate-500 text-center">
                AI-Assisted Estimate — Research Prototype
              </div>
            </div>
          </div>

          {/* Wound Timeline (4 Cards) */}
          <div className="space-y-3">
            <h2 className="text-xs font-semibold tracking-wider uppercase text-slate-400">
              Wound Timeline
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { day: "Day 1", num: 1, area: "177 mm²", date: "01 Jul" },
                { day: "Day 7", num: 2, area: "169 mm²", date: "07 Jul" },
                { day: "Day 14", num: 3, area: "160 mm²", date: "14 Jul" },
                { day: "Day 21", num: 4, area: "152 mm²", date: "21 Jul" },
              ].map((item) => (
                <div key={item.day} className="bg-[#121824] border border-white/[0.07] rounded-2xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-blue-600/30 text-blue-400 text-xs font-bold flex items-center justify-center">
                        {item.num}
                      </span>
                      <span className="text-sm font-semibold text-white">{item.day}</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white tracking-tight">{item.area}</div>
                    <div className="text-xs text-slate-400 mt-1">{item.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Wound Area Trend Chart */}
          <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-6">
            <h2 className="text-base font-semibold text-white tracking-tight mb-6">
              Wound Area Trend
            </h2>
            {/* SVG Regression Area Curve */}
            <div className="w-full overflow-x-auto">
              <svg viewBox="0 0 900 200" className="w-full h-auto min-w-[650px]">
                {/* Horizontal Ticks */}
                {[0, 45, 90, 135, 180].map((tick) => {
                  const y = 20 + (1 - tick / 180) * 140;
                  return (
                    <g key={tick}>
                      <line x1="40" y1={y} x2="880" y2={y} stroke="rgba(255,255,255,0.07)" strokeDasharray="2 2" />
                      <text x="32" y={y + 3} textAnchor="end" fill="#64748b" fontSize="10">{tick}</text>
                    </g>
                  );
                })}
                {/* Area Curve */}
                <path
                  d="M 40 45 Q 260 55, 480 75 T 880 110"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2.5"
                />
                {/* Date axis */}
                {['01 Jul', '03 Jul', '07 Jul', '10 Jul', '14 Jul', '18 Jul', '21 Jul', '25 Jul', '30 Jul'].map((d, i) => (
                  <text key={d} x={40 + i * 105} y="185" textAnchor="middle" fill="#64748b" fontSize="9.5">
                    {d}
                  </text>
                ))}
              </svg>
            </div>
          </div>
        </div>
      ) : (
        /* SKIN LESION VIEW (LIVE MODEL INTEGRATION) */
        <div className="space-y-6">
          <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-6">
            <div className="max-w-3xl space-y-2 mb-6">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-950/60 text-blue-400 border border-blue-800/50">
                <Sparkles className="w-3.5 h-3.5" />
                <span>PyTorch EfficientNet-B0 Dual-Stage Pipeline</span>
              </div>
              <h2 className="text-xl font-bold text-white tracking-tight">
                AI Skin Lesion Screening & Cancer Classification
              </h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                Connects directly to the active FastAPI backend. Stage 1 screens for suspicious vs non-target lesion. If suspicious, Stage 2 predicts cancer type (BCC, SCC, Melanoma).
              </p>
            </div>

            {/* Image Selector & Previews */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-6 space-y-4">
                <div className="text-xs font-semibold text-slate-300">Selected Lesion Image</div>
                <div className="w-full aspect-[4/3] rounded-xl overflow-hidden bg-slate-900 border border-white/[0.08] flex items-center justify-center relative">
                  {previewUrl ? (
                    <img src={previewUrl} alt="Skin lesion preview" className="w-full h-full object-cover" />
                  ) : (
                    <div className="text-xs text-slate-500">No image selected</div>
                  )}
                </div>

                {/* Upload or Sample Selection */}
                <div className="space-y-2">
                  <div className="text-xs text-slate-400 font-medium">Or choose a preloaded sample from ISIC 2019 dataset:</div>
                  <div className="flex items-center gap-2">
                    {[
                      { name: 'Sample 1', file: '/samples/ISIC_0000000.jpg' },
                      { name: 'Sample 2', file: '/samples/ISIC_0000001.jpg' },
                      { name: 'Sample 3', file: '/samples/ISIC_0000002.jpg' },
                    ].map((s) => (
                      <button
                        key={s.name}
                        onClick={() => {
                          setPreviewUrl(s.file);
                          setSelectedFile(null);
                          setAnalysisResult(null);
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                          previewUrl === s.file
                            ? 'bg-blue-600/30 border-blue-500 text-blue-300'
                            : 'bg-slate-800/60 border-white/[0.06] text-slate-400 hover:text-white'
                        }`}
                      >
                        {s.name}
                      </button>
                    ))}
                  </div>

                  <div className="pt-2">
                    <label className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-slate-700 hover:border-slate-500 text-xs text-slate-300 cursor-pointer bg-slate-900/40 transition-colors">
                      <Upload className="w-4 h-4 text-slate-400" />
                      <span>Upload your own skin lesion image (.jpg, .png)</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setSelectedFile(file);
                            setPreviewUrl(URL.createObjectURL(file));
                            setAnalysisResult(null);
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>

                <button
                  disabled={isAnalyzing}
                  onClick={() => handleRunAnalysis(selectedFile)}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#1a56db] hover:bg-blue-600 disabled:bg-blue-900 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-blue-900/40"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Running Model Inference...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Run BioPatch AI Screening</span>
                    </>
                  )}
                </button>
              </div>

              {/* Inference Results Panel */}
              <div className="md:col-span-6 bg-slate-900/60 border border-white/[0.06] rounded-xl p-5 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                    <span>Model Inference Results</span>
                    {analysisResult && <StatusBadge status={analysisResult.screening_label} />}
                  </h3>

                  {errorMsg && (
                    <div className="p-3 rounded-lg bg-rose-950/50 border border-rose-800 text-xs text-rose-300 mb-4 flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400 mt-0.5" />
                      <div>{errorMsg}</div>
                    </div>
                  )}

                  {analysisResult ? (
                    <div className="space-y-4">
                      {/* Stage 1 Result */}
                      <div className="p-3.5 rounded-lg bg-slate-800/50 border border-white/[0.06] space-y-2">
                        <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                          Stage 1 — Primary Screening
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-white capitalize">
                            {analysisResult.screening_label}
                          </span>
                          <span className="text-xs font-mono font-bold text-cyan-400">
                            {(analysisResult.screening_probability * 100).toFixed(1)}% Suspicion Index
                          </span>
                        </div>
                        <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${
                              analysisResult.screening_result === 'suspicious'
                                ? 'bg-rose-500'
                                : 'bg-emerald-500'
                            }`}
                            style={{ width: `${analysisResult.screening_probability * 100}%` }}
                          ></div>
                        </div>
                      </div>

                      {/* Stage 2 Result (If Cancer Suspicious) */}
                      {analysisResult.cancer_probabilities && (
                        <div className="p-3.5 rounded-lg bg-slate-800/50 border border-white/[0.06] space-y-3">
                          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                            Stage 2 — Cancer Subtype Classification
                          </div>
                          <div className="text-xs font-medium text-amber-300">
                            Predominant match: <strong className="text-white">{analysisResult.cancer_type}</strong>
                          </div>

                          <div className="space-y-2">
                            {Object.entries(analysisResult.cancer_probabilities).map(([name, prob]) => (
                              <div key={name} className="space-y-1">
                                <div className="flex justify-between text-xs text-slate-300">
                                  <span>{name}</span>
                                  <span className="font-mono text-slate-400">{(prob * 100).toFixed(1)}%</span>
                                </div>
                                <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-blue-500"
                                    style={{ width: `${prob * 100}%` }}
                                  ></div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Clinical message */}
                      <p className="text-xs text-slate-400 italic">
                        "{analysisResult.message}"
                      </p>
                    </div>
                  ) : (
                    <div className="py-16 text-center text-xs text-slate-500 space-y-2">
                      <p>Click "Run BioPatch AI Screening" to evaluate the skin lesion image using the two-stage PyTorch model.</p>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-white/[0.06] text-[11px] text-slate-500">
                  Research prototype. Not a substitute for histopathological biopsy.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* COMPARISON MODAL (Matching screenshot media_1795274461059_ccce6f35.jpg) */}
      {isCompareModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#121824] border border-white/[0.1] rounded-2xl max-w-3xl w-full p-6 shadow-2xl relative space-y-6">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <h3 className="text-base font-semibold text-white tracking-tight">
                Wound Image Comparison
              </h3>
              <button
                onClick={() => setIsCompareModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Split Screen Image Container */}
            <div className="relative w-full aspect-[16/10] bg-[#663b28] rounded-xl overflow-hidden select-none border border-white/[0.06]">
              {/* Baseline Wound Layer (Full width) */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#552e1c] via-[#75442f] to-[#5c3220] flex items-center justify-center">
                <div className="w-80 h-48 rounded-[50%] bg-[#401f14] border-4 border-[#82442c]/60 shadow-2xl flex items-center justify-center">
                  <div className="w-64 h-36 rounded-[50%] bg-gradient-to-br from-[#801b1b] via-[#5c1313] to-[#3a0a0a]"></div>
                </div>
              </div>

              {/* Current Wound Layer (Clipped by slider position) */}
              <div
                className="absolute inset-y-0 left-0 overflow-hidden bg-gradient-to-tr from-[#552e1c] via-[#75442f] to-[#5c3220] flex items-center justify-center border-r-2 border-white/80"
                style={{ width: `${sliderPos}%` }}
              >
                <div className="absolute w-[800px] h-full flex items-center justify-center left-0">
                  <div className="w-64 h-40 rounded-[50%] bg-[#401f14] border-4 border-[#82442c]/60 shadow-2xl flex items-center justify-center">
                    <div className="w-52 h-28 rounded-[50%] bg-gradient-to-br from-[#7a1818] via-[#521010] to-[#320808]"></div>
                  </div>
                </div>
              </div>

              {/* Badges on image */}
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-medium text-slate-300">
                Synthetic wound image
              </div>
              <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-mono text-slate-300">
                Scale: ~10 mm
              </div>

              {/* Central Divider Handle Icon */}
              <div
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-slate-900 border-2 border-white text-white flex items-center justify-center shadow-lg pointer-events-none text-xs"
                style={{ left: `${sliderPos}%` }}
              >
                ⇄
              </div>
            </div>

            {/* Slider Range Bar */}
            <div className="space-y-1">
              <input
                type="range"
                min="5"
                max="95"
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
            </div>

            {/* Bottom Comparison Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-2">
              <div className="bg-slate-900/60 p-3.5 rounded-xl border border-white/[0.05]">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">AREA CHANGE</div>
                <div className="text-lg font-bold text-emerald-400 mt-1">-18%</div>
              </div>
              <div className="bg-slate-900/60 p-3.5 rounded-xl border border-white/[0.05]">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">DIAMETER CHANGE</div>
                <div className="text-lg font-bold text-emerald-400 mt-1">-1.6 mm</div>
              </div>
              <div className="bg-slate-900/60 p-3.5 rounded-xl border border-white/[0.05]">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">VISUAL CHANGE</div>
                <div className="text-lg font-bold text-emerald-400 mt-1">Improving</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Global Disclaimer */}
      <div className="text-center pt-6 pb-2 text-[11px] text-slate-500 leading-relaxed max-w-4xl mx-auto">
        BioPatch AI is a research and demonstration prototype for experimental wound and skin monitoring. It is not a certified medical diagnostic device. Sensor measurements, AI-assisted observations, and simulated ECG data should not be used as a substitute for professional medical evaluation or diagnosis.
      </div>
    </div>
  );
};
