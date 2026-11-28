# Premier Hospital & ICU — Rajkot (Official Website)

Static web application and reproducible source pipeline for **Premier Hospital & ICU, Rajkot** (*"Because Every Life Matters."*).

- **Live Deploy Root**: `.` (configured in `netlify.toml` — zero external CDN dependencies, zero build step required by Netlify; `index.html` + `assets/` work directly as published static files)
- **Languages**: Bilingual **English** (default) & **Gujarati** (`EN` / `ગુજ` switcher)
- **Helpline**: `+91 99256 01601` (24 Hours / 7 Days)
- **Address**: RK PRIME PLUS, 1st & 7th Floor, Near Balaji Hall, 150 Feet Ring Road, Padmi Society, Mavdi, Rajkot, Gujarat, India

---

## Repository Structure

```text
.
├── index.html                    # Built production HTML (embedded fonts + theme CSS + boot script)
├── netlify.toml                  # Netlify static hosting & security headers config
├── _headers                      # Netlify HTTP response headers
├── robots.txt                    # Crawler directives (Allow: /; staging noindex is controlled in index.html)
├── DEPLOY.txt                    # Static deployment notes
├── package.json                  # Scripts: `npm run build` and `npm run preview`
├── README.md                     # Developer overview (this file)
├── HANDOFF.md                    # Technical architecture & continuation notes for devs & AI
├── assets/                       # Built production static assets
│   ├── hospital-app.js           # Compiled production JS (`vendor-runtime` + `src/premier-app.js`)
│   ├── cinematic/                # Silent looping interior walkthrough video section (`#hospital-film`)
│   │   ├── hospital-interior.mp4
│   │   ├── hospital-interior-poster.jpg
│   │   ├── premier-cinematic.css
│   │   └── premier-cinematic.js
│   ├── intro/                    # Control-free startup logo reveal & critical loader mark
│   │   ├── logo-desktop.mp4
│   │   ├── logo-mobile.mp4
│   │   ├── premier-intro.css
│   │   ├── premier-intro.js
│   │   └── premier-loader.png
│   └── premier/                  # Optimized WebP photography & building exterior cutout
├── src/                          # Editable application source files
│   ├── premier-app.js            # Main React 19 UI components, Three.js 3D cross, data & bilingual copy
│   ├── premier-styles.css        # Full responsive CSS & Premier Navy/Crimson/Porcelain theme
│   ├── premier-lockup-sm.png     # Horizontal logo lockup embedded into `hospital-app.js` & PDF handout
│   ├── vendor-runtime.js         # Pre-bundled React 19.2.8, ReactDOM, Three.js r185, Lucide, QRCode
│   ├── fonts-embedded.css        # Inline WOFF2 `@font-face` rules for Manrope & Noto Sans Gujarati
│   └── fonts-handout.json        # Embedded WOFF2 data URIs used by standalone printable checklist HTML
├── scripts/
│   ├── build.mjs                 # Rebuilds `index.html` & `assets/hospital-app.js` from `src/`
│   └── preview.mjs               # Local Node static HTTP server with MP4 byte-range streaming
└── premier-resources/            # Original raw Premier Hospital assets & content spec (not served at runtime)
    ├── PREMIER_CONTENT_SPEC.md
    ├── DOC-20261127-WA0022.docx
    ├── logos/
    ├── photos/
    └── videos/
```

---

## Quick Start for Developers

Requires **Node.js >= 18** (`npm install` is not required — zero external npm dependencies).

1. **Preview the live built website locally**:
   ```bash
   npm run preview
   # Serves http://127.0.0.1:4173/
   # Append ?intro=off to bypass the intro video, or ?intro=preview to replay it
   ```
   > Note: Always preview over HTTP (`npm run preview`), not `file://`, because `assets/hospital-app.js` is loaded as `<script type="module">`.

2. **Edit content, components, or styling**:
   - Edit UI / bilingual copy / doctors / services / FAQs / 3D scene in `src/premier-app.js`
   - Edit colors / responsive layout CSS in `src/premier-styles.css`
   - Edit startup intro behavior in `assets/intro/premier-intro.js` & `premier-intro.css`
   - Edit interior walkthrough film behavior in `assets/cinematic/premier-cinematic.js` & `premier-cinematic.css`

3. **Rebuild production files**:
   ```bash
   npm run build
   node --check assets/hospital-app.js
   ```
   This regenerates `index.html` and `assets/hospital-app.js` cleanly from `src/`.

4. **Deploy to Netlify**:
   - Connect this GitHub repository to Netlify with **Build command**: *(leave blank)* or `npm run build`, and **Publish directory**: `.`
   - Or upload the repo root directly to Netlify Drop (note: you may optionally exclude `src/`, `scripts/`, and `premier-resources/` or keep `.` as publish directory since `index.html` only loads `./assets/*`).

---

## Pre-Launch Checklist for Production
1. Update `<meta name="robots" content="noindex, nofollow" />` in `scripts/build.mjs` to `index, follow` (then run `npm run build`) when ready for public search engine indexing.
2. Verify/replace the Google Maps search query URL (`Rf` in `src/premier-app.js`) with Premier Hospital & ICU's exact shortened Google Maps Place share link (`maps.app.goo.gl/...`) if desired.
3. Confirm the MediQ URL (`Hf`) and WhatsApp number (`Vf`) with hospital administration before public announcement.
