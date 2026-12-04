# Naukaplan website

Marketing website for **Naukaplan Geliştirme Hizmetleri Ltd. Şti.**, an engineering and
simulation consultancy in Istanbul. Live at <https://www.naukaplan.com>.

Built with **Next.js 16 (App Router) and React 19**. The site is a **static export**: `npm run build`
writes plain HTML, CSS, JS and images to `out/`, and any static host can serve it. Production does
not need a Node server.

## Quick start

Requires Node.js 20 or newer.

```bash
npm install
npm run dev      # development server at http://localhost:3000
npm run lint     # ESLint
npm run build    # static site written to ./out
```

`dist/` and `naukaplan-dist.zip` are copies of `out/` made for handing the built site over. Git
ignores them. Run `npm run build` to regenerate the build.

To preview the production build locally, serve the `out/` folder with any static file server, for
example `python -m http.server 8080 --directory out`. Because of `output: 'export'`,
`npm run start` / `next start` does not work.

## Deploying

Upload the contents of `out/` to the web host, or point Netlify, Vercel, Cloudflare Pages or
GitHub Pages at the repo with build command `npm run build` and output directory `out`.

URLs use trailing slashes (`/services/marine/` → `out/services/marine/index.html`), so no rewrite
rules are needed.

## Pages

| URL | Source |
|---|---|
| `/` | `app/page.jsx` (home) |
| `/about/` | `app/about/page.jsx` |
| `/services/` | `app/services/page.jsx` (list of all disciplines) |
| `/services/power-to-x/` | `app/services/power-to-x/page.jsx` (custom page) |
| `/services/cfd/`, `/building-physics/`, `/marine/`, `/plant-engineering/`, `/green-data-centres/` | `app/services/[slug]/page.jsx`, one shared template filled from `lib/service-pages.js` |
| `/contact/` | `app/contact/page.jsx` (enquiry form) |

Every page also has an `opengraph-image.jsx` that generates its social-share image at build time.
`app/sitemap.js` and `app/robots.js` generate `sitemap.xml` and `robots.txt`.

## Project structure

```
app/
  layout.jsx           root layout: fonts, default metadata, favicon
  globals.css          main stylesheet (colours, components, page styles)
  responsive.css       shared layout rhythm and breakpoint fixes (loaded after globals.css)
  */page.jsx           one file per route, including the page's <title> and description
components/
  contact/             header, footer and contact-page sections (header and footer are used site-wide)
  home/ about/ services/   page sections
  Reveal.jsx           scroll-in animation wrapper
lib/
  site.js              company name, phone, email, address, LinkedIn, map link
  disciplines.js       the six disciplines (source of truth for lists, nav, form, footer)
  service-pages.js     content for each service detail page
  projects.js          case-study cards on the Services page (placeholder, see below)
  enquiry.js           contact-form delivery (where submissions are sent)
  assets.js            finds images in /public by name
public/                images, video and the logo mark
```

## Editing content

- **Contact details** (phone, email, address, LinkedIn): edit `lib/site.js`. The change applies
  everywhere they appear.
- **Disciplines:** edit `lib/disciplines.js`. Each entry feeds the services list, navigation,
  enquiry form and footer.
- **Service detail pages:** edit the matching entry in `lib/service-pages.js` (hero text,
  capabilities, process, example engagement metrics).
- **Images:** many images are found by file name. For example, `public/services/cfd.webp` is used
  for the CFD service automatically. Replace a file with one of the same name (`.webp`, `.avif`,
  `.jpg` or `.png`) and rebuild. If no image is found, a branded placeholder is shown.
- **Page titles and descriptions (SEO):** set at the top of each `app/**/page.jsx`.

## Contact form

The form sends each enquiry to `info@naukaplan.com` (the `email` in `lib/site.js`). Delivery is set
at build time. Copy `.env.example` to `.env.local`, fill in **one** provider, then rebuild:

| Variable | Provider |
|---|---|
| `NEXT_PUBLIC_WEB3FORMS_KEY` | [Web3Forms](https://web3forms.com) access key (recommended) |
| `NEXT_PUBLIC_FORMSPREE_ID` | [Formspree](https://formspree.io) form id |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | your own HTTPS endpoint that accepts a JSON POST |

If none is set, the form falls back to FormSubmit. Its first submission sends an activation email to
the inbox, and later enquiries arrive only after someone clicks **Activate** in that email.

Never put an SMTP password or a mail-service API key in a `NEXT_PUBLIC_` variable. Anything with
that prefix is visible in the browser.

### Requirements for a custom endpoint

If you use `NEXT_PUBLIC_CONTACT_ENDPOINT`, it receives the enquiry as JSON over HTTPS and must return
a 2xx response only once the enquiry has been accepted for delivery. It should:

- validate, normalise and sanitise the data on the server;
- allow only the site's origin and protect against CSRF;
- rate-limit, and reject submissions where the hidden `website` honeypot field is filled;
- deliver by email or CRM without logging the free-text project details;
- validate the `documentLink` URL (the form deliberately has no file upload);
- return generic errors with no stack traces or infrastructure details;
- follow an agreed data-retention and deletion period.

### Analytics events

When a `window.dataLayer` exists (for example, Google Tag Manager), the site pushes event names for
CTA, email, phone and directions clicks, plus form start, step completion, validation errors and
submission success or failure. It never sends what the visitor typed into the form.

## Design tokens

Defined at the top of `app/globals.css`:

| Token | Value | Use |
|---|---|---|
| `--red` | `#b82025` | brand red (from the logo): accents, buttons, links |
| `--red-dark` | `#8f181c` | hover state |
| `--red-tint` | `#fbeeed` | tinted backgrounds, icon tiles |
| `--ink` | `#1a1616` | headings and body text |
| `--grey` | `#6f6a68` | secondary text |
| `--paper` | `#faf8f7` | page background |

Fonts are Nunito (headings), Inter (body) and JetBrains Mono. `next/font` self-hosts them at build
time, so pages don't request Google Fonts at runtime.

## Before launch / open items

- [ ] **Case studies are placeholders.** The three cards in `lib/projects.js` came from the design
      mock and are not real projects. Replace them, or empty the array to hide the section.
- [ ] **Privacy and cookie pages.** None exist yet (`SITE.privacyPath` / `SITE.cookiePath` in
      `lib/site.js` are reserved for them). The contact form collects personal data, so add a
      privacy notice before launch.
- [ ] **Contact form delivery.** Set a provider (see above), or activate FormSubmit with a test
      submission.
- [ ] **Confirm company details** in `lib/site.js`: legal name (Naukaplan Geliştirme Hizmetleri
      Ltd. Şti.), email, phone (+90 212 497 09 82), address (Karaduman Sk. No:1 D:1, Arnavutköy,
      İstanbul) and map coordinates (41.1853° N, 28.7407° E).
- [ ] Confirm the production domain (`https://www.naukaplan.com`, set in `app/layout.jsx`).
- [ ] After deploying, request re-indexing in Google Search Console so search results pick up
      the updated page titles.
