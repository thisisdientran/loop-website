import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const productId = process.env.FREEMIUS_PRODUCT_ID;
  if (!productId) return NextResponse.json({ error: 'Freemius is not configured on this deployment.' }, { status: 503 });

  const body = await request.json().catch(() => null) as { licenseKey?: string; email?: string; name?: string } | null;
  if (!body?.licenseKey || !body.email || !body.name) return NextResponse.json({ error: 'Name, purchase email, and license key are required.' }, { status: 400 });

  const [firstName, ...rest] = body.name.trim().split(/\s+/);
  const response = await fetch(`https://api.freemius.com/v1/products/${encodeURIComponent(productId)}/licenses/activate.json`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ uid: crypto.randomUUID().replaceAll('-', ''), license_key: body.licenseKey.trim(), title: 'Loop macOS app', first_name: firstName, last_name: rest.join(' ') || firstName, user_email: body.email.trim() }),
  });
  const data = await response.json().catch(() => null) as { response?: { error?: { message?: string } } } | null;
  if (!response.ok || data?.response?.error) return NextResponse.json({ error: data?.response?.error?.message ?? 'Freemius could not activate this license.' }, { status: 400 });
  return NextResponse.json({ ok: true });
}
