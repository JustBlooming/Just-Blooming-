# Just Blooming website — setup guide

This folder is the whole website. There's nothing to install: it's plain HTML, CSS and JavaScript.

```
index.html      Home page
rings.html      Keepsake rings: gallery + every design and price
stackers.html   Stacker rings
pendants.html   Pendants + chains
charms.html     Connectors & charms
order.html      Order builder (sends orders to her email)
privacy.html    Privacy note
css/styles.css  Colors and layout
js/catalog.js   ALL designs, prices and the Christmas special, in one place
js/order.js     Order builder logic + the form link (FORM_ENDPOINT)
js/category.js  Builds the four category pages from catalog.js
images/         Product photos
```

## 1. Connect the order form (Formspree)

1. Go to formspree.io and sign up **using her business email** (the one orders should go to).
2. Create a new form. Name it "Just Blooming orders".
3. Copy the form's endpoint. It looks like `https://formspree.io/f/abcdwxyz`.
4. Already done: `js/order.js` is set to `https://formspree.io/f/mjywdvld`.
5. In Formspree's form settings:
   - Turn on spam filtering / reCAPTCHA if offered. (The site already includes a hidden `_gotcha` spam trap.)
   - Add her website address under allowed domains, once you know it, so nobody else can use the form.
   - Optional: turn on an auto-reply to the customer ("Thanks, we got your order!"). Check whether it's on her plan.
6. Check the free plan's monthly submission limit to make sure it covers her volume.

Until step 4 is done, the Send button shows a friendly "message us on Facebook" note instead of failing.

## 2. Put it on GitHub Pages

1. Create a GitHub account (with two-factor authentication turned on).
2. Create a new **public** repository, e.g. `justblooming`.
3. Click **Add file → Upload files**, and drag in everything *inside* this folder (index.html at the top level, not inside another folder). Commit.
4. Go to **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
5. After a minute it's live at `https://YOURUSERNAME.github.io/justblooming/`.

## 3. Connect justbloomingjewelry.com

The `CNAME` file in this folder already tells GitHub the domain. Do these in this order:

1. (Recommended) Verify the domain on your GitHub account: profile picture → **Settings → Pages → Add a domain**, and add the TXT record GitHub shows at your domain company.
2. In the repository: **Settings → Pages → Custom domain** → enter `justbloomingjewelry.com` → Save.
3. At the company you bought the domain from, open its DNS settings and add:
   - Four **A** records, name `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - One **CNAME** record, name `www`, pointing to `YOURUSERNAME.github.io` (no repository name)
   - Delete any default "parking" A records or wildcard (`*`) records the registrar added.
4. Wait for the DNS check in GitHub Pages to pass (can take up to 24 hours), then tick **Enforce HTTPS**.
5. In Formspree, add `justbloomingjewelry.com` to the form's allowed domains.

## 4. Square invoices

When an order email arrives: review it → Square Dashboard → **Invoices** → create an invoice to the customer's email with the confirmed items and total. Square notifies her when it's paid.

## 5. Before going live — fill in the blanks

Search the files for `[` to find every placeholder:

- `index.html`: her name and story, amount of milk/ashes needed, turnaround time, metal FAQ, shipping FAQ
- `privacy.html`: the "Last updated" date
- Confirm "Hair" is something she offers (keepsake options are near the top of `js/order.js`).
- Check the Christmas special wording: it's set to **20% off orders of $100+**, and it turns itself off after Dec 25, 2026 (`PROMO` in `js/catalog.js`).

## Updating prices, designs or photos later

Everything is in `js/catalog.js`, then re-upload it to GitHub. The category pages and the order builder both update automatically.

- **Change a price:** edit the number, e.g. `{ SS: 80 }`.
- **Add a photo to a design:** put the photo in `images/` (e.g. `cherish.jpg`), then add its path as the 4th value:
  `P('Cherish', '6x8', { SS: 80 }, 'images/cherish.jpg')`. Until then the card says "Photo coming soon".
- **Add to a category's "Made by Just Blooming" gallery:** add a line to that category's `gallery: [ ... ]` list with `src` (the photo) and `alt` (a short description for screen readers).
- **Add a new design:** copy a `P(...)` line in the right category and change it.

## Photos

Only her own product photos are included. Don't add the catalog photos that show other companies' watermarks (Armored Supply Co., terrajewelryIN, Gemhouse Studio) — take her own photos of those designs instead. Keep new photos under about 300 KB each for fast loading.

## Security checklist

- Turn on two-factor authentication for: her email, Square, GitHub, Formspree and the domain registrar.
- Never put passwords or secret keys in these files (the repository is public). The Formspree link is meant to be public.
- Every so often, delete old submissions in Formspree once orders are finished.
