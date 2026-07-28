# RAYARU ENTERPRISES — Website

A small business website built with plain HTML, CSS and JavaScript. No build
step, no dependencies, no framework. Open `index.html` in a browser and it runs.

---

## Structure

```
new website/
├── index.html              Home — what the sheet protects against
├── products.html           Product detail, specifications, bulk rates, FAQ
├── about.html              What we do, how we work, who to contact
├── contact.html            Quote form + contact details
├── 404.html                Not-found page (uses absolute paths)
│
├── assets/
│   ├── css/
│   │   ├── reset.css       Browser normalisation — rarely edited
│   │   ├── variables.css   Design tokens: colours, spacing, fonts, dark theme
│   │   ├── main.css        Typography, layout, page sections, responsive
│   │   └── components.css  Header, nav, buttons, cards, forms, footer
│   │
│   ├── js/
│   │   ├── config.js       Site settings — name, email, phone, form endpoint
│   │   ├── theme.js        Light/dark toggle (loads in <head>, no defer)
│   │   ├── nav.js          Mobile menu + header scroll shadow
│   │   ├── form.js         Contact form validation + submission
│   │   └── main.js         Footer year, scroll-reveal animations
│   │
│   └── img/                Images and favicon
│
├── robots.txt              Search engine directives
├── sitemap.xml             Page list for search engines
├── .gitignore
└── README.md
```

**CSS load order matters** — `reset` → `variables` → `main` → `components`.
Later files depend on the tokens defined earlier.

---

## Running it locally

Double-clicking `index.html` works for most things, but the `file://` protocol
blocks `fetch()`, so the contact form won't submit. For a proper local server,
open a terminal in this folder and run:

```powershell
npx serve
```

Then open the URL it prints — <http://localhost:3000>. Press `Ctrl+C` to stop.

The first run downloads the `serve` package (a few seconds); after that it's
cached. To pick a different port: `npx serve -l 8080`.

Other options:

| Command | Notes |
|---------|-------|
| `npx serve` | Needs Node.js. Recommended. |
| `npx http-server` | Same idea, different package. |
| `python -m http.server 8000` | Only if you have a **real** Python install — the `python` that ships with Windows by default is a Microsoft Store stub that errors out. |

VS Code users: the **Live Server** extension does the same thing with a click,
plus auto-reload on save — right-click `index.html` → "Open with Live Server".

---

## Customising

### Colours, fonts, spacing

Everything visual is a CSS variable in `assets/css/variables.css`. Change the
brand colour in one place:

```css
--color-brand: #1a5fb4;   /* your colour here */
```

The dark theme has its own block at the bottom of the same file. If you change
the light brand colour, pick a lighter variant for dark mode too — the same blue
that reads well on white is usually too dark on a dark background.

### Contact details

Edit `assets/js/config.js` for the values JavaScript uses, then update the
hard-coded ones in the HTML footer and `contact.html`. (Two places, because
search engines need the details in the HTML rather than injected by script.)

### Adding a page

1. Copy `about.html` and rename it.
2. Update `<title>`, `<meta name="description">`, `og:` tags and `canonical`.
3. Move `aria-current="page"` to the matching nav link.
4. Add a `<li>` to the nav in **all** pages.
5. Add the URL to `sitemap.xml`.

Since there are no includes in plain HTML, the header and footer are duplicated
across pages. Four pages is manageable; past about eight, consider a static site
generator (Eleventy, Astro) so the shared parts live in one file.

---

## Connecting the contact form

Out of the box the form validates but has nowhere to send data — it shows a
"not configured" message. Pick one:

**Formspree** (free tier, no backend)
1. Sign up at <https://formspree.io>, create a form, copy the endpoint.
2. Put it in `assets/js/config.js`:
   ```js
   formEndpoint: "https://formspree.io/f/YOUR_ID"
   ```

**Web3Forms** (free, no account)
1. Get an access key at <https://web3forms.com>.
2. Set `formEndpoint: "https://api.web3forms.com/submit"` and add a hidden
   input to the form: `<input type="hidden" name="access_key" value="YOUR_KEY">`

**Your own backend** — POST handler that accepts `multipart/form-data` and
returns 2xx on success.

> The validation in `form.js` is for user experience only. Whatever endpoint you
> use **must** validate again on the server — a browser can send anything.

---

## Before going live

Anything still reading "To be confirmed" or "Address need to be filled" is a
deliberate placeholder — real data was never invented for it.

- [ ] Fill the shop/godown **address** — appears in all four footers, on
      `contact.html`, and in `assets/js/config.js`
- [ ] Replace the **six gallery photos** — drop your files into
      `assets/img/gallery/` and update the `src` and `alt` in `products.html`
- [ ] Add the **two videos** as `assets/video/site-1.mp4` and `site-2.mp4`,
      and replace their poster images (see `assets/video/README.txt`)
- [ ] Confirm **working hours** on `contact.html` (currently Mon–Sat 9–19 IST)
- [ ] Confirm the **delivery area** answer in the `products.html` FAQ
- [ ] Add the **company logo** and regenerate `assets/img/favicon.svg`
- [ ] Replace `assets/img/hero-placeholder.svg` with a real photo of the sheet
      in use on a site
- [ ] Add `assets/img/og-image.jpg` (1200×630, shown when the link is shared on
      WhatsApp or Facebook)
- [ ] Replace `https://example.com` in every `canonical` / `og:url` tag,
      `robots.txt` and `sitemap.xml`
- [ ] Add a Google Maps embed to `contact.html`
- [ ] Configure `formEndpoint` and send a test message
- [ ] Run <https://pagespeed.web.dev> against the deployed URL

---

## Deploying

All static files, so anything works. Free options:

| Host | How |
|------|-----|
| **Netlify** | Drag the folder onto <https://app.netlify.com/drop> |
| **Vercel** | `npx vercel` in this directory |
| **GitHub Pages** | Push to a repo, enable Pages in Settings |
| **Cloudflare Pages** | Connect the repo, leave the build command empty |

For a `.in` or `.com` domain, point an A/CNAME record at whichever host you
choose — each one documents the exact values in its dashboard.

---

## Browser support

Modern evergreen browsers (Chrome, Edge, Firefox, Safari). Uses CSS custom
properties, Grid, and `IntersectionObserver` — all widely supported since 2020.
The scroll-reveal animation degrades gracefully: without `IntersectionObserver`,
content just appears immediately.

Accessibility built in: skip link, keyboard-visible focus rings, ARIA on the
menu and form errors, and `prefers-reduced-motion` respected throughout.
