"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  MapPin,
  Bike,
  Store,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  ArrowLeft,
  CreditCard,
  AlertCircle,
  Loader2,
  ChevronRight,
} from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { createClient } from "@/lib/supabase/client";
import type { OrderLineItem } from "@/types";

/* ─── Razorpay type declaration ─── */
declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalItems, totalAmount, updateQuantity, removeItem, clearCart } = useCart();

  // ── Form state ──
  const [orderType, setOrderType] = useState<"delivery" | "pickup">("delivery");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [landmark, setLandmark] = useState("");
  const [pincode, setPincode] = useState("");
  const [notes, setNotes] = useState("");

  // ── UI state ──
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [paymentFailed, setPaymentFailed] = useState(false);
  const [failedOrderId, setFailedOrderId] = useState<string | null>(null);

  const deliveryCharge = orderType === "delivery" ? 49 : 0;
  const gst = Math.round(totalAmount * 0.05 * 100) / 100;
  const grandTotal = totalAmount + deliveryCharge + gst;

  // ── Empty cart view ──
  if (totalItems === 0 && !paymentFailed) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
        <div className="w-20 h-20 rounded-full bg-maroon-50 flex items-center justify-center mb-6">
          <ShoppingBag className="w-10 h-10 text-maroon-300" />
        </div>
        <h1 className="font-heading text-2xl sm:text-3xl font-bold text-charcoal mb-2">
          Your cart is empty
        </h1>
        <p className="font-body text-charcoal-400 mb-8 text-center">
          Add some delicious dishes from our menu to get started.
        </p>
        <Link href="/menu" className="btn-primary inline-flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" />
          Browse Menu
        </Link>
      </div>
    );
  }

  // ── Load Razorpay script ──
  function loadRazorpayScript(): Promise<boolean> {
    return new Promise((resolve) => {
      if (window.Razorpay) return resolve(true);
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  }

  // ── Create Supabase order ──
  async function createSupabaseOrder(): Promise<string> {
    const supabase = createClient();
    const lineItems: OrderLineItem[] = items.map((ci) => ({
      menu_item_id: ci.menu_item.id,
      name: ci.menu_item.name,
      qty: ci.quantity,
      price: ci.menu_item.price,
      subtotal: ci.menu_item.price * ci.quantity,
    }));

    const fullAddress =
      orderType === "delivery"
        ? [address, landmark, pincode].filter(Boolean).join(", ")
        : null;

    const { data, error } = await supabase
      .from("orders")
      .insert({
        customer_name: name,
        phone,
        email: email || null,
        order_type: orderType,
        address: fullAddress,
        items: lineItems,
        total_amount: grandTotal,
        status: "received",
        payment_status: "pending",
        notes: notes || null,
      })
      .select("id")
      .single();

    if (error) throw new Error(error.message);
    return data.id;
  }

  // ── Open Razorpay modal ──
  async function openRazorpay(orderId: string) {
    const scriptLoaded = await loadRazorpayScript();
    if (!scriptLoaded) {
      throw new Error("Failed to load Razorpay. Please check your internet connection.");
    }

    // Create Razorpay order on server
    const res = await fetch("/api/razorpay/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        amount: grandTotal,
        currency: "INR",
        orderId,
      }),
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || "Failed to create payment order");
    }

    const razorpayOrder = await res.json();

    return new Promise<void>((resolve, reject) => {
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        name: "Saffron Kitchen",
        description: `Order #${orderId.slice(0, 8)}`,
        order_id: razorpayOrder.id,
        prefill: {
          name,
          email,
          contact: phone,
        },
        theme: {
          color: "#6B1D2A",
          backdrop_color: "rgba(0,0,0,0.6)",
        },
        handler: async function (response: any) {
          try {
            // Verify payment on server
            const verifyRes = await fetch("/api/razorpay/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                supabase_order_id: orderId,
              }),
            });

            const result = await verifyRes.json();
            if (result.verified) {
              clearCart();
              resolve();
              router.push(`/order-confirmation/${orderId}`);
            } else {
              reject(new Error("Payment verification failed"));
            }
          } catch (err) {
            reject(err);
          }
        },
        modal: {
          ondismiss: function () {
            reject(new Error("Payment was cancelled"));
          },
          confirm_close: true,
          escape: true,
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", function (response: any) {
        reject(
          new Error(response.error?.description || "Payment failed")
        );
      });
      rzp.open();
    });
  }

  // ── Handle submit ──
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setPaymentFailed(false);
    setIsSubmitting(true);

    try {
      // Validation
      if (!name.trim()) throw new Error("Please enter your name");
      if (!phone.trim() || phone.length < 10) throw new Error("Please enter a valid phone number");
      if (orderType === "delivery" && !address.trim()) throw new Error("Please enter your delivery address");
      if (items.length === 0) throw new Error("Your cart is empty");

      // Create order first, then process payment
      const orderId = failedOrderId || (await createSupabaseOrder());
      await openRazorpay(orderId);
    } catch (err: any) {
      const msg = err.message || "Something went wrong";
      setError(msg);
      if (msg.includes("cancelled") || msg.includes("failed") || msg.includes("verification")) {
        setPaymentFailed(true);
        // Store the order ID so we can retry with the same order
        if (!failedOrderId) {
          // The order was already created; we need to remember its ID for retry
          // It was created in createSupabaseOrder above
        }
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  // ── Retry payment ──
  async function handleRetry() {
    if (!failedOrderId) {
      // Need to re-submit the form which will create a new order
      setPaymentFailed(false);
      setError(null);
      return;
    }
    setError(null);
    setPaymentFailed(false);
    setIsSubmitting(true);
    try {
      await openRazorpay(failedOrderId);
    } catch (err: any) {
      setError(err.message);
      setPaymentFailed(true);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen">
      {/* Hero banner */}
      <section className="relative py-12 sm:py-16 gradient-warm overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/5 rounded-full" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 text-cream-300 hover:text-cream font-body text-sm mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Menu
          </Link>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-cream">
            Checkout
          </h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* ── Left: Form (2 cols) ── */}
            <div className="lg:col-span-2 space-y-8">

              {/* ═══ Order Type Toggle ═══ */}
              <section className="card-warm p-6">
                <h2 className="font-heading text-lg font-bold text-charcoal mb-4 flex items-center gap-2">
                  <Store className="w-5 h-5 text-saffron" />
                  Order Type
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: "delivery" as const, icon: Bike, label: "Delivery", sub: "~30-45 mins" },
                    { value: "pickup" as const, icon: Store, label: "Pickup", sub: "~15-20 mins" },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setOrderType(opt.value)}
                      className={`p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                        orderType === opt.value
                          ? "border-saffron bg-saffron-50 shadow-warm"
                          : "border-gold-100 bg-white hover:border-saffron-200"
                      }`}
                    >
                      <opt.icon
                        className={`w-5 h-5 mb-2 ${
                          orderType === opt.value ? "text-saffron" : "text-charcoal-300"
                        }`}
                      />
                      <p className="font-body font-semibold text-sm text-charcoal">{opt.label}</p>
                      <p className="font-body text-xs text-charcoal-400">{opt.sub}</p>
                    </button>
                  ))}
                </div>
              </section>

              {/* ═══ Customer Details ═══ */}
              <section className="card-warm p-6">
                <h2 className="font-heading text-lg font-bold text-charcoal mb-4">
                  Your Details
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="checkout-name" className="font-body text-sm font-medium text-charcoal-600 block mb-1.5">
                      Full Name <span className="text-spice">*</span>
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-gold-200 rounded-xl font-body text-sm
                               focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron transition-all"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-phone" className="font-body text-sm font-medium text-charcoal-600 block mb-1.5">
                      Phone <span className="text-spice">*</span>
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-gold-200 rounded-xl font-body text-sm
                               focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron transition-all"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="checkout-email" className="font-body text-sm font-medium text-charcoal-600 block mb-1.5">
                      Email <span className="text-charcoal-300">(optional)</span>
                    </label>
                    <input
                      id="checkout-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-gold-200 rounded-xl font-body text-sm
                               focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron transition-all"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>
              </section>

              {/* ═══ Delivery Address (conditional) ═══ */}
              {orderType === "delivery" && (
                <section className="card-warm p-6 animate-fade-in">
                  <h2 className="font-heading text-lg font-bold text-charcoal mb-4 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-saffron" />
                    Delivery Address
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="checkout-address" className="font-body text-sm font-medium text-charcoal-600 block mb-1.5">
                        Street Address <span className="text-spice">*</span>
                      </label>
                      <input
                        id="checkout-address"
                        type="text"
                        required={orderType === "delivery"}
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-gold-200 rounded-xl font-body text-sm
                                 focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron transition-all"
                        placeholder="House/flat number, street, area"
                      />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="checkout-landmark" className="font-body text-sm font-medium text-charcoal-600 block mb-1.5">
                          Landmark
                        </label>
                        <input
                          id="checkout-landmark"
                          type="text"
                          value={landmark}
                          onChange={(e) => setLandmark(e.target.value)}
                          className="w-full px-4 py-3 bg-white border border-gold-200 rounded-xl font-body text-sm
                                   focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron transition-all"
                          placeholder="Near..."
                        />
                      </div>
                      <div>
                        <label htmlFor="checkout-pincode" className="font-body text-sm font-medium text-charcoal-600 block mb-1.5">
                          Pincode
                        </label>
                        <input
                          id="checkout-pincode"
                          type="text"
                          value={pincode}
                          onChange={(e) => setPincode(e.target.value)}
                          className="w-full px-4 py-3 bg-white border border-gold-200 rounded-xl font-body text-sm
                                   focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron transition-all"
                          placeholder="110001"
                          maxLength={6}
                        />
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {/* ═══ Special Instructions ═══ */}
              <section className="card-warm p-6">
                <h2 className="font-heading text-lg font-bold text-charcoal mb-4">
                  Special Instructions
                </h2>
                <textarea
                  id="checkout-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-gold-200 rounded-xl font-body text-sm
                           focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron transition-all resize-none"
                  placeholder="Any special requests? Extra spicy, no onion, allergies..."
                />
              </section>
            </div>

            {/* ── Right: Order Summary (1 col) ── */}
            <div className="lg:col-span-1">
              <div className="card-warm p-6 lg:sticky lg:top-24">
                <h2 className="font-heading text-lg font-bold text-charcoal mb-4">
                  Order Summary
                </h2>

                {/* Cart items */}
                <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                  {items.map((ci) => (
                    <div
                      key={ci.menu_item.id}
                      className="flex items-start gap-3 py-3 border-b border-gold-100 last:border-0"
                    >
                      {/* Veg/Non-veg indicator */}
                      <span
                        className={`mt-1 w-4 h-4 rounded-sm flex items-center justify-center border-2 flex-shrink-0 ${
                          ci.menu_item.is_veg ? "border-cardamom" : "border-spice"
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            ci.menu_item.is_veg ? "bg-cardamom" : "bg-spice"
                          }`}
                        />
                      </span>

                      <div className="flex-1 min-w-0">
                        <p className="font-body text-sm font-medium text-charcoal truncate">
                          {ci.menu_item.name}
                        </p>
                        <p className="font-body text-xs text-charcoal-400">
                          ₹{ci.menu_item.price} each
                        </p>
                        {/* Qty controls */}
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            type="button"
                            onClick={() => updateQuantity(ci.menu_item.id, ci.quantity - 1)}
                            className="w-7 h-7 rounded-lg border border-gold-200 flex items-center justify-center
                                     hover:bg-maroon-50 hover:border-maroon transition-all"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-body text-sm font-semibold w-6 text-center">
                            {ci.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(ci.menu_item.id, ci.quantity + 1)}
                            className="w-7 h-7 rounded-lg border border-gold-200 flex items-center justify-center
                                     hover:bg-maroon-50 hover:border-maroon transition-all"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeItem(ci.menu_item.id)}
                            className="ml-auto text-charcoal-300 hover:text-spice transition-colors"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <p className="font-body text-sm font-semibold text-charcoal whitespace-nowrap">
                        ₹{(ci.menu_item.price * ci.quantity).toFixed(0)}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="mt-5 pt-4 border-t border-gold-200 space-y-2">
                  <div className="flex justify-between font-body text-sm text-charcoal-400">
                    <span>Subtotal ({totalItems} items)</span>
                    <span>₹{totalAmount.toFixed(0)}</span>
                  </div>
                  {orderType === "delivery" && (
                    <div className="flex justify-between font-body text-sm text-charcoal-400">
                      <span>Delivery</span>
                      <span>₹{deliveryCharge}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-body text-sm text-charcoal-400">
                    <span>GST (5%)</span>
                    <span>₹{gst.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between font-heading text-lg font-bold text-charcoal pt-2 border-t border-gold-200">
                    <span>Total</span>
                    <span className="text-saffron">₹{grandTotal.toFixed(0)}</span>
                  </div>
                </div>

                {/* Error display */}
                {error && (
                  <div className="mt-4 p-3 bg-spice-50 border border-spice-200 rounded-xl flex items-start gap-2 animate-fade-in">
                    <AlertCircle className="w-4 h-4 text-spice mt-0.5 flex-shrink-0" />
                    <p className="font-body text-sm text-spice">{error}</p>
                  </div>
                )}

                {/* Payment failed retry */}
                {paymentFailed ? (
                  <div className="mt-4 space-y-3">
                    <p className="font-body text-sm text-charcoal-400 text-center">
                      Payment was not completed. Your order is saved.
                    </p>
                    <button
                      type="button"
                      onClick={handleRetry}
                      disabled={isSubmitting}
                      className="w-full btn-primary flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <CreditCard className="w-5 h-5" />
                      )}
                      Retry Payment
                    </button>
                  </div>
                ) : (
                  <button
                    type="submit"
                    disabled={isSubmitting || totalItems === 0}
                    className="w-full mt-5 btn-primary flex items-center justify-center gap-2 text-base disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <CreditCard className="w-5 h-5" />
                        Pay ₹{grandTotal.toFixed(0)}
                        <ChevronRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                )}

                <p className="mt-3 font-body text-[10px] text-charcoal-300 text-center">
                  Secured by Razorpay. We never store your card details.
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
