"use client";

import Link from "next/link";
import {
  MapPin,
  Phone,
  Clock,
  Mail,
  ArrowUpRight,
} from "lucide-react";

const quickLinks = [
  { href: "/menu", label: "Our Menu" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
  { href: "/reservations", label: "Reservations" },
];

const openingHours = [
  { day: "Monday – Friday", time: "11:00 AM – 11:00 PM" },
  { day: "Saturday – Sunday", time: "10:00 AM – 11:30 PM" },
  { day: "Public Holidays", time: "12:00 PM – 10:00 PM" },
];

/* Inline SVG social icons since lucide-react v1.x removed brand icons */
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  );
}

const socialLinks = [
  { href: "https://instagram.com", icon: InstagramIcon, label: "Instagram" },
  { href: "https://facebook.com", icon: FacebookIcon, label: "Facebook" },
  { href: "https://twitter.com", icon: TwitterIcon, label: "Twitter" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="main-footer" className="bg-maroon text-cream-200">
      {/* Decorative top border */}
      <div className="h-1 gradient-saffron" />

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1: Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2 group mb-4">
              <div className="w-10 h-10 rounded-full bg-saffron flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <span className="text-white font-heading text-lg font-bold">S</span>
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-cream text-xl font-bold leading-tight">
                  Saffron
                </span>
                <span className="font-heading text-saffron-300 text-xs tracking-[0.2em] uppercase leading-tight">
                  Kitchen
                </span>
              </div>
            </Link>
            <p className="font-body text-sm text-cream-400 leading-relaxed mt-3 max-w-xs">
              Authentic Indian cuisine crafted with love, tradition, and the
              finest spices. Experience the flavors of India in every bite.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-maroon-400 hover:bg-saffron 
                           flex items-center justify-center transition-all duration-300
                           hover:scale-110 hover:shadow-glow"
                  aria-label={social.label}
                  id={`social-${social.label.toLowerCase()}`}
                >
                  <social.icon className="w-4 h-4 text-cream" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-heading text-lg font-bold text-cream mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-cream-400 hover:text-saffron 
                             transition-colors duration-200 inline-flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight
                      className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 
                                group-hover:opacity-100 group-hover:translate-y-0 
                                group-hover:translate-x-0 transition-all duration-200"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className="font-heading text-lg font-bold text-cream mb-4">
              Visit Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-saffron mt-1 flex-shrink-0" />
                <span className="font-body text-sm text-cream-400 leading-relaxed">
                  42, MG Road, Connaught Place,
                  <br />
                  New Delhi, 110001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-saffron flex-shrink-0" />
                <a
                  href="tel:+919876543210"
                  className="font-body text-sm text-cream-400 hover:text-saffron 
                           transition-colors duration-200"
                >
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-saffron flex-shrink-0" />
                <a
                  href="mailto:hello@saffronkitchen.in"
                  className="font-body text-sm text-cream-400 hover:text-saffron 
                           transition-colors duration-200"
                >
                  hello@saffronkitchen.in
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Opening Hours */}
          <div>
            <h3 className="font-heading text-lg font-bold text-cream mb-4">
              Opening Hours
            </h3>
            <ul className="space-y-3">
              {openingHours.map((item) => (
                <li key={item.day} className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-saffron mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-body text-sm font-medium text-cream-300 block">
                      {item.day}
                    </span>
                    <span className="font-body text-xs text-cream-500">
                      {item.time}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Map Embed */}
      <div className="border-t border-maroon-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h3 className="font-heading text-sm font-bold text-cream-300 mb-3">Find Us</h3>
          <div className="rounded-2xl overflow-hidden h-48 sm:h-56">
            <iframe
              title="Saffron Kitchen Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.6!2d77.217!3d28.633!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sConnaught+Place!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-maroon-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <p className="font-body text-xs text-cream-500">
              © {currentYear} Saffron Kitchen. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <p
                id="fssai-license"
                className="font-body text-xs text-cream-500 flex items-center gap-1.5"
              >
                <span className="inline-block w-2 h-2 rounded-full bg-cardamom" />
                FSSAI Lic. No: XXXXXXXXXXXXXXXXX
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
