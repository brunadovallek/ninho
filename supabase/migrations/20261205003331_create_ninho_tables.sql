/*
# Create Ninho babysitting app tables

1. New Tables
- `nannies` — babysitter profiles shown in the app (name, photo, contact, location, rate, rating, experience, bio, credentials, availability summary, filter flags, verified badges, specialties list).
- `reviews` — reviews attached to a nanny (author, context, rating 1-5, text, review date).
- `availability_days` — weekly availability grid per nanny (day label, status: full/morning/afternoon/busy/free, slots text).
- `favorites` — nanny ids the user favorited (single row, id fixed to 1).
- `chat_messages` — messages per chat thread, keyed by nanny id (sender: me/them, text, time, creation timestamp).
- `hire_requests` — hire requests sent to nannies (nanny id, date, period, hours, notes, status: pendente/aceita/recusada).

2. Modified Tables
- None.

3. Security
- RLS enabled on every table.
- The app has NO sign-in, so all data is intentionally shared/single-tenant: policies target `anon, authenticated` with `USING (true)` / `WITH CHECK (true)`, four separate policies per table (select/insert/update/delete).
- Explicit GRANTs to `anon` and `authenticated` for the verbs the app uses.
- `nannies` is seed/read-only data for the client: SELECT only.

4. Important Notes
- `nannies.data` is a JSONB column mirroring the frontend Nanny type so complex nested content (specialties, schedules) can be stored without extra joins.
- `favorites` uses a fixed id ("me") so the single-tenant app always has one row to update.
- All inserts/updates allowed so the client can persist chats, favorites, and hire requests.
*/

CREATE TABLE IF NOT EXISTS public.nannies (
  id text PRIMARY KEY,
  data jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nanny_id text NOT NULL REFERENCES public.nannies(id) ON DELETE CASCADE,
  author text NOT NULL,
  initial text NOT NULL,
  context text NOT NULL,
  rating numeric NOT NULL CHECK (rating >= 1 AND rating <= 5),
  text text NOT NULL,
  date text NOT NULL,
  date_label text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.availability_days (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nanny_id text NOT NULL REFERENCES public.nannies(id) ON DELETE CASCADE,
  day text NOT NULL,
  status text NOT NULL CHECK (status IN ('full','morning','afternoon','busy','free')),
  slots text,
  position int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.favorites (
  id text PRIMARY KEY DEFAULT 'me',
  nanny_ids text[] NOT NULL DEFAULT '{}',
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.chat_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nanny_id text NOT NULL REFERENCES public.nannies(id) ON DELETE CASCADE,
  sender text NOT NULL CHECK (sender IN ('me','them')),
  text text NOT NULL,
  time text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.hire_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nanny_id text NOT NULL REFERENCES public.nannies(id) ON DELETE CASCADE,
  date text NOT NULL,
  period text NOT NULL,
  hours int NOT NULL,
  notes text,
  status text NOT NULL DEFAULT 'pendente' CHECK (status IN ('pendente','aceita','recusada')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_reviews_nanny ON public.reviews(nanny_id);
CREATE INDEX IF NOT EXISTS idx_availability_nanny ON public.availability_days(nanny_id);
CREATE INDEX IF NOT EXISTS idx_chat_nanny ON public.chat_messages(nanny_id);
CREATE INDEX IF NOT EXISTS idx_hire_nanny ON public.hire_requests(nanny_id);

ALTER TABLE public.nannies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.availability_days ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hire_requests ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.nannies TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.reviews TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.availability_days TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.favorites TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.chat_messages TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.hire_requests TO anon, authenticated;

DROP POLICY IF EXISTS "nannies_select" ON public.nannies;
CREATE POLICY "nannies_select" ON public.nannies FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "reviews_select" ON public.reviews;
CREATE POLICY "reviews_select" ON public.reviews FOR SELECT
TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "reviews_insert" ON public.reviews;
CREATE POLICY "reviews_insert" ON public.reviews FOR INSERT
TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "reviews_update" ON public.reviews;
CREATE POLICY "reviews_update" ON public.reviews FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "reviews_delete" ON public.reviews;
CREATE POLICY "reviews_delete" ON public.reviews FOR DELETE
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "availability_select" ON public.availability_days;
CREATE POLICY "availability_select" ON public.availability_days FOR SELECT
TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "availability_insert" ON public.availability_days;
CREATE POLICY "availability_insert" ON public.availability_days FOR INSERT
TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "availability_update" ON public.availability_days;
CREATE POLICY "availability_update" ON public.availability_days FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "availability_delete" ON public.availability_days;
CREATE POLICY "availability_delete" ON public.availability_days FOR DELETE
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "favorites_select" ON public.favorites;
CREATE POLICY "favorites_select" ON public.favorites FOR SELECT
TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "favorites_insert" ON public.favorites;
CREATE POLICY "favorites_insert" ON public.favorites FOR INSERT
TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "favorites_update" ON public.favorites;
CREATE POLICY "favorites_update" ON public.favorites FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "favorites_delete" ON public.favorites;
CREATE POLICY "favorites_delete" ON public.favorites FOR DELETE
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "chat_select" ON public.chat_messages;
CREATE POLICY "chat_select" ON public.chat_messages FOR SELECT
TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "chat_insert" ON public.chat_messages;
CREATE POLICY "chat_insert" ON public.chat_messages FOR INSERT
TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "chat_update" ON public.chat_messages;
CREATE POLICY "chat_update" ON public.chat_messages FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "chat_delete" ON public.chat_messages;
CREATE POLICY "chat_delete" ON public.chat_messages FOR DELETE
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "hire_select" ON public.hire_requests;
CREATE POLICY "hire_select" ON public.hire_requests FOR SELECT
TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "hire_insert" ON public.hire_requests;
CREATE POLICY "hire_insert" ON public.hire_requests FOR INSERT
TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "hire_update" ON public.hire_requests;
CREATE POLICY "hire_update" ON public.hire_requests FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "hire_delete" ON public.hire_requests;
CREATE POLICY "hire_delete" ON public.hire_requests FOR DELETE
TO anon, authenticated USING (true);
