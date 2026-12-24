export const site = {
  name: "The Egg Press",
  tagline: "Fresh. Fast. Egg-cellent.",
  area: "Jagatpura, Jaipur",
  city: "Jaipur",
  region: "Rajasthan",
  phone: "+91 91163 46573",
  phoneHref: "tel:+919116346573",
  // WhatsApp number in international format, digits only. Defaults to the
  // phone number above. Change it if your WhatsApp number is different.
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "919116346573",
  // Google review link built from the Place ID printed in your QR code.
  reviewUrl:
    "https://search.google.com/local/writereview?placeid=ChIJ9UyM0o3JbTkRO_QD1T8BOXE",
  profileUrl:
    "https://local.google.com/place?placeid=ChIJ9UyM0o3JbTkRO_QD1T8BOXE",
  mapEmbed:
    "https://www.google.com/maps?q=The+Egg+Press+Jagatpura+Jaipur&output=embed",
  // Put your restaurant's Swiggy page in .env.local as NEXT_PUBLIC_SWIGGY_URL
  swiggyUrl: process.env.NEXT_PUBLIC_SWIGGY_URL ?? "https://www.swiggy.com/",
  // Optional. Leave empty to hide. Example: "Mon-Sun, 5 PM - 12 AM"
  hours: process.env.NEXT_PUBLIC_HOURS ?? "",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM ?? "",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "Our story" },
  { href: "/catering", label: "Catering" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function whatsappUrl(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
