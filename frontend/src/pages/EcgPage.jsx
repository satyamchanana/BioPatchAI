import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Heart, Activity } from 'lucide-react';
import { DemoDataBadge, StatusBadge } from '../components/common/Badge';
import { ECG_HISTORY } from '../data/mockData';

export const EcgPage = () => {
  const [measuring, setMeasuring] = useState(false);
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [statusText, setStatusText] = useState('Idle');
  const [currentBpm, setCurrentBpm] = useState(72);
  const canvasRef = useRef(null);

  // Simulated ECG waveform generator (P-Q-R-S-T wave)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let offset = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw oscilloscope grid
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.08)';
      ctx.lineWidth = 1;
      const gridSize = 25;

      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw ECG Waveform
      const centerY = canvas.height / 2;
      ctx.strokeStyle = measuring ? '#34d399' : '#10b981'; // Vivid green
      ctx.lineWidth = 2;
      ctx.shadowColor = '#10b981';
      ctx.shadowBlur = measuring ? 8 : 4;
      ctx.beginPath();

      const wavePeriod = 140; // Pixels per cardiac cycle

      for (let x = 0; x < canvas.width; x++) {
        const cycleX = (x + offset) % wavePeriod;
        let y = centerY;

        // P wave
        if (cycleX >= 20 && cycleX < 40) {
          y -= Math.sin(((cycleX - 20) / 20) * Math.PI) * 12;
        }
        // Q dip
        else if (cycleX >= 48 && cycleX < 54) {
          y += 10;
        }
        // R peak (high spike)
        else if (cycleX >= 54 && cycleX < 64) {
          const frac = (cycleX - 54) / 10;
          y -= Math.sin(frac * Math.PI) * 75;
        }
        // S drop
        else if (cycleX >= 64 && cycleX < 72) {
          y += 18;
        }
        // T wave
        else if (cycleX >= 85 && cycleX < 115) {
          y -= Math.sin(((cycleX - 85) / 30) * Math.PI) * 22;
        }

        // Add subtle baseline noise if measuring
        if (measuring) {
          y += (Math.random() - 0.5) * 1.5;
        }

        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();

      // Sweep animation
      offset += measuring ? 2.5 : 1.2;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animationFrameId);
  }, [measuring]);

  // Measurement timer logic
  useEffect(() => {
    let timer;
    if (measuring) {
      setStatusText('Recording...');
      timer = setInterval(() => {
        setSecondsElapsed((prev) => {
          if (prev >= 60) {
            clearInterval(timer);
            setMeasuring(false);
            setStatusText('Measurement Complete');
            return 60;
          }
          // Slight realistic BPM variation
          if (prev % 5 === 0) {
            setCurrentBpm(70 + Math.floor(Math.random() * 5));
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [measuring]);

  const startMeasurement = () => {
    setSecondsElapsed(0);
    setMeasuring(true);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">ECG Monitoring</h1>
          <p className="text-sm text-slate-400 mt-0.5">Prototype ECG Measurement</p>
        </div>
        <DemoDataBadge />
      </div>

      {/* 60-Second ECG Measurement Action Card */}
      <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-950/60 text-emerald-400 border border-emerald-800/50">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                Ready
              </span>
              <span className="text-xs text-slate-400">Ready to measure</span>
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              60-Second ECG Measurement
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Records a 60-second single-lead ECG using the simulated BioPatch signal path. For demonstration only — not for medical diagnosis.
            </p>
          </div>

          <button
            onClick={startMeasurement}
            disabled={measuring}
            className="px-5 py-2.5 rounded-xl bg-[#1a56db] hover:bg-blue-600 disabled:bg-slate-800 disabled:text-slate-500 text-white text-xs font-semibold flex items-center gap-2 transition-colors shadow-lg shadow-blue-900/40 shrink-0"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{measuring ? `Recording (${secondsElapsed}s / 60s)` : 'Start 60-Second ECG'}</span>
          </button>
        </div>
      </div>

      {/* Oscilloscope Waveform Card */}
      <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-white tracking-tight">
            ECG Waveform — Lead I (simulated)
          </h2>
          <div className="flex items-center gap-3">
            {measuring && (
              <span className="text-xs font-mono text-emerald-400 font-semibold animate-pulse flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                {currentBpm} BPM
              </span>
            )}
            <span className="text-xs text-slate-400 font-mono">
              {statusText}
            </span>
          </div>
        </div>

        {/* Oscilloscope Canvas */}
        <div className="relative w-full rounded-xl overflow-hidden bg-[#07130f] border border-emerald-950/80 p-2">
          {/* Y Axis Label */}
          <div className="absolute top-4 left-4 text-[10px] text-emerald-500/80 font-mono select-none">
            Amplitude (mV) ▲
          </div>
          {/* X Axis Label */}
          <div className="absolute bottom-4 right-4 text-[10px] text-emerald-500/80 font-mono select-none">
            Time (s) ▶
          </div>

          <canvas
            ref={canvasRef}
            width={960}
            height={260}
            className="w-full h-[260px] block"
          />
        </div>
      </div>

      {/* ECG History Table */}
      <div className="bg-[#121824] border border-white/[0.07] rounded-2xl p-6">
        <h2 className="text-base font-semibold text-white tracking-tight mb-4">
          ECG History
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-white/[0.08] text-slate-400 font-medium">
                <th className="pb-3 font-semibold">Date</th>
                <th className="pb-3 font-semibold">Time</th>
                <th className="pb-3 font-semibold">Duration</th>
                <th className="pb-3 font-semibold">Heart Rate</th>
                <th className="pb-3 font-semibold">Rhythm</th>
                <th className="pb-3 font-semibold">QTc</th>
                <th className="pb-3 font-semibold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {ECG_HISTORY.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-3.5 text-white font-medium">{row.date}</td>
                  <td className="py-3.5 text-slate-300 font-mono">{row.time}</td>
                  <td className="py-3.5 text-slate-400">{row.duration}</td>
                  <td className="py-3.5 text-slate-200 font-medium">{row.hr}</td>
                  <td className="py-3.5 text-slate-300">{row.rhythm}</td>
                  <td className="py-3.5 text-slate-300 font-mono">{row.qtc}</td>
                  <td className="py-3.5 text-right">
                    <StatusBadge status={row.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pt-4 text-[11px] text-slate-500">
          Simulated ECG data for research and demonstration purposes only. This system is not intended for medical diagnosis.
        </div>
      </div>

      {/* Global Disclaimer */}
      <div className="text-center pt-6 pb-2 text-[11px] text-slate-500 leading-relaxed max-w-4xl mx-auto">
        BioPatch AI is a research and demonstration prototype for experimental wound and skin monitoring. It is not a certified medical diagnostic device. Sensor measurements, AI-assisted observations, and simulated ECG data should not be used as a substitute for professional medical evaluation or diagnosis.
      </div>
    </div>
  );
};
