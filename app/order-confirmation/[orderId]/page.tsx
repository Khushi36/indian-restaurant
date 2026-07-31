"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  CheckCircle,
  Clock,
  ChefHat,
  Bike,
  PartyPopper,
  Phone,
  ArrowLeft,
  Copy,
  Check,
  MapPin,
  ShoppingBag,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { Order, OrderStatus } from "@/types";

/* ─── Status steps config ─── */
const statusSteps: {
  key: OrderStatus;
  label: string;
  icon: typeof Clock;
  description: string;
}[] = [
  {
    key: "received",
    label: "Order Received",
    icon: CheckCircle,
    description: "We've received your order and are confirming it.",
  },
  {
    key: "preparing",
    label: "Preparing",
    icon: ChefHat,
    description: "Our chefs are crafting your dishes with love.",
  },
  {
    key: "out_for_delivery",
    label: "Out for Delivery",
    icon: Bike,
    description: "Your food is on its way! Almost there.",
  },
  {
    key: "delivered",
    label: "Delivered",
    icon: PartyPopper,
    description: "Enjoy your meal! Thank you for ordering.",
  },
];

function getStepIndex(status: OrderStatus): number {
  const idx = statusSteps.findIndex((s) => s.key === status);
  return idx >= 0 ? idx : 0;
}

export default function OrderConfirmationPage() {
  const params = useParams();
  const orderId = params.orderId as string;

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  // ── Fetch order + real-time subscription ──
  useEffect(() => {
    const supabase = createClient();

    // Initial fetch
    async function fetchOrder() {
      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .eq("id", orderId)
        .single();

      if (!error && data) {
        setOrder(data as Order);
      }
      setLoading(false);
    }

    fetchOrder();

    // Real-time subscription for status updates
    const channel = supabase
      .channel(`order-${orderId}`)
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "orders",
          filter: `id=eq.${orderId}`,
        },
        (payload) => {
          setOrder(payload.new as Order);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [orderId]);

  function handleCopyId() {
    navigator.clipboard.writeText(orderId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  // ── Loading ──
  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-saffron border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="font-body text-charcoal-400">Loading order details...</p>
        </div>
      </div>
    );
  }

  // ── Order not found ──
  if (!order) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
        <ShoppingBag className="w-16 h-16 text-charcoal-200 mb-4" />
        <h1 className="font-heading text-2xl font-bold text-charcoal mb-2">
          Order Not Found
        </h1>
        <p className="font-body text-charcoal-400 mb-6">
          We couldn&apos;t find this order. It may have been removed.
        </p>
        <Link href="/menu" className="btn-primary inline-flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" />
          Back to Menu
        </Link>
      </div>
    );
  }

  const currentStep = getStepIndex(order.status);
  const isCancelled = order.status === "cancelled";
  const items = order.items as any[];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-12 sm:py-16 gradient-warm overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/5 rounded-full" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {!isCancelled ? (
            <>
              <div className="w-16 h-16 rounded-full bg-cardamom/20 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-cardamom-200" />
              </div>
              <h1 className="font-heading text-3xl sm:text-4xl font-bold text-cream">
                Order Confirmed!
              </h1>
              <p className="font-body text-cream-300 mt-2">
                Thank you, {order.customer_name}. Your order has been placed successfully.
              </p>
            </>
          ) : (
            <>
              <h1 className="font-heading text-3xl sm:text-4xl font-bold text-cream">
                Order Cancelled
              </h1>
              <p className="font-body text-cream-300 mt-2">
                This order has been cancelled.
              </p>
            </>
          )}

          {/* Order ID */}
          <button
            onClick={handleCopyId}
            className="mt-4 inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm
                     text-cream-200 px-4 py-2 rounded-full font-body text-sm transition-all hover:bg-white/20"
          >
            Order #{orderId.slice(0, 8).toUpperCase()}
            {copied ? (
              <Check className="w-4 h-4 text-cardamom-200" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid md:grid-cols-5 gap-8">
          {/* ── Left: Status Tracker (3 cols) ── */}
          <div className="md:col-span-3">
            <div className="card-warm p-6 sm:p-8">
              <h2 className="font-heading text-lg font-bold text-charcoal mb-6">
                {isCancelled ? "Order Status" : "Live Order Tracker"}
              </h2>

              {isCancelled ? (
                <div className="text-center py-8">
                  <p className="font-body text-charcoal-400">
                    This order was cancelled. If you have questions, please contact us.
                  </p>
                </div>
              ) : (
                <div className="space-y-0">
                  {statusSteps.map((step, idx) => {
                    const isCompleted = idx <= currentStep;
                    const isCurrent = idx === currentStep;
                    const isLast = idx === statusSteps.length - 1;

                    return (
                      <div key={step.key} className="flex gap-4">
                        {/* Timeline line + dot */}
                        <div className="flex flex-col items-center">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-500 ${
                              isCompleted
                                ? isCurrent
                                  ? "gradient-saffron shadow-glow"
                                  : "bg-cardamom"
                                : "bg-charcoal-100"
                            }`}
                          >
                            <step.icon
                              className={`w-5 h-5 ${
                                isCompleted ? "text-white" : "text-charcoal-300"
                              }`}
                            />
                          </div>
                          {!isLast && (
                            <div
                              className={`w-0.5 h-16 transition-all duration-500 ${
                                idx < currentStep ? "bg-cardamom" : "bg-charcoal-100"
                              }`}
                            />
                          )}
                        </div>

                        {/* Content */}
                        <div className={`pb-8 ${isLast ? "pb-0" : ""}`}>
                          <p
                            className={`font-body text-sm font-semibold ${
                              isCompleted ? "text-charcoal" : "text-charcoal-300"
                            }`}
                          >
                            {step.label}
                          </p>
                          <p
                            className={`font-body text-xs mt-0.5 ${
                              isCompleted ? "text-charcoal-400" : "text-charcoal-200"
                            }`}
                          >
                            {step.description}
                          </p>
                          {isCurrent && (
                            <span className="inline-flex items-center gap-1.5 mt-2 bg-saffron-50 text-saffron-600 px-3 py-1 rounded-full font-body text-[10px] font-semibold uppercase tracking-wide animate-fade-in">
                              <span className="w-2 h-2 rounded-full bg-saffron animate-pulse" />
                              Current Status
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Contact support */}
              <div className="mt-6 pt-5 border-t border-gold-100 flex flex-col sm:flex-row gap-3">
                <a
                  href="tel:+919876543210"
                  className="btn-secondary flex items-center justify-center gap-2 text-sm flex-1"
                >
                  <Phone className="w-4 h-4" />
                  Call Restaurant
                </a>
                <a
                  href={`https://wa.me/919876543210?text=Hi%2C%20I%20have%20a%20question%20about%20order%20${orderId.slice(0, 8)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1DA851] text-white
                           font-body font-semibold px-4 py-3 rounded-xl text-sm transition-all active:scale-95 flex-1"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>

          {/* ── Right: Order Details (2 cols) ── */}
          <div className="md:col-span-2 space-y-6">
            {/* Order info */}
            <div className="card-warm p-6">
              <h3 className="font-heading text-base font-bold text-charcoal mb-3">
                Order Details
              </h3>
              <div className="space-y-2.5 font-body text-sm">
                <div className="flex justify-between">
                  <span className="text-charcoal-400">Order Type</span>
                  <span className="font-medium text-charcoal capitalize">{order.order_type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-charcoal-400">Payment</span>
                  <span
                    className={`font-medium capitalize ${
                      order.payment_status === "paid"
                        ? "text-cardamom"
                        : order.payment_status === "failed"
                        ? "text-spice"
                        : "text-saffron"
                    }`}
                  >
                    {order.payment_status}
                  </span>
                </div>
                {order.address && (
                  <div className="flex items-start gap-2 pt-2 border-t border-gold-100">
                    <MapPin className="w-4 h-4 text-saffron mt-0.5 flex-shrink-0" />
                    <span className="text-charcoal-400">{order.address}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Items summary */}
            <div className="card-warm p-6">
              <h3 className="font-heading text-base font-bold text-charcoal mb-3">
                Items Ordered
              </h3>
              <div className="space-y-2.5">
                {items.map((item: any, idx: number) => (
                  <div key={idx} className="flex justify-between font-body text-sm">
                    <span className="text-charcoal-400">
                      {item.name} × {item.qty}
                    </span>
                    <span className="font-medium text-charcoal">₹{item.subtotal}</span>
                  </div>
                ))}
                <div className="pt-2 border-t border-gold-200 flex justify-between font-heading text-base font-bold">
                  <span>Total</span>
                  <span className="text-saffron">₹{order.total_amount}</span>
                </div>
              </div>
            </div>

            {/* Back to menu */}
            <Link
              href="/menu"
              className="btn-secondary w-full flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Order More
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
