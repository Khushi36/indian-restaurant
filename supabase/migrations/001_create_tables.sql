-- ============================================================
-- Saffron Kitchen — Core Database Schema
-- Migration 001: Create all tables
-- ============================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ────────────────────────────────────────────────────────────
-- 1. menu_categories
-- ────────────────────────────────────────────────────────────
CREATE TABLE menu_categories (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name          TEXT NOT NULL UNIQUE,
  name_hindi    TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMENT ON TABLE menu_categories IS 'Top-level groupings for the restaurant menu (e.g. Starters, Curries, Breads).';

-- ────────────────────────────────────────────────────────────
-- 2. menu_items
-- ────────────────────────────────────────────────────────────
CREATE TYPE spice_level AS ENUM ('mild', 'medium', 'hot', 'extra_hot');

CREATE TABLE menu_items (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  category_id    UUID NOT NULL REFERENCES menu_categories(id) ON DELETE CASCADE,
  name           TEXT NOT NULL,
  description    TEXT,
  price          NUMERIC(8,2) NOT NULL CHECK (price >= 0),
  image_url      TEXT,
  is_veg         BOOLEAN NOT NULL DEFAULT true,
  is_jain        BOOLEAN NOT NULL DEFAULT false,
  spice_level    spice_level NOT NULL DEFAULT 'medium',
  is_available   BOOLEAN NOT NULL DEFAULT true,
  is_bestseller  BOOLEAN NOT NULL DEFAULT false,
  display_order  INTEGER NOT NULL DEFAULT 0,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_menu_items_category ON menu_items(category_id);
CREATE INDEX idx_menu_items_available ON menu_items(is_available) WHERE is_available = true;

COMMENT ON TABLE menu_items IS 'Individual dishes with pricing, dietary flags, and spice level.';

-- ────────────────────────────────────────────────────────────
-- 3. orders
-- ────────────────────────────────────────────────────────────
CREATE TYPE order_type   AS ENUM ('delivery', 'pickup');
CREATE TYPE order_status AS ENUM ('received', 'preparing', 'out_for_delivery', 'delivered', 'cancelled');

CREATE TABLE orders (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id           UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  customer_name     TEXT NOT NULL,
  phone             TEXT NOT NULL,
  email             TEXT,
  order_type        order_type NOT NULL DEFAULT 'delivery',
  address           TEXT,
  items             JSONB NOT NULL DEFAULT '[]'::jsonb,
  total_amount      NUMERIC(10,2) NOT NULL CHECK (total_amount >= 0),
  status            order_status NOT NULL DEFAULT 'received',
  payment_status    TEXT NOT NULL DEFAULT 'pending'
                      CHECK (payment_status IN ('pending', 'paid', 'failed', 'refunded')),
  razorpay_order_id TEXT,
  notes             TEXT,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_orders_user    ON orders(user_id);
CREATE INDEX idx_orders_status  ON orders(status);
CREATE INDEX idx_orders_created ON orders(created_at DESC);

COMMENT ON TABLE orders IS 'Customer orders with line-items stored as JSONB for flexibility.';
COMMENT ON COLUMN orders.items IS 'Array of {menu_item_id, name, qty, price, subtotal} objects.';

-- ────────────────────────────────────────────────────────────
-- 4. reservations
-- ────────────────────────────────────────────────────────────
CREATE TYPE reservation_status AS ENUM ('pending', 'confirmed', 'cancelled');

CREATE TABLE reservations (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id         UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  customer_name   TEXT NOT NULL,
  phone           TEXT NOT NULL,
  email           TEXT,
  date            DATE NOT NULL,
  time            TIME NOT NULL,
  party_size      INTEGER NOT NULL CHECK (party_size > 0 AND party_size <= 50),
  occasion_note   TEXT,
  status          reservation_status NOT NULL DEFAULT 'pending',
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_reservations_date ON reservations(date, time);
CREATE INDEX idx_reservations_user ON reservations(user_id);

COMMENT ON TABLE reservations IS 'Table reservation requests from customers.';

-- ────────────────────────────────────────────────────────────
-- 5. offers
-- ────────────────────────────────────────────────────────────
CREATE TABLE offers (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title       TEXT NOT NULL,
  description TEXT,
  image_url   TEXT,
  valid_from  TIMESTAMPTZ NOT NULL DEFAULT now(),
  valid_to    TIMESTAMPTZ NOT NULL,
  is_active   BOOLEAN NOT NULL DEFAULT true,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_offers_active ON offers(is_active, valid_from, valid_to)
  WHERE is_active = true;

COMMENT ON TABLE offers IS 'Promotional offers and deals displayed on the website.';

-- ────────────────────────────────────────────────────────────
-- 6. admin_users
-- ────────────────────────────────────────────────────────────
CREATE TYPE admin_role AS ENUM ('owner', 'manager', 'staff');

CREATE TABLE admin_users (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  auth_id    UUID UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  email      TEXT NOT NULL UNIQUE,
  role       admin_role NOT NULL DEFAULT 'staff',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMENT ON TABLE admin_users IS 'Users with administrative access to the restaurant dashboard.';

-- ────────────────────────────────────────────────────────────
-- Auto-update updated_at trigger
-- ────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_menu_categories_updated BEFORE UPDATE ON menu_categories
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trg_menu_items_updated BEFORE UPDATE ON menu_items
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trg_orders_updated BEFORE UPDATE ON orders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trg_reservations_updated BEFORE UPDATE ON reservations
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trg_offers_updated BEFORE UPDATE ON offers
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trg_admin_users_updated BEFORE UPDATE ON admin_users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
