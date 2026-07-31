"use client";

import Image from "next/image";
import { useState } from "react";
import { Flame, Leaf, Search, ArrowRight } from "lucide-react";
import type { Metadata } from "next";

/* ─── Menu data ─── */
const categories = [
  "All",
  "Starters",
  "Tandoor",
  "Curries",
  "Biryani & Rice",
  "Breads",
  "South Indian",
  "Desserts",
  "Beverages",
];

interface MenuItem {
  name: string;
  desc: string;
  price: string;
  category: string;
  veg: boolean;
  spicy?: boolean;
  bestseller?: boolean;
  image?: string;
}

const menuItems: MenuItem[] = [
  // Starters
  { name: "Paneer Tikka", desc: "Marinated cottage cheese grilled in tandoor with bell peppers", price: "₹320", category: "Starters", veg: true, bestseller: true, image: "/images/tandoori-platter.png" },
  { name: "Chicken Seekh Kebab", desc: "Minced chicken skewers with aromatic spices, chargrilled", price: "₹360", category: "Starters", veg: false, spicy: true },
  { name: "Samosa Chaat", desc: "Crispy samosas topped with chutneys, yogurt & sev", price: "₹220", category: "Starters", veg: true },
  { name: "Fish Amritsari", desc: "Battered fish fillets deep-fried with ajwain & chaat masala", price: "₹420", category: "Starters", veg: false },
  { name: "Hara Bhara Kebab", desc: "Spinach & pea patties with cashew, served with mint chutney", price: "₹260", category: "Starters", veg: true },
  { name: "Mutton Galouti Kebab", desc: "Melt-in-mouth Lucknowi kebabs with 160 spices", price: "₹480", category: "Starters", veg: false, bestseller: true },

  // Tandoor
  { name: "Tandoori Chicken", desc: "Half chicken marinated overnight, roasted in clay oven", price: "₹420", category: "Tandoor", veg: false, image: "/images/tandoori-platter.png" },
  { name: "Malai Tikka", desc: "Cream & cheese marinated chicken, smoky & tender", price: "₹380", category: "Tandoor", veg: false, bestseller: true },
  { name: "Paneer Achari Tikka", desc: "Pickled spice marinated paneer, tandoor grilled", price: "₹340", category: "Tandoor", veg: true },
  { name: "Lamb Chops", desc: "Tender lamb chops with Kashmiri chilli & yogurt marinade", price: "₹580", category: "Tandoor", veg: false, spicy: true },

  // Curries
  { name: "Butter Chicken", desc: "Tender chicken in rich tomato-cream gravy", price: "₹450", category: "Curries", veg: false, bestseller: true, image: "/images/butter-chicken.png" },
  { name: "Dal Makhani", desc: "Slow-cooked black lentils with butter & cream (24-hour recipe)", price: "₹320", category: "Curries", veg: true, bestseller: true },
  { name: "Rogan Josh", desc: "Kashmiri-style lamb curry with aromatic spices", price: "₹520", category: "Curries", veg: false, spicy: true },
  { name: "Paneer Butter Masala", desc: "Cottage cheese cubes in velvety tomato-cashew gravy", price: "₹380", category: "Curries", veg: true },
  { name: "Prawn Masala", desc: "Juicy prawns in coastal spice-coconut curry", price: "₹550", category: "Curries", veg: false, spicy: true },
  { name: "Palak Paneer", desc: "Fresh spinach purée with soft paneer cubes", price: "₹340", category: "Curries", veg: true },
  { name: "Chicken Chettinad", desc: "South Indian pepper-forward chicken curry", price: "₹450", category: "Curries", veg: false, spicy: true },

  // Biryani & Rice
  { name: "Hyderabadi Chicken Biryani", desc: "Dum-cooked basmati with chicken, saffron & whole spices", price: "₹480", category: "Biryani & Rice", veg: false, bestseller: true, image: "/images/biryani.png" },
  { name: "Mutton Biryani", desc: "Slow-cooked goat meat layered with fragrant rice", price: "₹560", category: "Biryani & Rice", veg: false },
  { name: "Veg Biryani", desc: "Seasonal vegetables with saffron basmati, raita on side", price: "₹380", category: "Biryani & Rice", veg: true },
  { name: "Jeera Rice", desc: "Cumin-tempered basmati rice", price: "₹180", category: "Biryani & Rice", veg: true },

  // Breads
  { name: "Butter Naan", desc: "Soft leavened bread brushed with butter", price: "₹60", category: "Breads", veg: true },
  { name: "Garlic Naan", desc: "Naan topped with roasted garlic & coriander", price: "₹80", category: "Breads", veg: true },
  { name: "Laccha Paratha", desc: "Layered whole-wheat flatbread", price: "₹70", category: "Breads", veg: true },
  { name: "Cheese Kulcha", desc: "Stuffed bread with melted cheese & herbs", price: "₹120", category: "Breads", veg: true },

  // South Indian
  { name: "Masala Dosa", desc: "Crispy rice crepe with spiced potato filling", price: "₹280", category: "South Indian", veg: true, bestseller: true, image: "/images/masala-dosa.png" },
  { name: "Idli Sambar", desc: "Steamed rice cakes with lentil soup & chutneys", price: "₹200", category: "South Indian", veg: true },
  { name: "Medu Vada", desc: "Crispy urad dal fritters with sambar & chutney", price: "₹180", category: "South Indian", veg: true },
  { name: "Uttapam", desc: "Thick rice pancake topped with onions & tomatoes", price: "₹240", category: "South Indian", veg: true },

  // Desserts
  { name: "Gulab Jamun", desc: "Soft milk-solid dumplings soaked in rose-cardamom syrup", price: "₹180", category: "Desserts", veg: true, bestseller: true },
  { name: "Rasmalai", desc: "Delicate cottage cheese patties in saffron-pistachio milk", price: "₹220", category: "Desserts", veg: true },
  { name: "Kulfi Falooda", desc: "Traditional Indian ice cream with vermicelli & rose syrup", price: "₹250", category: "Desserts", veg: true },
  { name: "Gajar Ka Halwa", desc: "Warm grated carrot pudding with ghee & nuts", price: "₹200", category: "Desserts", veg: true },

  // Beverages
  { name: "Masala Chai", desc: "Traditional spiced tea with ginger & cardamom", price: "₹80", category: "Beverages", veg: true },
  { name: "Mango Lassi", desc: "Creamy yogurt drink with Alphonso mango pulp", price: "₹160", category: "Beverages", veg: true, bestseller: true },
  { name: "Fresh Lime Soda", desc: "Sparkling lime with mint — sweet or salted", price: "₹120", category: "Beverages", veg: true },
  { name: "Thandai", desc: "Chilled spiced milk with almonds, saffron & rose", price: "₹180", category: "Beverages", veg: true },
];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = menuItems.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;
    const matchesSearch =
      !search ||
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.desc.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen">
      {/* Hero banner */}
      <section className="relative py-20 sm:py-28 gradient-warm overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/5 rounded-full" />
        <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-white/5 rounded-full" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-cream">
            Our Menu
          </h1>
          <p className="font-body text-cream-300 mt-4 max-w-xl mx-auto">
            A curated journey through India&apos;s regional cuisines — from the
            tandoor to the tawa, every dish tells a story.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Search & filters */}
        <div className="sticky top-16 sm:top-20 z-30 bg-cream/95 backdrop-blur-md -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 py-4 border-b border-gold-100">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            {/* Search */}
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal-300" />
              <input
                id="menu-search"
                type="text"
                placeholder="Search dishes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-gold-200 rounded-xl font-body text-sm
                         focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron transition-all"
              />
            </div>

            {/* Category pills */}
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide w-full sm:flex-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  id={`cat-${cat.toLowerCase().replace(/\s+/g, "-")}`}
                  onClick={() => setActiveCategory(cat)}
                  className={`whitespace-nowrap px-4 py-2 rounded-xl font-body text-sm font-medium transition-all duration-200
                    ${
                      activeCategory === cat
                        ? "gradient-maroon text-cream shadow-warm"
                        : "bg-white text-charcoal-500 hover:bg-maroon-50 hover:text-maroon border border-gold-100"
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Items */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <div
              key={item.name}
              id={`menu-${item.name.toLowerCase().replace(/\s+/g, "-")}`}
              className="group card-warm overflow-hidden flex flex-col"
            >
              {item.image && (
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                </div>
              )}
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-4 h-4 rounded-sm flex items-center justify-center border-2 flex-shrink-0 ${
                        item.veg
                          ? "border-cardamom"
                          : "border-spice"
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          item.veg ? "bg-cardamom" : "bg-spice"
                        }`}
                      />
                    </span>
                    <h3 className="font-heading text-base font-bold text-charcoal group-hover:text-maroon transition-colors">
                      {item.name}
                    </h3>
                  </div>
                  <span className="font-heading text-base font-bold text-saffron whitespace-nowrap">
                    {item.price}
                  </span>
                </div>

                <p className="font-body text-sm text-charcoal-400 mt-2 leading-relaxed flex-1">
                  {item.desc}
                </p>

                <div className="flex items-center justify-between mt-4">
                  <div className="flex gap-1.5">
                    {item.bestseller && (
                      <span className="inline-flex items-center gap-1 bg-saffron-50 text-saffron-600 text-[10px] font-body font-semibold px-2 py-0.5 rounded-md">
                        <Flame className="w-3 h-3" /> Bestseller
                      </span>
                    )}
                    {item.spicy && (
                      <span className="inline-flex items-center gap-1 bg-spice-50 text-spice text-[10px] font-body font-semibold px-2 py-0.5 rounded-md">
                        🌶️ Spicy
                      </span>
                    )}
                  </div>
                  <button
                    className="flex items-center gap-1 text-maroon hover:text-saffron font-body text-xs font-semibold transition-colors"
                  >
                    Add <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="font-heading text-2xl text-charcoal-300">
              No dishes found
            </p>
            <p className="font-body text-charcoal-400 mt-2">
              Try a different search or category
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
