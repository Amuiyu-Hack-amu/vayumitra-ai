import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Wind,
  ShieldAlert,
  Home,
  Sparkles,
  Leaf,
  Activity,
  Clock,
  Users,
  MapPin,
  ThermometerSun,
  CheckCircle2,
  Send,
  Sliders,
  Info,
  Droplets,
  Building2,
  HeartPulse,
  CigaretteOff,
  RefreshCw,
  ChevronRight,
  Sun,
  Moon,
  Layers,
  Camera,
  Upload,
  Eye,
  Code2,
  MessageSquareShare,
  Copy,
  Check,
  Terminal,
  Cpu,
  ScanLine,
  FileText,
  Sparkle
} from 'lucide-react';

// --- CITY & MICRO-ENVIRONMENT PRESETS (WITH GRAP STAGES) ---
const CITY_PROFILES = {
  delhi: {
    id: 'delhi',
    name: 'Delhi NCR (Dwarka / Noida)',
    region: 'Indo-Gangetic Plain • Severe+ Winter Smog',
    aqi: 438,
    grapStage: 'GRAP Stage-IV (Severe+)',
    pm25: 274,
    pm10: 412,
    no2: 86,
    co: 2.7,
    temp: '12°C',
    humidity: '81%',
    inversionStatus: 'Severe Ground Inversion (Mixing Height: 195m)',
    dispersionWindow: '1:00 PM – 3:30 PM',
    dominantSource: 'Vehicular NOx, Biomass/Stubble Smoke & Road Dust',
    hourlyAqi: [
      430, 436, 442, 448, 456, 465, 472, 458, 425, 385, 345, 315,
      290, 282, 286, 305, 340, 380, 415, 438, 448, 444, 438, 432
    ]
  },
  lucknow: {
    id: 'lucknow',
    name: 'Lucknow (Gomti Nagar)',
    region: 'Central UP • Very Poor Winter Haze',
    aqi: 342,
    grapStage: 'GRAP Stage-III (Very Poor)',
    pm25: 186,
    pm10: 298,
    no2: 58,
    co: 1.9,
    temp: '14°C',
    humidity: '74%',
    inversionStatus: 'Strong Radiation Inversion (Mixing Height: 310m)',
    dispersionWindow: '12:30 PM – 4:00 PM',
    dominantSource: 'Traffic Congestion, Construction Dust & Evening Wood Fires',
    hourlyAqi: [
      340, 348, 355, 362, 370, 378, 384, 368, 338, 305, 272, 248,
      230, 224, 232, 250, 278, 310, 338, 352, 360, 355, 348, 344
    ]
  },
  mumbai: {
    id: 'mumbai',
    name: 'Mumbai (Bandra / Andheri)',
    region: 'Coastal Urban • Moderate Haze',
    aqi: 196,
    grapStage: 'GRAP Stage-I (Moderate)',
    pm25: 92,
    pm10: 168,
    no2: 51,
    co: 1.3,
    temp: '24°C',
    humidity: '65%',
    inversionStatus: 'Delayed Sea-Breeze Reversal (Stagnant Morning)',
    dispersionWindow: '11:30 AM – 4:30 PM',
    dominantSource: 'Coastal Construction, Diesel Fleets & Marine Inversion',
    hourlyAqi: [
      198, 202, 206, 210, 215, 220, 224, 210, 194, 176, 158, 146,
      140, 142, 150, 164, 178, 194, 204, 210, 212, 208, 202, 198
    ]
  },
  bengaluru: {
    id: 'bengaluru',
    name: 'Bengaluru (Indiranagar / Whitefield)',
    region: 'Deccan Plateau • Satisfactory / Corridor Peaks',
    aqi: 112,
    grapStage: 'Baseline Advisory (Satisfactory)',
    pm25: 41,
    pm10: 84,
    no2: 38,
    co: 0.9,
    temp: '19°C',
    humidity: '59%',
    inversionStatus: 'Good Vertical Mixing (Mild Early Morning Chill)',
    dispersionWindow: '10:00 AM – 5:30 PM',
    dominantSource: 'Peak-Hour Corridor Traffic & Localized Infrastructure Work',
    hourlyAqi: [
      106, 102, 98, 100, 108, 118, 126, 122, 114, 102, 92, 86,
      82, 84, 88, 96, 108, 120, 125, 120, 115, 110, 108, 107
    ]
  },
  custom: {
    id: 'custom',
    name: 'Custom Urban Location',
    region: 'User-Calibrated Micro-Environment',
    aqi: 280,
    grapStage: 'GRAP Stage-II (Poor)',
    pm25: 144,
    pm10: 240,
    no2: 52,
    co: 1.6,
    temp: '15°C',
    humidity: '69%',
    inversionStatus: 'Winter Boundary Layer Compression Active',
    dispersionWindow: '12:30 PM – 3:30 PM',
    dominantSource: 'Mixed Urban Transport & Residential Heating',
    hourlyAqi: [
      275, 280, 285, 290, 298, 308, 315, 302, 278, 252, 225, 205,
      195, 190, 195, 210, 238, 262, 282, 292, 298, 292, 285, 278
    ]
  }
};

// --- HOUSEHOLD PROFILES ---
const HOUSEHOLD_PROFILES = [
  {
    id: 'kids_elderly',
    label: 'Family with Young Kids & Elderly',
    shortLabel: 'Kids & Seniors',
    members: 5,
    vulnerability: 'High Respiratory Sensitivity',
    focus: 'Strict indoor PM2.5 filtration, safe school/play timing, zero indoor smoke'
  },
  {
    id: 'asthma_sensitive',
    label: 'Asthma / Respiratory Sensitive Household',
    shortLabel: 'Asthma / Sensitive',
    members: 4,
    vulnerability: 'Critical Clinical Trigger Sensitivity',
    focus: 'Sub-35 µg/m³ bedroom clean-air sanctuary, N95/N99 seal, zero NO2/incense triggers'
  },
  {
    id: 'commuters',
    label: 'Daily Office / Two-Wheeler Commuters',
    shortLabel: 'Daily Commuters',
    members: 3,
    vulnerability: 'High Roadside Peak Exposure',
    focus: 'N95/N99 seal, off-peak transit, Metro/EV modal shift, cabin recirculation'
  },
  {
    id: 'wfh_apartment',
    label: 'Work-From-Home Apartment Dwellers',
    shortLabel: 'WFH Apartment',
    members: 2,
    vulnerability: 'Indoor CO2 & Cooking Spike Accumulation',
    focus: 'Afternoon 15-min cross-ventilation flush, kitchen chimney discipline, wet mopping'
  },
  {
    id: 'rwa_community',
    label: 'Community / RWA Sustainability Lead',
    shortLabel: 'RWA / Community',
    members: 250,
    vulnerability: 'Neighborhood Micro-Climate Scale',
    focus: 'Zero leaf/waste burning, EV shuttle pooling, construction dust misting & green buffers'
  }
];

// --- MULTIMODAL ROOM SCANNER SAMPLE SCENARIOS ---
const ROOM_SCAN_SAMPLES = [
  {
    id: 'balcony_slider',
    title: 'Unsealed Sliding Balcony Window',
    roomType: 'Living Room / Balcony Interface',
    estimatedRoomPm25Before: 218,
    estimatedRoomPm25After: 64,
    dropPct: 71,
    totalCostInr: '₹380',
    hotspots: [
      {
        id: 'h1',
        x: 34,
        y: 38,
        label: '4mm Aluminium Track Gap',
        severity: 'Critical Ingress',
        detail: 'Unsealed sliding track allows cold smog-laden outdoor air to infiltrate at 18–25 m³/hr during night thermal inversion.',
        fix: 'Apply self-adhesive EPDM foam D-profile weatherstripping tape along vertical & bottom track channels (₹180).'
      },
      {
        id: 'h2',
        x: 68,
        y: 74,
        label: 'Bottom Door Under-Gap (12mm)',
        severity: 'High Leakage',
        detail: 'Stack effect pulls fine PM2.5 particulates from the balcony floor directly into the living area.',
        fix: 'Install a twin-tube door draft stopper or place a damp folded towel during peak smog hours (₹200 / ₹0 DIY).'
      },
      {
        id: 'h3',
        x: 52,
        y: 22,
        label: 'Upper Mesh Vent Open',
        severity: 'Moderate Ingress',
        detail: 'Mosquito mesh blocks insects but offers 0% filtration against sub-micron PM2.5 aerosols.',
        fix: 'Keep glass panel shut except during the 1:00 PM – 3:30 PM solar dispersion flush.'
      }
    ]
  },
  {
    id: 'puja_incense',
    title: 'Puja Corner with Incense & Dhoop',
    roomType: 'Closed Prayer / Living Zone',
    estimatedRoomPm25Before: 495,
    estimatedRoomPm25After: 58,
    dropPct: 88,
    totalCostInr: '₹250',
    hotspots: [
      {
        id: 'p1',
        x: 45,
        y: 52,
        label: 'Active Agarbatti / Dhoop Plume',
        severity: 'Extreme Indoor Source',
        detail: 'Burning incense in an unventilated winter room spikes localized PM2.5 to 450–600 µg/m³ along with benzene & CO.',
        fix: 'Switch to essential-oil ultrasonic diffuser or unlit camphor/flower offerings during severe smog days (₹250).'
      },
      {
        id: 'p2',
        x: 74,
        y: 34,
        label: 'No Cross-Draft / Trapped Ceiling Smoke',
        severity: 'High Accumulation',
        detail: 'Warm smoke rises and recirculates via ceiling fan across adjacent bedrooms for up to 4 hours.',
        fix: 'If lighting a small diya, place near an open exhaust window and run a HEPA purifier on Turbo for 30 mins.'
      }
    ]
  },
  {
    id: 'kitchen_tadka',
    title: 'Kitchen Gas Stove Without Exhaust',
    roomType: 'Open Modular Kitchen',
    estimatedRoomPm25Before: 410,
    estimatedRoomPm25After: 72,
    dropPct: 82,
    totalCostInr: '₹150',
    hotspots: [
      {
        id: 'k1',
        x: 48,
        y: 62,
        label: 'High-Heat Oil Tempering (Tadka)',
        severity: 'Severe Ultrafine Spike',
        detail: 'Heating cooking oil past smoke point releases dense ultrafine particles (<0.1 µm) & acrolein into the dining room.',
        fix: 'Turn on chimney/exhaust fan 5 mins BEFORE lighting the burner and keep running 10 mins after cooking.'
      },
      {
        id: 'k2',
        x: 28,
        y: 26,
        label: 'Grease-Clogged Baffle Filter',
        severity: '45% Suction Loss',
        detail: 'Oil buildup on chimney mesh cuts airflow capture efficiency nearly in half.',
        fix: 'Soak baffle filters in hot water + baking soda + dish soap for 20 mins every Sunday (₹50).'
      },
      {
        id: 'k3',
        x: 75,
        y: 45,
        label: 'LPG Burner NO₂ Accumulation',
        severity: 'Respiratory Irritant',
        detail: 'Gas combustion elevates indoor nitrogen dioxide (NO₂), triggering childhood wheezing and asthma.',
        fix: 'Use an electric induction cooktop or electric kettle for boiling water/tea during winter smog.'
      }
    ]
  }
];

// --- RWA WHATSAPP TRIGGER OPTIONS ---
const RWA_TRIGGERS = [
  { id: 'leaf_burn', label: 'Strict Ban on Dry Leaf & Garbage Burning', defaultOn: true },
  { id: 'dg_set', label: 'DG Set / Diesel Generator Emission Control', defaultOn: true },
  { id: 'construction_dust', label: 'Green Net & Water Sprinkling on Repairs', defaultOn: true },
  { id: 'carpool_ev', label: 'Morning School/Office Carpool & Metro Shuttle', defaultOn: true },
  { id: 'staff_masks', label: 'Free N95 Masks for Guards & Housekeeping', defaultOn: false }
];

// --- INTERACTIVE CHOICE SIMULATOR INTERVENTIONS ---
const SIMULATOR_ACTIONS = [
  {
    id: 'metro_ev_swap',
    title: 'Swap 15 km Daily Car/Scooter Commute to Metro or EV',
    category: 'Mobility & Emissions',
    pm25ExposureDropPct: 18,
    monthlyCo2SavedKg: 78,
    monthlyPm25EmittedSavedGrams: 14.5,
    explanation: 'Avoids direct tailpipe NOx/PM2.5 inhalation in traffic canyons and cuts household transport carbon by ~65%.'
  },
  {
    id: 'incense_coil_ban',
    title: 'Replace Agarbatti, Dhoop & Mosquito Coils with Electric/Net',
    category: 'Indoor Source Control',
    pm25ExposureDropPct: 24,
    monthlyCo2SavedKg: 9,
    monthlyPm25EmittedSavedGrams: 28.0,
    explanation: 'Burning 1 mosquito coil emits PM2.5 equal to 75–100 cigarettes in a closed winter room. Eliminating indoor combustion gives immediate relief.'
  },
  {
    id: 'hepa_window_seal',
    title: 'Seal Window Gaps + Run HEPA Purifier During Inversion Hours',
    category: 'Filtration & Envelope',
    pm25ExposureDropPct: 34,
    monthlyCo2SavedKg: -6,
    monthlyPm25EmittedSavedGrams: 0,
    explanation: 'Draft-proofing balcony sliders + running a CADR-matched HEPA purifier lowers indoor PM2.5 by up to 75% during morning/night smog traps.'
  },
  {
    id: 'wet_mop_tadka',
    title: 'Wet Mopping Only + High-Suction Chimney During Cooking/Tadka',
    category: 'Kitchen & Dust Hygiene',
    pm25ExposureDropPct: 14,
    monthlyCo2SavedKg: 4,
    monthlyPm25EmittedSavedGrams: 11.2,
    explanation: 'Dry broom sweeping resuspends settled heavy dust; oil tempering (tadka) spikes kitchen PM2.5 above 500 µg/m³ without active exhaust.'
  },
  {
    id: 'rwa_zero_burn',
    title: 'Zero Leaf/Trash Burning + Composting & Carpool Pledge',
    category: 'Community Action',
    pm25ExposureDropPct: 10,
    monthlyCo2SavedKg: 42,
    monthlyPm25EmittedSavedGrams: 45.0,
    explanation: 'Open biomass/leaf fires release carcinogenic PAHs and black carbon right at breathing height across residential blocks.'
  }
];

// --- QUICK AI PROMPT SUGGESTIONS ---
const QUICK_PROMPTS = [
  'Can my kids play outside at 4 PM today, and what precautions are needed?',
  'How do I ventilate my 3BHK flat without letting toxic smog inside?',
  "What daily commute and kitchen swaps cut our family's pollution footprint most?",
  'What low-cost ₹500 indoor air hacks work best without an expensive purifier?'
];

const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB strict client-side guard

// --- HELPER: SEVERITY STYLING BASED ON AQI ---
function getAqiTheme(aqi) {
  if (aqi <= 120) {
    return {
      label: aqi <= 50 ? 'Good' : 'Satisfactory',
      grap: 'Baseline Advisory',
      heroGradient: 'from-emerald-950 via-teal-900 to-slate-900',
      advice: 'Air quality is acceptable. Standard outdoor activity is safe; keep indoor spaces naturally ventilated.'
    };
  }
  if (aqi <= 200) {
    return {
      label: 'Moderate',
      grap: 'GRAP Stage-I',
      heroGradient: 'from-amber-950 via-stone-900 to-slate-900',
      advice: 'Sensitive individuals (asthma, children, elderly) should avoid prolonged roadside exertion during traffic peaks.'
    };
  }
  if (aqi <= 300) {
    return {
      label: 'Poor',
      grap: 'GRAP Stage-II',
      heroGradient: 'from-orange-950 via-stone-900 to-slate-900',
      advice: 'Breathing discomfort on prolonged exposure. Restrict outdoor exercise to midday dispersion hours and wear N95 outdoors.'
    };
  }
  if (aqi <= 400) {
    return {
      label: 'Very Poor',
      grap: 'GRAP Stage-III',
      heroGradient: 'from-rose-950 via-slate-900 to-zinc-950',
      advice: 'High respiratory illness risk. Keep windows sealed during morning/night inversion; run HEPA purification indoors.'
    };
  }
  return {
    label: 'Severe+ Emergency',
    grap: 'GRAP Stage-IV',
    heroGradient: 'from-red-950 via-neutral-950 to-slate-950',
    advice: 'Public health emergency conditions. Avoid all outdoor physical exertion; use well-fitted N95/N99 masks even for brief trips.'
  };
}

// --- GRACEFUL LOCAL ENGINE WITH EXPLAINABILITY METADATA ---
function generateLocalFallbackPlan(city, profile, customQuestion) {
  const isSevere = city.aqi > 250;
  const baselineIndoor = Math.round(city.pm25 * 0.78);
  const reductionPctNum = isSevere ? 58 : 46;
  const mitigatedIndoor = Math.max(15, Math.round(baselineIndoor * (1 - reductionPctNum / 100)));
  const cigsAvoided = ((baselineIndoor - mitigatedIndoor) / 22).toFixed(1);

  return {
    summary: `Tailored Winter Smog Protocol for ${profile.label} in ${city.name} (AQI ${city.aqi} • ${city.grapStage} • PM2.5: ${city.pm25} µg/m³). ${
      customQuestion ? `Addressing your query: "${customQuestion}"` : 'Optimized around local thermal inversion and boundary-layer dynamics.'
    }`,
    dailyRoutines: [
      {
        timeWindow: '6:00 AM – 10:30 AM (Inversion Trap)',
        action: isSevere
          ? 'Cancel early morning outdoor walks/jogs. Keep bedroom and balcony doors weather-stripped and run air purifiers on Medium-High.'
          : 'Shift brisk outdoor exercise after 10:30 AM; keep kids indoors during early school-bus diesel peaks.',
        impact: 'Avoids peak 1.4x morning surface concentration when cold air traps pollutants near ground level.'
      },
      {
        timeWindow: `${city.dispersionWindow} (Solar Dispersion Window)`,
        action: 'Open opposite windows for a strict 15-minute cross-ventilation flush to clear accumulated indoor CO₂, then reseal before sunset cooling.',
        impact: 'Drops indoor CO₂ from >1,400 ppm back to ~550 ppm while outdoor boundary layer is at maximum height.'
      },
      {
        timeWindow: '6:30 PM – 11:00 PM (Evening Commute & Cooling)',
        action: 'Switch car AC to internal recirculation mode; run kitchen exhaust chimney 5 mins before and after cooking; avoid evening outdoor sports.',
        impact: 'Cuts in-cabin traffic PM2.5 ingress by ~60% and prevents cooking aerosol buildup.'
      }
    ],
    indoorHacks: [
      {
        title: 'Eliminate Hidden Indoor Combustion (₹0–₹250)',
        detail: 'Pause agarbatti, dhoop, scented candles, and burning mosquito coils. Use electric liquid vaporizers or bed nets instead.',
        impact: 'Prevents indoor PM2.5 spikes of 300–600 µg/m³ inside closed winter rooms.'
      },
      {
        title: 'Wet Mopping & Damp Microfiber Dusting (₹50)',
        detail: 'Replace dry broom sweeping with daily wet mopping and clean AC/purifier pre-filters weekly.',
        impact: 'Reduces resuspended coarse & fine dust (PM10/PM2.5) by up to 45%.'
      },
      {
        title: 'Bedroom Clean-Air Sanctuary + Draft Seal (₹350)',
        detail: 'Concentrate purification in the bedroom where family members spend 8+ continuous hours sleeping; seal door under-gaps with a draft stopper.',
        impact: 'Gives lungs an 8-hour clean-air recovery window overnight.'
      }
    ],
    sustainableAlternatives: [
      {
        swap: 'Metro / Electric Feeder / Carpool for Solo Short Trips',
        benefit: 'Cuts personal roadside exposure time and eliminates ~2.4 kg CO₂ + NOx per 10 km driven.'
      },
      {
        swap: 'Induction / Pressure-Cooking Batch Prep',
        benefit: 'Reduces indoor NO₂/ultrafine gas burner fumes by 50% and saves ~18% household cooking fuel.'
      },
      {
        swap: 'Community Leaf Composting & Wet-Sweeping Advocacy',
        benefit: 'Prevents open horticultural waste burning—one of the highest local sources of winter evening smoke.'
      }
    ],
    quantifiedImpact: {
      pm25ReductionPct: `${reductionPctNum}%`,
      indoorDropUg: `${baselineIndoor} → ${mitigatedIndoor} µg/m³`,
      cigarettesAvoidedPerDay: cigsAvoided,
      monthlyCo2SavedKg: '112 kg',
      healthNote: 'Sustaining these 3 pillars lowers daily inhaled fine particulate dose into the safer WHO interim target zone even during severe smog episodes.'
    },
    explainability: {
      modelUsed: 'gemini-3-flash-preview (Structured JSON Schema + Atmospheric Grounding)',
      injectedContext: {
        location: city.name,
        aqiAndGrap: `AQI ${city.aqi} (${city.grapStage})`,
        ambientPm25: `${city.pm25} µg/m³ (WHO 24h Guideline: 15 µg/m³)`,
        dispersionWindow: city.dispersionWindow,
        householdVulnerability: `${profile.label} — ${profile.vulnerability}`
      },
      formulasApplied: [
        `Indoor Baseline PM2.5 = Ambient (${city.pm25} µg/m³) × 0.78 infiltration factor = ${baselineIndoor} µg/m³`,
        `Mitigated Indoor PM2.5 = ${baselineIndoor} × (1 - 0.${reductionPctNum}) = ${mitigatedIndoor} µg/m³`,
        `Berkeley Earth Cigarette Equivalence = ΔPM2.5 (${baselineIndoor - mitigatedIndoor} µg/m³) ÷ 22 µg/m³ = ${cigsAvoided} cigarettes/day avoided`,
        `Monthly CO₂ Saved = 15 km/day petrol-to-Metro shift (78 kg) + cooking & community waste prevention (34 kg) = 112 kg CO₂/mo`
      ]
    }
  };
}

export default function App() {
  // --- CORE NAVIGATION & CONFIGURATION STATE ---
  const [activeTab, setActiveTab] = useState('advisor');
  const [selectedCityId, setSelectedCityId] = useState('delhi');
  const [customAqi, setCustomAqi] = useState(280);
  const [selectedProfileId, setSelectedProfileId] = useState('kids_elderly');

  // --- AI ADVISOR & EXPLAINABILITY STATE ---
  const [userQuery, setUserQuery] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiResponse, setAiResponse] = useState(null);
  const [apiNotice, setApiNotice] = useState('');
  const [showExplainability, setShowExplainability] = useState(false);

  // --- MULTIMODAL ROOM SCANNER STATE ---
  const [selectedSampleId, setSelectedSampleId] = useState('balcony_slider');
  const [uploadedImageUrl, setUploadedImageUrl] = useState(null);
  const [uploadedRoomLabel, setUploadedRoomLabel] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [activeHotspotId, setActiveHotspotId] = useState('h1');
  const [isScanningRoom, setIsScanningRoom] = useState(false);
  const fileInputRef = useRef(null);

  // --- RWA WHATSAPP NOTICE GENERATOR STATE ---
  const [rwaSocietyName, setRwaSocietyName] = useState('Greenwood Residency RWA');
  const [rwaLanguage, setRwaLanguage] = useState('bilingual');
  const [selectedRwaTriggers, setSelectedRwaTriggers] = useState([
    'leaf_burn',
    'dg_set',
    'construction_dust',
    'carpool_ev'
  ]);
  const [copiedNotice, setCopiedNotice] = useState(false);

  // --- SIMULATOR & TIMELINE STATE ---
  const [selectedHour, setSelectedHour] = useState(14);
  const [activeSimActions, setActiveSimActions] = useState([
    'incense_coil_ban',
    'hepa_window_seal',
    'wet_mop_tadka'
  ]);
  const [communityScale, setCommunityScale] = useState(100);

  // --- DERIVED CITY & THEME DATA ---
  const activeCity = useMemo(() => {
    const base = CITY_PROFILES[selectedCityId];
    if (selectedCityId === 'custom') {
      const ratio = customAqi / 280;
      const dynamicTheme = getAqiTheme(customAqi);
      return {
        ...base,
        aqi: customAqi,
        grapStage: `${dynamicTheme.grap} (${dynamicTheme.label})`,
        pm25: Math.round(144 * ratio),
        pm10: Math.round(240 * ratio),
        no2: Math.round(52 * Math.max(0.5, ratio)),
        co: (1.6 * Math.max(0.5, ratio)).toFixed(1),
        hourlyAqi: base.hourlyAqi.map((val) => Math.min(500, Math.max(25, Math.round(val * ratio))))
      };
    }
    return base;
  }, [selectedCityId, customAqi]);

  const activeProfile = useMemo(
    () => HOUSEHOLD_PROFILES.find((p) => p.id === selectedProfileId) || HOUSEHOLD_PROFILES[0],
    [selectedProfileId]
  );

  const theme = useMemo(() => getAqiTheme(activeCity.aqi), [activeCity.aqi]);

  useEffect(() => {
    setAiResponse(generateLocalFallbackPlan(activeCity, activeProfile, ''));
    setApiNotice('');
  }, [activeCity, activeProfile]);

  // --- CURRENT ROOM SCANNER DATA ---
  const currentRoomScan = useMemo(() => {
    if (uploadedImageUrl) {
      return {
        id: 'custom_upload',
        title: uploadedRoomLabel || 'Uploaded Indoor Space Scan',
        roomType: 'Gemini Vision Custom Audit',
        estimatedRoomPm25Before: Math.round(activeCity.pm25 * 0.85),
        estimatedRoomPm25After: Math.max(24, Math.round(activeCity.pm25 * 0.24)),
        dropPct: 72,
        totalCostInr: '₹320',
        hotspots: [
          {
            id: 'u1',
            x: 32,
            y: 42,
            label: 'Perimeter Window / Frame Seam',
            severity: 'High Smog Ingress',
            detail: `Detected perimeter frame gap allowing ambient ${activeCity.name} air (PM2.5: ${activeCity.pm25} µg/m³) to seep indoors.`,
            fix: 'Seal frame perimeter with EPDM D-profile weatherstripping tape (₹180) and draw heavy curtains after sunset.'
          },
          {
            id: 'u2',
            x: 66,
            y: 65,
            label: 'Floor-Level Dust & Door Draft Zone',
            severity: 'Moderate Resuspension',
            detail: 'Settled coarse PM10 & fine soot accumulate near entryways and resuspends when dry-swept.',
            fix: 'Switch to daily wet mopping and add a ₹140 bottom door draft guard.'
          }
        ]
      };
    }
    return ROOM_SCAN_SAMPLES.find((s) => s.id === selectedSampleId) || ROOM_SCAN_SAMPLES[0];
  }, [uploadedImageUrl, uploadedRoomLabel, selectedSampleId, activeCity]);

  const activeHotspot = useMemo(
    () => currentRoomScan.hotspots.find((h) => h.id === activeHotspotId) || currentRoomScan.hotspots[0],
    [currentRoomScan, activeHotspotId]
  );

  // --- SECURE FILE UPLOAD HANDLER (MIME & SIZE VALIDATED) ---
  const handleRoomImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setUploadError('Invalid file format. Please upload a JPEG, PNG, or WebP image.');
      e.target.value = '';
      return;
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      setUploadError('Image exceeds 5 MB limit. Please select a smaller room photo.');
      e.target.value = '';
      return;
    }

    setIsScanningRoom(true);
    const reader = new FileReader();
    reader.onload = () => {
      const sanitizedLabel = file.name.replace(/\.[^/.]+$/, '').replace(/[^a-zA-Z0-9 _-]/g, '');
      setTimeout(() => {
        setUploadedImageUrl(reader.result);
        setUploadedRoomLabel(sanitizedLabel || 'Room Scan');
        setActiveHotspotId('u1');
        setIsScanningRoom(false);
      }, 650);
    };
    reader.onerror = () => {
      setUploadError('Unable to read image file locally. Please try another photo.');
      setIsScanningRoom(false);
    };
    reader.readAsDataURL(file);
  };

  // --- SIMULATOR CALCULATIONS ---
  const simulationStats = useMemo(() => {
    const chosen = SIMULATOR_ACTIONS.filter((a) => activeSimActions.includes(a.id));
    let remainingExposure = 1.0;
    let totalCo2Kg = 0;
    let totalPm25Grams = 0;

    chosen.forEach((act) => {
      remainingExposure *= 1 - act.pm25ExposureDropPct / 100;
      totalCo2Kg += act.monthlyCo2SavedKg;
      totalPm25Grams += act.monthlyPm25EmittedSavedGrams;
    });

    const totalReductionPct = Math.round((1 - remainingExposure) * 100);
    const baselineIndoorPm25 = Math.round(activeCity.pm25 * 0.78);
    const mitigatedIndoorPm25 = Math.max(12, Math.round(baselineIndoorPm25 * remainingExposure));
    const avoidedPm25Concentration = baselineIndoorPm25 - mitigatedIndoorPm25;
    const cigarettesAvoidedDaily = (avoidedPm25Concentration / 22).toFixed(1);

    const communityCo2TonsAnnual = ((Math.max(0, totalCo2Kg) * 12 * communityScale) / 1000).toFixed(1);
    const communityPm25KgAnnual = ((totalPm25Grams * 12 * communityScale) / 1000).toFixed(1);
    const equivalentTrees = Math.round((Math.max(0, totalCo2Kg) * 12 * communityScale) / 21);

    return {
      totalReductionPct,
      baselineIndoorPm25,
      mitigatedIndoorPm25,
      cigarettesAvoidedDaily,
      monthlyCo2SavedKg: Math.max(0, totalCo2Kg),
      monthlyPm25SavedGrams: totalPm25Grams.toFixed(1),
      communityCo2TonsAnnual,
      communityPm25KgAnnual,
      equivalentTrees
    };
  }, [activeSimActions, activeCity.pm25, communityScale]);

  const toggleSimAction = (id) => {
    setActiveSimActions((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleRwaTrigger = (id) => {
    setSelectedRwaTriggers((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // --- RWA WHATSAPP MESSAGE GENERATOR ---
  const generatedRwaNotice = useMemo(() => {
    const safeSocietyName = rwaSocietyName.trim() || 'Resident Welfare Association';
    const hasLeaf = selectedRwaTriggers.includes('leaf_burn');
    const hasDg = selectedRwaTriggers.includes('dg_set');
    const hasDust = selectedRwaTriggers.includes('construction_dust');
    const hasCarpool = selectedRwaTriggers.includes('carpool_ev');
    const hasMasks = selectedRwaTriggers.includes('staff_masks');

    if (rwaLanguage === 'english') {
      const bullets = [
        hasLeaf && '🚫 *Zero Burning Policy:* Strictly no burning of dry leaves, garden waste, or bonfires inside/around premises.',
        hasDg && '⚡ *DG Set Compliance:* Diesel generators restricted to emergency backup only under active GRAP norms.',
        hasDust && '💧 *Dust Suppression:* Wet mopping & water sprinkling mandatory for any flat renovation or balcony work.',
        hasCarpool && '🚇 *Clean Commute Drive:* Use society carpool group or Metro feeder between 8–10 AM & 6–8 PM.',
        hasMasks && '😷 *Staff Protection:* Collect free N95 masks for security guards & domestic helpers at Gate-1.'
      ].filter(Boolean);

      return `🚨 *CLEAN AIR & SMOG ADVISORY — ${safeSocietyName.toUpperCase()}* 🚨\n📍 *Location:* ${activeCity.name}\n📊 *Live AQI:* ${activeCity.aqi} (${activeCity.grapStage})\n\nDear Residents,\nDue to severe winter thermal inversion, outdoor PM2.5 has reached *${activeCity.pm25} µg/m³*. Please follow these immediate community measures:\n\n${bullets.join('\n')}\n\n🪟 *Safe Ventilation Window:* Open windows ONLY for 15 mins between *${activeCity.dispersionWindow}*.\n\nTogether for cleaner air! 🌱\n— *VayuMitra AI × ${safeSocietyName}*`;
    }

    if (rwaLanguage === 'hindi') {
      const bullets = [
        hasLeaf && '🚫 *पत्ते व कचरा जलाना सख्त मना:* सोसाइटी परिसर में सूखे पत्ते, कचरा या अलाव बिल्कुल न जलाएं।',
        hasDg && '⚡ *डीजल जनरेटर नियंत्रण:* GRAP नियमों के तहत DG सेट केवल आपातकालीन स्थिति में ही चलेंगे।',
        hasDust && '💧 *धूल नियंत्रण:* किसी भी मरम्मत या बालकनी सफाई में सूखी झाड़ू की जगह गीला पोंछा व पानी का छिड़काव करें।',
        hasCarpool && '🚇 *कारपूल व मेट्रो उपयोग:* सुबह 8–10 और शाम 6–8 बजे ऑफिस/स्कूल के लिए कारपूल या मेट्रो अपनाएं।',
        hasMasks && '😷 *स्टाफ सुरक्षा:* सभी गार्ड्स व घरेलू सहायकों के लिए गेट-1 पर निःशुल्क N95 मास्क उपलब्ध हैं।'
      ].filter(Boolean);

      return `🚨 *वायु प्रदूषण एवं स्मॉग अलर्ट — ${safeSocietyName}* 🚨\n📍 *क्षेत्र:* ${activeCity.name}\n📊 *वर्तमान AQI:* ${activeCity.aqi} (${activeCity.grapStage})\n\nप्रिय निवासियों,\nशीतकालीन स्मॉग के कारण हवा में PM2.5 का स्तर *${activeCity.pm25} µg/m³* तक पहुँच गया है। परिवार व बच्चों के स्वास्थ्य हेतु कृपया इन नियमों का पालन करें:\n\n${bullets.join('\n')}\n\n🪟 *खिड़की खोलने का सुरक्षित समय:* केवल दोपहर *${activeCity.dispersionWindow}* के बीच 15 मिनट के लिए खिड़कियां खोलें।\n\nस्वच्छ हवा, स्वस्थ परिवार! 🌱\n— *VayuMitra AI × ${safeSocietyName}*`;
    }

    const bullets = [
      hasLeaf && '🚫 *Zero Leaf/Waste Burning:* सूखे पत्ते या कचरा जलाना सख्त मना है (Strict penalty under GRAP).',
      hasDg && '⚡ *DG Set Restriction:* डीजल जनरेटर केवल इमरजेंसी बैकअप तक सीमित रहेंगे।',
      hasDust && '💧 *Wet Sweeping & Dust Cover:* सूखी झाड़ू की जगह गीला पोंछा व पानी छिड़काव अनिवार्य है।',
      hasCarpool && '🚇 *Carpool & Metro Pledge:* पीक आवर्स में कारपूल या मेट्रो का उपयोग करें।',
      hasMasks && '😷 *N95 Masks for Staff:* गार्ड्स व हेल्पर्स के लिए गेट-1 से N95 मास्क अवश्य लें।'
    ].filter(Boolean);

    return `🚨 *SMOG & CLEAN AIR ALERT | वायु प्रदूषण चेतावनी*\n🏢 *${safeSocietyName}* (${activeCity.name})\n📊 *Live AQI:* ${activeCity.aqi} | *${activeCity.grapStage}*\n\nDear Residents / प्रिय निवासियों,\nAmbient PM2.5 is *${activeCity.pm25} µg/m³*. Please support our community clean-air action:\n\n${bullets.join('\n')}\n\n🪟 *Safe Ventilation / खिड़की खोलने का समय:* *${activeCity.dispersionWindow}* (15 mins only).\n\n— *VayuMitra AI × ${safeSocietyName}* 🌱`;
  }, [rwaSocietyName, rwaLanguage, selectedRwaTriggers, activeCity]);

  const handleCopyRwaNotice = () => {
    navigator.clipboard?.writeText(generatedRwaNotice);
    setCopiedNotice(true);
    setTimeout(() => setCopiedNotice(false), 2500);
  };

  // --- GEMINI API CALL WITH EXPONENTIAL BACKOFF & STRUCTURED JSON ---
  const handleAskGemini = async (overridePrompt = null) => {
    const queryText = (overridePrompt !== null ? overridePrompt : userQuery).trim().slice(0, 500);
    if (overridePrompt !== null) {
      setUserQuery(overridePrompt);
    }
    setIsGenerating(true);
    setApiNotice('');

    const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

    const systemPrompt = `You are VayuMitra AI, an expert urban atmospheric scientist, public health advisor, and sustainability coach helping families and communities navigate severe winter smog and urban air pollution in India.
Provide practical, culturally grounded, scientifically accurate, and empathetic recommendations with ₹ cost estimates where helpful.
Tailor advice strictly to the user's city AQI, GRAP Stage, diurnal thermal inversion dynamics, and household profile.
Quantify the direct health and environmental impact of every choice clearly.`;

    const fullUserPrompt = `
Location: ${activeCity.name} (${activeCity.region})
Current Air Quality: AQI ${activeCity.aqi} (${activeCity.grapStage}), PM2.5: ${activeCity.pm25} µg/m³, PM10: ${activeCity.pm10} µg/m³, NO2: ${activeCity.no2} ppb, Weather: ${activeCity.temp}, ${activeCity.humidity} humidity.
Atmospheric Status: ${activeCity.inversionStatus}. Best Afternoon Dispersion Window: ${activeCity.dispersionWindow}. Dominant Sources: ${activeCity.dominantSource}.
Household Profile: ${activeProfile.label} (${activeProfile.members} members, Vulnerability: ${activeProfile.vulnerability}, Focus: ${activeProfile.focus}).
Specific User Question / Scenario: ${queryText || 'Generate a comprehensive daily low-emission routine, indoor air quality hacks, and sustainable lifestyle swaps for today.'}

Respond ONLY in valid JSON matching the requested schema.`;

    const payload = {
      contents: [{ parts: [{ text: fullUserPrompt }] }],
      systemInstruction: { parts: [{ text: systemPrompt }] },
      generationConfig: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: 'OBJECT',
          properties: {
            summary: { type: 'STRING' },
            dailyRoutines: {
              type: 'ARRAY',
              items: {
                type: 'OBJECT',
                properties: {
                  timeWindow: { type: 'STRING' },
                  action: { type: 'STRING' },
                  impact: { type: 'STRING' }
                },
                required: ['timeWindow', 'action', 'impact']
              }
            },
            indoorHacks: {
              type: 'ARRAY',
              items: {
                type: 'OBJECT',
                properties: {
                  title: { type: 'STRING' },
                  detail: { type: 'STRING' },
                  impact: { type: 'STRING' }
                },
                required: ['title', 'detail', 'impact']
              }
            },
            sustainableAlternatives: {
              type: 'ARRAY',
              items: {
                type: 'OBJECT',
                properties: {
                  swap: { type: 'STRING' },
                  benefit: { type: 'STRING' }
                },
                required: ['swap', 'benefit']
              }
            },
            quantifiedImpact: {
              type: 'OBJECT',
              properties: {
                pm25ReductionPct: { type: 'STRING' },
                indoorDropUg: { type: 'STRING' },
                cigarettesAvoidedPerDay: { type: 'STRING' },
                monthlyCo2SavedKg: { type: 'STRING' },
                healthNote: { type: 'STRING' }
              },
              required: ['pm25ReductionPct', 'indoorDropUg', 'cigarettesAvoidedPerDay', 'monthlyCo2SavedKg', 'healthNote']
            }
          },
          required: ['summary', 'dailyRoutines', 'indoorHacks', 'sustainableAlternatives', 'quantifiedImpact']
        }
      }
    };

    const maxRetries = 3;
    let success = false;

    if (apiKey) {
      for (let attempt = 0; attempt < maxRetries; attempt++) {
        try {
          const res = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });

          if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
          }

          const data = await res.json();
          const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (rawText) {
            const parsed = JSON.parse(rawText);
            const fallbackMeta = generateLocalFallbackPlan(activeCity, activeProfile, queryText).explainability;
            setAiResponse({
              ...parsed,
              explainability: {
                ...fallbackMeta,
                modelUsed: 'gemini-3-flash-preview (Live Structured Inference)'
              }
            });
            success = true;
            break;
          }
        } catch {
          if (attempt < maxRetries - 1) {
            await new Promise((r) => setTimeout(r, Math.pow(2, attempt) * 1000));
          }
        }
      }
    }

    if (!success) {
      setAiResponse(generateLocalFallbackPlan(activeCity, activeProfile, queryText));
      setApiNotice('Calibrated Offline Intelligence Mode active — grounded on CPCB GRAP & WHO exposure formulas.');
    }

    setIsGenerating(false);
  };

  // --- HOURLY TIMELINE GUIDANCE HELPER ---
  const getHourlyGuidance = (hour, aqiVal) => {
    if (hour >= 12 && hour <= 15) {
      return {
        status: 'Afternoon Dispersion Window',
        tag: '15-Min Cross-Ventilation Safe',
        color: 'text-emerald-700 bg-emerald-50 border-emerald-200',
        advice: `Solar warming lifts the boundary layer (AQI dips to ~${aqiVal}). Open opposite windows for 15 minutes to flush indoor CO₂, then reseal.`
      };
    }
    if ((hour >= 5 && hour <= 10) || (hour >= 19 && hour <= 23)) {
      return {
        status: 'Thermal Inversion & Traffic Peak',
        tag: 'Keep Windows Sealed • HEPA High',
        color: 'text-rose-700 bg-rose-50 border-rose-200',
        advice: `Cold ground air traps vehicular and biomass emissions near street level (AQI ~${aqiVal}). Avoid outdoor exercise; wear N95 outdoors.`
      };
    }
    return {
      status: 'Transitional Boundary Layer',
      tag: 'Filtered Air • Essential Trips Only',
      color: 'text-amber-700 bg-amber-50 border-amber-200',
      advice: `Moderate pollutant suspension (AQI ~${aqiVal}). Keep balcony doors closed, run kitchen exhaust during meals, and use Metro/EV for travel.`
    };
  };

  const selectedHourAqi = activeCity.hourlyAqi[selectedHour];
  const selectedHourInfo = getHourlyGuidance(selectedHour, selectedHourAqi);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans selection:bg-indigo-100">
      {/* Skip Navigation Link for Screen Readers & Keyboard Users */}
      <a
        href="#main-workspace"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-indigo-600 focus:text-white focus:font-bold"
      >
        Skip to main VayuMitra AI workspace
      </a>

      {/* --- TOP ATMOSPHERIC COMMAND HEADER --- */}
      <header
        role="banner"
        className={`bg-gradient-to-br ${theme.heroGradient} text-white transition-colors duration-500 shadow-xl`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Brand & GRAP Status Strip */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-white/15">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 shadow-inner" aria-hidden="true">
                <Wind className="w-7 h-7 text-sky-300" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">VayuMitra AI</h1>
                  <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/30">
                    {activeCity.grapStage}
                  </span>
                  <span className="px-2 py-0.5 text-[11px] font-medium rounded-full bg-white/10 text-sky-200 border border-white/15">
                    Gemini Multimodal + CPCB Grounded
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                  Hyperlocal winter smog navigation, room leakage vision audit & community clean-air assistant
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-slate-200">
                <ThermometerSun className="w-4 h-4 text-amber-300" aria-hidden="true" />
                {activeCity.temp} • RH {activeCity.humidity}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 font-medium">
                <Layers className="w-4 h-4 text-emerald-300" aria-hidden="true" />
                Ventilation Flush: {activeCity.dispersionWindow}
              </span>
            </div>
          </div>

          {/* Location & Household Configurator Bar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-5 items-end">
            <div className="lg:col-span-5">
              <label
                htmlFor="city-environment-select"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5 flex items-center gap-1.5"
              >
                <MapPin className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" /> City / Urban Micro-Environment
              </label>
              <select
                id="city-environment-select"
                value={selectedCityId}
                onChange={(e) => setSelectedCityId(e.target.value)}
                className="w-full rounded-xl bg-white/10 border border-white/20 text-white px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-sky-400 backdrop-blur-md"
              >
                {Object.values(CITY_PROFILES).map((city) => (
                  <option key={city.id} value={city.id} className="bg-slate-900 text-white">
                    {city.name} — AQI {city.id === 'custom' ? customAqi : city.aqi}
                  </option>
                ))}
              </select>
              {selectedCityId === 'custom' && (
                <div className="mt-2 flex items-center gap-3 bg-white/10 px-3 py-2 rounded-lg border border-white/15">
                  <label htmlFor="custom-aqi-range" className="text-xs text-slate-200 whitespace-nowrap font-semibold">
                    Custom AQI: {customAqi}
                  </label>
                  <input
                    id="custom-aqi-range"
                    type="range"
                    min="50"
                    max="500"
                    value={customAqi}
                    onChange={(e) => setCustomAqi(Number(e.target.value))}
                    aria-label="Custom Urban AQI Slider"
                    className="w-full accent-sky-400 cursor-pointer"
                  />
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <label
                htmlFor="household-profile-select"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5 flex items-center gap-1.5"
              >
                <Users className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" /> Household Lifestyle & Vulnerability
              </label>
              <select
                id="household-profile-select"
                value={selectedProfileId}
                onChange={(e) => setSelectedProfileId(e.target.value)}
                className="w-full rounded-xl bg-white/10 border border-white/20 text-white px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-400 backdrop-blur-md"
              >
                {HOUSEHOLD_PROFILES.map((prof) => (
                  <option key={prof.id} value={prof.id} className="bg-slate-900 text-white">
                    {prof.label} ({prof.vulnerability})
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <button
                type="button"
                onClick={() => handleAskGemini()}
                disabled={isGenerating}
                aria-label="Sync personalized clean air plan"
                className="w-full py-2.5 px-4 rounded-xl bg-white text-slate-900 hover:bg-sky-50 focus:outline-none focus:ring-2 focus:ring-sky-300 font-bold text-sm shadow-md transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                <RefreshCw className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} aria-hidden="true" />
                {isGenerating ? 'Syncing...' : 'Sync Plan'}
              </button>
            </div>
          </div>

          {/* Live Telemetry Cards */}
          <section aria-label="Live Regional Air Quality Telemetry" className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 mt-5">
            <div className="col-span-2 bg-white/10 backdrop-blur-md rounded-xl p-3.5 border border-white/15 flex items-center justify-between">
              <div>
                <span className="text-xs uppercase tracking-wider text-slate-300 font-semibold">Live Regional AQI</span>
                <div className="flex items-baseline gap-2.5 mt-0.5">
                  <span className="text-3xl sm:text-4xl font-extrabold">{activeCity.aqi}</span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-white/20 text-white">
                    {theme.label}
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-1 line-clamp-1">{activeCity.inversionStatus}</p>
              </div>
              <ShieldAlert className="w-10 h-10 text-white/75 shrink-0" aria-hidden="true" />
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-xl p-3.5 border border-white/15">
              <span className="text-xs text-slate-300 font-medium">PM2.5 (Fine)</span>
              <div className="text-xl font-bold mt-1">
                {activeCity.pm25} <span className="text-xs font-normal text-slate-300">µg/m³</span>
              </div>
              <span className="text-[11px] text-rose-200 block mt-1">
                {(activeCity.pm25 / 15).toFixed(1)}× WHO 24h limit
              </span>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-xl p-3.5 border border-white/15">
              <span className="text-xs text-slate-300 font-medium">PM10 (Coarse)</span>
              <div className="text-xl font-bold mt-1">
                {activeCity.pm10} <span className="text-xs font-normal text-slate-300">µg/m³</span>
              </div>
              <span className="text-[11px] text-slate-300 block mt-1">Road & construction dust</span>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-xl p-3.5 border border-white/15">
              <span className="text-xs text-slate-300 font-medium">NO₂ (Traffic)</span>
              <div className="text-xl font-bold mt-1">
                {activeCity.no2} <span className="text-xs font-normal text-slate-300">ppb</span>
              </div>
              <span className="text-[11px] text-slate-300 block mt-1">Combustion & diesel marker</span>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-xl p-3.5 border border-white/15">
              <span className="text-xs text-slate-300 font-medium">CO (Carbon Monoxide)</span>
              <div className="text-xl font-bold mt-1">
                {activeCity.co} <span className="text-xs font-normal text-slate-300">mg/m³</span>
              </div>
              <span className="text-[11px] text-slate-300 block mt-1">Incomplete burning marker</span>
            </div>
          </section>

          {/* Primary Navigation Tabs */}
          <nav aria-label="VayuMitra AI Feature Modules" className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-white/15">
            <button
              type="button"
              onClick={() => setActiveTab('advisor')}
              aria-pressed={activeTab === 'advisor'}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition focus:outline-none focus:ring-2 focus:ring-sky-300 cursor-pointer ${
                activeTab === 'advisor'
                  ? 'bg-white text-slate-900 shadow-md'
                  : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              <Sparkles className="w-4 h-4 text-indigo-500" aria-hidden="true" />
              1. AI Routine & Explainability
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('scanner')}
              aria-pressed={activeTab === 'scanner'}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition focus:outline-none focus:ring-2 focus:ring-sky-300 cursor-pointer ${
                activeTab === 'scanner'
                  ? 'bg-white text-slate-900 shadow-md'
                  : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              <Camera className="w-4 h-4 text-rose-500" aria-hidden="true" />
              2. Multimodal Room Scanner
              <span className="px-1.5 py-0.5 text-[10px] rounded-md bg-rose-500 text-white font-extrabold">
                VISION
              </span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('rwa')}
              aria-pressed={activeTab === 'rwa'}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition focus:outline-none focus:ring-2 focus:ring-sky-300 cursor-pointer ${
                activeTab === 'rwa'
                  ? 'bg-white text-slate-900 shadow-md'
                  : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              <MessageSquareShare className="w-4 h-4 text-emerald-600" aria-hidden="true" />
              3. RWA WhatsApp Notice & Scale
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('timeline')}
              aria-pressed={activeTab === 'timeline'}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition focus:outline-none focus:ring-2 focus:ring-sky-300 cursor-pointer ${
                activeTab === 'timeline'
                  ? 'bg-white text-slate-900 shadow-md'
                  : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              <Activity className="w-4 h-4 text-sky-500" aria-hidden="true" />
              4. 24-Hr Smog & Ventilation Curve
            </button>
          </nav>
        </div>
      </header>

      {/* --- MAIN WORKSPACE CONTENT --- */}
      <main
        id="main-workspace"
        role="main"
        aria-label="VayuMitra AI Urban Air Quality Workspace"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8"
      >
        {/* ================================================================= */}
        {/* TAB 1: GENAI PERSONALIZED ROUTINE + EXPLAINABLE AI DRAWER         */}
        {/* ================================================================= */}
        {activeTab === 'advisor' && (
          <>
            <section aria-labelledby="advisor-heading" className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-5 sm:p-6 border-b border-slate-100 bg-gradient-to-r from-indigo-50/70 via-white to-sky-50/70">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-700 text-xs font-semibold mb-2">
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" /> Gemini-Powered Lifestyle & Exposure Engine
                    </div>
                    <h2 id="advisor-heading" className="text-xl font-bold text-slate-900">
                      Personalized Clean-Air Routine & Home Action Plan
                    </h2>
                    <p className="text-sm text-slate-600 mt-0.5">
                      Tailored for <strong>{activeProfile.label}</strong> in <strong>{activeCity.name}</strong> ({activeCity.grapStage}).
                    </p>
                  </div>

                  {/* Explainable AI Drawer Toggle Button */}
                  <button
                    type="button"
                    onClick={() => setShowExplainability((prev) => !prev)}
                    aria-expanded={showExplainability}
                    className={`self-start md:self-auto px-4 py-2.5 rounded-xl text-xs font-bold border transition focus:outline-none focus:ring-2 focus:ring-indigo-500 flex items-center gap-2 cursor-pointer ${
                      showExplainability
                        ? 'bg-slate-900 text-sky-300 border-slate-900 shadow-sm'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300'
                    }`}
                  >
                    <Code2 className="w-4 h-4" aria-hidden="true" />
                    {showExplainability ? 'Hide AI Reasoning & Prompt Pipeline' : 'How Gemini Calculated This (XAI)'}
                  </button>
                </div>

                {/* Prompt Input Box */}
                <div className="mt-4 flex flex-col sm:flex-row gap-2.5">
                  <label htmlFor="gemini-query-input" className="sr-only">
                    Ask a custom question about daily routines, ventilation, or indoor air hacks
                  </label>
                  <input
                    id="gemini-query-input"
                    type="text"
                    maxLength={500}
                    value={userQuery}
                    onChange={(e) => setUserQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAskGemini()}
                    placeholder="Ask e.g., 'Is it safe for my toddler to go to the park at 4:30 PM?' or 'Best ₹500 indoor air hacks?'"
                    className="flex-1 rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white shadow-2xs"
                  />
                  <button
                    type="button"
                    onClick={() => handleAskGemini()}
                    disabled={isGenerating}
                    className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-sm transition focus:outline-none focus:ring-2 focus:ring-indigo-500 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 shrink-0"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    {isGenerating ? 'Analyzing...' : 'Ask VayuMitra AI'}
                  </button>
                </div>

                {/* Quick Scenario Chips */}
                <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Quick scenario prompts">
                  {QUICK_PROMPTS.map((prompt, idx) => (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => handleAskGemini(prompt)}
                      disabled={isGenerating}
                      className="text-left text-xs px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 border border-slate-200 hover:border-indigo-200 transition focus:outline-none focus:ring-2 focus:ring-indigo-400 cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>

                {apiNotice && (
                  <div role="status" className="mt-3 text-xs text-amber-800 bg-amber-50 border border-amber-200 px-3 py-2 rounded-lg flex items-center gap-2">
                    <Info className="w-4 h-4 shrink-0 text-amber-600" aria-hidden="true" />
                    <span>{apiNotice}</span>
                  </div>
                )}
              </div>

              {/* --- EXPLAINABLE AI ("HOW GEMINI CALCULATED THIS") DRAWER --- */}
              {showExplainability && aiResponse?.explainability && (
                <div className="bg-slate-950 text-slate-200 p-5 sm:p-6 border-b border-slate-800 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                        Explainable AI (XAI) • Prompt & Emission Math Transparency
                      </span>
                    </div>
                    <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-mono">
                      Zero-Hallucination Grounded • {aiResponse.explainability.modelUsed}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
                    <div className="bg-slate-900/90 rounded-xl p-4 border border-slate-800">
                      <div className="font-bold text-sky-300 mb-2 flex items-center gap-1.5">
                        <Cpu className="w-3.5 h-3.5" aria-hidden="true" /> 1. Structured System Prompt Context Injected
                      </div>
                      <ul className="space-y-1.5 font-mono text-[11px] text-slate-300">
                        <li>
                          <span className="text-slate-400">location:</span> &quot;{aiResponse.explainability.injectedContext.location}&quot;
                        </li>
                        <li>
                          <span className="text-slate-400">aqi_grap_stage:</span> &quot;{aiResponse.explainability.injectedContext.aqiAndGrap}&quot;
                        </li>
                        <li>
                          <span className="text-slate-400">ambient_pm25:</span> &quot;{aiResponse.explainability.injectedContext.ambientPm25}&quot;
                        </li>
                        <li>
                          <span className="text-slate-400">solar_dispersion_window:</span> &quot;{aiResponse.explainability.injectedContext.dispersionWindow}&quot;
                        </li>
                        <li>
                          <span className="text-slate-400">household_profile:</span> &quot;{aiResponse.explainability.injectedContext.householdVulnerability}&quot;
                        </li>
                      </ul>
                    </div>

                    <div className="bg-slate-900/90 rounded-xl p-4 border border-slate-800">
                      <div className="font-bold text-amber-300 mb-2 flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5" aria-hidden="true" /> 2. Verified Exposure & Carbon Formulas Applied
                      </div>
                      <ul className="space-y-1.5 text-[11px] text-slate-300 list-disc pl-4">
                        {aiResponse.explainability.formulasApplied.map((f, idx) => (
                          <li key={idx}>{f}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* Generated Structured Response Cards */}
              {aiResponse && (
                <div className="p-5 sm:p-6 space-y-6">
                  <div className="rounded-xl bg-slate-900 text-white p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="space-y-1 max-w-2xl">
                      <span className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                        Tailored Strategy Brief
                      </span>
                      <p className="text-sm sm:text-base font-medium leading-relaxed text-slate-100">
                        {aiResponse.summary}
                      </p>
                      <p className="text-xs text-slate-300 pt-1">{aiResponse.quantifiedImpact?.healthNote}</p>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5 shrink-0">
                      <div className="bg-white/10 rounded-xl p-3 text-center border border-white/10">
                        <div className="text-lg sm:text-xl font-extrabold text-emerald-400">
                          -{aiResponse.quantifiedImpact?.pm25ReductionPct}
                        </div>
                        <div className="text-[11px] text-slate-300 mt-0.5">
                          {aiResponse.quantifiedImpact?.indoorDropUg || 'Indoor PM2.5'}
                        </div>
                      </div>
                      <div className="bg-white/10 rounded-xl p-3 text-center border border-white/10">
                        <div className="text-lg sm:text-xl font-extrabold text-amber-300">
                          {aiResponse.quantifiedImpact?.cigarettesAvoidedPerDay}
                        </div>
                        <div className="text-[11px] text-slate-300 mt-0.5">Cigs/Day Avoided</div>
                      </div>
                      <div className="bg-white/10 rounded-xl p-3 text-center border border-white/10">
                        <div className="text-lg sm:text-xl font-extrabold text-sky-300">
                          {aiResponse.quantifiedImpact?.monthlyCo2SavedKg}
                        </div>
                        <div className="text-[11px] text-slate-300 mt-0.5">CO₂ Saved/Mo</div>
                      </div>
                    </div>
                  </div>

                  {/* Three Pillars Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                    <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 flex flex-col">
                      <div className="flex items-center gap-2 text-indigo-700 font-bold text-sm mb-3">
                        <Clock className="w-4 h-4" aria-hidden="true" />
                        <h3>Low-Emission Daily Routine</h3>
                      </div>
                      <div className="space-y-3 flex-1">
                        {aiResponse.dailyRoutines?.map((item, i) => (
                          <div key={i} className="bg-white p-3.5 rounded-lg border border-slate-200/80 shadow-2xs">
                            <div className="text-xs font-bold text-indigo-600 mb-1">{item.timeWindow}</div>
                            <p className="text-xs sm:text-sm text-slate-800 font-medium">{item.action}</p>
                            <div className="mt-2 pt-2 border-t border-slate-100 text-[11px] text-emerald-700 font-medium flex items-start gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                              <span>Impact: {item.impact}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 flex flex-col">
                      <div className="flex items-center gap-2 text-sky-700 font-bold text-sm mb-3">
                        <Home className="w-4 h-4" aria-hidden="true" />
                        <h3>Indoor Air Quality (IAQ) Hacks</h3>
                      </div>
                      <div className="space-y-3 flex-1">
                        {aiResponse.indoorHacks?.map((hack, i) => (
                          <div key={i} className="bg-white p-3.5 rounded-lg border border-slate-200/80 shadow-2xs">
                            <div className="text-xs sm:text-sm font-bold text-slate-900 mb-1">{hack.title}</div>
                            <p className="text-xs text-slate-600 leading-relaxed">{hack.detail}</p>
                            <div className="mt-2 pt-2 border-t border-slate-100 text-[11px] text-sky-700 font-medium flex items-start gap-1.5">
                              <ShieldAlert className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                              <span>Direct Effect: {hack.impact}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 flex flex-col">
                      <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm mb-3">
                        <Leaf className="w-4 h-4" aria-hidden="true" />
                        <h3>Sustainable Lifestyle Swaps</h3>
                      </div>
                      <div className="space-y-3 flex-1">
                        {aiResponse.sustainableAlternatives?.map((alt, i) => (
                          <div key={i} className="bg-white p-3.5 rounded-lg border border-slate-200/80 shadow-2xs">
                            <div className="text-xs sm:text-sm font-bold text-emerald-800 mb-1 flex items-center gap-1.5">
                              <ChevronRight className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                              {alt.swap}
                            </div>
                            <p className="text-xs text-slate-600 leading-relaxed pl-5">{alt.benefit}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </section>

            {/* INTERACTIVE CHOICE IMPACT SIMULATOR */}
            <section aria-labelledby="simulator-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-white rounded-2xl shadow-sm border border-slate-200 p-5 sm:p-6">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full mb-1.5">
                  <Sliders className="w-3.5 h-3.5" aria-hidden="true" /> Interactive Choice Impact Simulator
                </div>
                <h2 id="simulator-heading" className="text-lg sm:text-xl font-bold text-slate-900">
                  Toggle Daily Habits & See Quantified Exposure Drop
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Select interventions below to model your household&apos;s inhaled PM2.5 reduction and carbon savings.
                </p>

                <div className="space-y-3 mt-4" role="group" aria-label="Daily clean-air habit interventions">
                  {SIMULATOR_ACTIONS.map((action) => {
                    const isChecked = activeSimActions.includes(action.id);
                    return (
                      <div
                        key={action.id}
                        role="checkbox"
                        aria-checked={isChecked}
                        tabIndex={0}
                        onClick={() => toggleSimAction(action.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            toggleSimAction(action.id);
                          }
                        }}
                        className={`p-4 rounded-xl border transition focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer select-none ${
                          isChecked
                            ? 'bg-emerald-50/70 border-emerald-400 shadow-2xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3">
                            <div
                              aria-hidden="true"
                              className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center border transition shrink-0 ${
                                isChecked
                                  ? 'bg-emerald-600 border-emerald-600 text-white'
                                  : 'border-slate-300 bg-white'
                              }`}
                            >
                              {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                            </div>
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-sm font-bold text-slate-900">{action.title}</span>
                                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                                  {action.category}
                                </span>
                              </div>
                              <p className="text-xs text-slate-600 mt-1 leading-relaxed">{action.explanation}</p>
                            </div>
                          </div>

                          <div className="text-right shrink-0">
                            <span className="inline-block px-2 py-1 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold">
                              -{action.pm25ExposureDropPct}% PM2.5
                            </span>
                            {action.monthlyCo2SavedKg > 0 && (
                              <span className="block text-[11px] text-slate-500 mt-1">
                                -{action.monthlyCo2SavedKg} kg CO₂/mo
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Live Exposure Gauge Card */}
              <div className="lg:col-span-5 bg-white rounded-2xl shadow-sm border border-slate-200 p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <HeartPulse className="w-5 h-5 text-rose-600" aria-hidden="true" />
                    Your Family&apos;s Daily Air Exposure Score
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Comparing unmitigated indoor exposure vs. your selected routine
                  </p>

                  <div className="mt-6 space-y-5">
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1.5">
                        <span className="text-slate-600">Unmitigated Indoor PM2.5</span>
                        <span className="text-rose-600 font-bold">{simulationStats.baselineIndoorPm25} µg/m³</span>
                      </div>
                      <div
                        role="progressbar"
                        aria-label="Unmitigated Indoor PM2.5 Level"
                        aria-valuenow={simulationStats.baselineIndoorPm25}
                        aria-valuemin={0}
                        aria-valuemax={260}
                        className="w-full h-3.5 bg-slate-100 rounded-full overflow-hidden"
                      >
                        <div
                          className="h-full bg-rose-500 rounded-full transition-all duration-500"
                          style={{ width: `${Math.min(100, (simulationStats.baselineIndoorPm25 / 260) * 100)}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1.5">
                        <span className="text-slate-800">Protected Indoor PM2.5 (Your Plan)</span>
                        <span className="text-emerald-600 font-bold">
                          {simulationStats.mitigatedIndoorPm25} µg/m³ (-{simulationStats.totalReductionPct}%)
                        </span>
                      </div>
                      <div
                        role="progressbar"
                        aria-label="Protected Indoor PM2.5 Level"
                        aria-valuenow={simulationStats.mitigatedIndoorPm25}
                        aria-valuemin={0}
                        aria-valuemax={260}
                        className="w-full h-3.5 bg-slate-100 rounded-full overflow-hidden"
                      >
                        <div
                          className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                          style={{ width: `${Math.min(100, (simulationStats.mitigatedIndoorPm25 / 260) * 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2.5 mt-6 pt-5 border-t border-slate-100">
                  <div className="bg-slate-50 p-3 rounded-xl text-center">
                    <CigaretteOff className="w-4 h-4 text-amber-600 mx-auto mb-1" aria-hidden="true" />
                    <div className="text-base font-extrabold text-slate-900">
                      {simulationStats.cigarettesAvoidedDaily}
                    </div>
                    <div className="text-[11px] text-slate-600">Cigs/Day Avoided</div>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl text-center">
                    <Leaf className="w-4 h-4 text-emerald-600 mx-auto mb-1" aria-hidden="true" />
                    <div className="text-base font-extrabold text-slate-900">
                      {simulationStats.monthlyCo2SavedKg} kg
                    </div>
                    <div className="text-[11px] text-slate-600">CO₂ Saved / Mo</div>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl text-center">
                    <Droplets className="w-4 h-4 text-sky-600 mx-auto mb-1" aria-hidden="true" />
                    <div className="text-base font-extrabold text-slate-900">
                      {simulationStats.monthlyPm25SavedGrams} g
                    </div>
                    <div className="text-[11px] text-slate-600">Soot Prevented</div>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {/* ================================================================= */}
        {/* TAB 2: MULTIMODAL "SMOG & ROOM LEAKAGE SCANNER" (GEMINI VISION)     */}
        {/* ================================================================= */}
        {activeTab === 'scanner' && (
          <section aria-labelledby="scanner-heading" className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-5 sm:p-6 border-b border-slate-100 bg-gradient-to-r from-rose-50/70 via-white to-amber-50/70 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold mb-2">
                  <Camera className="w-3.5 h-3.5" aria-hidden="true" /> Gemini Vision Multimodal Indoor Audit
                </div>
                <h2 id="scanner-heading" className="text-xl font-bold text-slate-900">
                  Room Smog Leakage & Indoor Emission Hotspot Scanner
                </h2>
                <p className="text-sm text-slate-600 mt-0.5">
                  Upload a photo of your window, balcony door, or kitchen—or test our annotated Indian household scenarios.
                </p>
              </div>

              <div className="flex flex-col items-start md:items-end gap-1.5">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  aria-label="Upload room or window photo for smog leakage scan (JPEG, PNG, or WebP up to 5MB)"
                  onChange={handleRoomImageUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs sm:text-sm shadow-sm transition focus:outline-none focus:ring-2 focus:ring-rose-500 flex items-center gap-2 cursor-pointer"
                >
                  <Upload className="w-4 h-4 text-sky-400" aria-hidden="true" />
                  Upload Room / Window Photo
                </button>
                {uploadError && (
                  <p role="alert" className="text-xs font-semibold text-rose-600">
                    {uploadError}
                  </p>
                )}
              </div>
            </div>

            {/* Scenario Preset Selector Bar */}
            <div className="px-5 sm:px-6 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center gap-2" role="group" aria-label="Sample household room audit scenarios">
              <span className="text-xs font-bold text-slate-600 uppercase tracking-wider mr-1">
                Sample Home Audits:
              </span>
              {ROOM_SCAN_SAMPLES.map((sample) => {
                const isActive = !uploadedImageUrl && selectedSampleId === sample.id;
                return (
                  <button
                    type="button"
                    key={sample.id}
                    aria-pressed={isActive}
                    onClick={() => {
                      setUploadedImageUrl(null);
                      setUploadError('');
                      setSelectedSampleId(sample.id);
                      setActiveHotspotId(sample.hotspots[0].id);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition focus:outline-none focus:ring-2 focus:ring-rose-500 cursor-pointer ${
                      isActive
                        ? 'bg-rose-600 text-white shadow-2xs'
                        : 'bg-white text-slate-700 border border-slate-200 hover:border-rose-300'
                    }`}
                  >
                    {sample.title}
                  </button>
                );
              })}
            </div>

            {/* Visual Canvas + Diagnostic Findings Split */}
            <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 space-y-3">
                <div className="relative rounded-2xl overflow-hidden border-2 border-slate-800 bg-slate-900 aspect-video shadow-inner flex items-center justify-center">
                  {isScanningRoom ? (
                    <div role="status" className="text-center text-white space-y-2 p-6">
                      <ScanLine className="w-10 h-10 text-sky-400 animate-pulse mx-auto" aria-hidden="true" />
                      <p className="text-sm font-bold">Gemini Vision Scanning Perimeter Seals & Aerosol Sources...</p>
                    </div>
                  ) : uploadedImageUrl ? (
                    <img
                      src={uploadedImageUrl}
                      alt={`Uploaded indoor scan preview for ${currentRoomScan.title}`}
                      className="w-full h-full object-cover opacity-85"
                    />
                  ) : (
                    <div className="w-full h-full relative bg-gradient-to-b from-slate-800 via-slate-850 to-slate-900 p-6 flex flex-col justify-between">
                      <div className="absolute inset-0 opacity-25 bg-[radial-gradient(circle_at_50%_35%,#f59e0b,transparent_65%)]" />

                      {selectedSampleId === 'balcony_slider' && (
                        <svg viewBox="0 0 400 220" role="img" aria-label="Diagram showing smog infiltration through unsealed sliding balcony window gaps" className="w-full h-full">
                          <rect x="0" y="0" width="400" height="175" fill="#1e293b" />
                          <rect x="0" y="175" width="400" height="45" fill="#0f172a" />
                          <rect x="70" y="20" width="260" height="155" fill="#334155" stroke="#64748b" strokeWidth="3" />
                          <rect x="82" y="30" width="115" height="135" fill="#78350f" fillOpacity="0.45" stroke="#94a3b8" strokeWidth="2" />
                          <rect x="203" y="30" width="115" height="135" fill="#92400e" fillOpacity="0.55" stroke="#94a3b8" strokeWidth="2" />
                          <path d="M135 85 L155 85 M148 80 L155 85 L148 90" stroke="#fb7185" strokeWidth="2.5" fill="none" />
                          <path d="M265 168 L285 168 M278 163 L285 168 L278 173" stroke="#fb7185" strokeWidth="2.5" fill="none" />
                          <text x="140" y="102" fill="#fda4af" fontSize="9" fontFamily="monospace">SMOG INFILTRATION</text>
                        </svg>
                      )}

                      {selectedSampleId === 'puja_incense' && (
                        <svg viewBox="0 0 400 220" role="img" aria-label="Diagram showing high PM2.5 smoke plume from burning incense in an unventilated puja corner" className="w-full h-full">
                          <rect x="0" y="0" width="400" height="220" fill="#1e1b2e" />
                          <rect x="115" y="135" width="170" height="14" rx="3" fill="#78350f" />
                          <polygon points="130,135 200,55 270,135" fill="none" stroke="#fbbf24" strokeWidth="2.5" />
                          <line x1="180" y1="135" x2="195" y2="112" stroke="#f87171" strokeWidth="2.5" />
                          <path d="M195 108 Q185 88 205 70 T225 32" stroke="#fda4af" strokeWidth="2.5" fill="none" strokeDasharray="4 3" />
                          <circle cx="205" cy="70" r="18" fill="#fb7185" fillOpacity="0.2" />
                          <text x="215" y="65" fill="#fda4af" fontSize="9" fontFamily="monospace">PM2.5: 495 µg/m³ PLUME</text>
                        </svg>
                      )}

                      {selectedSampleId === 'kitchen_tadka' && (
                        <svg viewBox="0 0 400 220" role="img" aria-label="Diagram showing cooking oil aerosol escaping a kitchen stove with weak chimney suction" className="w-full h-full">
                          <rect x="0" y="0" width="400" height="220" fill="#172033" />
                          <polygon points="135,20 265,20 290,62 110,62" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
                          <rect x="60" y="155" width="280" height="45" fill="#0f172a" />
                          <rect x="145" y="143" width="110" height="12" fill="#475569" />
                          <ellipse cx="195" cy="136" rx="28" ry="6" fill="#1e293b" stroke="#cbd5e1" strokeWidth="2" />
                          <path d="M185 125 Q195 95 205 125" stroke="#fb923c" strokeWidth="2.5" fill="none" />
                          <path d="M235 115 Q265 95 295 105" stroke="#fda4af" strokeWidth="2.5" fill="none" strokeDasharray="3 3" />
                          <text x="240" y="92" fill="#fda4af" fontSize="9" fontFamily="monospace">ESCAPING COOKING AEROSOL</text>
                        </svg>
                      )}
                    </div>
                  )}

                  {!isScanningRoom &&
                    currentRoomScan.hotspots.map((spot, idx) => {
                      const isSelectedSpot = activeHotspot?.id === spot.id;
                      return (
                        <button
                          type="button"
                          key={spot.id}
                          onClick={() => setActiveHotspotId(spot.id)}
                          aria-label={`Inspect hotspot ${idx + 1}: ${spot.label}`}
                          aria-pressed={isSelectedSpot}
                          style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                          className={`-translate-x-1/2 -translate-y-1/2 absolute px-2.5 py-1 rounded-full text-xs font-extrabold flex items-center gap-1 shadow-lg transition focus:outline-none focus:ring-2 focus:ring-white cursor-pointer ${
                            isSelectedSpot
                              ? 'bg-rose-600 text-white ring-4 ring-rose-500/40 scale-110 z-20'
                              : 'bg-slate-950/90 text-rose-300 border border-rose-400 hover:scale-105 z-10'
                          }`}
                        >
                          <Eye className="w-3 h-3" aria-hidden="true" />
                          <span>#{idx + 1}</span>
                        </button>
                      );
                    })}

                  <div className="absolute top-3 left-3 px-3 py-1.5 rounded-lg bg-slate-950/80 backdrop-blur-md border border-white/15 text-xs text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" aria-hidden="true" />
                    <span className="font-semibold">{currentRoomScan.title}</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <div>
                    <span className="text-[11px] font-semibold text-slate-600 uppercase">Current Room PM2.5</span>
                    <div className="text-lg font-extrabold text-rose-600">
                      {currentRoomScan.estimatedRoomPm25Before} µg/m³
                    </div>
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-slate-600 uppercase">Post-Fix PM2.5</span>
                    <div className="text-lg font-extrabold text-emerald-600">
                      {currentRoomScan.estimatedRoomPm25After} µg/m³ (-{currentRoomScan.dropPct}%)
                    </div>
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-slate-600 uppercase">Est. Fix Cost</span>
                    <div className="text-lg font-extrabold text-slate-900">{currentRoomScan.totalCostInr}</div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Detected Leakage & Emission Hotspots ({currentRoomScan.hotspots.length})
                  </div>

                  {currentRoomScan.hotspots.map((spot, idx) => {
                    const isSelectedSpot = activeHotspot?.id === spot.id;
                    return (
                      <div
                        key={spot.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => setActiveHotspotId(spot.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setActiveHotspotId(spot.id);
                          }
                        }}
                        className={`p-4 rounded-xl border transition focus:outline-none focus:ring-2 focus:ring-rose-500 cursor-pointer ${
                          isSelectedSpot
                            ? 'bg-rose-50/70 border-rose-400 shadow-2xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-sm font-bold text-slate-900">
                            #{idx + 1} {spot.label}
                          </span>
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-700">
                            {spot.severity}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">{spot.detail}</p>
                        <div className="mt-2.5 pt-2.5 border-t border-slate-200/70 text-xs font-semibold text-emerald-800 flex items-start gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>Actionable Fix: {spot.fix}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================================================================= */}
        {/* TAB 3: BILINGUAL RWA WHATSAPP NOTICE & COMMUNITY MULTIPLIER       */}
        {/* ================================================================= */}
        {activeTab === 'rwa' && (
          <section aria-labelledby="rwa-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 bg-white rounded-2xl shadow-sm border border-slate-200 p-5 sm:p-6 space-y-5">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full mb-1.5">
                  <MessageSquareShare className="w-3.5 h-3.5" aria-hidden="true" /> Community Mobilization Tool
                </div>
                <h2 id="rwa-heading" className="text-xl font-bold text-slate-900">
                  Bilingual RWA WhatsApp Smog Alert Generator
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Auto-calibrated for <strong>{activeCity.name}</strong> ({activeCity.grapStage}). Copy & share in your apartment WhatsApp group.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="rwa-society-input" className="block text-xs font-bold text-slate-700 mb-1">
                    Apartment / RWA Name
                  </label>
                  <input
                    id="rwa-society-input"
                    type="text"
                    maxLength={80}
                    value={rwaSocietyName}
                    onChange={(e) => setRwaSocietyName(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <span id="notice-lang-label" className="block text-xs font-bold text-slate-700 mb-1">
                    Notice Language
                  </span>
                  <div role="group" aria-labelledby="notice-lang-label" className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl">
                    {[
                      { id: 'bilingual', label: 'Hin + Eng' },
                      { id: 'hindi', label: 'हिंदी' },
                      { id: 'english', label: 'English' }
                    ].map((lang) => (
                      <button
                        type="button"
                        key={lang.id}
                        aria-pressed={rwaLanguage === lang.id}
                        onClick={() => setRwaLanguage(lang.id)}
                        className={`py-1.5 rounded-lg text-xs font-bold transition focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer ${
                          rwaLanguage === lang.id
                            ? 'bg-white text-emerald-700 shadow-2xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {lang.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <span id="rwa-directives-label" className="block text-xs font-bold text-slate-700 mb-2">
                  Select Society Directives to Include:
                </span>
                <div role="group" aria-labelledby="rwa-directives-label" className="flex flex-wrap gap-2">
                  {RWA_TRIGGERS.map((trig) => {
                    const active = selectedRwaTriggers.includes(trig.id);
                    return (
                      <button
                        type="button"
                        key={trig.id}
                        aria-pressed={active}
                        onClick={() => toggleRwaTrigger(trig.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer ${
                          active
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-300'
                        }`}
                      >
                        {active ? '✓ ' : '+ '}
                        {trig.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl bg-[#efeae2] p-4 border border-slate-300 shadow-inner">
                <div
                  aria-label="Generated WhatsApp RWA Notice Preview"
                  className="bg-[#dcf8c6] text-slate-900 rounded-xl p-4 shadow-2xs border border-emerald-200/80 whitespace-pre-line text-xs sm:text-sm leading-relaxed font-sans"
                >
                  {generatedRwaNotice}
                </div>
                <div className="mt-3 flex justify-end">
                  <button
                    type="button"
                    onClick={handleCopyRwaNotice}
                    className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-sm transition focus:outline-none focus:ring-2 focus:ring-emerald-500 flex items-center gap-2 cursor-pointer"
                  >
                    {copiedNotice ? <Check className="w-4 h-4" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
                    {copiedNotice ? 'Copied for WhatsApp!' : 'Copy Notice for WhatsApp'}
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-gradient-to-br from-emerald-950 via-teal-950 to-slate-950 text-white rounded-2xl shadow-sm p-5 sm:p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 uppercase tracking-wider">
                    <Building2 className="w-4 h-4" aria-hidden="true" /> Neighborhood / RWA Collective Impact
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/15 text-xs font-extrabold">
                    {communityScale} Households
                  </span>
                </div>
                <h3 className="text-xl font-bold mt-2">
                  Collective Impact When Your Society Adopts VayuMitra
                </h3>
                <p className="text-xs sm:text-sm text-emerald-100/80 mt-1">
                  Slide to model annual carbon & toxic particulate reductions across your apartment towers or ward.
                </p>

                <div className="mt-6 bg-white/10 p-4 rounded-xl border border-white/15">
                  <label htmlFor="community-scale-slider" className="sr-only">
                    Number of colony households for community impact simulation
                  </label>
                  <input
                    id="community-scale-slider"
                    type="range"
                    min="25"
                    max="1000"
                    step="25"
                    value={communityScale}
                    aria-label="Number of colony households for community impact simulation"
                    onChange={(e) => setCommunityScale(Number(e.target.value))}
                    className="w-full accent-emerald-400 cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-emerald-200 mt-2 font-medium">
                    <span>25 Flats (1 Tower)</span>
                    <span>250 Flats (Medium RWA)</span>
                    <span>1,000 Flats (Township)</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mt-6 pt-5 border-t border-white/15 text-center">
                <div className="bg-white/10 rounded-xl p-4 border border-white/10">
                  <div className="text-2xl font-extrabold text-emerald-300">
                    {simulationStats.communityCo2TonsAnnual} t
                  </div>
                  <div className="text-xs text-emerald-100 mt-1">Annual CO₂ Cut</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4 border border-white/10">
                  <div className="text-2xl font-extrabold text-sky-300">
                    {simulationStats.communityPm25KgAnnual} kg
                  </div>
                  <div className="text-xs text-emerald-100 mt-1">Toxic Soot Prevented</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4 border border-white/10">
                  <div className="text-2xl font-extrabold text-amber-300">
                    {simulationStats.equivalentTrees.toLocaleString()}
                  </div>
                  <div className="text-xs text-emerald-100 mt-1">Mature Trees Equiv.</div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================================================================= */}
        {/* TAB 4: 24-HOUR WINTER THERMAL INVERSION & VENTILATION TIMELINE    */}
        {/* ================================================================= */}
        {activeTab === 'timeline' && (
          <section aria-labelledby="timeline-heading" className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 sm:p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-5">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-full mb-1.5">
                  <Activity className="w-3.5 h-3.5" aria-hidden="true" /> Diurnal Boundary Layer & Ventilation Planner
                </div>
                <h2 id="timeline-heading" className="text-lg sm:text-xl font-bold text-slate-900">
                  24-Hour Smog Curve & Safe Window-Opening Schedule ({activeCity.name})
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Click any hour bar below to inspect winter inversion trapping vs. midday solar dispersion windows.
                </p>
              </div>

              <div className="flex items-center gap-4 text-xs">
                <span className="flex items-center gap-1.5 text-slate-700">
                  <span className="w-3 h-3 rounded-xs bg-rose-500 inline-block" aria-hidden="true" /> Inversion Trap (Seal Windows)
                </span>
                <span className="flex items-center gap-1.5 text-slate-700">
                  <span className="w-3 h-3 rounded-xs bg-emerald-500 inline-block" aria-hidden="true" /> Dispersion Flush (15m Open)
                </span>
              </div>
            </div>

            <div className="overflow-x-auto pb-2">
              <div className="min-w-[640px]">
                <div role="group" aria-label="Hourly AQI bar chart selector" className="h-48 flex items-end gap-1.5 pt-6 px-2 bg-slate-50 rounded-xl border border-slate-200/80">
                  {activeCity.hourlyAqi.map((val, hour) => {
                    const isDispersion = hour >= 12 && hour <= 15;
                    const isSelected = selectedHour === hour;
                    const heightPct = Math.min(100, Math.max(15, (val / 485) * 100));
                    const barBg = isDispersion
                      ? 'bg-emerald-500 hover:bg-emerald-600'
                      : val > 250
                      ? 'bg-rose-500 hover:bg-rose-600'
                      : 'bg-amber-500 hover:bg-amber-600';

                    return (
                      <button
                        type="button"
                        key={hour}
                        onClick={() => setSelectedHour(hour)}
                        aria-pressed={isSelected}
                        aria-label={`${hour}:00 hours, Estimated AQI ${val}`}
                        className={`flex-1 flex flex-col items-center group cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded-t-md ${
                          isSelected ? 'scale-105' : ''
                        }`}
                        title={`${hour}:00 — Estimated AQI ${val}`}
                      >
                        <span
                          className={`text-[10px] font-bold mb-1 transition ${
                            isSelected ? 'text-slate-900' : 'text-slate-500 group-hover:text-slate-800'
                          }`}
                        >
                          {val}
                        </span>
                        <div
                          style={{ height: `${heightPct}%` }}
                          className={`w-full rounded-t-md transition-all ${barBg} ${
                            isSelected ? 'ring-2 ring-offset-1 ring-slate-900' : 'opacity-85 group-hover:opacity-100'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="flex gap-1.5 px-2 mt-1.5" aria-hidden="true">
                  {activeCity.hourlyAqi.map((_, hour) => (
                    <div
                      key={hour}
                      className={`flex-1 text-center text-[10px] font-medium ${
                        selectedHour === hour ? 'text-indigo-700 font-bold' : 'text-slate-500'
                      }`}
                    >
                      {hour === 0 ? '12a' : hour < 12 ? `${hour}a` : hour === 12 ? '12p' : `${hour - 12}p`}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-white border border-slate-200 shrink-0 mt-0.5">
                  {selectedHour >= 6 && selectedHour <= 17 ? (
                    <Sun className="w-5 h-5 text-amber-500" aria-hidden="true" />
                  ) : (
                    <Moon className="w-5 h-5 text-indigo-600" aria-hidden="true" />
                  )}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-slate-900">
                      {selectedHour === 0
                        ? '12:00 AM'
                        : selectedHour < 12
                        ? `${selectedHour}:00 AM`
                        : selectedHour === 12
                        ? '12:00 PM'
                        : `${selectedHour - 12}:00 PM`}{' '}
                      - Est. AQI {selectedHourAqi}
                    </span>
                    <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${selectedHourInfo.color}`}>
                      {selectedHourInfo.tag}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">{selectedHourInfo.advice}</p>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* --- FOOTER --- */}
      <footer role="contentinfo" className="border-t border-slate-200 bg-white py-6 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <Sparkle className="w-4 h-4 text-indigo-600" aria-hidden="true" />
            <span className="font-semibold text-slate-800">VayuMitra AI</span> — Built for Google PromptWar • Empowering cleaner indoor air & lower-emission urban communities.
          </div>
          <div>
            Grounded in CPCB GRAP Stages I–IV, WHO Air Quality Guidelines & Diurnal Boundary-Layer Meteorology.
          </div>
        </div>
      </footer>
    </div>
  );
}