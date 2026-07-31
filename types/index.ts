/* ─── Database entity types for Saffron Kitchen ─── */
/* These mirror the Supabase Postgres schema exactly.  */

// ── Enums ──────────────────────────────────────────
export type SpiceLevel = "mild" | "medium" | "hot" | "extra_hot";
export type OrderType = "delivery" | "pickup";
export type OrderStatus =
  | "received"
  | "preparing"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";
export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";
export type ReservationStatus = "pending" | "confirmed" | "cancelled";
export type AdminRole = "owner" | "manager" | "staff";

// ── Tables ─────────────────────────────────────────

export interface MenuCategory {
  id: string;
  name: string;
  name_hindi: string | null;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface MenuItem {
  id: string;
  category_id: string;
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
  is_veg: boolean;
  is_jain: boolean;
  spice_level: SpiceLevel;
  is_available: boolean;
  is_bestseller: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

/** A single line-item stored inside orders.items JSONB */
export interface OrderLineItem {
  menu_item_id: string;
  name: string;
  qty: number;
  price: number;
  subtotal: number;
}

export interface Order {
  id: string;
  user_id: string | null;
  customer_name: string;
  phone: string;
  email: string | null;
  order_type: OrderType;
  address: string | null;
  items: OrderLineItem[];
  total_amount: number;
  status: OrderStatus;
  payment_status: PaymentStatus;
  razorpay_order_id: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Reservation {
  id: string;
  user_id: string | null;
  customer_name: string;
  phone: string;
  email: string | null;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM:SS
  party_size: number;
  occasion_note: string | null;
  status: ReservationStatus;
  created_at: string;
  updated_at: string;
}

export interface Offer {
  id: string;
  title: string;
  description: string | null;
  image_url: string | null;
  valid_from: string;
  valid_to: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface AdminUser {
  id: string;
  auth_id: string;
  email: string;
  role: AdminRole;
  created_at: string;
  updated_at: string;
}

// ── Convenience types ──────────────────────────────

/** MenuItem joined with its category */
export interface MenuItemWithCategory extends MenuItem {
  category: MenuCategory;
}

/** For the cart / order builder on the frontend */
export interface CartItem {
  menu_item: MenuItem;
  quantity: number;
}
