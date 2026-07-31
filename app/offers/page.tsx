"use client";

import { useState, useEffect } from "react";
import { Tag, Clock, Percent, Gift, ArrowRight } from "lucide-react";
import Link from "next/link";

/* ─── Static offers data (mirrors seed.sql, works without Supabase connection) ─── */
const offersData = [
  {
    id: "1",
    title: "Weekday Lunch Special",
    description:
      "Flat 20% off on all thali combos, Monday to Friday, 12 PM – 3 PM. Perfect for a quick, satisfying lunch break with authentic flavours.",
    valid_from: "2025-01-01",
    valid_to: "2027-12-31",
    is_active: true,
    icon: Percent,
    gradient: "from-saffron to-gold",
  },
  {
    id: "2",
    title: "Family Biryani Feast",
    description:
      "Order any 2 biryanis and get a Gulab Jamun platter free! Valid on weekends. Gather the family for a royal feast.",
    valid_from: "2025-01-01",
    valid_to: "2027-12-31",
    is_active: true,
    icon: Gift,
    gradient: "from-maroon to-spice",
  },
  {
    id: "3",
    title: "First Order Discount",
    description:
      "New to Saffron Kitchen? Enjoy 15% off on your first online order. Use code NAMASTE15 at checkout.",
    valid_from: "2025-01-01",
    valid_to: "2027-12-31",
    is_active: true,
    icon: Tag,
    gradient: "from-cardamom to-cardamom-400",
  },
  {
    id: "4",
    title: "Happy Hours — Starters",
    description:
      "Buy 1 Get 1 Free on select starters, Monday to Thursday, 5 PM – 7 PM. Try our Paneer Tikka, Seekh Kebabs, and more!",
    valid_from: "2025-01-01",
    valid_to: "2027-12-31",
    is_active: true,
    icon: Clock,
    gradient: "from-turmeric to-saffron",
  },
];

export default function OffersPage() {
  const [now] = useState(new Date());

  // Filter to only currently active offers
  const activeOffers = offersData.filter((offer) => {
    if (!offer.is_active) return false;
    const from = new Date(offer.valid_from);
    const to = new Date(offer.valid_to);
    return now >= from && now <= to;
  });

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 sm:py-28 gradient-warm overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/5 rounded-full" />
        <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-white/5 rounded-full" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 bg-saffron/20 backdrop-blur-sm border border-saffron/30 text-saffron-100 px-4 py-1.5 rounded-full font-body text-xs tracking-wide uppercase mb-6">
            <Tag className="w-3.5 h-3.5" />
            Special Offers
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-cream">
            Deals & Offers
          </h1>
          <p className="font-body text-cream-300 mt-4 max-w-xl mx-auto">
            Savour more for less. Check out our latest offers and make every meal special.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {activeOffers.length === 0 ? (
          <div className="text-center py-20">
            <Tag className="w-12 h-12 text-charcoal-200 mx-auto mb-4" />
            <h2 className="font-heading text-2xl font-bold text-charcoal mb-2">
              No Active Offers
            </h2>
            <p className="font-body text-charcoal-400">
              Stay tuned — new deals are coming soon!
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-6">
            {activeOffers.map((offer) => (
              <div
                key={offer.id}
                className="group card-warm overflow-hidden hover:shadow-warm-xl transition-all duration-300"
              >
                {/* Gradient header strip */}
                <div className={`h-2 bg-gradient-to-r ${offer.gradient}`} />
                <div className="p-6 sm:p-8">
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${offer.gradient} flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110`}
                    >
                      <offer.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading text-lg font-bold text-charcoal group-hover:text-maroon transition-colors">
                        {offer.title}
                      </h3>
                      <p className="font-body text-sm text-charcoal-400 mt-2 leading-relaxed">
                        {offer.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-gold-100">
                    <div className="flex items-center gap-1.5 text-charcoal-300">
                      <Clock className="w-3.5 h-3.5" />
                      <span className="font-body text-xs">
                        Valid till {new Date(offer.valid_to).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      </span>
                    </div>
                    <Link
                      href="/menu"
                      className="inline-flex items-center gap-1 font-body text-xs font-semibold text-maroon hover:text-saffron transition-colors"
                    >
                      Order Now <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="mt-16 text-center">
          <div className="card-warm p-8 sm:p-10 max-w-2xl mx-auto">
            <h3 className="font-heading text-xl font-bold text-charcoal mb-2">
              Don&apos;t Miss Out!
            </h3>
            <p className="font-body text-sm text-charcoal-400 mb-6">
              Follow us on WhatsApp to get notified about new offers and exclusive deals.
            </p>
            <a
              href="https://wa.me/919876543210?text=Hi%2C%20I%27d%20like%20to%20receive%20offers%20and%20deals"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2"
            >
              Get Offers on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
