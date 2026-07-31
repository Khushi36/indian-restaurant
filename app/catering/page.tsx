"use client";

import { useState } from "react";
import { Send, CheckCircle, Users, CalendarDays, UtensilsCrossed, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function CateringPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "", phone: "", email: "", event_date: "", guest_count: "", message: "",
  });

  const set = (key: string, val: string) => setForm((p) => ({ ...p, [key]: val }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      if (!form.name || !form.phone || !form.event_date || !form.guest_count)
        throw new Error("Please fill in all required fields");

      const supabase = createClient();
      const { error: dbError } = await supabase.from("catering_enquiries").insert({
        name: form.name,
        phone: form.phone,
        email: form.email || null,
        event_date: form.event_date,
        guest_count: parseInt(form.guest_count),
        message: form.message || null,
      });
      if (dbError) throw new Error(dbError.message);

      setSubmitted(true);
      setForm({ name: "", phone: "", email: "", event_date: "", guest_count: "", message: "" });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  const packages = [
    { title: "Starter Package", guests: "20 – 50", desc: "Perfect for small gatherings, office lunches, and intimate celebrations.", price: "₹800/person" },
    { title: "Royal Feast", guests: "50 – 200", desc: "Full-course Indian menu with live counters, dessert station, and premium service.", price: "₹1,500/person" },
    { title: "Grand Celebration", guests: "200+", desc: "Weddings, corporate galas, and large events with custom menus and dedicated staff.", price: "Custom" },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative py-20 sm:py-28 gradient-warm overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/5 rounded-full" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-cream">Catering Services</h1>
          <p className="font-body text-cream-300 mt-4 max-w-xl mx-auto">
            Bring the magic of Saffron Kitchen to your event. From intimate dinners to grand celebrations.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Packages */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 text-saffron font-body text-xs tracking-[0.2em] uppercase font-semibold">
            <span className="w-8 h-px bg-saffron" /> Our Packages <span className="w-8 h-px bg-saffron" />
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-maroon mt-4">Catering Packages</h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 mb-20">
          {packages.map((pkg) => (
            <div key={pkg.title} className="card-warm p-6 text-center group hover:shadow-warm-xl transition-all">
              <div className="w-14 h-14 mx-auto rounded-2xl gradient-saffron flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110">
                <UtensilsCrossed className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-heading text-lg font-bold text-charcoal">{pkg.title}</h3>
              <p className="font-body text-xs text-saffron font-semibold mt-1 flex items-center justify-center gap-1">
                <Users className="w-3 h-3" /> {pkg.guests} guests
              </p>
              <p className="font-body text-sm text-charcoal-400 mt-3 leading-relaxed">{pkg.desc}</p>
              <p className="font-heading text-xl font-bold text-maroon mt-4">{pkg.price}</p>
            </div>
          ))}
        </div>

        {/* Enquiry Form */}
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <span className="inline-flex items-center gap-2 text-saffron font-body text-xs tracking-[0.2em] uppercase font-semibold">
              <span className="w-8 h-px bg-saffron" /> Get in Touch
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-maroon mt-4">Request a Quote</h2>
          </div>

          {submitted ? (
            <div className="card-warm p-10 text-center animate-fade-in">
              <CheckCircle className="w-14 h-14 text-cardamom mx-auto mb-4" />
              <h3 className="font-heading text-2xl font-bold text-charcoal">Enquiry Sent!</h3>
              <p className="font-body text-charcoal-400 mt-2 max-w-md mx-auto">
                Thank you for your interest. Our catering team will reach out within 24 hours.
              </p>
              <button onClick={() => setSubmitted(false)} className="btn-secondary mt-6">Submit Another</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="card-warm p-6 sm:p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="cat-name" className="font-body text-sm font-medium text-charcoal-600 block mb-1.5">Name <span className="text-spice">*</span></label>
                  <input id="cat-name" type="text" required value={form.name} onChange={(e) => set("name", e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-gold-200 rounded-xl font-body text-sm focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron transition-all" placeholder="Your name" />
                </div>
                <div>
                  <label htmlFor="cat-phone" className="font-body text-sm font-medium text-charcoal-600 block mb-1.5">Phone <span className="text-spice">*</span></label>
                  <input id="cat-phone" type="tel" required value={form.phone} onChange={(e) => set("phone", e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-gold-200 rounded-xl font-body text-sm focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron transition-all" placeholder="+91 XXXXX XXXXX" />
                </div>
              </div>
              <div>
                <label htmlFor="cat-email" className="font-body text-sm font-medium text-charcoal-600 block mb-1.5">Email</label>
                <input id="cat-email" type="email" value={form.email} onChange={(e) => set("email", e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-gold-200 rounded-xl font-body text-sm focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron transition-all" placeholder="you@example.com" />
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="cat-date" className="font-body text-sm font-medium text-charcoal-600 block mb-1.5">Event Date <span className="text-spice">*</span></label>
                  <input id="cat-date" type="date" required value={form.event_date} onChange={(e) => set("event_date", e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-gold-200 rounded-xl font-body text-sm focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron transition-all" />
                </div>
                <div>
                  <label htmlFor="cat-guests" className="font-body text-sm font-medium text-charcoal-600 block mb-1.5">Guest Count <span className="text-spice">*</span></label>
                  <input id="cat-guests" type="number" required min="1" value={form.guest_count} onChange={(e) => set("guest_count", e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-gold-200 rounded-xl font-body text-sm focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron transition-all" placeholder="50" />
                </div>
              </div>
              <div>
                <label htmlFor="cat-msg" className="font-body text-sm font-medium text-charcoal-600 block mb-1.5">Message</label>
                <textarea id="cat-msg" rows={4} value={form.message} onChange={(e) => set("message", e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-gold-200 rounded-xl font-body text-sm focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron transition-all resize-none"
                  placeholder="Tell us about your event — type of cuisine, dietary needs, budget..." />
              </div>
              {error && <p className="font-body text-sm text-spice">{error}</p>}
              <button type="submit" disabled={submitting} className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50">
                {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                {submitting ? "Sending..." : "Send Enquiry"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
