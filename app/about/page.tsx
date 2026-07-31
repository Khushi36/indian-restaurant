import Image from "next/image";
import { Flame, Leaf, Heart, Award, ChefHat, Sparkles } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Saffron Kitchen",
  description:
    "Discover the story behind Saffron Kitchen — 15+ years of authentic Indian cuisine, hand-ground spices, and a passion for culinary excellence.",
};

const values = [
  {
    icon: Heart,
    title: "Passion for Flavour",
    desc: "Every dish is crafted with love and an unwavering commitment to authentic taste.",
  },
  {
    icon: Leaf,
    title: "Fresh & Honest",
    desc: "We source ingredients daily from trusted farms. No shortcuts, no preservatives.",
  },
  {
    icon: Flame,
    title: "Live Tandoor",
    desc: "Our clay oven burns from dawn to midnight, giving every bite that signature smoky char.",
  },
  {
    icon: Sparkles,
    title: "Hand-Ground Spices",
    desc: "Our masalas are freshly ground in-house from whole spices sourced across India.",
  },
];

const timeline = [
  { year: "2009", event: "Chef Vikram opens a 20-seat eatery in Chandni Chowk" },
  { year: "2013", event: "Awarded 'Best New Indian Restaurant' by Delhi Food Guide" },
  { year: "2016", event: "Moved to our flagship Connaught Place location" },
  { year: "2019", event: "Launched online ordering & WhatsApp delivery" },
  { year: "2023", event: "Crossed 50,000 happy customers milestone" },
  { year: "2025", event: "#1 Rated Indian Restaurant in Delhi — Zomato & Google" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 sm:py-28 gradient-warm overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/5 rounded-full" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-cream">
            Our Story
          </h1>
          <p className="font-body text-cream-300 mt-4 max-w-xl mx-auto">
            A journey of flavours, family, and the finest Indian cuisine.
          </p>
        </div>
      </section>

      {/* Story section */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-warm-xl aspect-[4/3] relative">
                <Image
                  src="/images/restaurant-interior.png"
                  alt="Saffron Kitchen restaurant interior"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 sm:w-40 sm:h-40 rounded-2xl overflow-hidden shadow-warm-lg border-4 border-cream">
                <Image
                  src="/images/tandoori-platter.png"
                  alt="Tandoori delicacies"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div>
              <span className="inline-flex items-center gap-2 text-saffron font-body text-xs tracking-[0.2em] uppercase font-semibold">
                <span className="w-8 h-px bg-saffron" />
                Since 2009
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-maroon mt-4">
                Born From a Love
                <br />
                for Indian Cooking
              </h2>
              <div className="space-y-4 mt-6">
                <p className="font-body text-charcoal-400 leading-relaxed">
                  Chef Vikram Malhotra grew up in the narrow lanes of Old Delhi,
                  where the aroma of sizzling spices and slow-cooked curries
                  filled every street. Inspired by his grandmother&apos;s
                  kitchen, he dreamed of bringing those same home-cooked flavours
                  to a wider audience.
                </p>
                <p className="font-body text-charcoal-400 leading-relaxed">
                  In 2009, with a small tandoor and a handful of family recipes,
                  Saffron Kitchen was born. What started as a humble 20-seat
                  eatery has grown into one of Delhi&apos;s most beloved Indian
                  restaurants — but our soul remains the same.
                </p>
                <p className="font-body text-charcoal-400 leading-relaxed">
                  Every morning, our team hand-grinds whole spices sourced from
                  farms in Kerala, Rajasthan, and Kashmir. Every curry is
                  slow-simmered. Every naan is hand-stretched and slapped onto a
                  blazing clay oven. This is Indian food the way it was meant to
                  be.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 sm:py-28 bg-maroon/[0.03]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center gap-2 text-saffron font-body text-xs tracking-[0.2em] uppercase font-semibold">
              <span className="w-8 h-px bg-saffron" />
              What We Stand For
              <span className="w-8 h-px bg-saffron" />
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-maroon mt-4">
              Our Values
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="card-warm p-6 text-center group">
                <div className="w-14 h-14 mx-auto rounded-2xl gradient-saffron flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110">
                  <v.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-heading text-lg font-bold text-charcoal mb-2">
                  {v.title}
                </h3>
                <p className="font-body text-sm text-charcoal-400 leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 sm:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 text-saffron font-body text-xs tracking-[0.2em] uppercase font-semibold">
              <span className="w-8 h-px bg-saffron" />
              Our Journey
              <span className="w-8 h-px bg-saffron" />
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-maroon mt-4">
              Milestones
            </h2>
          </div>

          <div className="relative">
            {/* Line */}
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gold-200 -translate-x-1/2" />

            <div className="space-y-10">
              {timeline.map((item, i) => (
                <div
                  key={item.year}
                  className={`relative flex items-start gap-6 ${
                    i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-saffron border-4 border-cream z-10" />

                  <div
                    className={`ml-10 sm:ml-0 sm:w-[calc(50%-2rem)] ${
                      i % 2 === 0 ? "sm:text-right sm:pr-8" : "sm:text-left sm:pl-8"
                    }`}
                  >
                    <span className="font-heading text-2xl font-bold text-maroon">
                      {item.year}
                    </span>
                    <p className="font-body text-sm text-charcoal-400 mt-1 leading-relaxed">
                      {item.event}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ Chef Bio ═══ */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Chef image placeholder */}
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-warm-xl">
              <Image
                src="/images/hero-spread.png"
                alt="Chef Vikram Sharma"
                fill
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-maroon/80 to-transparent p-6">
                <p className="font-heading text-xl font-bold text-cream">Chef Vikram Sharma</p>
                <p className="font-body text-sm text-cream-300">Founder & Head Chef</p>
              </div>
            </div>

            {/* Bio */}
            <div>
              <span className="inline-flex items-center gap-2 text-saffron font-body text-xs tracking-[0.2em] uppercase font-semibold">
                <span className="w-8 h-px bg-saffron" />
                Meet the Chef
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-maroon mt-4">
                Chef Vikram Sharma
              </h2>
              <div className="font-body text-charcoal-400 mt-6 space-y-4 leading-relaxed text-sm">
                <p>
                  With over 20 years of culinary experience, Chef Vikram trained under master
                  chefs in Lucknow and Delhi before honing his craft at Michelin-starred Indian
                  restaurants in London. His philosophy: &quot;every spice has a story, and every dish
                  should tell it.&quot;
                </p>
                <p>
                  Born in a family of food lovers in Jaipur, Vikram grew up watching his
                  grandmother grind fresh masalas every morning. That tradition lives on in
                  Saffron Kitchen, where no pre-made spice mixes are ever used.
                </p>
                <p>
                  Under his leadership, Saffron Kitchen has been recognized by Zomato, Dineout,
                  and the India Food Awards for culinary excellence and innovation in traditional
                  Indian cuisine.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 mt-8">
                <div className="bg-maroon-50 rounded-xl px-5 py-3 text-center">
                  <p className="font-heading text-xl font-bold text-maroon">20+</p>
                  <p className="font-body text-xs text-charcoal-400">Years Experience</p>
                </div>
                <div className="bg-maroon-50 rounded-xl px-5 py-3 text-center">
                  <p className="font-heading text-xl font-bold text-maroon">3</p>
                  <p className="font-body text-xs text-charcoal-400">Awards Won</p>
                </div>
                <div className="bg-maroon-50 rounded-xl px-5 py-3 text-center">
                  <p className="font-heading text-xl font-bold text-maroon">120+</p>
                  <p className="font-body text-xs text-charcoal-400">Signature Dishes</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FSSAI & Certifications ═══ */}
      <section className="py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 text-saffron font-body text-xs tracking-[0.2em] uppercase font-semibold">
              <span className="w-8 h-px bg-saffron" />
              Certifications
              <span className="w-8 h-px bg-saffron" />
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-maroon mt-4">
              Your Safety, Our Priority
            </h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {/* FSSAI */}
            <div className="card-warm p-6 text-center">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-cardamom-50 flex items-center justify-center mb-4">
                <Award className="w-7 h-7 text-cardamom" />
              </div>
              <h3 className="font-heading text-base font-bold text-charcoal">FSSAI Licensed</h3>
              <p className="font-body text-xs text-charcoal-400 mt-2">
                Food Safety and Standards Authority of India
              </p>
              <p className="font-body text-sm font-semibold text-maroon mt-3 bg-maroon-50 rounded-lg py-2 px-3">
                Lic. No: 13626XXXXXXXXX
              </p>
            </div>

            {/* ISO */}
            <div className="card-warm p-6 text-center">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-saffron-50 flex items-center justify-center mb-4">
                <Award className="w-7 h-7 text-saffron" />
              </div>
              <h3 className="font-heading text-base font-bold text-charcoal">ISO 22000:2018</h3>
              <p className="font-body text-xs text-charcoal-400 mt-2">
                Food Safety Management System Certified
              </p>
              <p className="font-body text-sm font-semibold text-charcoal-300 mt-3 bg-charcoal-50 rounded-lg py-2 px-3">
                Certified
              </p>
            </div>

            {/* Hygiene Rating */}
            <div className="card-warm p-6 text-center">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-gold-50 flex items-center justify-center mb-4">
                <Sparkles className="w-7 h-7 text-gold" />
              </div>
              <h3 className="font-heading text-base font-bold text-charcoal">Hygiene Rating</h3>
              <p className="font-body text-xs text-charcoal-400 mt-2">
                FSSAI Hygiene Rating Programme
              </p>
              <p className="font-body text-sm font-semibold text-saffron mt-3 bg-saffron-50 rounded-lg py-2 px-3">
                ★★★★★ — 5/5
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Chef CTA */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gradient-warm rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-white/5 rounded-full" />
            <div className="relative z-10">
              <ChefHat className="w-12 h-12 text-cream/60 mx-auto mb-4" />
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-cream">
                Come Taste the Difference
              </h2>
              <p className="font-body text-cream-300 mt-4 max-w-lg mx-auto">
                We&apos;d love to welcome you to our table. Reserve your spot or
                order your favourites for delivery.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mt-8">
                <a
                  href="https://wa.me/919876543210?text=Hi%2C%20I%20would%20like%20to%20make%20a%20reservation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-cream hover:bg-white text-maroon font-body font-semibold px-6 py-3 rounded-xl transition-all duration-300 hover:shadow-lg active:scale-95"
                >
                  Reserve a Table
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

