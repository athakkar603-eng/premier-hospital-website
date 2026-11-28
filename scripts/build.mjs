import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

const srcDir = path.join(root, 'src');
const assetsDir = path.join(root, 'assets');

const vendorJs = fs.readFileSync(path.join(srcDir, 'vendor-runtime.js'), 'utf8');
const appTemplate = fs.readFileSync(path.join(srcDir, 'premier-app.js'), 'utf8');
const fontsEmbedded = fs.readFileSync(path.join(srcDir, 'fonts-embedded.css'), 'utf8');
const stylesCss = fs.readFileSync(path.join(srcDir, 'premier-styles.css'), 'utf8');
const handoutFonts = JSON.parse(fs.readFileSync(path.join(srcDir, 'fonts-handout.json'), 'utf8'));

const lockupBytes = fs.readFileSync(path.join(srcDir, 'premier-lockup-sm.png'));
const lockupUri = `data:image/png;base64,${lockupBytes.toString('base64')}`;

const loaderBytes = fs.readFileSync(path.join(assetsDir, 'intro', 'premier-loader.png'));
const loaderUri = `data:image/png;base64,${loaderBytes.toString('base64')}`;

const builtApp = vendorJs + appTemplate
  .replace('__PREMIER_LOCKUP_BASE64__', lockupUri)
  .replace('__FONT_MANROPE_BASE64__', handoutFonts.manrope)
  .replace('__FONT_GUJ_BASE64__', handoutFonts.gujarati);

fs.writeFileSync(path.join(assetsDir, 'hospital-app.js'), builtApp, 'utf8');

const builtHtml = `<!doctype html>
<html lang="en" class="large-text">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="icon" type="image/png" href="./assets/intro/premier-loader.png" />
    <style id="premier-critical-loader">
:root{--premier-mark:url("${loaderUri}")}
html.premier-booting::before{content:"";position:fixed;inset:0;z-index:2147483000;background:#f7f9fc;pointer-events:none}
html.premier-booting::after{content:"";position:fixed;z-index:2147483001;left:50%;top:50%;width:88px;height:88px;margin:-44px 0 0 -44px;background:var(--premier-mark) center/contain no-repeat;animation:premier-squish 1.1s ease-in-out infinite;pointer-events:none}
@keyframes premier-squish{0%,100%{transform:scale(1)}45%{transform:scale(1.10,.88)}70%{transform:scale(.94,1.06)}}
@media(prefers-reduced-motion:reduce){html.premier-booting::after{animation:none}}
@media print{html.premier-booting::before,html.premier-booting::after{display:none}}
    </style>
    <script id="premier-boot-script">
(function(){var h=document.documentElement;h.classList.add('premier-booting');var done=false;
window.premierBootDone=function(){if(done)return;done=true;h.classList.remove('premier-booting');clearTimeout(window.premierBootTimer)};
window.premierBootTimer=setTimeout(window.premierBootDone,10000);
window.addEventListener('pagehide',window.premierBootDone);
window.addEventListener('beforeprint',window.premierBootDone);
})();
    </script>

    <meta name="theme-color" content="#0b2e59" />
    <meta name="robots" content="noindex, nofollow" />
    <meta
      name="description"
      content="Premier Hospital & ICU, Rajkot — 24×7 advanced ICU care, emergency services, bedside hemodialysis, OPD consultations and superspecialities. Because Every Life Matters."
    />
    <meta property="og:title" content="Premier Hospital & ICU | Rajkot — Because Every Life Matters." />
    <meta
      property="og:description"
      content="24×7 critical care, intensive care management, emergency medical services and diagnostics at RK Prime Plus, 150 Feet Ring Road, Rajkot."
    />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="en_IN" />
    <title>Premier Hospital & ICU — Rajkot | Because Every Life Matters.</title>
    <script type="module" src="./assets/hospital-app.js?v=premier-03"></script>
    <style rel="stylesheet" crossorigin>${fontsEmbedded}${stylesCss}</style>
    <link rel="stylesheet" href="./assets/intro/premier-intro.css?v=premier-02" />
    <script defer src="./assets/intro/premier-intro.js?v=premier-03"></script>
    <link rel="stylesheet" href="./assets/cinematic/premier-cinematic.css?v=premier-02" />
    <script defer src="./assets/cinematic/premier-cinematic.js?v=premier-02"></script>
  </head>
  <body>
    <div id="root"></div>
    <noscript>
      Premier Hospital &amp; ICU, Rajkot — Because Every Life Matters. Open 24 Hours / 7 Days at RK Prime Plus, 1st &amp; 7th Floor, Near Balaji Hall, 150 Feet Ring Road, Mavdi, Rajkot. Helpline: <a href="tel:+919925601601">+91 99256 01601</a>. Enable JavaScript for the full site.
    </noscript>
  </body>
</html>
`;

fs.writeFileSync(path.join(root, 'index.html'), builtHtml, 'utf8');
console.log(`Built assets/hospital-app.js (${builtApp.length} bytes) and index.html (${builtHtml.length} bytes)`);
