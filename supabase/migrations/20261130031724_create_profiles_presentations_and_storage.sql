/*
# Create profiles and presentations tables with RLS and Storage

Creates the database backend for the Presentation LMS app:
a per-user profile table, a presentations metadata table, and
a private Storage bucket for uploaded files.

## 1. New Tables

### profiles
- id (uuid, primary key) — references auth.users.id, ON DELETE CASCADE.
- full_name (text, not null) — the user's display name, captured at signup.
- university (text, nullable) — optional university/affiliation.
- created_at (timestamptz, default now()) — when the profile was created.

### presentations
- id (uuid, primary key, default gen_random_uuid()) — unique file record.
- user_id (uuid, not null, default auth.uid()) — references auth.users.id.
- title (text, not null) — the presentation title entered by the user.
- subject (text, not null) — the academic subject category.
- file_name (text, not null) — the original file name.
- file_path (text, not null) — the Storage object path.
- file_type (text, not null) — the file extension (pdf, ppt, pptx, etc.).
- created_at (timestamptz, default now()) — when the record was uploaded.

## 2. Auto-profile creation
A PL/pgSQL function + trigger automatically inserts a row into profiles
whenever a new user registers in auth.users. Reads full_name from signup metadata.

## 3. Security — Row Level Security
Both tables have RLS ENABLED. All policies target authenticated role.
4 policies per table (SELECT, INSERT, UPDATE, DELETE), each scoped to auth.uid().

## 4. Grants
- profiles: GRANT SELECT, INSERT, UPDATE, DELETE TO authenticated.
- presentations: GRANT SELECT, INSERT, UPDATE, DELETE TO authenticated.
- handle_new_user function: SECURITY DEFINER, EXECUTE revoked from PUBLIC/anon.

## 5. Storage
- Private bucket named "presentations".
- Storage policies enforce per-user folder isolation using foldername(name)[1] = auth.uid().

## 6. Important Notes
- Email confirmation OFF by default; trigger fires on user creation regardless.
- user_id defaults to auth.uid() so client inserts omitting user_id succeed.
- No service-role or secret keys used in the app.
*/

-- ============================================================
-- 1. profiles table
-- ============================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  university text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles TO authenticated;

DROP POLICY IF EXISTS "profiles_select_own" ON public.profiles;
CREATE POLICY "profiles_select_own"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

DROP POLICY IF EXISTS "profiles_insert_own" ON public.profiles;
CREATE POLICY "profiles_insert_own"
  ON public.profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "profiles_update_own" ON public.profiles;
CREATE POLICY "profiles_update_own"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "profiles_delete_own" ON public.profiles;
CREATE POLICY "profiles_delete_own"
  ON public.profiles FOR DELETE
  TO authenticated
  USING (auth.uid() = id);

-- ============================================================
-- 2. presentations table
-- ============================================================
CREATE TABLE IF NOT EXISTS public.presentations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  subject text NOT NULL,
  file_name text NOT NULL,
  file_path text NOT NULL,
  file_type text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.presentations ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.presentations TO authenticated;

DROP POLICY IF EXISTS "presentations_select_own" ON public.presentations;
CREATE POLICY "presentations_select_own"
  ON public.presentations FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "presentations_insert_own" ON public.presentations;
CREATE POLICY "presentations_insert_own"
  ON public.presentations FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "presentations_update_own" ON public.presentations;
CREATE POLICY "presentations_update_own"
  ON public.presentations FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "presentations_delete_own" ON public.presentations;
CREATE POLICY "presentations_delete_own"
  ON public.presentations FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- ============================================================
-- 3. Auto-create profile on signup (trigger + function)
-- ============================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', '')
  );
  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.handle_new_user() TO authenticated;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- ============================================================
-- 4. Storage bucket + policies
-- ============================================================
INSERT INTO storage.buckets (id, name, public)
VALUES ('presentations', 'presentations', false)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "presentations_storage_select_own" ON storage.objects;
CREATE POLICY "presentations_storage_select_own"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'presentations'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

DROP POLICY IF EXISTS "presentations_storage_insert_own" ON storage.objects;
CREATE POLICY "presentations_storage_insert_own"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'presentations'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

DROP POLICY IF EXISTS "presentations_storage_update_own" ON storage.objects;
CREATE POLICY "presentations_storage_update_own"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'presentations'
    AND (storage.foldername(name))[1] = auth.uid()::text
  )
  WITH CHECK (
    bucket_id = 'presentations'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

DROP POLICY IF EXISTS "presentations_storage_delete_own" ON storage.objects;
CREATE POLICY "presentations_storage_delete_own"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'presentations'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );
