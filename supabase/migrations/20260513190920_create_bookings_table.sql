/*
  # Create bookings table

  1. New Tables
    - `bookings`
      - `id` (uuid, primary key)
      - `booking_number` (text) - human-readable booking ID like VVT-2026-1234
      - `customer_name` (text)
      - `customer_email` (text)
      - `customer_phone` (text)
      - `from_location` (text)
      - `to_location` (text)
      - `from_address` (text)
      - `to_address` (text)
      - `arrival_date` (text) - kept as YYYY-MM-DD string to avoid TZ shift
      - `arrival_time` (text)
      - `flight_number` (text)
      - `vehicle_type` (text)
      - `vehicle_description` (text)
      - `passengers` (int)
      - `child_seats` (int)
      - `booster_seats` (int)
      - `total_price` (numeric)
      - `payment_method` (text) - 'reserve' or 'full'
      - `payment_status` (text) - 'reserved' or 'pending_stripe'
      - `stripe_link` (text)
      - `return_trip` (boolean)
      - `return_date` (text)
      - `return_time` (text)
      - `comments` (text)
      - `created_at` (timestamptz)
  2. Security
    - Enable RLS on `bookings`
    - Allow public anonymous insert (booking form submissions are anonymous)
    - No public select/update/delete - only service role / admins can read
*/

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_number text NOT NULL DEFAULT '',
  customer_name text NOT NULL DEFAULT '',
  customer_email text NOT NULL DEFAULT '',
  customer_phone text NOT NULL DEFAULT '',
  from_location text NOT NULL DEFAULT '',
  to_location text NOT NULL DEFAULT '',
  from_address text NOT NULL DEFAULT '',
  to_address text NOT NULL DEFAULT '',
  arrival_date text NOT NULL DEFAULT '',
  arrival_time text NOT NULL DEFAULT '',
  flight_number text NOT NULL DEFAULT '',
  vehicle_type text NOT NULL DEFAULT '',
  vehicle_description text NOT NULL DEFAULT '',
  passengers integer NOT NULL DEFAULT 1,
  child_seats integer NOT NULL DEFAULT 0,
  booster_seats integer NOT NULL DEFAULT 0,
  total_price numeric NOT NULL DEFAULT 0,
  payment_method text NOT NULL DEFAULT 'reserve',
  payment_status text NOT NULL DEFAULT 'reserved',
  stripe_link text NOT NULL DEFAULT '',
  return_trip boolean NOT NULL DEFAULT false,
  return_date text NOT NULL DEFAULT '',
  return_time text NOT NULL DEFAULT '',
  comments text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert booking"
  ON bookings FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
