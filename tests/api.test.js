import { describe, it, expect, vi } from 'vitest';
import { sendContactEmail } from '../src/lib/resend-contact';
import { ContactFormInput } from '../src/lib/types';

// Mock fetch globally
global.fetch = vi.fn();

describe('Resend Contact API', () => {
  const mockFormData: ContactFormInput = {
    name: 'Test User',
    email: 'test@example.com',
    message: 'Hello from test',
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('sends valid form data to Vercel serverless function', async () => {
    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ success: true }),
    });

    await sendContactEmail(mockFormData);

    expect(global.fetch).toHaveBeenCalledWith('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(mockFormData),
    });
  });

  it('throws error when API returns failure', async () => {
    (global.fetch as any).mockResolvedValueOnce({
      ok: false,
      json: () => Promise.resolve({ message: 'Failed to send message' }),
    });

    await expect(sendContactEmail(mockFormData)).rejects.toThrow('Failed to send message');
  });

  it('handles network errors gracefully', async () => {
    (global.fetch as any).mockRejectedValueOnce(new Error('Network failed'));

    await expect(sendContactEmail(mockFormData)).rejects.toThrow('Network failed');
  });

  it('validates required fields before submission', async () => {
    const invalidData = { name: '', email: 'invalid', message: 'hi' };

    (global.fetch as any).mockResolvedValueOnce({
      ok: false,
      json: () => Promise.resolve({ message: 'Invalid input' }),
    });

    await expect(sendContactEmail(invalidData)).rejects.toThrow('Failed to send message');
  });
});