# Le Stanze Della Luna — Website

A fast, responsive boutique-guesthouse website with a built-in admin dashboard.
No build step required — it's plain HTML, CSS and JavaScript, so it deploys to Vercel as-is.

## Project structure

```
le-stanze-della-luna/
├── index.html          ← the public website
├── site-data.js        ← editable content (rooms, prices, contact, social)
├── login.html          ← admin login page
├── admin.html          ← admin dashboard (protected by login)
├── privacy.html        ← privacy policy
├── terms.html          ← terms & booking conditions
├── 404.html            ← not-found page
├── robots.txt
├── sitemap.xml
├── vercel.json         ← Vercel config (clean URLs, caching, 404)
├── package.json        ← lets you run a local dev server
└── images/             ← all photos
```

## Run it locally (in VS Code)

Option A — simplest: install the **Live Server** extension in VS Code,
right-click `index.html` → **Open with Live Server**.

Option B — with Node.js installed:
```bash
npm install
npm run dev
```
Then open the URL it prints (e.g. http://localhost:3000).

> The login page uses the browser's crypto API, which needs `https://` or
> `localhost`. Live Server / `npm run dev` both serve over localhost, so login works.

## Deploy to Vercel

1. Put this folder on GitHub (create a repo and push it), **or** drag the folder
   into Vercel's dashboard.
2. Go to [vercel.com](https://vercel.com) → **Add New → Project** → import the repo.
3. Framework preset: **Other** (no build command needed). Click **Deploy**.
4. Your site is live at `https://your-project.vercel.app` (add your custom domain later).

## Admin dashboard

- Go to `https://your-site/login.html`
- **Default login →** username: `admin`  password: `LeStanze2026!`
  **(change this before going live — see below).**
- After logging in you reach the dashboard, where you can edit rooms, prices,
  photos, contact details and social links.
- Click **Export site-data.js**, then replace `site-data.js` in this project and
  redeploy (push to GitHub, or re-upload). Your changes go live for customers.

### Change the admin password
Open `login.html` and find the `YOUR LOGIN DETAILS` section near the bottom.
To set a new password, open the login page, press **F12 → Console**, run:
```js
await hash('your-new-password')
```
Copy the result into `PASSWORD_HASH`. Change `USERNAME` if you like. Redeploy.

> Note: this login runs in the browser, so it's a solid deterrent for a small
> site but not server-enforced security. For stricter protection, we can add a
> Vercel serverless function later.

## Features

- **Multi-language** — English / Albanian / Italian, switchable in the navbar (and inside the mobile menu). The visitor's choice is remembered. To translate more text, add keys to the `I18N` object in `index.html`.
- **Currency switcher** — EUR / ALL / USD in the navbar. Prices are stored in EUR and converted live using a free exchange-rate API, with stored fallback rates (editable defaults in `site-data.js`).
- **Availability + booking calendar** — an interactive date picker in the booking section. Dates you block in the dashboard (per room) are greyed out and can't be selected. Rooms show an "Available / Limited" badge.
- **Direct-booking discount banner** — a dismissible bar at the top, with editable text and promo code (toggle it in the dashboard → Settings).

> These run on the static site and are managed by you. They are **not** auto-synced
> with Booking.com/Airbnb — for that you'd add a channel-manager backend later.
> The dashboard's availability editor is where you keep blocked dates up to date.

## Things to finalise before launch
- Real phone / WhatsApp / email (edit in the dashboard → export → redeploy).
- Real room names, 2026 prices and photos.
- Real guest reviews (replace the placeholder testimonials in `index.html`).
- Review the cancellation/check-in times in `terms.html`.
- Add your Google Analytics ID in `index.html` (commented block in the `<head>`).
- Set your discount banner text/code, default language and currency in the dashboard.
