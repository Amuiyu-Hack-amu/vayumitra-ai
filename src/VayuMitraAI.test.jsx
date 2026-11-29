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

  it('switches between AI Routine, Room Scanner, and RWA Impact tabs', () => {
    render(<VayuMitraAI />);
    const scannerTab = screen.getByRole('button', { name: /2\. Multimodal Room Scanner/i });
    fireEvent.click(scannerTab);
    expect(
      screen.getByRole('heading', { level: 2, name: /Room Smog Leakage & Indoor Emission Hotspot Scanner/i })
    ).toBeInTheDocument();
  });

  it('opens Explainable AI (XAI) reasoning drawer on click', () => {
    render(<VayuMitraAI />);
    const xaiButton = screen.getByRole('button', { name: /How Gemini Calculated This/i });
    fireEvent.click(xaiButton);
    expect(
      screen.getByText(/Explainable AI \(XAI\) • Prompt & Emission Math Transparency/i)
    ).toBeInTheDocument();
  });

  it('generates bilingual RWA WhatsApp notice on RWA tab', () => {
    render(<VayuMitraAI />);
    const rwaTab = screen.getByRole('button', { name: /3\. RWA WhatsApp Notice & Scale/i });
    fireEvent.click(rwaTab);
    expect(
      screen.getByRole('heading', { level: 2, name: /Bilingual RWA WhatsApp Smog Alert Generator/i })
    ).toBeInTheDocument();
  });
});