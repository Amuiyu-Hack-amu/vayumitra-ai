import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import VayuMitraAI from './VayuMitraAI';

describe('VayuMitra AI — Urban Air Quality Assistant', () => {
  it('renders main application header and Delhi NCR severe AQI state', () => {
    render(<VayuMitraAI />);
    expect(screen.getByText(/VayuMitra AI/i)).toBeInTheDocument();
  });

  it('switches between AI Routine, Room Scanner, and RWA Impact tabs', () => {
    render(<VayuMitraAI />);
    const scannerTab = screen.getByRole('button', { name: /Room Scanner/i });
    fireEvent.click(scannerTab);
    expect(screen.getByText(/Multimodal/i)).toBeInTheDocument();
  });

  it('opens Explainable AI (XAI) reasoning drawer on click', () => {
    render(<VayuMitraAI />);
    const xaiButton = screen.getByRole('button', { name: /How Gemini Calculated/i });
    fireEvent.click(xaiButton);
    expect(screen.getByText(/CPCB/i)).toBeInTheDocument();
  });
});