import { MapPin, Phone, Clock, Mail, Navigation } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Locations | Saffron Kitchen",
  description: "Find a Saffron Kitchen near you.",
};

const branches = [
  {
    id: "connaught-place",
    name: "Connaught Place — Flagship",
    address: "42, MG Road, Connaught Place, New Delhi, 110001",
    phone: "+91 98765 43210",
    email: "cp@saffronkitchen.in",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.6!2d77.217!3d28.633!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sConnaught+Place!5e0!3m2!1sen!2sin!4v1",
    mapLink: "https://maps.google.com/?q=Connaught+Place+New+Delhi",
    hours: [
      { day: "Mon – Fri", time: "11 AM – 11 PM" },
      { day: "Sat – Sun", time: "10 AM – 11:30 PM" },
      { day: "Holidays", time: "12 PM – 10 PM" },
    ],
    features: ["Dine-in", "Takeaway", "Delivery", "Private Dining"],
    flagship: true,
  },
  {
    id: "gurgaon",
    name: "Gurgaon — Cyber Hub",
    address: "DLF Cyber Hub, Tower B, Ground Floor, Gurgaon, 122002",
    phone: "+91 98765 43211",
    email: "gurgaon@saffronkitchen.in",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.5!2d77.089!3d28.494!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sCyber+Hub!5e0!3m2!1sen!2sin!4v1",
    mapLink: "https://maps.google.com/?q=DLF+Cyber+Hub+Gurgaon",
    hours: [
      { day: "Mon – Fri", time: "12 PM – 11 PM" },
      { day: "Sat – Sun", time: "11 AM – 11:30 PM" },
    ],
    features: ["Dine-in", "Takeaway", "Delivery", "Live Music (Fri-Sat)"],
    flagship: false,
  },
];

export default function LocationsPage() {
  return (
    <div className="min-h-screen">
      <section className="relative py-20 sm:py-28 gradient-warm overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/5 rounded-full" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-cream">Our Locations</h1>
          <p className="font-body text-cream-300 mt-4 max-w-xl mx-auto">Find us across Delhi NCR.</p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        {branches.map((b) => (
          <div key={b.id} id={`branch-${b.id}`} className="card-warm overflow-hidden">
            <div className="p-6 sm:p-8 border-b border-gold-100">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-charcoal">{b.name}</h2>
                {b.flagship && (
                  <span className="self-start bg-saffron-50 text-saffron-600 px-3 py-1 rounded-full font-body text-[10px] font-semibold uppercase tracking-wide">Flagship</span>
                )}
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {b.features.map((f) => (
                  <span key={f} className="bg-maroon-50 text-maroon font-body text-xs font-medium px-3 py-1 rounded-lg">{f}</span>
                ))}
              </div>
            </div>
            <div className="grid lg:grid-cols-2">
              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-saffron mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-body text-sm text-charcoal-400">{b.address}</p>
                    <a href={b.mapLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 mt-2 font-body text-xs font-semibold text-maroon hover:text-saffron transition-colors">
                      <Navigation className="w-3 h-3" /> Get Directions
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-saffron flex-shrink-0" />
                  <a href={`tel:${b.phone.replace(/\s/g, "")}`} className="font-body text-sm text-charcoal-400 hover:text-saffron transition-colors">{b.phone}</a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-saffron flex-shrink-0" />
                  <a href={`mailto:${b.email}`} className="font-body text-sm text-charcoal-400 hover:text-saffron transition-colors">{b.email}</a>
                </div>
                <div className="pt-4 border-t border-gold-100">
                  <p className="font-body text-sm font-medium text-charcoal-600 mb-3 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-saffron" /> Opening Hours
                  </p>
                  <div className="space-y-2">
                    {b.hours.map((h) => (
                      <div key={h.day} className="flex justify-between font-body text-sm">
                        <span className="text-charcoal-400">{h.day}</span>
                        <span className="font-medium text-charcoal">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="min-h-[300px] lg:min-h-0">
                <iframe title={`${b.name} Location`} src={b.mapSrc} width="100%" height="100%" style={{ border: 0, minHeight: 300 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="w-full h-full" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
