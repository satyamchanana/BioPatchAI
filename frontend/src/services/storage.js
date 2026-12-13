const STORAGE_KEY = 'biopatch_scan_history_v1';

export const getScans = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultScans();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : getDefaultScans();
  } catch (err) {
    console.error('Failed reading scan history:', err);
    return getDefaultScans();
  }
};

export const saveScan = (scan) => {
  try {
    const existing = getScans();
    const newRecord = {
      id: scan.id || `BP-${Date.now().toString(36).toUpperCase()}`,
      timestamp: scan.timestamp || new Date().toISOString(),
      prediction: scan.prediction,
      confidence: scan.confidence,
      probabilities: scan.probabilities,
      advisory: scan.advisory,
      imageUrl: scan.imageUrl,
      sourceType: scan.sourceType || 'manual',
      notes: scan.notes || '',
    };
    const updated = [newRecord, ...existing];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return newRecord;
  } catch (err) {
    console.error('Failed saving scan record:', err);
    return scan;
  }
};

export const deleteScan = (id) => {
  try {
    const existing = getScans();
    const updated = existing.filter((s) => s.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (err) {
    console.error('Failed deleting scan:', err);
    return [];
  }
};

export const clearScans = () => {
  localStorage.removeItem(STORAGE_KEY);
};

function getDefaultScans() {
  return [
    {
      id: 'BP-HIST-01',
      timestamp: new Date(Date.now() - 3 * 86400000).toISOString(),
      prediction: 'benign',
      confidence: 0.94,
      probabilities: { melanoma: 0.02, scc: 0.02, bcc: 0.02, benign: 0.94 },
      advisory: 'Uniform reticular pigment network with benign architectural symmetry. No malignant features observed.',
      imageUrl: '/samples/ISIC_0000000.jpg',
      sourceType: 'Preset Sample',
      notes: 'Routine arm mole check',
    },
    {
      id: 'BP-HIST-02',
      timestamp: new Date(Date.now() - 8 * 86400000).toISOString(),
      prediction: 'bcc',
      confidence: 0.82,
      probabilities: { melanoma: 0.04, scc: 0.07, bcc: 0.82, benign: 0.07 },
      advisory: 'Features consistent with basal cell carcinoma (BCC) pattern. Non-urgent clinical dermatological review advised.',
      imageUrl: '/samples/ISIC_0000001.jpg',
      sourceType: 'Preset Sample',
      notes: 'Upper shoulder lesion',
    },
  ];
}
