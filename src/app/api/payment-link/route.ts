import { NextResponse } from 'next/server';
import { createPaymentLink } from '@/lib/stripe';

export async function GET() {
  try {
    const paymentLink = await createPaymentLink();
    return NextResponse.json({ url: paymentLink.url });
  } catch (err) {
    console.error('Payment link creation error:', err);
    return NextResponse.json({ error: 'Failed to create payment link' }, { status: 500 });
  }
}