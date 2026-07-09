import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche le titre Horizon', () => {
  render(<App />);
  const titleElements = screen.getAllByText(/Horizon/i);
  expect(titleElements.length).toBeGreaterThan(0);
});
