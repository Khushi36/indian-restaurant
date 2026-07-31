"use client";

import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
  MessageCircle,
} from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    lines: ["42, MG Road, Connaught Place", "New Delhi, 110001"],
    action: { label: "Get Directions", href: "https://maps.google.com/?q=Connaught+Place+New+Delhi" },
  },
  {
    icon: Phone,
    title: "Call Us",
    lines: ["+91 98765 43210", "+91 11 2345 6789"],
    action: { label: "Call Now", href: "tel:+919876543210" },
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: ["hello@saffronkitchen.in", "orders@saffronkitchen.in"],
    action: { label: "Send Email", href: "mailto:hello@saffronkitchen.in" },
  },
  {
    icon: Clock,
    title: "Opening Hours",
    lines: ["Mon–Fri: 11 AM – 11 PM", "Sat–Sun: 10 AM – 11:30 PM"],
    action: null,
  },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 sm:py-28 gradient-warm overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/5 rounded-full" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-cream">
            Get in Touch
          </h1>
          <p className="font-body text-cream-300 mt-4 max-w-xl mx-auto">
            Have a question, want to reserve a table, or need catering? We&apos;d love
            to hear from you.
          </p>
        </div>
      </section>

      {/* Contact cards */}
      <section className="relative -mt-10 z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {contactInfo.map((info) => (
            <div
              key={info.title}
              id={`contact-${info.title.toLowerCase().replace(/\s+/g, "-")}`}
              className="card-warm p-5 text-center group"
            >
              <div className="w-12 h-12 mx-auto rounded-2xl gradient-saffron flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-110">
                <info.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-heading text-base font-bold text-charcoal mb-2">
                {info.title}
              </h3>
              {info.lines.map((line) => (
                <p key={line} className="font-body text-sm text-charcoal-400">
                  {line}
                </p>
              ))}
              {info.action && (
                <a
                  href={info.action.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-3 font-body text-xs font-semibold text-maroon hover:text-saffron transition-colors"
                >
                  {info.action.label} →
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Contact form & map */}
      <section className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <span className="inline-flex items-center gap-2 text-saffron font-body text-xs tracking-[0.2em] uppercase font-semibold">
                <span className="w-8 h-px bg-saffron" />
                Send a Message
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-maroon mt-4">
                We&apos;d Love to
                <br />
                Hear From You
              </h2>
              <p className="font-body text-charcoal-400 mt-4 leading-relaxed">
                Fill out the form and our team will get back to you within 24
                hours. For urgent orders, use WhatsApp.
              </p>

              {submitted ? (
                <div className="mt-8 card-warm p-8 text-center animate-fade-in">
                  <CheckCircle className="w-12 h-12 text-cardamom mx-auto mb-3" />
                  <h3 className="font-heading text-xl font-bold text-charcoal">
                    Message Sent!
                  </h3>
                  <p className="font-body text-sm text-charcoal-400 mt-2">
                    Thank you for reaching out. We&apos;ll respond shortly.
                  </p>
                </div>
              ) : (
                <form
                  id="contact-form"
                  onSubmit={handleSubmit}
                  className="mt-8 space-y-5"
                >
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="name"
                        className="font-body text-sm font-medium text-charcoal-600 block mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-white border border-gold-200 rounded-xl font-body text-sm
                                 focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron transition-all"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="font-body text-sm font-medium text-charcoal-600 block mb-1.5"
                      >
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-white border border-gold-200 rounded-xl font-body text-sm
                                 focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron transition-all"
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="phone"
                        className="font-body text-sm font-medium text-charcoal-600 block mb-1.5"
                      >
                        Phone
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-white border border-gold-200 rounded-xl font-body text-sm
                                 focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron transition-all"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="subject"
                        className="font-body text-sm font-medium text-charcoal-600 block mb-1.5"
                      >
                        Subject
                      </label>
                      <select
                        id="subject"
                        value={form.subject}
                        onChange={(e) =>
                          setForm({ ...form, subject: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-white border border-gold-200 rounded-xl font-body text-sm
                                 focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron transition-all"
                      >
                        <option value="">Select a topic</option>
                        <option>Table Reservation</option>
                        <option>Catering Inquiry</option>
                        <option>Feedback</option>
                        <option>Bulk / Corporate Orders</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="font-body text-sm font-medium text-charcoal-600 block mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-white border border-gold-200 rounded-xl font-body text-sm
                               focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron transition-all resize-none"
                      placeholder="Tell us how we can help..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-primary flex items-center gap-2 w-full sm:w-auto justify-center"
                  >
                    <Send className="w-4 h-4" />
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Map / WhatsApp CTA */}
            <div className="flex flex-col gap-6">
              {/* Embedded map placeholder */}
              <div className="rounded-3xl overflow-hidden shadow-warm-xl border border-gold-100 flex-1 min-h-[300px]">
                <iframe
                  title="Saffron Kitchen Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.6743786847!2d77.21689!3d28.6330!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sConnaught+Place!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: 300 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/919876543210?text=Hi%2C%20I%20have%20a%20question"
                target="_blank"
                rel="noopener noreferrer"
                id="contact-whatsapp"
                className="flex items-center gap-4 card-warm p-5 hover:shadow-warm-xl group"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#25D366] flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-heading text-base font-bold text-charcoal">
                    Chat on WhatsApp
                  </p>
                  <p className="font-body text-sm text-charcoal-400">
                    Quick response for orders & reservations
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
