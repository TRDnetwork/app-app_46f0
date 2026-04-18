```ts
// SECURITY FIX: Serverless function to securely send email via Resend
// This prevents API key exposure in client-side code
import { NextApiRequest, NextApiResponse } from 'next/server';
import { z } from 'zod';

// Input validation schema
const bodySchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  message: z.string().min(10),
});

// Simple rate limiting store (in-memory, for demo — use Redis in production)
const rateLimitStore: Record<string, { count: number; timestamp: number }> = {};

const RATE_LIMIT_WINDOW = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS = 5;

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
  const key = Array.isArray(ip) ? ip[0] : ip;

  const now = Date.now();
  const record = rateLimitStore[key] || { count: 0, timestamp: now };

  // Reset counter if outside window
  if (now - record.timestamp > RATE_LIMIT_WINDOW) {
    rateLimitStore[key] = { count: 1, timestamp: now };
  } else {
    rateLimitStore[key].count++;
    if (record.count >= MAX_REQUESTS) {
      return res.status(429).json({ error: 'Too many requests' });
    }
  }

  // Validate input
  const result = bodySchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: 'Invalid input' });
  }

  const { name, email, message } = result.data;

  // Sanitize message (basic replacement — use DOMPurify in production)
  const sanitizedMessage = message.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');

  try {
    // Use environment variable for API key
    const API_KEY = process.env.RESEND_API_KEY;
    if (!API_KEY) {
      console.error('RESEND_API_KEY is not set');
      return res.status(500).json({ error: 'Server configuration error' });
    }

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: ['you@yourdomain.com'],
        subject: `New message from ${name}`,
        text: `Email: ${email}\n\nMessage: ${sanitizedMessage}`,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error('Resend API error:', error);
      return res.status(500).json({ error: 'Failed to send email' });
    }

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Server error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

// SECURITY FIX: Add CORS headers
export const config = {
  api: {
    bodyParser: true,
  },
};

// Middleware-like CORS (Vercel doesn't support middleware in this format)
// This is handled via vercel.json or next.config.js in real app
```