-- ============================================================
-- Saffron Kitchen — Row Level Security Policies
-- Migration 002: Enable RLS and define access rules
-- ============================================================

-- Helper: check if the current user is an admin
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM admin_users WHERE auth_id = auth.uid()
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE;

-- ============================================================
-- menu_categories — public read, admin write
-- ============================================================
ALTER TABLE menu_categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "menu_categories_public_read" ON menu_categories
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "menu_categories_admin_insert" ON menu_categories
  FOR INSERT TO authenticated WITH CHECK (is_admin());

CREATE POLICY "menu_categories_admin_update" ON menu_categories
  FOR UPDATE TO authenticated USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "menu_categories_admin_delete" ON menu_categories
  FOR DELETE TO authenticated USING (is_admin());

-- ============================================================
-- menu_items — public read, admin write
-- ============================================================
ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "menu_items_public_read" ON menu_items
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "menu_items_admin_insert" ON menu_items
  FOR INSERT TO authenticated WITH CHECK (is_admin());

CREATE POLICY "menu_items_admin_update" ON menu_items
  FOR UPDATE TO authenticated USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "menu_items_admin_delete" ON menu_items
  FOR DELETE TO authenticated USING (is_admin());

-- ============================================================
-- offers — public reads active only, admin full access
-- ============================================================
ALTER TABLE offers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "offers_public_read" ON offers
  FOR SELECT TO anon, authenticated
  USING (is_active = true AND valid_from <= now() AND valid_to >= now());

CREATE POLICY "offers_admin_read_all" ON offers
  FOR SELECT TO authenticated USING (is_admin());

CREATE POLICY "offers_admin_insert" ON offers
  FOR INSERT TO authenticated WITH CHECK (is_admin());

CREATE POLICY "offers_admin_update" ON offers
  FOR UPDATE TO authenticated USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "offers_admin_delete" ON offers
  FOR DELETE TO authenticated USING (is_admin());

-- ============================================================
-- orders — customers create + read own, admins full access
-- ============================================================
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "orders_customer_insert" ON orders
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE POLICY "orders_customer_read_own" ON orders
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "orders_anon_insert" ON orders
  FOR INSERT TO anon WITH CHECK (user_id IS NULL);

CREATE POLICY "orders_admin_read" ON orders
  FOR SELECT TO authenticated USING (is_admin());

CREATE POLICY "orders_admin_update" ON orders
  FOR UPDATE TO authenticated USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "orders_admin_delete" ON orders
  FOR DELETE TO authenticated USING (is_admin());

-- ============================================================
-- reservations — customers create + read own, admins full
-- ============================================================
ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "reservations_customer_insert" ON reservations
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE POLICY "reservations_customer_read_own" ON reservations
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "reservations_anon_insert" ON reservations
  FOR INSERT TO anon WITH CHECK (user_id IS NULL);

CREATE POLICY "reservations_admin_read" ON reservations
  FOR SELECT TO authenticated USING (is_admin());

CREATE POLICY "reservations_admin_update" ON reservations
  FOR UPDATE TO authenticated USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "reservations_admin_delete" ON reservations
  FOR DELETE TO authenticated USING (is_admin());

-- ============================================================
-- admin_users — only admins read, only owners manage
-- ============================================================
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "admin_users_admin_read" ON admin_users
  FOR SELECT TO authenticated USING (is_admin());

CREATE POLICY "admin_users_owner_insert" ON admin_users
  FOR INSERT TO authenticated
  WITH CHECK (EXISTS (
    SELECT 1 FROM admin_users WHERE auth_id = auth.uid() AND role = 'owner'
  ));

CREATE POLICY "admin_users_owner_update" ON admin_users
  FOR UPDATE TO authenticated
  USING (EXISTS (
    SELECT 1 FROM admin_users WHERE auth_id = auth.uid() AND role = 'owner'
  ))
  WITH CHECK (EXISTS (
    SELECT 1 FROM admin_users WHERE auth_id = auth.uid() AND role = 'owner'
  ));

CREATE POLICY "admin_users_owner_delete" ON admin_users
  FOR DELETE TO authenticated
  USING (EXISTS (
    SELECT 1 FROM admin_users WHERE auth_id = auth.uid() AND role = 'owner'
  ));
