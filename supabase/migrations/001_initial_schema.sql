-- ============================================================
-- Job Board SaaS — Initial Schema
-- Run this in your Supabase SQL Editor or via the Database panel
-- ============================================================

-- PROFILES TABLE
CREATE TABLE IF NOT EXISTS public.profiles (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name        TEXT NOT NULL DEFAULT '',
  bio         TEXT,
  photo_url   TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT profiles_user_id_key UNIQUE (user_id)
);

-- LISTINGS TABLE
CREATE TABLE IF NOT EXISTS public.listings (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title           TEXT NOT NULL,
  description     TEXT NOT NULL DEFAULT '',
  location        TEXT,
  salary_range    TEXT,
  employment_type TEXT,
  is_active       BOOLEAN NOT NULL DEFAULT true,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.listings ENABLE ROW LEVEL SECURITY;

-- PROFILES: Anyone can read profiles (public listing page)
CREATE POLICY "profiles_anon_select"
  ON public.profiles FOR SELECT
  TO anon, authenticated
  USING (true);

-- PROFILES: Users can insert/update/delete their own profile
CREATE POLICY "profiles_owner_insert"
  ON public.profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "profiles_owner_update"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "profiles_owner_delete"
  ON public.profiles FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- LISTINGS: Anyone can read active listings
CREATE POLICY "listings_anon_select"
  ON public.listings FOR SELECT
  TO anon, authenticated
  USING (true);

-- LISTINGS: Authenticated users can insert
CREATE POLICY "listings_owner_insert"
  ON public.listings FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- LISTINGS: Owners can update their own listings
CREATE POLICY "listings_owner_update"
  ON public.listings FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- LISTINGS: Owners can delete their own listings
CREATE POLICY "listings_owner_delete"
  ON public.listings FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- ============================================================
-- STORAGE BUCKET for avatars
-- ============================================================
-- Run these separately if the bucket does not yet exist:

-- INSERT INTO storage.buckets (id, name, public)
-- VALUES ('avatars', 'avatars', true)
-- ON CONFLICT (id) DO NOTHING;

-- CREATE POLICY "avatars_public_read"
--   ON storage.objects FOR SELECT
--   TO anon, authenticated
--   USING (bucket_id = 'avatars');

-- CREATE POLICY "avatars_auth_upload"
--   ON storage.objects FOR INSERT
--   TO authenticated
--   WITH CHECK (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);

-- CREATE POLICY "avatars_auth_update"
--   ON storage.objects FOR UPDATE
--   TO authenticated
--   USING (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);

-- CREATE POLICY "avatars_auth_delete"
--   ON storage.objects FOR DELETE
--   TO authenticated
--   USING (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);
