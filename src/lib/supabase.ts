import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'placeholder';

// Client-side (anon) Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Server-side (service role) Supabase client — bypasses RLS
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

// Types
export type LeadStatus = 'new' | 'contacted' | 'nurturing' | 'qualified' | 'scheduled' | 'converted' | 'lost';
export type AppointmentType = 'consultation' | 'viewing' | 'follow_up';
export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'no_show';

export interface Lead {
  id: string;
  email: string;
  name: string | null;
  phone: string | null;
  property_interest: string | null;
  budget_range: string | null;
  preferred_location: string | null;
  source: string;
  status: LeadStatus;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Appointment {
  id: string;
  lead_id: string;
  agent_name: string;
  scheduled_at: string;
  duration_minutes: number;
  type: AppointmentType;
  status: AppointmentStatus;
  notes: string | null;
  meeting_link: string | null;
  created_at: string;
}

export interface Payment {
  id: string;
  lead_id: string | null;
  stripe_session_id: string;
  amount_cents: number;
  currency: string;
  description: string | null;
  status: 'pending' | 'paid' | 'failed' | 'refunded';
  paid_at: string | null;
  created_at: string;
}