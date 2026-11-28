# Developer & AI Continuation Handoff — Premier Hospital & ICU

This file documents the architecture, build mechanics, asset processing, and known items so any developer or AI assistant in a new environment can continue seamlessly.

## Architecture Overview
- **Zero-dependency static SPA**: The site uses React 19.2.8, ReactDOM, Three.js r185, Lucide icon factories, and `qrcode` pre-bundled inside `src/vendor-runtime.js` (pure library runtime, zero application copy).
- **Application code (`src/premier-app.js`)**: Uses compiled React JSX runtime calls `(0, $.jsx)` / `(0, $.jsxs)` and Lucide icon factories `j(...)` exported by `src/vendor-runtime.js`. No Vite/Webpack install is needed to edit and rebuild — just edit `src/premier-app.js` or `src/premier-styles.css` and run `node scripts/build.mjs`.
- **Cinematic & Intro isolation**:
  - `assets/intro/premier-intro.js` + `premier-intro.css`: Shows the embedded circular loader (`--premier-mark`) at first paint, then plays `logo-desktop.mp4` (`1280×720`) or `logo-mobile.mp4` (`480×852`) silently before revealing `#root`. Respects `prefers-reduced-motion`, `saveData`, `2g` connections, `#hash` deep links, `document.hidden`, and `Escape`/`Tab`.
  - `assets/cinematic/premier-cinematic.js` + `premier-cinematic.css`: Observes `#root` and automatically inserts `#hospital-film` immediately after `main > .hospital-section`, streaming `assets/cinematic/hospital-interior.mp4` silently on scroll when visible.

## Exported Symbols Available from `src/vendor-runtime.js`
If editing `src/premier-app.js`, these globals from `src/vendor-runtime.js` are in scope:
- React: `D` (`D.useState`, `D.useEffect`, `D.useLayoutEffect`, `D.useRef`)
- JSX runtime: `$` (`$.jsx`, `$.jsxs`, `$.Fragment`)
- ReactDOM: `kt` (`kt.createRoot`)
- QR generator: `At` (`At.toDataURL`)
- Three.js: `Ef` (WebGLRenderer), `lr` (SRGBColorSpace), `Vi` (Scene), `zc` (PerspectiveCamera), `Nl` (PMREMGenerator), `Df` (RoomEnvironment), `Gc` (AmbientLight), `Wc` (DirectionalLight), `Vc` (PointLight), `Ni` (Group), `cs` (Shape), `Ks` (ExtrudeGeometry), `lc` (MeshPhysicalMaterial), `Y` (Mesh), `Zs` (TorusGeometry), `cc` (MeshStandardMaterial), `Xs` (SphereGeometry), `jo` (CylinderGeometry), `Ys` (PlaneGeometry), `Ka` (MeshBasicMaterial), `Eo` (CanvasTexture), `G` (Vector2), `cl` (Clock)
- Lucide factory & icons: `j(name, nodes)`, `_e` (heart-pulse), `Qe` (wind), `ve` (heart), `N` (activity), `Je` (shield-plus), `Xe` (stethoscope), `L` (brain), `Be` (scan-line), `Me` (phone), `Ee` (message-circle), `Ae` (navigation), `z` (calendar-days), `ne` (arrow-up-right), `I` (arrow-right), `ee` (arrow-down), `He` (search), `et` (x), `be` (info), `Ke` (shield-check), `Ie` (printer), `he` (download), `de` (clipboard-list), `se` (check), `ae` (check-check), `Re` (rotate-ccw), `le` (circle-check), `Se` (map-pin), `We` (share-2), `Oe` (minus), `Pe` (plus), `pe` (copy), `xe` (languages), `we` (menu).

## Media Transformations Applied
1. `premier-resources/videos/InShot_20261124_201607193.mp4` (1080×1920 vertical with heavy top/bottom black bars) was cropped (`1080:608:0:656`) and scaled to `1280×720` silent faststart H.264 MP4 in `assets/cinematic/hospital-interior.mp4`.
2. `1000331258_no_watermark.mp4` (`1920×1080`) and `output (2).mp4` (`480×852`) were transcoded to silent faststart H.264 MP4s (`assets/intro/logo-desktop.mp4`, `logo-mobile.mp4`).
3. `premier-lockup-sm.png` was composed horizontally from `premier-emblem-original.png` + `premier-lockup-vertical.png` lettering + `"BECAUSE EVERY LIFE MATTERS."` ECG pulse motif so it fits cleanly inside the 99px sticky header and printable PDF handout.
4. All photos under `assets/premier/` were converted to optimized WebP (`yuva420p` alpha preserved for `building.webp` and doctor cutouts).

## Notes & Next Improvements for Developers
1. **Doctor portrait scrub badge**: The provided photos `Dr. Jigar Padalia.png` and `Dr. Darshan Jani.png` carry a small pocket badge from an earlier workplace on the navy scrub; if Premier wants updated scrubs or a Premier logo badge, replace `assets/premier/dr-jigar-padalia.webp` and `dr-darshan-jani.webp` (keep `700×700` transparent WebP/PNG).
2. **Video clip at 00:08 in `hospital-interior.mp4`**: Contains a brief AI-rendered poster wall clip from the original `InShot` source; swap `assets/cinematic/hospital-interior.mp4` when real hospital photography/videography is ready.
3. **Desktop `?intro=preview` verification**: During headless testing in a backgrounded webview pane (`document.hidden === true`), autoplay intro intentionally bypassed as designed. Confirm `?intro=preview` playback in an active foreground browser tab after deploy.
4. **Search indexing**: Currently configured with `<meta name="robots" content="noindex, nofollow" />` (`index.html` / `scripts/build.mjs`) for staging safety; switch to `index, follow` and rebuild (`npm run build`) when going live.
