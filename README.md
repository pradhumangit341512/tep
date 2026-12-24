# The Egg Press website

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Pages

| Route | What it is |
|---|---|
| `/` | Hero, house favourites, categories, how to order, pledge, catering teaser, Swiggy/Google |
| `/menu` | Full menu with search, category filter, pure-veg switch and an Add button on every dish |
| `/about` | Our story, numbers, pledge |
| `/catering` | Event enquiry form (opens WhatsApp with the details filled in) |
| `/gallery` | Photo grid (shows a placeholder until you add photos) |
| `/contact` | Call / WhatsApp / Swiggy / Google cards, map, FAQ |
| 404, `/sitemap.xml`, `/robots.txt` | Included |

**Ordering:** customers tap *Add* on dishes, open the *Order* panel, and press
*Send order on WhatsApp*. WhatsApp opens with the order and total already
written. There is no server or payment: the customer sends the message and you
confirm it with them. The cart is remembered in their browser.

## Things to set

Create `.env.local` (all optional):

```
NEXT_PUBLIC_SWIGGY_URL=https://www.swiggy.com/restaurants/...   # your Swiggy page
NEXT_PUBLIC_WHATSAPP=919116346573                              # digits only, with country code
NEXT_PUBLIC_HOURS=Mon-Sun, 5 PM - 12 AM                        # shows on Contact if set
NEXT_PUBLIC_INSTAGRAM=https://instagram.com/yourpage
NEXT_PUBLIC_SITE_URL=https://yourdomain.com                    # for SEO and sitemap
```

- Phone, Google links, map: `lib/site.ts`
- Menu and prices: `lib/menu.ts` (edit a price once, the whole site updates)
- Gallery photos: put files in `public/photos/` and list them in `lib/photos.ts`
- Logo: `public/logo.png`, Swiggy icon: `public/swiggy.png`

## Structure

```
app/          pages (/, menu, about, catering, gallery, contact), layout, template, sitemap, robots
components/   Navbar, Footer, Hero, MenuExplorer, CartDrawer, AddButton, forms, FAQ, ...
lib/          menu data, site settings, cart state, photos
public/       logo, Swiggy icon
```

## Deploy

Vercel is the easiest: push the folder to GitHub, import it on vercel.com,
add the env vars above, deploy.
# tep
