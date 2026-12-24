import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { CartProvider } from "@/lib/cart";
import { site } from "@/lib/site";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["SOFT", "opsz"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "The Egg Press | Egg street food in Jagatpura, Jaipur",
    template: "%s | The Egg Press",
  },
  description:
    "Omelettes, egg rolls, bhurji, pizzas, burgers and more. 70+ egg dishes plus a pure-veg menu in Jagatpura, Jaipur. Order on WhatsApp or Swiggy.",
  openGraph: {
    title: "The Egg Press",
    description: "Fresh. Fast. Egg-cellent.",
    images: ["/logo.png"],
    type: "website",
    locale: "en_IN",
  },
  icons: { icon: "/logo.png" },
};

export const viewport: Viewport = { themeColor: "#fcd02c" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: site.name,
  description: "Egg street food and a pure-veg menu in Jagatpura, Jaipur.",
  telephone: site.phone,
  servesCuisine: ["Egg dishes", "Indian street food"],
  image: `${site.url}/logo.png`,
  url: site.url,
  hasMenu: `${site.url}/menu`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jagatpura, Jaipur",
    addressRegion: site.region,
    addressCountry: "IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body>
        <a
          href="#content"
          className="sr-only z-[100] rounded-full bg-ink px-4 py-2 font-bold text-yolk focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <CartProvider>
          <Navbar />
          <main id="content">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
