# Dental Praxis Schwerte — Website

Website relaunch for **Dental Praxis Schwerte ZMVZ GmbH**
(<https://www.dentalpraxis-schwerte.de>).

Built with [Lume](https://lume.land/) (Deno-based static site generator).

---

## Stack

- **SSG**: Lume 2.4.3 (Deno)
- **Templates**: Vento (.vto)
- **Styles**: PostCSS with nesting, self-hosted Fraunces + Manrope fonts
- **JS**: Vanilla, ~5 KB (hero slider, mobile menu, click-to-load map, reveal animations)
- **Analytics**: Matomo Image Tracker (cookieless, no consent needed)
- **Legal**: GDPR/DSGVO-compliant — no cookies, no banner, self-hosted assets

---

## Structure

```
src/
├── _data.yml                   Global site data (nav, contact, regions)
├── _includes/
│   ├── layouts/
│   │   ├── base.vto            Main HTML layout (head, meta, SEO, schema)
│   │   └── landing.vto         Regional landing page template
│   └── components/
│       ├── header.vto          Nav + logo + CTA
│       ├── footer.vto          Site footer
│       ├── mobile-menu.vto     Mobile nav overlay
│       ├── cta-final.vto       Reusable CTA section
│       └── schema-jsonld.vto   Schema.org Dentist structured data
├── css/
│   ├── styles.css              Main bundle (imports all partials)
│   ├── tokens.css              Design tokens
│   ├── base.css                Reset + typography
│   ├── layouts.css             Grid/container utilities
│   ├── components.css          Buttons, nav, cards, footer
│   ├── pages.css               Page-specific modules
│   └── fonts.css               @font-face declarations (self-hosted)
├── assets/
│   ├── favicon.svg             Brand mark (used by Lume favicon plugin)
│   ├── fonts/                  Self-hosted Fraunces + Manrope woff2
│   ├── photos/                 21 images (currently placeholders)
│   └── js/main.js              Vanilla JS
├── index.vto                   Home page
├── praxis/index.vto            About / Practice
├── team/index.vto              Team page
├── leistungen/index.vto        Services overview
├── implantate-schwerte/        Implants
├── zahnersatz-schwerte/        Dentures
├── aesthetische-zahnmedizin-schwerte/  Aesthetic dentistry
├── angstpatienten-schwerte/    Anxious patients
├── veneers-schwerte/
├── bleaching-schwerte/
├── aligner-schwerte/
├── prophylaxe-schwerte/
├── vollnarkose-zahnarzt-schwerte/
├── kontakt-termin/             Contact + click-to-load map
├── faq/
├── neupatienten/               New patients info
├── einzugsgebiet/              Regional hub page
├── impressum/                  Legal imprint
├── datenschutz/                Privacy policy
└── regions.page.ts             Generator for 20 regional landing pages
```

---

## Commands

```bash
# Dev server (watch + live reload)
deno task serve              # http://localhost:4321

# Production build → ./_site/
deno task build
```

---

## Pages generated

- **17** main pages (home, praxis, team, services, legal, etc.)
- **20** regional landing pages (Dortmund, Hagen, Iserlohn, Unna, Holzwickede, Menden, Fröndenberg, Hemer, Herdecke + specific Implantate / Zahnersatz / Angstpatienten variants)
- **Total**: 37 HTML pages + assets

---

## Features

### Performance
- Self-hosted fonts (Fraunces variable + Manrope variable, latin + latin-ext only)
- Critical font + LCP image preload on home
- `loading="lazy"` + `decoding="async"` on all below-fold images
- Explicit `width`/`height` on all `<img>` → no CLS
- Single bundled CSS, no render-blocking third parties
- Vanilla JS, no framework

### SEO
- Unique `<title>` and `<meta description>` per page
- Canonical URLs auto-generated
- Open Graph + Twitter Card with image
- **Schema.org JSON-LD Dentist** with services, hours, geo, areas served
- Semantic HTML, single H1 per page
- `robots.txt` + auto-generated `sitemap.xml`

### Privacy / Legal
- No cookies
- No cookie banner required
- Matomo Image Tracker (cookieless, IP anonymized, base legal: Art. 6(1)(f) DSGVO)
- OpenStreetMap via click-to-load pattern (no external request until user opts in)
- Self-hosted fonts (no Google Fonts CDN → no Abmahnrisiko post LG München 2022)
- Impressum + Datenschutzerklärung pages included

### Accessibility
- Semantic HTML structure
- ARIA labels on interactive controls
- Focus-visible styles
- `prefers-reduced-motion` respected
- Mobile-friendly responsive layout

---

## Scripts (utility)

```bash
scripts/
├── read-image-dimensions.ts    Reads JPEG dims from src/assets/photos/
└── add-image-attrs.ts          Bulk-adds width/height/loading to img tags
```

---

## Deployment

The site is a pure static site. Any static host works:

- **Netlify**: drag `_site/` to Netlify drop, or connect repo with `deno task build` as command
- **Vercel**: static build with `_site/` as output dir
- **Cloudflare Pages**: build command `deno task build`, output `_site`
- **GitHub Pages**: push `_site/` to `gh-pages` branch
- **Any static webserver**: copy `_site/` to the public folder

---

## TODO before going live

- [ ] Replace placeholder photos in `src/assets/photos/` with real clinic photos
- [ ] Fill real team member names + descriptions in `src/team/index.vto` and `src/index.vto`
- [ ] Legal review of `src/impressum/index.vto` and `src/datenschutz/index.vto`
- [ ] Configure Matomo `idsite=4` on `stats.idenautas.work` with IP anonymization + cookieless mode + DNT respect
- [ ] Production hosting + security headers (`_headers` file with CSP/HSTS/Referrer-Policy)
- [ ] Optional: WebP variants via Lume `transform_images` plugin
- [ ] Optional: redirects from legacy URLs if the old site has different paths
