# Restaurant Website Template

A reusable restaurant website built with Next.js 16 (App Router, TypeScript, Server Components).
Each new client needs only edits to the **config**, **data** and **image** files. You never need to touch `components/` or `app/`.

Pages: Home · Menu · About · Gallery · Reservations · Contact (+ 404, `sitemap.xml`, `robots.txt`).

---

## How to set up for a new client

1. **Copy the template**
   - Copy this whole folder (without `node_modules` and `.next`) to a new folder or a new Git repo named after the client.
   - Run `npm install`.

2. **Edit `config/site.ts`**: name, contact details, hours and SEO
   - `NAME` and `CITY` at the top of the file. The SEO title and logo alt text use them automatically.
   - `tagline`, `cuisine`, `priceRange`
   - `contact`: phone (display + `phoneHref`), email, WhatsApp number (digits only, empty string `""` hides the button)
   - `address`: street, city, region, postal code, country, `geo` coordinates. Optionally paste a Google Maps embed URL into `mapEmbedUrl`; otherwise the map is generated from the address.
   - `hours`: one row per group of days, 24h times
   - `social`: full URLs; empty string `""` hides an icon
   - `currency`: symbol, ISO code, before/after, decimals
   - `nav`: remove a line to hide a page from the menu and sitemap
   - `reservations`: time slots and max guests
   - `seo`: default description, keywords, share image, language

3. **Edit `config/theme.ts`**: brand colours, corner radius, content width.
   Every colour on the site comes from here; no component contains a colour value.

4. **Edit `config/fonts.ts`**: swap the two Google Fonts (headings and body text).

5. **Replace images in `public/images/`**: keep the same file names, or update the paths in the data files.

   | Folder | Used for | Suggested size |
   |---|---|---|
   | `brand/logo.svg` | Header logo (dark text) | any; update `logo.width/height` in config |
   | `brand/logo-light.svg` | Footer logo (light text on dark) | same as logo |
   | `brand/favicon.svg` | Browser tab icon | square |
   | `brand/og-image.jpg` | Social share preview | 1200×630 |
   | `pages/hero.jpg` | Home hero | 1920×1200 |
   | `pages/about.jpg`, `pages/about-preview.jpg` | About page / home | 1400×1050, 1000×1250 |
   | `menu/*.jpg` | Dish photos | 800×600 (4:3) |
   | `gallery/*.jpg` | Gallery | 1000×1000 (square) |
   | `team/*.jpg` | Team photos | 800×1000 (4:5) |
   | `offers/*.jpg` | Offer cards | 1200×900 |

   PNG, JPG and WebP all work; `next/image` resizes and compresses them automatically.
   The template ships with labelled **placeholder** images. Replace every one before launch.

6. **Edit the content in `data/`**
   - `data/menu.ts`: categories and items (name, description, price, image, tags: `veg`, `vegan`, `spicy`, `popular`, `gluten-free`, `new`). Items tagged `popular` appear on the home page.
   - `data/content.ts`: all page headings, paragraphs and button labels
   - `data/testimonials.ts`, `data/gallery.ts`, `data/team.ts`, `data/offers.ts`. Set `team` or `offers` to `[]` to hide that section.

7. **Set environment variables.** Copy `.env.example` to `.env.local` for local testing:
   - `NEXT_PUBLIC_SITE_URL`: the live domain, e.g. `https://www.clientname.com` (used for SEO, sitemap, robots)
   - `RESEND_API_KEY`: from [resend.com](https://resend.com) (free tier is enough for a restaurant)
   - `CONTACT_TO_EMAIL`: the restaurant's inbox for bookings and messages
   - `CONTACT_FROM_EMAIL`: e.g. `Website <bookings@clientdomain.com>`. The domain must be verified in Resend.

8. **Check locally**
   ```bash
   npm run dev     # http://localhost:3000
   npm run lint
   npm run build
   ```
   In development, if no Resend key is set, form submissions are printed in the terminal instead of emailed.
   In production without a key, the form shows "The form isn't set up yet…" so a misconfiguration is visible.

9. **Deploy to Vercel**
   - Push the folder to GitHub, then on [vercel.com](https://vercel.com) choose **Add New → Project** and import the repo.
   - In **Settings → Environment Variables**, add the variables from step 7.
   - Add the client's domain under **Settings → Domains**.
   - After the first deploy, send a test booking and a test contact message and confirm both emails arrive.
   - Submit `https://<domain>/sitemap.xml` in Google Search Console.

---

## Folder structure

```
config/
  site.ts        ← name, contact, address, hours, social, currency, nav, SEO
  theme.ts       ← colours, radius, width (become CSS variables)
  fonts.ts       ← Google Fonts
data/
  menu.ts        ← menu categories & items
  content.ts     ← page copy
  testimonials.ts, gallery.ts, team.ts, offers.ts
public/images/   ← all client images
app/             ← routes (pages), layout, sitemap, robots, form Server Actions
components/      ← layout (header, footer…), sections, forms, ui
lib/             ← helpers: price/hours formatting, SEO, theme → CSS, email
```

## How it works (for developers)

- **Theme:** `lib/theme.ts` turns `config/theme.ts` into `:root { --color-primary: … }` in the root layout. CSS modules use only `var(--color-*)` / `var(--radius-*)`.
- **SEO:** `lib/seo.ts` builds per-page metadata (title, description, canonical, Open Graph, Twitter) and the schema.org `Restaurant` JSON-LD from config.
- **Forms:** `app/actions.ts` contains two Server Actions (reservation, contact) with server-side validation, a hidden honeypot field against spam bots, and email delivery through the Resend REST API (`lib/email.ts`, no extra package). The forms also work without JavaScript.
- **Client components** (`"use client"`) are limited to the mobile menu, menu category tabs, testimonial slider and the two forms.
- **Images:** everything uses `next/image`; SVGs are served unoptimised automatically.
