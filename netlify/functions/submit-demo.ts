import type { Handler, HandlerEvent, HandlerContext } from '@netlify/functions';

interface DemoPayload {
  name: string;
  phone: string;
  company?: string;
  role?: string;
  date: string;
}

export const handler: Handler = async (event: HandlerEvent, _context: HandlerContext) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error('GOOGLE_SHEETS_WEBHOOK_URL is not set');
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Server configuration error' }),
      headers: { 'Content-Type': 'application/json' },
    };
  }

  let payload: DemoPayload;
  try {
    payload = JSON.parse(event.body ?? '{}');
  } catch {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: 'Invalid JSON' }),
      headers: { 'Content-Type': 'application/json' },
    };
  }

  const { name, phone, company, role, date } = payload;
  if (!name?.trim() || !phone?.trim()) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: 'Name and phone are required' }),
      headers: { 'Content-Type': 'application/json' },
    };
  }

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: name.trim(),
        phone: phone.trim(),
        company: company?.trim() ?? '',
        role: role ?? '',
        date: date || new Date().toISOString(),
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      console.error('Webhook error:', res.status, text);
      return {
        statusCode: 502,
        body: JSON.stringify({ error: 'Webhook failed' }),
        headers: { 'Content-Type': 'application/json' },
      };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true }),
      headers: { 'Content-Type': 'application/json' },
    };
  } catch (err) {
    console.error('submit-demo error:', err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Request failed' }),
      headers: { 'Content-Type': 'application/json' },
    };
  }
};
