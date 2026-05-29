# Launch Checklist — Le Stanze Della Luna

A practical, ordered list to take the site from "built" to "live for real bookings."
Tick these off and you're ready.

## ✅ Already done (built & verified)
- Responsive design, animations, dark mode, SEO structure + schema, favicon, 404 page
- Real property photos throughout (16 images, all used, none broken)
- Working booking enquiry via WhatsApp + Email
- Interactive availability calendar (owner-managed blocked dates)
- Multi-language: English / Albanian / Italian
- Currency switcher: EUR / ALL / USD (live rates + fallback)
- Direct-booking discount banner (editable, dismissible)
- Admin dashboard with login (rooms, prices, photos, contact, social, settings, availability)
- Privacy policy, Terms, cookie consent banner
- robots.txt, sitemap.xml, Vercel config

## 🔧 You must do before launch (content only you have)

### 1. Real contact details  — REQUIRED
Dashboard → Contact tab. Set the real phone, WhatsApp number, email, address.
Export → replace site-data.js → redeploy. (Booking buttons won't reach you until this is done.)

### 2. Real room names, 2026 prices & photos — REQUIRED
Dashboard → Rooms tab. Confirm each room's name, price, beds, guests, amenities,
and that the right photo is on the right room.

### 3. Real guest reviews — REQUIRED
The testimonials in index.html are placeholders (invented names). Replace with genuine
Booking.com / Google reviews. Fake reviews on a live business are a legal/trust risk.

### 4. Change the admin password — REQUIRED
Default is admin / LeStanze2026!. See README → "Change the admin password."
Change it in BOTH login.html and the ADMIN_HASH in index.html (or ask to centralise).

### 5. Review the Terms — REQUIRED
terms.html has a visible note flagging cancellation window (48h) and check-in/out times.
Confirm they match your real policy.

## 🌐 Domain, hosting & analytics

### 6. Deploy to Vercel
Push the folder to GitHub → import on vercel.com (preset: Other) → Deploy. See README.

### 7. Connect your custom domain
In Vercel → Project → Settings → Domains → add lestanzedellaluna.al (or your domain).

### 8. Fix absolute URLs for sharing/SEO  — after domain is known
In index.html, update these from relative to your full domain so social previews work:
- `<meta property="og:image" content="/images/suite-gold-hero.jpg">`
  → `https://YOURDOMAIN/images/suite-gold-hero.jpg`
- JSON-LD `"image": "/images/suite-gold-hero.jpg"` → full URL
- `<link rel="canonical" href="https://lestanzedellaluna.al/">` → your domain
- robots.txt + sitemap.xml → replace lestanzedellaluna.al with your domain

### 9. Google Analytics (optional but recommended)
index.html `<head>` has a commented GA block. Add your G-XXXXXXXXXX ID and uncomment.

### 10. Submit to Google
Add the site to Google Search Console and submit sitemap.xml so you get found.

## 🚀 Nice-to-have / future
- Real-time sync with Booking.com & Airbnb (needs a channel-manager backend — paid).
- Server-enforced admin login (Vercel serverless function) instead of browser-side.
- Translate room names/amenities per language (currently UI text translates; room data is shared).
- Online payment / instant confirmation (needs a booking engine).

---
Tip: after ANY dashboard change → Export site-data.js → replace the file → redeploy.
