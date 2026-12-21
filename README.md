# Reclamation Center — Child Anxiety Landing Page

Campaign landing page for parents seeking anxiety support for their child.
Vite + React + Tailwind CSS v4. Form page slug: **`child-anxiety`**.

## Run locally

```bash
npm install
npm run dev
```

## Deploy (GitHub Pages)

1. Create a new GitHub repo and push this folder to the `main` branch.
2. In the repo: **Settings → Pages → Source: GitHub Actions.**
3. The included workflow (`.github/workflows/deploy.yml`) builds and deploys on every push.
4. If you point a custom domain/subdomain at it, add it under Settings → Pages (the
   `base: './'` in `vite.config.js` works either way).

## Photos to add (public/images/)

Until these files exist, the page shows soft styled placeholders instead of broken images.
Use warm, real-people photos, optimized to **under 250 KB** each:

| File | Suggested photo |
|---|---|
| `rc-logo.png` | ✅ Already included (symbol extracted from Patricia's logo, transparent) |
| `hero-child-worries.jpg` | ✅ Already included (child with scribbled worries — provided by Patricia) |
| `therapy-child.jpg` | ✅ Already included (counselor and child building blocks — provided by Patricia) |
| `evaluation-family.jpg` | ✅ Already included (provider with parent and child on couch — provided by Patricia) |
| `medication-support.jpg` | ✅ Already included (doctor with mother and daughter at desk — provided by Patricia) |
| `step-reach-out.jpg` | ✅ Already included (mother calling, daughter beside her — provided by Patricia) |
| `step-we-listen.jpg` | ✅ Already included (counselor with mother and daughter — provided by Patricia) |
| `step-first-visit.jpg` | ✅ Already included (boy high-fiving his therapist — provided by Patricia) |
| `worried-thoughts.jpg` | ✅ Already included (girl with thought bubbles — provided by Patricia; low-res source) |

Tip: [squoosh.app](https://squoosh.app) resizes/compresses to <250 KB easily.

## Insurance carrier logos (optional)

The "All Insurance Is Accepted" band has a logo strip. Drop carrier logo PNGs
(transparent background, roughly 200-400px wide) into `public/images/insurers/`
named `logo-1.png` through `logo-8.png`. Each slot appears automatically when its
file exists; missing ones stay invisible. Only use logos you have the right to display.

## Testimonials

The testimonials section is built but hidden until real quotes are added.
Open `src/App.jsx`, find `TESTIMONIALS`, and add real ones:

```js
const TESTIMONIALS = [
  { quote: 'Real quote here…', name: 'First name L.' },
]
```

Do not invent testimonials — only use real ones.

## Booking form (same system as the anxiety page)

- POSTs JSON to `https://www.reclamationcntr.com/_functions/lead` with
  `page: "child-anxiety"` plus firstName, phone, email, preferredDate,
  preferredDateIso, preferredTime, message, consent, smsConsent,
  website (honeypot), utmSource, utmCampaign.
- GETs `https://www.reclamationcntr.com/_functions/slots` and greys out taken times;
  HTTP 409 on submit shows "That time was just booked, please choose another."
- Calendar: Mon–Fri only, tomorrow to +60 days, always Florida/Eastern time.
- Time slots: hourly Mon–Thu 9am–6pm, Fri 9am–4pm.
- Phone: US-only, auto-formats to (954) 555-1234, validates area code/exchange.

**Wix side:** leads land in the same collection as the anxiety page. In the Wix lead
handler/automation you can filter on `page === "child-anxiety"` to route or tag these
leads separately (e.g., for a child-anxiety text/email sequence).
