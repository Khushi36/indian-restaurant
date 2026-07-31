"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, Camera, UtensilsCrossed, PartyPopper } from "lucide-react";

/* ─── Gallery Data ─── */
const tabs = [
  { key: "food", label: "Food", icon: UtensilsCrossed },
  { key: "ambience", label: "Ambience", icon: Camera },
  { key: "events", label: "Events", icon: PartyPopper },
] as const;

type TabKey = (typeof tabs)[number]["key"];

interface GalleryImage {
  src: string;
  alt: string;
  category: TabKey;
  span?: "tall" | "wide"; // for masonry effect
}

const galleryImages: GalleryImage[] = [
  // Food
  { src: "/images/butter-chicken.png", alt: "Butter Chicken — our signature dish", category: "food", span: "tall" },
  { src: "/images/biryani.png", alt: "Hyderabadi Biryani with saffron raita", category: "food" },
  { src: "/images/tandoori-platter.png", alt: "Assorted tandoori platter sizzling from the clay oven", category: "food", span: "wide" },
  { src: "/images/masala-dosa.png", alt: "Crispy masala dosa with sambar and chutneys", category: "food" },
  { src: "/images/hero-spread.png", alt: "Grand Indian feast spread on the table", category: "food", span: "tall" },
  { src: "/images/butter-chicken.png", alt: "Rich tomato-cream gravy close-up", category: "food" },
  { src: "/images/biryani.png", alt: "Dum biryani being served with raita", category: "food" },
  { src: "/images/tandoori-platter.png", alt: "Smoky kebabs fresh from tandoor", category: "food" },
  // Ambience
  { src: "/images/restaurant-interior.png", alt: "Warm dining hall with traditional décor", category: "ambience", span: "wide" },
  { src: "/images/restaurant-interior.png", alt: "Cozy corner seating area", category: "ambience" },
  { src: "/images/hero-spread.png", alt: "Private dining room setup", category: "ambience", span: "tall" },
  { src: "/images/restaurant-interior.png", alt: "Bar area with ambient lighting", category: "ambience" },
  { src: "/images/hero-spread.png", alt: "Outdoor terrace dining space", category: "ambience" },
  // Events
  { src: "/images/hero-spread.png", alt: "Wedding reception dinner at Saffron Kitchen", category: "events", span: "wide" },
  { src: "/images/restaurant-interior.png", alt: "Corporate team dinner setup", category: "events" },
  { src: "/images/hero-spread.png", alt: "Birthday celebration with special thali", category: "events", span: "tall" },
  { src: "/images/restaurant-interior.png", alt: "Live music night at the restaurant", category: "events" },
  { src: "/images/tandoori-platter.png", alt: "Diwali special feast", category: "events" },
];

export default function GalleryPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("food");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = galleryImages.filter((img) => img.category === activeTab);

  const openLightbox = (idx: number) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);

  const navigate = useCallback(
    (dir: -1 | 1) => {
      if (lightboxIndex === null) return;
      const next = lightboxIndex + dir;
      if (next >= 0 && next < filtered.length) setLightboxIndex(next);
    },
    [lightboxIndex, filtered.length]
  );

  // Keyboard navigation
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") navigate(-1);
      if (e.key === "ArrowRight") navigate(1);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [lightboxIndex, navigate]);

  // Lock body scroll when lightbox is open
  useEffect(() => {
    document.body.style.overflow = lightboxIndex !== null ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [lightboxIndex]);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 sm:py-28 gradient-warm overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/5 rounded-full" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-cream">
            Gallery
          </h1>
          <p className="font-body text-cream-300 mt-4 max-w-xl mx-auto">
            A visual journey through our kitchen, dining spaces, and celebrations.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Category Tabs */}
        <div className="flex justify-center gap-3 mb-10">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              id={`gallery-tab-${tab.key}`}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-body text-sm font-medium transition-all duration-200 ${
                activeTab === tab.key
                  ? "gradient-maroon text-cream shadow-warm"
                  : "bg-white text-charcoal-500 hover:bg-maroon-50 hover:text-maroon border border-gold-100"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {filtered.map((img, idx) => (
            <div
              key={`${img.category}-${idx}`}
              className={`break-inside-avoid group cursor-pointer overflow-hidden rounded-2xl 
                        shadow-warm border border-gold-100 transition-all duration-300 
                        hover:shadow-warm-xl hover:-translate-y-1 ${
                img.span === "tall" ? "aspect-[3/4]" : img.span === "wide" ? "aspect-[16/10]" : "aspect-[4/3]"
              } relative`}
              onClick={() => openLightbox(idx)}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-maroon/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="font-body text-sm text-cream leading-snug">{img.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ═══ Lightbox ═══ */}
      {lightboxIndex !== null && filtered[lightboxIndex] && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center animate-fade-in"
          onClick={closeLightbox}
        >
          {/* Close */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 
                     flex items-center justify-center text-white transition-colors z-10"
            aria-label="Close lightbox"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Prev */}
          {lightboxIndex > 0 && (
            <button
              onClick={(e) => { e.stopPropagation(); navigate(-1); }}
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-white/20 
                       flex items-center justify-center text-white transition-colors z-10"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {/* Next */}
          {lightboxIndex < filtered.length - 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); navigate(1); }}
              className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-white/20 
                       flex items-center justify-center text-white transition-colors z-10"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}

          {/* Image */}
          <div
            className="relative w-[90vw] h-[75vh] sm:w-[80vw] sm:h-[80vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={filtered[lightboxIndex].src}
              alt={filtered[lightboxIndex].alt}
              fill
              className="object-contain"
              sizes="90vw"
              priority
            />
          </div>

          {/* Caption + counter */}
          <div className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 text-center z-10">
            <p className="font-body text-sm text-white/80">{filtered[lightboxIndex].alt}</p>
            <p className="font-body text-xs text-white/50 mt-1">
              {lightboxIndex + 1} / {filtered.length}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
