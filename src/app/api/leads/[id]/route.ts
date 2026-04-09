import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { status, name, phone, property_interest, budget_range, preferred_location, notes } = body;

    const updateData: Record<string, unknown> = {};
    if (status) updateData.status = status;
    if (name) updateData.name = name;
    if (phone) updateData.phone = phone;
    if (property_interest) updateData.property_interest = property_interest;
    if (budget_range) updateData.budget_range = budget_range;
    if (preferred_location) updateData.preferred_location = preferred_location;
    if (notes) updateData.notes = notes;

    const { data: lead, error } = await supabaseAdmin
      .from('leads')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Supabase update error:', error);
      return NextResponse.json({ error: 'Failed to update lead' }, { status: 500 });
    }

    if (!lead) {
      return NextResponse.json({ error: 'Lead not found' }, { status: 404 });
    }

    return NextResponse.json({ lead });
  } catch (err) {
    console.error('Lead update error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const { error } = await supabaseAdmin
      .from('leads')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Supabase delete error:', error);
      return NextResponse.json({ error: 'Failed to delete lead' }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Lead delete error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}