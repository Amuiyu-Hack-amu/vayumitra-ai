# 🌫️ VayuMitra AI — Urban Air Quality & Winter Smog Assistant

> **Built for Google PromptWar Virtual Challenge**  
> *Turning hazardous winter smog into hyper-local, quantified daily action for families and communities.*

[![Watch Demo Video](https://img.shields.io/badge/▶_Watch_2--Min_Demo-YouTube_%2F_Drive-red?style=for-the-badge)](YOUR_VIDEO_LINK_HERE)
![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css)
![Google Gemini](https://img.shields.io/badge/Powered_by-Google_Gemini-8E75B2?style=for-the-badge&logo=google)

---

## 🎯 Problem Statement
During North India's severe winter smog, outdoor AQI frequently crosses **400+ (Severe / GRAP Stage IV)** while indoor air quietly becomes 3x–5x more polluted due to unsealed windows, incense/dhoop, and cooking fumes. Standard AQI apps only show passive red numbers without telling families *what to do right now* or *how much impact each action makes*.

## 💡 Solution & Key Features
1. **Context-Aware GenAI Routine & IAQ Advisor:**
   - Tailors daily routines, safe ventilation windows, and sustainable swaps to City AQI presets (Delhi NCR, Lucknow, Mumbai, Bengaluru, Custom AQI) and Household Profiles (*Asthma / Respiratory Sensitive*, *Kids & Elderly*, *Daily Commuters*, *WFH Apartment*, *RWA Lead*).
   - Quantifies every action in **PM2.5 reduction (µg/m³)**, **cigarettes-equivalent exposure avoided**, and **monthly CO₂ saved (kg)**.
2. **🔍 Explainable AI (XAI) Reasoning Drawer:**
   - Displays the exact structured context injected into Gemini alongside verified CPCB/WHO infiltration and cigarette-equivalence (`22 µg/m³ PM2.5 ≈ 1 cigarette/day`) formulas.
3. **📸 Multimodal "Smog & Room Leakage Scanner":**
   - Upload any room/window photo (or test with annotated Indian household scenarios) to detect smog infiltration gaps and indoor emission hotspots with low-cost `₹` fixes and before/after PM2.5 projections.
4. **🏘️ Choice Impact Simulator & Bilingual RWA WhatsApp Notice Generator:**
   - Toggle daily eco-habits and scale the collective CO₂ & PM2.5 impact across **25 to 1,000 colony households**.
   - Generate ready-to-share **Hindi, English, or Bilingual WhatsApp notices** for apartment RWAs aligned with GRAP directives.
5. **📈 24-Hour Thermal Inversion & Dispersion Timeline:**
   - Interactive hourly AQI chart highlighting morning/night thermal inversion traps vs. the safe midday solar dispersion window (`12:00 PM – 3:00 PM`).

---

## 🧠 Prompt Engineering Architecture

```text
[User Context: City AQI + GRAP Stage + Household Profile + Room Image]
                                │
                                ▼
┌───────────────────────────────────────────────────────────────┐
│                 STRUCTURED SYSTEM PROMPT                      │
│  • Role: CPCB/WHO-grounded Environmental & IAQ Specialist     │
│  • Guardrails: Zero hallucinated stats; medical disclaimers   │
│  • Output Schema: Strict JSON (Routines, IAQ Hacks, Swaps)    │
└───────────────────────────────────────────────────────────────┘
                                │
                                ▼
[Quantified Action Cards + XAI Formula Drawer + Bilingual RWA Alert]
```

## 🚀 How to Run Locally
### 1. Clone the repository
git clone [https://github.com/](https://github.com/)<your-username>/vayumitra-ai.git
cd vayumitra-ai

### 2. Install dependencies
npm install

### 3. Start the dev server
npm run dev