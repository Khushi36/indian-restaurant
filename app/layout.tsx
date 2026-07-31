import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import { CartProvider } from "@/lib/cart-context";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Saffron Kitchen | Authentic Indian Restaurant",
  description:
    "Experience the finest authentic Indian cuisine at Saffron Kitchen. Handcrafted dishes made with traditional spices, fresh ingredients, and generations of culinary expertise. Order online or visit us today.",
  keywords: [
    "Indian restaurant",
    "authentic Indian food",
    "Indian cuisine",
    "biryani",
    "tandoori",
    "curry",
    "Saffron Kitchen",
    "order online",
  ],
  openGraph: {
    title: "Saffron Kitchen | Authentic Indian Restaurant",
    description:
      "Experience the finest authentic Indian cuisine. Handcrafted dishes with traditional spices and fresh ingredients.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-body antialiased bg-cream text-charcoal min-h-screen flex flex-col">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </CartProvider>
      </body>
    </html>
  );
}

