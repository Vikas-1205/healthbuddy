-- 1. Profiles Table (Extends auth.users)
create table if not exists public.profiles (
  id uuid references auth.users not null primary key,
  email text,
  full_name text,
  role text check (role in ('patient', 'doctor')) default 'patient',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Doctors Table
create table if not exists public.doctors (
  id uuid default gen_random_uuid() primary key,
  profile_id uuid references public.profiles(id),
  name text not null,
  specialty text not null,
  experience text,
  fee text,
  image_url text,
  bio text,
  availability jsonb default '{"days": ["Mon", "Tue", "Wed", "Thu", "Fri"], "hours": "09:00 AM - 05:00 PM"}'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone
);

-- 3. Appointments Table
create table if not exists public.appointments (
  id uuid default gen_random_uuid() primary key,
  patient_id uuid references public.profiles(id) not null,
  doctor_id uuid references public.doctors(id) not null,
  date timestamp with time zone not null,
  status text check (status in ('Upcoming', 'Completed', 'Cancelled')) default 'Upcoming',
  type text default 'Video',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. Enable RLS
alter table public.profiles enable row level security;
alter table public.doctors enable row level security;
alter table public.appointments enable row level security;

-- 5. Policies
-- Profiles
drop policy if exists "Public profiles are viewable by everyone." on profiles;
create policy "Public profiles are viewable by everyone." on profiles for select using (true);

drop policy if exists "Users can insert their own profile." on profiles;
create policy "Users can insert their own profile." on profiles for insert with check (auth.uid() = id);

drop policy if exists "Users can update own profile." on profiles;
create policy "Users can update own profile." on profiles for update using (auth.uid() = id);

-- Doctors
drop policy if exists "Doctors are viewable by everyone." on doctors;
create policy "Doctors are viewable by everyone." on doctors for select using (true);

drop policy if exists "Doctors can update own profile." on doctors;
create policy "Doctors can update own profile." on doctors for update using (auth.uid() = profile_id);

drop policy if exists "Users can insert own doctor profile." on doctors;
create policy "Users can insert own doctor profile." on doctors for insert with check (auth.uid() = profile_id);

-- Appointments
drop policy if exists "Users can view own appointments." on appointments;
create policy "Users can view own appointments." on appointments for select using (auth.uid() = patient_id);

drop policy if exists "Doctors can view assigned appointments." on appointments;
create policy "Doctors can view assigned appointments." on appointments for select using (auth.uid() IN (SELECT profile_id FROM doctors WHERE id = doctor_id));

drop policy if exists "Users can insert own appointments." on appointments;
create policy "Users can insert own appointments." on appointments for insert with check (auth.uid() = patient_id);

drop policy if exists "Users can update own appointments." on appointments;
create policy "Users can update own appointments." on appointments for update using (auth.uid() = patient_id);

-- 6. SEED DATA (Dummy Doctors)
INSERT INTO public.doctors (name, specialty, experience, fee, image_url)
VALUES 
('Dr. Anjali Sharma', 'Cardiologist', '12 Years', '₹1500', 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=200&auto=format&fit=crop'),
('Dr. Michael Chen', 'Dermatologist', '8 Years', '₹1200', 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=200&auto=format&fit=crop'),
('Dr. Sarah Johnson', 'Pediatrician', '15 Years', '₹1000', 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=200&auto=format&fit=crop'),
('Dr. Robert Wilson', 'Orthopedic', '20 Years', '₹2000', 'https://images.unsplash.com/photo-1537368910025-bc005fbed168?q=80&w=200&auto=format&fit=crop'),
('Dr. Emily Davis', 'Psychiatrist', '10 Years', '₹1800', 'https://images.unsplash.com/photo-1622253696505-64db581e225d?q=80&w=200&auto=format&fit=crop')
ON CONFLICT DO NOTHING;

-- 7. Triggers for Automatic Profile Creation
create or replace function public.handle_new_user()
returns trigger as $$
declare
  is_doctor boolean := false;
  user_role text := 'patient';
begin
  -- Check for Doctor Key (Simple Match)
  IF new.raw_user_meta_data->>'doctor_key' = 'HB2025' THEN
    is_doctor := true;
    user_role := 'doctor';
  END IF;

  -- Insert Profile
  insert into public.profiles (id, email, full_name, role)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name', user_role);

  -- Not handling conflict for profiles to allow "first time" creation, 
  -- but safety against duplicate calls usually handled by Trigger behavior.

  -- If Doctor, Create Doctor Entry
  IF is_doctor THEN
    insert into public.doctors (profile_id, name, specialty, fee, image_url)
    values (
      new.id, 
      coalesce(new.raw_user_meta_data->>'full_name', 'Doctor'),
      'General Physician', 
      '₹500', 
      'https://github.com/shadcn.png' 
    ) 
    on conflict do nothing; -- idempotent
  END IF;

  return new;
end;
$$ language plpgsql security definer;

-- Trigger the function every time a user is created
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 8. RETROACTIVE FIX (Run this once to fix existing users who are stuck)
insert into public.profiles (id, email, full_name)
select id, email, raw_user_meta_data->>'full_name'
from auth.users
on conflict (id) do nothing;

-- 9. FORCE UPDATE CONSTRAINTS (Fixes "check constraint" errors if table existed properly)
alter table public.appointments drop constraint if exists appointments_status_check;
alter table public.appointments add constraint appointments_status_check 
  check (status in ('Upcoming', 'Completed', 'Cancelled'));

-- 10. PHASE 2 MIGRATION: Add Bio and Availability and Updated_At
alter table public.doctors add column if not exists availability jsonb default '{"days": ["Mon", "Tue", "Wed", "Thu", "Fri"], "hours": "09:00 AM - 05:00 PM"}'::jsonb;
alter table public.doctors add column if not exists updated_at timestamp with time zone;

-- 11. FIX: Add Unique Constraint to Doctors profile_id for UPSERT support
alter table public.doctors drop constraint if exists doctors_profile_id_key;
alter table public.doctors add constraint doctors_profile_id_key unique (profile_id);

-- HELPER: Promote a user to Doctor (Run this with your email)
/*
UPDATE public.profiles SET role = 'doctor' WHERE email = 'your-email@example.com';

INSERT INTO public.doctors (profile_id, name, specialty, fee, image_url)
SELECT id, raw_user_meta_data->>'full_name', 'General Physician', '₹500', 'https://github.com/shadcn.png'
FROM auth.users WHERE email = 'your-email@example.com'
ON CONFLICT (profile_id) DO NOTHING;
*/

-- 12. Prescriptions Table
create table if not exists public.prescriptions (
  id uuid default gen_random_uuid() primary key,
  doctor_id uuid references public.doctors(id) not null,
  patient_name text not null,
  patient_age_sex text,
  diagnosis text,
  advice text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 13. Prescription Medicines Table
create table if not exists public.prescription_medicines (
  id uuid default gen_random_uuid() primary key,
  prescription_id uuid references public.prescriptions(id) on delete cascade not null,
  name text not null,
  dosage text,
  frequency text,
  duration text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 14. Prescriptions RLS
alter table public.prescriptions enable row level security;
alter table public.prescription_medicines enable row level security;

-- Policies for Prescriptions
drop policy if exists "Doctors can insert own prescriptions." on prescriptions;
create policy "Doctors can insert own prescriptions." on prescriptions for insert with check (
  auth.uid() IN (SELECT profile_id FROM doctors WHERE id = doctor_id)
);

drop policy if exists "Doctors can view own prescriptions." on prescriptions;
create policy "Doctors can view own prescriptions." on prescriptions for select using (
  auth.uid() IN (SELECT profile_id FROM doctors WHERE id = doctor_id)
);

-- Policies for Prescription Medicines
drop policy if exists "Doctors can insert medicines for own prescriptions." on prescription_medicines;
create policy "Doctors can insert medicines for own prescriptions." on prescription_medicines for insert with check (
  prescription_id IN (
    SELECT id FROM prescriptions WHERE doctor_id IN (
      SELECT id FROM doctors WHERE profile_id = auth.uid()
    )
  )
);

drop policy if exists "Doctors can view medicines for own prescriptions." on prescription_medicines;
create policy "Doctors can view medicines for own prescriptions." on prescription_medicines for select using (
  prescription_id IN (
    SELECT id FROM prescriptions WHERE doctor_id IN (
      SELECT id FROM doctors WHERE profile_id = auth.uid()
    )
  )
);

