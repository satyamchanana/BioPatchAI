import React, { useState, useEffect } from 'react';
import { Trash2, Eye, Camera, Clock, AlertCircle } from 'lucide-react';
import { getScans, deleteScan, clearScans } from '../services/storage';

export const HistoryPage = ({ onSelectScan, onStartScan }) => {
  const [scans, setScans] = useState([]);
  const [deletedNotification, setDeletedNotification] = useState(null);

  useEffect(() => {
    setScans(getScans());
  }, []);

  const handleDelete = (id, e) => {
    e.stopPropagation();
    if (window.confirm('Delete this scan record from your local history?')) {
      const remaining = deleteScan(id);
      setScans(remaining);
      setDeletedNotification('Scan record removed from local storage.');
      setTimeout(() => setDeletedNotification(null), 3000);
    }
  };

  const handleClearAll = () => {
    if (window.confirm('Clear all local scan history? This action cannot be undone.')) {
      clearScans();
      setScans([]);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto px-4 sm:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#846A6A]/25 pb-6">
        <div>
          <div className="text-xs font-mono font-semibold uppercase tracking-wider text-[#846A6A]">
            LOCAL DATABASE
          </div>
          <h1 className="text-3xl font-serif-heading font-bold text-[#23231A]">
            Scan History &amp; Longitudinal Tracking
          </h1>
          <p className="text-xs text-[#56564B] mt-1">
            Review past optical dermoscopy captures and classification timelines on this device.
          </p>
        </div>

        {scans.length > 0 && (
          <button
            onClick={handleClearAll}
            className="text-xs text-[#846A6A] hover:text-[#574444] font-medium underline underline-offset-2 self-start sm:self-auto"
          >
            Clear All History
          </button>
        )}
      </div>

      {deletedNotification && (
        <div className="p-3 rounded-md bg-[#EFF2E6] border border-[#949D6A] text-xs text-[#23231A] flex items-center gap-2">
          <span>{deletedNotification}</span>
        </div>
      )}

      {/* Scans List or Empty State */}
      {scans.length === 0 ? (
        <div className="p-12 rounded-lg bg-[#EBF0F2] border border-[#846A6A]/30 text-center space-y-4 max-w-md mx-auto my-8">
          <Clock className="w-10 h-10 mx-auto text-[#846A6A]" />
          <div className="space-y-1">
            <h3 className="font-serif-heading font-semibold text-lg text-[#23231A]">
              No scans recorded yet
            </h3>
            <p className="text-xs text-[#56564B] leading-relaxed">
              When you capture a lesion using the ESP32-CAM or upload a dermoscopy photo, your results will be archived here locally for monitoring over time.
            </p>
          </div>
          <button
            onClick={onStartScan}
            className="px-5 py-2.5 rounded-md bg-[#949D6A] text-[#23231A] font-semibold text-xs transition-colors hover:bg-[#838C5A] shadow-xs"
          >
            Start Your First Scan
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {scans.map((scan) => {
            const dateStr = new Date(scan.timestamp).toLocaleDateString(undefined, {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            });

            const isHighRisk = scan.prediction === 'melanoma';
            const isMediumRisk = scan.prediction === 'bcc' || scan.prediction === 'scc';

            return (
              <div
                key={scan.id}
                onClick={() => onSelectScan(scan)}
                className="p-4 sm:p-5 rounded-lg bg-[#EBF0F2] border border-[#846A6A]/30 hover:border-[#23231A] transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
              >
                {/* Left: Thumbnail & Details */}
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-md overflow-hidden bg-[#23231A] border border-[#846A6A]/40 shrink-0">
                    <img
                      src={scan.imageUrl || '/samples/ISIC_0000000.jpg'}
                      alt="Thumbnail"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-serif-heading font-bold text-base text-[#23231A] capitalize">
                        {scan.prediction === 'benign' ? 'Benign / No Concern' : scan.prediction.toUpperCase()}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold ${
                          isHighRisk
                            ? 'bg-[#846A6A] text-white'
                            : isMediumRisk
                            ? 'bg-[#846A6A]/60 text-white'
                            : 'bg-[#949D6A] text-[#23231A]'
                        }`}
                      >
                        {Math.round(scan.confidence * 100)}% Confidence
                      </span>
                    </div>

                    <div className="text-[11px] text-[#56564B] flex items-center gap-3">
                      <span>{dateStr}</span>
                      <span>·</span>
                      <span className="font-mono text-[10px]">{scan.sourceType || 'Optical Sensor'}</span>
                    </div>
                  </div>
                </div>

                {/* Right: Actions */}
                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectScan(scan);
                    }}
                    className="px-3 py-1.5 rounded-md bg-[#DFE7EA] hover:bg-[#D5E0E5] text-xs font-medium text-[#23231A] border border-[#846A6A]/30 flex items-center gap-1.5 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#56564B]" />
                    <span>View Result</span>
                  </button>

                  <button
                    onClick={(e) => handleDelete(scan.id, e)}
                    aria-label="Delete scan record"
                    title="Delete record"
                    className="p-2 rounded-md text-[#846A6A] hover:text-[#574444] hover:bg-[#DFE7EA] transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
