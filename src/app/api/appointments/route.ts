import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { createCheckoutSession } from '@/lib/stripe';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { lead_id, agent_name, scheduled_at, duration_minutes, type, notes } = body;

    if (!lead_id || !scheduled_at) {
      return NextResponse.json(
        { error: 'lead_id and scheduled_at are required' },
        { status: 400 }
      );
    }

    // Verify lead exists
    const { data: lead } = await supabaseAdmin
      .from('leads')
      .select('*')
      .eq('id', lead_id)
      .single();

    if (!lead) {
      return NextResponse.json({ error: 'Lead not found' }, { status: 404 });
    }

    // Create appointment
    const { data: appointment, error } = await supabaseAdmin
      .from('appointments')
      .insert({
        lead_id,
        agent_name: agent_name || 'Agent',
        scheduled_at,
        duration_minutes: duration_minutes || 30,
        type: type || 'consultation',
        status: 'pending',
        notes,
      })
      .select()
      .single();

    if (error) {
      console.error('Appointment insert error:', error);
      return NextResponse.json({ error: 'Failed to create appointment' }, { status: 500 });
    }

    // Update lead status
    await supabaseAdmin
      .from('leads')
      .update({ status: 'scheduled' })
      .eq('id', lead_id);

    // Create Stripe checkout session for consultation payment
    let checkoutUrl = null;
    try {
      const session = await createCheckoutSession(lead.email, lead_id);
      checkoutUrl = session.url;

      // Store payment record
      await supabaseAdmin.from('payments').insert({
        lead_id,
        stripe_session_id: session.id,
        amount_cents: 4900,
        currency: 'usd',
        description: 'Real Estate Consultation',
        status: 'pending',
      });

      // Update appointment with meeting link
      await supabaseAdmin
        .from('appointments')
        .update({ meeting_link: checkoutUrl })
        .eq('id', appointment.id);
    } catch (stripeErr) {
      console.error('Stripe checkout error:', stripeErr);
      // Don't fail appointment creation if Stripe fails
    }

    return NextResponse.json({ appointment, checkout_url: checkoutUrl }, { status: 201 });
  } catch (err) {
    console.error('Appointment creation error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const lead_id = searchParams.get('lead_id');
    const status = searchParams.get('status');

    let query = supabaseAdmin
      .from('appointments')
      .select('*, leads(email, name)')
      .order('scheduled_at', { ascending: true });

    if (lead_id) query = query.eq('lead_id', lead_id);
    if (status) query = query.eq('status', status);

    const { data: appointments, error } = await query;

    if (error) {
      console.error('Supabase query error:', error);
      return NextResponse.json({ error: 'Failed to fetch appointments' }, { status: 500 });
    }

    return NextResponse.json({ appointments });
  } catch (err) {
    console.error('Appointment fetch error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}