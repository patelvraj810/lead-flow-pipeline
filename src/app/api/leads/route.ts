import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, name, phone, property_interest, budget_range, preferred_location, source } = body;

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    // Check for duplicate
    const { data: existing } = await supabaseAdmin
      .from('leads')
      .select('id, status')
      .eq('email', email)
      .single();

    if (existing) {
      return NextResponse.json({
        message: 'Lead already exists',
        lead: existing,
        status: 'duplicate',
      });
    }

    // Create new lead
    const { data: lead, error } = await supabaseAdmin
      .from('leads')
      .insert({
        email,
        name,
        phone,
        property_interest,
        budget_range,
        preferred_location,
        source: source || 'website',
        status: 'new',
      })
      .select()
      .single();

    if (error) {
      console.error('Supabase insert error:', error);
      return NextResponse.json({ error: 'Failed to create lead' }, { status: 500 });
    }

    // TODO: Trigger nurture sequence (Step 1: Welcome email)
    // This would be handled by a background job / cron

    return NextResponse.json({ lead, status: 'created' }, { status: 201 });
  } catch (err) {
    console.error('Lead capture error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const limit = parseInt(searchParams.get('limit') || '50');
    const offset = parseInt(searchParams.get('offset') || '0');

    let query = supabaseAdmin
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (status) {
      query = query.eq('status', status);
    }

    const { data: leads, error } = await query;

    if (error) {
      console.error('Supabase query error:', error);
      return NextResponse.json({ error: 'Failed to fetch leads' }, { status: 500 });
    }

    return NextResponse.json({ leads });
  } catch (err) {
    console.error('Lead fetch error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}