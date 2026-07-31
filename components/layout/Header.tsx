"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  ShoppingBag,
  Phone,
} from "lucide-react";
import { useCart } from "@/lib/cart-context";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/offers", label: "Offers" },
  { href: "/gallery", label: "Gallery" },
  { href: "/catering", label: "Catering" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { totalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        id="main-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-cream/95 backdrop-blur-md shadow-warm py-2"
            : "bg-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" id="logo" className="flex items-center gap-2 group">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full gradient-maroon flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <span className="text-cream font-heading text-lg sm:text-xl font-bold">
                  S
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-maroon text-lg sm:text-xl font-bold leading-tight">
                  Saffron
                </span>
                <span className="font-heading text-saffron text-[10px] sm:text-xs tracking-[0.2em] uppercase leading-tight">
                  Kitchen
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav
              id="desktop-nav"
              className="hidden md:flex items-center gap-1"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-4 py-2 font-body text-sm font-medium text-charcoal-600 
                           hover:text-maroon transition-colors duration-200 group"
                >
                  {link.label}
                  <span
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 
                              bg-saffron transition-all duration-300 group-hover:w-2/3 rounded-full"
                  />
                </Link>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* WhatsApp Button */}
              <a
                id="whatsapp-btn"
                href="https://wa.me/919876543210?text=Hi%2C%20I%20would%20like%20to%20place%20an%20order"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#25D366] hover:bg-[#1DA851] text-white 
                         px-3 py-2 sm:px-4 sm:py-2 rounded-xl font-body text-xs sm:text-sm font-medium
                         transition-all duration-300 hover:shadow-lg hover:scale-105 active:scale-95"
                aria-label="Order on WhatsApp"
              >
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                <span className="hidden sm:inline">WhatsApp</span>
              </a>

              {/* Cart Button — links to checkout */}
              <Link
                href="/checkout"
                id="cart-btn"
                className="relative p-2 sm:p-2.5 rounded-xl text-charcoal-600 hover:text-maroon 
                         hover:bg-maroon-50 transition-all duration-200"
                aria-label={`Shopping cart${totalItems > 0 ? `, ${totalItems} items` : ""}`}
              >
                <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6" />
                {totalItems > 0 && (
                  <span
                    className="absolute -top-1 -right-1 w-5 h-5 bg-saffron text-white 
                              text-[10px] font-bold rounded-full flex items-center justify-center
                              animate-fade-in"
                  >
                    {totalItems > 99 ? "99+" : totalItems}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                id="mobile-menu-toggle"
                className="md:hidden p-2 rounded-xl text-charcoal-600 hover:text-maroon 
                         hover:bg-maroon-50 transition-all duration-200"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          id="mobile-nav"
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <nav className="px-4 pb-4 pt-2 bg-cream/95 backdrop-blur-md border-t border-gold-100">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className="block py-3 px-4 font-body text-base font-medium text-charcoal-600 
                         hover:text-maroon hover:bg-maroon-50 rounded-xl transition-all duration-200"
                onClick={() => setIsMenuOpen(false)}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 pt-3 border-t border-gold-100">
              <a
                href="tel:+919876543210"
                className="flex items-center gap-2 py-3 px-4 font-body text-sm font-medium 
                         text-cardamom hover:bg-cardamom-50 rounded-xl transition-all duration-200"
              >
                <Phone className="w-4 h-4" />
                +91 98765 43210
              </a>
            </div>
          </nav>
        </div>
      </header>

      {/* Header spacer */}
      <div className="h-16 sm:h-20" />
    </>
  );
}
