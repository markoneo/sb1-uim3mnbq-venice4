import { supabase } from '../lib/supabase';

export interface BookingRecord {
  booking_number: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  from_location: string;
  to_location: string;
  from_address?: string;
  to_address?: string;
  arrival_date: string;
  arrival_time: string;
  flight_number?: string;
  vehicle_type: string;
  vehicle_description: string;
  passengers: number;
  child_seats?: number;
  booster_seats?: number;
  total_price: number;
  payment_method: 'reserve' | 'full';
  payment_status: 'reserved' | 'pending_stripe';
  stripe_link?: string;
  return_trip?: boolean;
  return_date?: string;
  return_time?: string;
  comments?: string;
}

export async function saveBooking(record: BookingRecord) {
  const { data, error } = await supabase
    .from('bookings')
    .insert([record])
    .select()
    .maybeSingle();

  if (error) {
    console.error('Failed to persist booking:', error);
    return { success: false, error };
  }
  return { success: true, data };
}
