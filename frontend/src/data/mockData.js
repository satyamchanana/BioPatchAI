export const PATIENT_INFO = {
  name: "Rahul Sharma",
  id: "BP-2026-001",
  age: 58,
  gender: "Male",
  condition: "Chronic Wound — Demo Patient",
  monitoring: "Active",
  woundLocation: "Lower Limb",
  monitoringStart: "01 July 2026",
  monitoringDuration: "21 Days",
  biopatchId: "BP-PATCH-001",
  status: "Connected"
};

export const MEDICAL_HISTORY = [
  {
    title: "Chronic Conditions",
    content: "Type 2 Diabetes Mellitus (HbA1c: 7.2%, managed on oral antihyperglycemic agents), Essential Hypertension, Stage 2 Chronic Venous Insufficiency of bilateral lower extremities."
  },
  {
    title: "Wound History",
    content: "Venous stasis ulcer over lower left malleolus, initial surface area 177 mm² recorded at baseline on 01 July 2026. Prior sharp debridement completed. Patient currently managed with multi-layer compression therapy and continuous BioPatch sensor array."
  },
  {
    title: "Allergies & Medications",
    content: "Allergies: Penicillin (erythematous rash). Active Medications: Metformin 500mg BID, Lisinopril 10mg daily, Aspirin 81mg daily, Silver sulfadiazine 1% topical dressing."
  }
];

export const TIMELINE_MILESTONES = [
  {
    day: "Day 1",
    date: "01 Jul",
    pH: 7.9,
    temp: "33.2°C",
    moist: "72%",
    hr: "73 BPM",
    spo2: "97%",
    area: "177 mm²"
  },
  {
    day: "Day 7",
    date: "07 Jul",
    pH: 7.9,
    temp: "32.8°C",
    moist: "71%",
    hr: "74 BPM",
    spo2: "98%",
    area: "169 mm²"
  },
  {
    day: "Day 14",
    date: "14 Jul",
    pH: 7.8,
    temp: "32.6°C",
    moist: "73%",
    hr: "71 BPM",
    spo2: "98%",
    area: "160 mm²"
  },
  {
    day: "Day 21",
    date: "21 Jul",
    pH: 7.8,
    temp: "32.5°C",
    moist: "68%",
    hr: "70 BPM",
    spo2: "98%",
    area: "152 mm²"
  }
];

export const RECENT_MEASUREMENTS = [
  { parameter: "Wound pH", current: "7.7", previous: "7.9", change: "-0.2", status: "Stable", type: "stable", timestamp: "Just now" },
  { parameter: "Local Wound Temp", current: "32.2 °C", previous: "32.4 °C", change: "-0.2", status: "Stable", type: "stable", timestamp: "Just now" },
  { parameter: "Wound Moisture", current: "68%", previous: "60%", change: "+8%", status: "Monitor", type: "monitor", timestamp: "Just now" },
  { parameter: "Heart Rate", current: "72 BPM", previous: "71 BPM", change: "+1", status: "Stable", type: "stable", timestamp: "Just now" },
  { parameter: "SpO2", current: "98%", previous: "98%", change: "0", status: "Stable", type: "stable", timestamp: "Just now" },
  { parameter: "Wound Area", current: "142 mm²", previous: "173 mm²", change: "-18%", status: "Change Detected", type: "info", timestamp: "Just now" }
];

export const ECG_HISTORY = [
  { date: "20 Jul 2026", time: "09:14", duration: "60s", hr: "72 BPM", rhythm: "Normal Sinus Rhythm", qtc: "420 ms", status: "Normal" },
  { date: "18 Jul 2026", time: "18:02", duration: "60s", hr: "74 BPM", rhythm: "Normal Sinus Rhythm", qtc: "418 ms", status: "Normal" },
  { date: "15 Jul 2026", time: "08:47", duration: "60s", hr: "70 BPM", rhythm: "Normal Sinus Rhythm", qtc: "424 ms", status: "Normal" },
  { date: "12 Jul 2026", time: "20:33", duration: "60s", hr: "76 BPM", rhythm: "Normal Sinus Rhythm", qtc: "416 ms", status: "Normal" }
];

// Generate 30 daily data points (01 Jul to 30 Jul)
export const GENERATE_30_DAY_TRENDS = () => {
  const dates = [];
  for (let i = 1; i <= 30; i++) {
    const dayStr = i < 10 ? `0${i}` : `${i}`;
    const dateLabel = `${dayStr} Jul`;
    
    // Stable pH around 7.7 - 7.9 with slight smooth curve
    const ph = +(7.88 - (i * 0.005) + Math.sin(i * 0.4) * 0.06).toFixed(2);
    // Temp around 32.1 - 32.9°C
    const temp = +(33.1 - (i * 0.03) + Math.cos(i * 0.3) * 0.15).toFixed(1);
    // Moisture around 64 - 72%
    const moisture = +(68 + Math.sin(i * 0.5) * 4).toFixed(0);
    // Wound area gradual decrease from 178 to 142 mm²
    const wound = +(178 - (i * 1.2) + Math.sin(i * 0.6) * 1.5).toFixed(0);

    dates.push({
      date: dateLabel,
      ph,
      temperature: temp,
      moisture,
      wound
    });
  }
  return dates;
};

export const TREND_DATA = GENERATE_30_DAY_TRENDS();
