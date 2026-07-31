-- ============================================================
-- Migration 003: Create catering_enquiries table
-- ============================================================

CREATE TABLE catering_enquiries (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  name          TEXT NOT NULL,
  phone         TEXT NOT NULL,
  email         TEXT,
  event_date    DATE NOT NULL,
  guest_count   INTEGER NOT NULL CHECK (guest_count > 0),
  message       TEXT,
  status        TEXT NOT NULL DEFAULT 'new'
                  CHECK (status IN ('new', 'contacted', 'confirmed', 'closed')),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_catering_event_date ON catering_enquiries(event_date);

CREATE TRIGGER trg_catering_updated BEFORE UPDATE ON catering_enquiries
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- RLS
ALTER TABLE catering_enquiries ENABLE ROW LEVEL SECURITY;

-- Anyone can submit a catering enquiry
CREATE POLICY "catering_anon_insert" ON catering_enquiries
  FOR INSERT TO anon WITH CHECK (user_id IS NULL);

CREATE POLICY "catering_auth_insert" ON catering_enquiries
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

-- Only admins can read/manage
CREATE POLICY "catering_admin_read" ON catering_enquiries
  FOR SELECT TO authenticated USING (is_admin());

CREATE POLICY "catering_admin_update" ON catering_enquiries
  FOR UPDATE TO authenticated USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "catering_admin_delete" ON catering_enquiries
  FOR DELETE TO authenticated USING (is_admin());

COMMENT ON TABLE catering_enquiries IS 'Catering service requests from customers.';
