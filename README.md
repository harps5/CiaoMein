# Ciao Mein — Restaurant Website

A fast, custom website for **Ciao Mein**, a family-run Chinese & Cantonese take-out restaurant in West Lethbridge, Alberta. Built with Next.js 14 (App Router), TypeScript, and Tailwind CSS. Deploys to Vercel.

## Quick start

```bash
npm install
npm run dev
```

The site will be available at [http://localhost:3000](http://localhost:3000).

### Scripts

| Command           | What it does                             |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start the local dev server with HMR.     |
| `npm run build`   | Production build (Next.js).              |
| `npm run start`   | Run the production build locally.        |
| `npm run lint`    | Lint with `next lint`.                   |
| `npm run typecheck` | Type-check with `tsc --noEmit`.        |

## Project structure

```
/app                  App Router pages & layouts
  layout.tsx          Root layout, fonts, JSON-LD schema, nav/footer
  page.tsx            Homepage
  menu/page.tsx       Menu + Square ordering embed point
  about/page.tsx      About / story page
  catering/page.tsx   Catering + inquiry form
  contact/page.tsx    Contact info + form + map
  sitemap.ts          Generated sitemap.xml
  robots.ts           Generated robots.txt
  not-found.tsx       404 page
/components
  layout/             Header, Footer, MobileOrderBar
  sections/           Homepage sections (Hero, ValueProps, etc.)
  ui/                 Badge, Placeholder
  forms/              CateringForm, ContactForm
/data
  menu.json           Full menu (categories + items) — owner-editable
  testimonials.json   Customer quotes
/lib
  utils.ts            Business info, hours, helpers
  menu.ts             Typed menu helpers
/public/images        (Drop real photos here when available)
```

## Updating content

### Menu items and prices

All menu data lives in [`data/menu.json`](./data/menu.json). Each item:

```json
{
  "id": "beef-ginger",
  "name": "Ginger Beef",
  "description": "Crispy beef strips in our signature sweet and spicy ginger sauce.",
  "price": 19.95,
  "category": "beef",
  "tags": ["popular", "spicy"],
  "available": true
}
```

- **`tags`** supports `"popular"`, `"spicy"`, and `"gf-available"`. Badges render automatically.
- Toggle `available: false` to hide an item without deleting it.
- Add a new category to the top-level `categories` array and use its `id` on items.

### Business info (hours, phone, address)

Edit [`lib/utils.ts`](./lib/utils.ts) — `BUSINESS` contains name, phone, address, hours, Facebook URL, canonical site URL, Formspree IDs, and Google Maps embed URL.

### Testimonials

Edit [`data/testimonials.json`](./data/testimonials.json). Each entry needs `id`, `quote`, `author`, and `source` (e.g., `"Google"` or `"Tripadvisor"`).

### Placeholder photos

Real photography hasn't been added yet. The site uses styled `<Placeholder>` tiles labeled "Photo: [description]". When you have real photos:

1. Drop them into `/public/images/`.
2. Replace `<Placeholder>` components with Next.js `<Image>` elements where appropriate (e.g., in `components/sections/Hero.tsx`, `components/sections/PopularDishes.tsx`, etc.).

## Integrations you still need to set up

### 1. Square Online ordering

The `/menu` page has a clearly marked embed point (`<div id="square-online-ordering">`). Until Square is configured, a fallback UI shows the full menu with a "Call to order" CTA.

See [SQUARE_SETUP.md](./SQUARE_SETUP.md) for step-by-step integration instructions.

### 2. Formspree (forms)

Both the catering inquiry form and the contact form submit to Formspree. To activate them:

1. Create a free account at [formspree.io](https://formspree.io/).
2. Create two forms: one for "Contact" and one for "Catering".
3. Copy the form endpoint URLs.
4. Paste them into `BUSINESS.formspreeContact` and `BUSINESS.formspreeCatering` in [`lib/utils.ts`](./lib/utils.ts).

Until configured, form submissions will fail gracefully with an error message prompting the user to call instead.

### 3. Google Maps embed (optional — working default)

The map uses a no-API-key embed URL from Google Maps. If you want a specific zoom / custom map, go to [Google Maps](https://www.google.com/maps), find the location, click **Share → Embed a map**, and paste the `src` attribute from the iframe snippet into `BUSINESS.mapsEmbedSrc` in `lib/utils.ts`.

## SEO

- Per-page `<title>` and meta descriptions.
- Open Graph / Twitter card meta tags.
- JSON-LD `Restaurant` schema (includes hours, cuisine, address, phone, rating).
- Auto-generated `sitemap.xml` and `robots.txt`.
- Canonical URLs per page.

Before going live, update `BUSINESS.siteUrl` in `lib/utils.ts` to the production domain.

## Deployment (Vercel)

1. Push this repo to GitHub.
2. Import the repo at [vercel.com/new](https://vercel.com/new).
3. Vercel auto-detects Next.js — no config needed.
4. Set the custom domain in the Vercel dashboard.
5. Update `BUSINESS.siteUrl` in `lib/utils.ts` to match the domain.

## Review items

Search the codebase for `REVIEW:` and `PRICES:` comments — these mark content the owner should verify before launch (copy, package details, prices).

## License

© Ciao Mein. All rights reserved.
