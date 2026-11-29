import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom';
import VayuMitraAI from './VayuMitraAI';

afterEach(() => {
  cleanup();
});

describe('VayuMitra AI — Urban Air Quality Assistant', () => {
  it('renders main application header and Delhi NCR severe AQI state', () => {
    render(<VayuMitraAI />);
    expect(screen.getByRole('heading', { level: 1, name: /VayuMitra AI/i })).toBeInTheDocument();
    expect(screen.getByText('438')).toBeInTheDocument();
  });

  it('updates AQI telemetry when switching city micro-environment', () => {
    render(<VayuMitraAI />);
    const citySelect = screen.getByLabelText(/City \/ Urban Micro-Environment/i);
    fireEvent.change(citySelect, { target: { value: 'lucknow' } });
    expect(screen.getByText('342')).toBeInTheDocument();
  });

  it('opens Explainable AI (XAI) reasoning drawer on click', () => {
    render(<VayuMitraAI />);
    const xaiButton = screen.getByRole('button', { name: /How Gemini Calculated This/i });
    fireEvent.click(xaiButton);
    expect(
      screen.getByText(/Explainable AI \(XAI\) • Prompt & Emission Math Transparency/i)
    ).toBeInTheDocument();
  });

  it('toggles habit interventions in the Choice Impact Simulator', () => {
    render(<VayuMitraAI />);
    const checkboxes = screen.getAllByRole('checkbox');
    expect(checkboxes.length).toBeGreaterThan(0);
    const initialChecked = checkboxes[0].getAttribute('aria-checked');
    fireEvent.click(checkboxes[0]);
    expect(checkboxes[0].getAttribute('aria-checked')).not.toBe(initialChecked);
  });

  it('switches to Multimodal Room Scanner tab and selects sample room scenarios', () => {
    render(<VayuMitraAI />);
    const scannerTab = screen.getByRole('button', { name: /2\. Multimodal Room Scanner/i });
    fireEvent.click(scannerTab);
    expect(
      screen.getByRole('heading', { level: 2, name: /Room Smog Leakage & Indoor Emission Hotspot Scanner/i })
    ).toBeInTheDocument();

    const pujaPreset = screen.getByRole('button', { name: /Puja Corner with Incense & Dhoop/i });
    fireEvent.click(pujaPreset);
    expect(screen.getByText(/Active Agarbatti \/ Dhoop Plume/i)).toBeInTheDocument();
  });

  it('generates bilingual and Hindi RWA WhatsApp notices on RWA tab', () => {
    render(<VayuMitraAI />);
    const rwaTab = screen.getByRole('button', { name: /3\. RWA WhatsApp Notice & Scale/i });
    fireEvent.click(rwaTab);
    expect(
      screen.getByRole('heading', { level: 2, name: /Bilingual RWA WhatsApp Smog Alert Generator/i })
    ).toBeInTheDocument();

    const hindiBtn = screen.getByRole('button', { name: 'हिंदी' });
    fireEvent.click(hindiBtn);
    expect(screen.getByText(/वायु प्रदूषण एवं स्मॉग अलर्ट/i)).toBeInTheDocument();
  });

  it('renders 24-Hour Smog & Ventilation Curve and updates hourly guidance', () => {
    render(<VayuMitraAI />);
    const timelineTab = screen.getByRole('button', { name: /4\. 24-Hr Smog & Ventilation Curve/i });
    fireEvent.click(timelineTab);
    expect(
      screen.getByRole('heading', { level: 2, name: /24-Hour Smog Curve & Safe Window-Opening Schedule/i })
    ).toBeInTheDocument();

    const morningBar = screen.getByRole('button', { name: /^6:00 hours/i });
    fireEvent.click(morningBar);
    expect(screen.getByText(/Keep Windows Sealed • HEPA High/i)).toBeInTheDocument();
  });
});