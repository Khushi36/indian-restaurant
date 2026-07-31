"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import {
  Star,
  ChevronRight,
  Flame,
  Leaf,
  Clock,
  MapPin,
  Phone,
  ArrowRight,
  Quote,
  Utensils,
  ChefHat,
  Award,
} from "lucide-react";

/* ─── Data ─── */
const specialties = [
  {
    name: "Butter Chicken",
    desc: "Tender chicken in rich tomato-cream gravy with aromatic spices",
    price: "₹450",
    tag: "Bestseller",
    image: "/images/butter-chicken.png",
    veg: false,
  },
  {
    name: "Hyderabadi Biryani",
    desc: "Fragrant basmati rice layered with slow-cooked spiced meat & saffron",
    price: "₹520",
    tag: "Chef's Pick",
    image: "/images/biryani.png",
    veg: false,
  },
  {
    name: "Tandoori Platter",
    desc: "Assorted kebabs & tikkas from the clay oven, served sizzling",
    price: "₹680",
    tag: "Popular",
    image: "/images/tandoori-platter.png",
    veg: false,
  },
  {
    name: "Masala Dosa",
    desc: "Crispy golden crepe filled with spiced potato, served with sambar",
    price: "₹280",
    tag: "South Indian",
    image: "/images/masala-dosa.png",
    veg: true,
  },
];

const stats = [
  { icon: ChefHat, value: "15+", label: "Years of Tradition" },
  { icon: Utensils, value: "120+", label: "Signature Dishes" },
  { icon: Award, value: "4.8★", label: "Customer Rating" },
  { icon: Flame, value: "50K+", label: "Happy Diners" },
];

const testimonials = [
  {
    name: "Priya Sharma",
    text: "The butter chicken here is absolutely divine — it reminds me of my grandmother's recipe. The ambiance is perfect for a special dinner.",
    rating: 5,
    role: "Food Blogger",
  },
  {
    name: "Rahul Mehta",
    text: "Best biryani I've ever had in Delhi. Every grain of rice is infused with flavor. Saffron Kitchen is our go-to place for family gatherings.",
    rating: 5,
    role: "Regular Customer",
  },
  {
    name: "Ananya Gupta",
    text: "From the warm welcome to the last bite of gulab jamun, everything was perfect. The tandoori platter is a must-try!",
    rating: 5,
    role: "Zomato Elite",
  },
];

/* ─── Animated counter hook ─── */
function useCountUp(target: string, duration = 2000) {
  const [display, setDisplay] = useState("0");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const num = parseInt(target.replace(/[^0-9]/g, ""));
    const suffix = target.replace(/[0-9]/g, "");
    if (isNaN(num)) {
      setDisplay(target);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start = 0;
          const step = Math.ceil(num / (duration / 16));
          const timer = setInterval(() => {
            start += step;
            if (start >= num) {
              start = num;
              clearInterval(timer);
            }
            setDisplay(start + suffix);
          }, 16);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return { display, ref };
}

/* ─── Components ─── */
function StatCard({
  icon: Icon,
  value,
  label,
}: {
  icon: typeof ChefHat;
  value: string;
  label: string;
}) {
  const { display, ref } = useCountUp(value);
  return (
    <div ref={ref} className="text-center group">
      <div
        className="w-14 h-14 mx-auto mb-3 rounded-2xl gradient-saffron flex items-center justify-center 
                    transition-transform duration-300 group-hover:scale-110 group-hover:shadow-glow"
      >
        <Icon className="w-6 h-6 text-white" />
      </div>
      <p className="font-heading text-3xl sm:text-4xl font-bold text-maroon">
        {display}
      </p>
      <p className="font-body text-sm text-charcoal-400 mt-1">{label}</p>
    </div>
  );
}

function TestimonialCard({
  t,
}: {
  t: (typeof testimonials)[0];
}) {
  return (
    <div className="card-warm p-6 sm:p-8 flex flex-col h-full">
      <Quote className="w-8 h-8 text-saffron-200 mb-4" />
      <p className="font-body text-charcoal-500 leading-relaxed flex-1 italic">
        &ldquo;{t.text}&rdquo;
      </p>
      <div className="mt-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full gradient-maroon flex items-center justify-center text-cream font-heading font-bold text-sm">
          {t.name[0]}
        </div>
        <div>
          <p className="font-body text-sm font-semibold text-charcoal">
            {t.name}
          </p>
          <p className="font-body text-xs text-charcoal-400">{t.role}</p>
        </div>
        <div className="ml-auto flex gap-0.5">
          {Array.from({ length: t.rating }).map((_, i) => (
            <Star
              key={i}
              className="w-3.5 h-3.5 fill-saffron text-saffron"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Page ─── */
export default function Home() {
  const [heroLoaded, setHeroLoaded] = useState(false);

  useEffect(() => {
    setHeroLoaded(true);
  }, []);

  return (
    <div className="overflow-x-hidden">
      {/* ═══════ HERO ═══════ */}
      <section id="hero" className="relative min-h-[92vh] flex items-center">
        {/* Background */}
        <div className="absolute inset-0 -top-20">
          <Image
            src="/images/hero-spread.png"
            alt="Saffron Kitchen food spread"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-maroon/85 via-maroon/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-maroon/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <div
              className={`transition-all duration-700 ${
                heroLoaded
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <span className="inline-flex items-center gap-2 bg-saffron/20 backdrop-blur-sm border border-saffron/30 text-saffron-100 px-4 py-1.5 rounded-full font-body text-xs tracking-wide uppercase mb-6">
                <Flame className="w-3.5 h-3.5" />
                Authentic Indian Cuisine
              </span>
            </div>

            <h1
              className={`font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-cream leading-[1.1] transition-all duration-700 delay-150 ${
                heroLoaded
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              Where Every Dish
              <br />
              Tells a{" "}
              <span className="text-gradient-gold">Story</span>
            </h1>

            <p
              className={`font-body text-cream-300 text-base sm:text-lg mt-6 max-w-lg leading-relaxed transition-all duration-700 delay-300 ${
                heroLoaded
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              Experience generations of culinary mastery. Hand-ground spices,
              time-honoured recipes, and the warmth of Indian hospitality —
              served fresh from our kitchen to your table.
            </p>

            <div
              className={`flex flex-wrap gap-4 mt-8 transition-all duration-700 delay-[450ms] ${
                heroLoaded
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <Link
                href="/menu"
                id="hero-cta-menu"
                className="btn-primary flex items-center gap-2 text-base"
              >
                Explore Menu
                <ChevronRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/919876543210?text=Hi%2C%20I%20would%20like%20to%20make%20a%20reservation"
                target="_blank"
                rel="noopener noreferrer"
                id="hero-cta-reserve"
                className="btn-secondary !border-cream/30 !text-cream hover:!bg-cream/10 hover:!text-cream flex items-center gap-2 text-base"
              >
                Reserve a Table
              </a>
            </div>

            {/* Quick info pills */}
            <div
              className={`flex flex-wrap gap-3 mt-10 transition-all duration-700 delay-[600ms] ${
                heroLoaded
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              {[
                { icon: Clock, text: "Open till 11 PM" },
                { icon: MapPin, text: "Connaught Place, Delhi" },
                { icon: Phone, text: "+91 98765 43210" },
              ].map((pill) => (
                <span
                  key={pill.text}
                  className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm text-cream-300 px-3 py-1.5 rounded-full font-body text-xs"
                >
                  <pill.icon className="w-3.5 h-3.5 text-saffron-300" />
                  {pill.text}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          <div className="w-6 h-10 rounded-full border-2 border-cream/30 flex items-start justify-center p-1.5">
            <div className="w-1.5 h-3 bg-cream/60 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* ═══════ STATS BAR ═══════ */}
      <section
        id="stats"
        className="relative -mt-12 z-20 max-w-5xl mx-auto px-4"
      >
        <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-warm-xl border border-gold-100 py-8 px-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>
      </section>

      {/* ═══════ SIGNATURE DISHES ═══════ */}
      <section id="specialties" className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center gap-2 text-saffron font-body text-xs tracking-[0.2em] uppercase font-semibold">
              <span className="w-8 h-px bg-saffron" />
              Our Specialties
              <span className="w-8 h-px bg-saffron" />
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-maroon mt-4">
              Signature Dishes
            </h2>
            <p className="font-body text-charcoal-400 mt-4 leading-relaxed">
              Handcrafted with passion and the finest ingredients, each dish is a
              celebration of India&apos;s diverse culinary heritage.
            </p>
          </div>

          {/* Dish grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {specialties.map((dish) => (
              <div
                key={dish.name}
                id={`dish-${dish.name.toLowerCase().replace(/\s+/g, "-")}`}
                className="group card-warm overflow-hidden cursor-pointer"
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                  {/* Tag */}
                  <span className="absolute top-3 left-3 bg-saffron/90 backdrop-blur-sm text-white text-[10px] font-body font-semibold px-2.5 py-1 rounded-lg uppercase tracking-wide">
                    {dish.tag}
                  </span>

                  {/* Veg / Non-veg indicator */}
                  <span
                    className={`absolute top-3 right-3 w-5 h-5 rounded flex items-center justify-center border-2 ${
                      dish.veg
                        ? "border-cardamom bg-white"
                        : "border-spice bg-white"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        dish.veg ? "bg-cardamom" : "bg-spice"
                      }`}
                    />
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-heading text-lg font-bold text-charcoal group-hover:text-maroon transition-colors">
                      {dish.name}
                    </h3>
                    <span className="font-heading text-lg font-bold text-saffron whitespace-nowrap">
                      {dish.price}
                    </span>
                  </div>
                  <p className="font-body text-sm text-charcoal-400 mt-2 leading-relaxed">
                    {dish.desc}
                  </p>
                  <button
                    className="mt-4 w-full flex items-center justify-center gap-2 bg-maroon-50 hover:bg-maroon 
                             text-maroon hover:text-cream font-body text-sm font-semibold py-2.5 rounded-xl 
                             transition-all duration-300 active:scale-95"
                  >
                    Order Now
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/menu"
              id="view-full-menu"
              className="btn-secondary inline-flex items-center gap-2"
            >
              View Full Menu
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════ ABOUT PREVIEW ═══════ */}
      <section id="about-preview" className="py-20 sm:py-28 bg-maroon/[0.03]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-warm-xl aspect-[4/3]">
                <Image
                  src="/images/restaurant-interior.png"
                  alt="Saffron Kitchen interior"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-6 -right-4 sm:right-4 bg-white rounded-2xl shadow-warm-lg p-4 sm:p-5 border border-gold-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl gradient-saffron flex items-center justify-center">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-heading text-xl font-bold text-maroon">
                      #1 Rated
                    </p>
                    <p className="font-body text-xs text-charcoal-400">
                      Indian Restaurant in Delhi
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div>
              <span className="inline-flex items-center gap-2 text-saffron font-body text-xs tracking-[0.2em] uppercase font-semibold">
                <span className="w-8 h-px bg-saffron" />
                Our Story
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-maroon mt-4">
                A Legacy of Flavours,
                <br />
                Served with Love
              </h2>
              <p className="font-body text-charcoal-400 mt-6 leading-relaxed">
                Founded in 2009 by Chef Vikram Malhotra, Saffron Kitchen was
                born from a deep passion for preserving the authentic flavours
                of Indian cuisine. Every dish we serve carries the warmth of
                home-cooked meals, perfected with decades of culinary expertise.
              </p>
              <p className="font-body text-charcoal-400 mt-4 leading-relaxed">
                Our spices are hand-sourced from farms across Kerala, Rajasthan,
                and Kashmir. Our recipes, passed down through three generations,
                honour the rich tapestry of India&apos;s regional cuisines.
              </p>

              <div className="flex flex-wrap gap-4 mt-8">
                <div className="flex items-center gap-2 text-cardamom font-body text-sm font-medium">
                  <Leaf className="w-4 h-4" />
                  Farm-fresh ingredients
                </div>
                <div className="flex items-center gap-2 text-cardamom font-body text-sm font-medium">
                  <Flame className="w-4 h-4" />
                  Live tandoor kitchen
                </div>
              </div>

              <Link
                href="/about"
                id="about-read-more"
                className="btn-primary inline-flex items-center gap-2 mt-8"
              >
                Read Our Story
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ TESTIMONIALS ═══════ */}
      <section id="testimonials" className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center gap-2 text-saffron font-body text-xs tracking-[0.2em] uppercase font-semibold">
              <span className="w-8 h-px bg-saffron" />
              Testimonials
              <span className="w-8 h-px bg-saffron" />
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-maroon mt-4">
              What Our Guests Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} t={t} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ OFFERS BANNER STRIP ═══════ */}
      <section id="offers-strip" className="py-12 bg-maroon">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-center sm:text-left">
              <p className="font-body text-xs text-saffron-300 uppercase tracking-[0.2em] font-semibold">Limited Time</p>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-cream mt-1">
                🎉 Flat 20% Off Weekday Lunches
              </h3>
              <p className="font-body text-sm text-cream-400 mt-1">
                Plus — use code <span className="text-saffron font-semibold">NAMASTE15</span> for 15% off your first order!
              </p>
            </div>
            <Link
              href="/offers"
              className="bg-saffron hover:bg-saffron-400 text-white font-body font-semibold px-6 py-3 rounded-xl 
                       flex items-center gap-2 transition-all duration-300 hover:shadow-lg active:scale-95 whitespace-nowrap"
            >
              View All Offers
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════ CTA BANNER ═══════ */}
      <section id="cta-banner" className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gradient-warm rounded-3xl p-8 sm:p-12 lg:p-16 text-center relative overflow-hidden">
            {/* Decorative circles */}
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-white/5 rounded-full" />
            <div className="absolute -bottom-16 -left-16 w-40 h-40 bg-white/5 rounded-full" />

            <div className="relative z-10">
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-cream">
                Ready to Savour the
                <br />
                Taste of India?
              </h2>
              <p className="font-body text-cream-300 mt-4 max-w-lg mx-auto">
                Order your favourite dishes for delivery, or reserve a table for
                an unforgettable dining experience.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mt-8">
                <a
                  href="https://wa.me/919876543210?text=Hi%2C%20I%20would%20like%20to%20place%20an%20order"
                  target="_blank"
                  rel="noopener noreferrer"
                  id="cta-whatsapp"
                  className="bg-[#25D366] hover:bg-[#1DA851] text-white font-body font-semibold px-6 py-3 
                           rounded-xl flex items-center gap-2 transition-all duration-300 hover:shadow-lg active:scale-95"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Order on WhatsApp
                </a>
                <a
                  href="tel:+919876543210"
                  id="cta-call"
                  className="bg-cream hover:bg-white text-maroon font-body font-semibold px-6 py-3 
                           rounded-xl flex items-center gap-2 transition-all duration-300 hover:shadow-lg active:scale-95"
                >
                  <Phone className="w-5 h-5" />
                  Call Us Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
