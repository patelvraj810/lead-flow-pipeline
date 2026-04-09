import Stripe from 'stripe';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder', {
  apiVersion: '2025-04-30.basil' as any,
});

// Default consultation fee: $49
export const CONSULTATION_PRICE_ID = process.env.STRIPE_CONSULTATION_PRICE_ID;

export async function createCheckoutSession(
  leadEmail: string,
  leadId: string,
  priceId?: string
) {
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    payment_method_types: ['card'],
    customer_email: leadEmail,
    line_items: priceId
      ? [{ price: priceId, quantity: 1 }]
      : [{
          price_data: {
            currency: 'usd',
            unit_amount: 4900, // $49.00
            product_data: {
              name: 'Real Estate Consultation',
              description: 'One-on-one consultation with a real estate agent',
            },
          },
          quantity: 1,
        }],
    metadata: {
      lead_id: leadId,
    },
    success_url: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/dashboard?payment=success`,
    cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/dashboard?payment=cancelled`,
  });

  return session;
}

export async function createPaymentLink() {
  const paymentLink = await stripe.paymentLinks.create({
    line_items: [{
      price_data: {
        currency: 'usd',
        unit_amount: 4900,
        product_data: {
          name: 'Real Estate Consultation',
          description: 'One-on-one consultation with a real estate agent',
        },
      },
      quantity: 1,
    }],
  });

  return paymentLink;
}