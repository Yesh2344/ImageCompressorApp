import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from '../App';
import '@testing-library/jest-dom';
import * as compressModule from '../utils/compressImage';

jest.mock('../utils/compressImage');

describe('ImageCompressorApp', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders header and upload button', () => {
    render(<App />);
    expect(screen.getByText(/Image Compressor/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Upload Image/i })).toBeInTheDocument();
  });

  test('handles file selection and compression flow', async () => {
    // Mock compression to return a new Blob
    const mockCompressedFile = new File(['compressed'], 'compressed.jpg', { type: 'image/jpeg' });
    (compressModule.compressImage as jest.Mock).mockResolvedValue(mockCompressedFile);

    render(<App />);

    // Simulate file upload
    const file = new File(['dummy content'], 'test.png', { type: 'image/png' });
    const input = screen.getByLabelText(/Upload Image/i).parentElement?.querySelector('input[type="file"]') as HTMLInputElement;
    Object.defineProperty(input, 'files', {
      value: [file],
    });
    fireEvent.change(input);

    // Original preview should appear
    await waitFor(() => {
      expect(screen.getByAltText('Original preview')).toBeInTheDocument();
    });

    // Click compress
    const compressBtn = screen.getByRole('button', { name: /Compress/i });
    fireEvent.click(compressBtn);

    // Wait for compression mock
    await waitFor(() => {
      expect(compressModule.compressImage).toHaveBeenCalledTimes(1);
      expect(screen.getByAltText('Compressed preview')).toBeInTheDocument();
    });

    // Download button should appear
    expect(screen.getByRole('button', { name: /Download/i })).toBeInTheDocument();
  });
});