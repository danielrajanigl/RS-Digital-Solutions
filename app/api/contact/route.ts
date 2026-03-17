import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const schema = z.object({
  name:    z.string().min(2).max(100),
  email:   z.string().email(),
  service: z.string().min(1).max(100),
  budget:  z.string().max(50).optional(),
  message: z.string().min(15).max(3000),
  privacy: z.literal(true),
});

// Simple in-memory rate limiter (use Redis in production)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now   = Date.now();
  const limit = 3; // max requests per window
  const window = 60_000; // 1 minute

  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + window });
    return true;
  }
  if (entry.count >= limit) return false;
  entry.count++;
  return true;
}

export async function POST(req: NextRequest) {
  // Rate limit
  const ip = req.headers.get('x-forwarded-for') ?? 'unknown';
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: 'Zu viele Anfragen. Bitte warten Sie einen Moment.' },
      { status: 429 },
    );
  }

  // Parse & validate
  let body: unknown;
  try { body = await req.json(); }
  catch { return NextResponse.json({ error: 'Ungültige Anfrage.' }, { status: 400 }); }

  const result = schema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: 'Validierungsfehler.', details: result.error.flatten() }, { status: 422 });
  }

  const { name, email, service, budget, message } = result.data;

  // ─── Send Email ───────────────────────────────────────────────────────────
  // Replace with your preferred email provider:
  // - Resend: https://resend.com (recommended)
  // - Nodemailer with SMTP
  // - SendGrid, Mailgun, etc.
  //
  // Example with Resend:
  //
  // import { Resend } from 'resend';
  // const resend = new Resend(process.env.RESEND_API_KEY);
  //
  // await resend.emails.send({
  //   from: 'RS Creative <no-reply@rs-creative.de>',
  //   to: ['hello@rs-creative.de'],
  //   replyTo: email,
  //   subject: `Neue Anfrage: ${service} – ${name}`,
  //   html: `
  //     <h2>Neue Kontaktanfrage</h2>
  //     <p><strong>Name:</strong> ${name}</p>
  //     <p><strong>E-Mail:</strong> ${email}</p>
  //     <p><strong>Leistung:</strong> ${service}</p>
  //     <p><strong>Budget:</strong> ${budget ?? '–'}</p>
  //     <p><strong>Nachricht:</strong></p>
  //     <p>${message.replace(/\n/g, '<br>')}</p>
  //   `,
  // });

  // For now: log to console (replace with actual email sending above)
  console.log('[Contact Form Submission]', { name, email, service, budget, message: message.slice(0, 50) + '…' });

  return NextResponse.json({ success: true }, { status: 200 });
}
