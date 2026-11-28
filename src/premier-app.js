/* Premier Hospital & ICU — Personalized Application Module */
var BedDoubleIcon = j(`bed-double`, [
  [`path`, { d: `M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8`, key: `b1` }],
  [`path`, { d: `M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4`, key: `b2` }],
  [`path`, { d: `M12 4v6`, key: `b3` }],
  [`path`, { d: `M2 18h20`, key: `b4` }]
]);
var ClockIcon = j(`clock`, [
  [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `c1` }],
  [`path`, { d: `M12 6v6l4 2`, key: `c2` }]
]);
var AmbulanceIcon = j(`ambulance`, [
  [`path`, { d: `M10 10H6`, key: `a1` }],
  [`path`, { d: `M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2`, key: `a2` }],
  [`path`, { d: `M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684-.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539-3.076A1 1 0 0 0 16.382 8H14`, key: `a3` }],
  [`path`, { d: `M8 8v4`, key: `a4` }],
  [`path`, { d: `M9 18h6`, key: `a5` }],
  [`circle`, { cx: `17`, cy: `18`, r: `2`, key: `a6` }],
  [`circle`, { cx: `7`, cy: `18`, r: `2`, key: `a7` }]
]);
var BuildingIcon = j(`building-2`, [
  [`path`, { d: `M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z`, key: `u1` }],
  [`path`, { d: `M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2`, key: `u2` }],
  [`path`, { d: `M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2`, key: `u3` }],
  [`path`, { d: `M10 6h4`, key: `u4` }],
  [`path`, { d: `M10 10h4`, key: `u5` }],
  [`path`, { d: `M10 14h4`, key: `u6` }],
  [`path`, { d: `M10 18h4`, key: `u7` }]
]);
var FlaskIcon = j(`flask-conical`, [
  [`path`, { d: `M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2`, key: `f1` }],
  [`path`, { d: `M6.453 15h11.094`, key: `f2` }],
  [`path`, { d: `M8.5 2h7`, key: `f3` }]
]);
var PillIcon = j(`pill`, [
  [`path`, { d: `m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z`, key: `p1` }],
  [`path`, { d: `m8.5 8.5 7 7`, key: `p2` }]
]);
var GlobeIcon = j(`globe`, [
  [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `g1` }],
  [`path`, { d: `M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20`, key: `g2` }],
  [`path`, { d: `M2 12h20`, key: `g3` }]
]);

function Af({ paused: e = !1 }) {
  let t = (0, D.useRef)(null), [n, r] = (0, D.useState)(!1);
  return (0, D.useEffect)(() => {
    let n = t.current, i, a = 0, o = !0, s = 0, c = !1;
    try { i = new Ef({ alpha: !0, antialias: !0, powerPreference: `low-power` }); } catch { return; }
    i.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75)), i.setClearColor(0, 0), i.outputColorSpace = lr, i.toneMapping = 4, i.toneMappingExposure = 1.28, n.appendChild(i.domElement), i.domElement.setAttribute(`aria-hidden`, `true`);
    let l = new Vi, u = new zc(35, 1, .1, 80);
    u.position.set(0, .35, 9.2), u.lookAt(0, 0, 0);
    let d = new Nl(i), f = new Df, p = d.fromScene(f, .04);
    l.environment = p.texture, f.dispose(), l.add(new Gc(16777215, 2.2));
    let m = new Wc(16777215, 4.5);
    m.position.set(-3, 5, 7), l.add(m);
    let h = new Vc(2122396, 75);
    h.position.set(4, 1, 4), l.add(h);
    let g = new Ni;
    l.add(g);
    let _ = new cs, v = .52, y = 1.48;
    [[-.52, y], [v, y], [v, v], [y, v], [y, -.52], [v, -.52], [v, -1.48], [-.52, -1.48], [-.52, -.52], [-1.48, -.52], [-1.48, v], [-.52, v]].forEach(([e, t], n) => n ? _.lineTo(e, t) : _.moveTo(e, t)), _.closePath();
    let b = new Ks(_, { depth: .36, bevelEnabled: !0, bevelSegments: 12, steps: 1, bevelSize: .16, bevelThickness: .16, curveSegments: 20 });
    b.center();
    /* Premier Hospital brand palette in 3D: porcelain front, Premier Royal Blue depth, Crimson cross core */
    let x = new lc({ color: 16120317, metalness: .18, roughness: .14, clearcoat: 1, clearcoatRoughness: .14 }),
        S = new lc({ color: 1066380, metalness: .45, roughness: .22, clearcoat: 1 }),
        C = new lc({ color: 14231078, metalness: .22, roughness: .2, clearcoat: 1 }),
        w = new Y(b, x);
    w.rotation.z = -.1, w.rotation.y = -.42, w.rotation.x = .12, w.position.y = .27, g.add(w);
    let T = new Y(b, S);
    T.scale.setScalar(1.06), T.position.z = -.24, w.add(T);
    let E = new Y(b, C);
    E.scale.set(.26, .26, .32), E.position.z = .43, w.add(E);
    let ring1 = new Y(new Zs(2.28, .016, 8, 160), new cc({ color: 1066380, metalness: .55, roughness: .28 }));
    ring1.rotation.set(1.03, .3, -.45), g.add(ring1);
    let ring2 = new Y(new Zs(2.48, .009, 8, 160), new cc({ color: 15228186, transparent: !0, opacity: .72 }));
    ring2.rotation.set(1.3, -.4, .2), g.add(ring2);
    let orb1 = new Y(new Xs(.22, 32, 24), C);
    orb1.position.set(1.9, .8, .5), g.add(orb1);
    let orb2 = new Y(new Xs(.14, 24, 16), S);
    orb2.position.set(-1.9, -.8, .2), g.add(orb2);
    let ped1 = new Y(new jo(1.15, 1.28, .12, 80), new lc({ color: 8364233, metalness: .25, roughness: .38 }));
    ped1.position.set(0, -2, 0), l.add(ped1);
    let ped2 = new Y(new jo(1.42, 1.51, .07, 80), new lc({ color: 13030638, roughness: .5 }));
    ped2.position.set(0, -2.13, 0), l.add(ped2);
    let Ncan = document.createElement(`canvas`);
    Ncan.width = Ncan.height = 128;
    let P = Ncan.getContext(`2d`);
    if (P) {
      let e = P.createRadialGradient(64, 64, 2, 64, 64, 64);
      e.addColorStop(0, `rgba(11,46,89,0.22)`), e.addColorStop(1, `rgba(11,46,89,0)`), P.fillStyle = e, P.fillRect(0, 0, 128, 128);
      let t = new Y(new Ys(5, 3), new Ka({ map: new Eo(Ncan), transparent: !0, depthWrite: !1 }));
      t.rotation.x = -Math.PI / 2, t.position.y = -2.19, l.add(t);
    }
    let ee = new G(0, 0),
        F = e => { let t = n.getBoundingClientRect(); ee.set((e.clientX - t.left) / t.width * 2 - 1, (e.clientY - t.top) / t.height * 2 - 1); },
        I = () => ee.set(0, 0);
    n.addEventListener(`pointermove`, F), n.addEventListener(`pointerleave`, I);
    let te = () => { let { width: e, height: t } = n.getBoundingClientRect(); e && t && (i.setSize(e, t), u.aspect = e / t, u.updateProjectionMatrix(), i.render(l, u)); },
        ne = new ResizeObserver(te);
    ne.observe(n), te();
    let re = new cl,
        L = () => {
          if (c) return;
          let t = Math.min(re.getDelta(), .04);
          s += t, e || (g.rotation.y += (ee.x * .22 - g.rotation.y) * .045, g.rotation.x += (-ee.y * .12 - g.rotation.x) * .045, w.position.y = .27 + Math.sin(s * .85) * .1, w.rotation.z = -.1 + Math.sin(s * .35) * .05, orb1.position.y = .8 + Math.sin(s * .9) * .16), i.render(l, u), o && !e && (a = requestAnimationFrame(L));
        },
        R = new IntersectionObserver(e => { o = e[0].isIntersecting, cancelAnimationFrame(a), o && !document.hidden && L(); }, { threshold: .02 });
    R.observe(n);
    let z = () => { cancelAnimationFrame(a), !document.hidden && o && L(); };
    return document.addEventListener(`visibilitychange`, z), L(), r(!0), () => {
      c = !0, cancelAnimationFrame(a), ne.disconnect(), R.disconnect(), document.removeEventListener(`visibilitychange`, z), n.removeEventListener(`pointermove`, F), n.removeEventListener(`pointerleave`, I);
      let e = new Set, t = new Set;
      l.traverse(n => { n.geometry && e.add(n.geometry), n.material && (Array.isArray(n.material) ? n.material : [n.material]).forEach(e => t.add(e)); }), e.forEach(e => e.dispose()), t.forEach(e => { e.map && e.map.dispose(), e.dispose(); }), p.dispose(), d.dispose(), i.dispose(), i.domElement.remove();
    };
  }, [e]), (0, $.jsx)(`div`, {
    className: `care-scene`,
    ref: t,
    "aria-hidden": `true`,
    children: !n && (0, $.jsxs)(`div`, {
      className: `fallback-scene`,
      children: [(0, $.jsx)(`div`, { className: `fallback-orbit` }), (0, $.jsx)(`div`, { className: `fallback-cross`, children: (0, $.jsx)(`span`, {}) }), (0, $.jsx)(`div`, { className: `fallback-pedestal` })]
    })
  });
}

var jf = [
  {
    id: `premier-reception`,
    src: `./assets/premier/gallery-reception.webp`,
    width: 1000,
    height: 800,
    title: [`રિસેપ્શન અને પૂછપરછ ડેસ્ક`, `Reception & Enquiries Desk`],
    description: [`પ્રીમિયર હોસ્પિટલ & આઈ.સી.યુ. ખાતે દર્દીઓ અને પરિવાર માટે ૨૪×૭ સ્વાગત, પૂછપરછ અને બિલિંગ ડેસ્ક.`, `24×7 reception, enquiries and billing desk welcoming patients and families at Premier Hospital & ICU.`],
    alt: [`પ્રીમિયર હોસ્પિટલનું રિસેપ્શન ડેસ્ક, પૂછપરછ અને બિલિંગ કાઉન્ટર`, `Premier Hospital reception desk with enquiries and billing counters`]
  },
  {
    id: `premier-icu-ward`,
    src: `./assets/premier/gallery-icu-ward.webp`,
    width: 1000,
    height: 800,
    title: [`એડવાન્સ આઈ.સી.યુ. વોર્ડ`, `Intensive Care Unit (ICU)`],
    description: [`વેન્ટિલેટર, મલ્ટિપેરા મોનિટર અને સતત દેખરેખ સાથે ૨૪×૭ ક્રિટિકલ કેર બેડ.`, `24×7 critical care beds equipped with advanced ventilators and continuous multipara monitoring.`],
    alt: [`પ્રીમિયર હોસ્પિટલનો આઈ.સી.યુ. વોર્ડ અને વેન્ટિલેટર સુવિધાઓ`, `Premier Hospital ICU ward with ventilators and patient monitors`]
  },
  {
    id: `premier-nursing-station`,
    src: `./assets/premier/gallery-nursing-corridor.webp`,
    width: 1000,
    height: 800,
    title: [`આઈ.સી.યુ. વિંગ અને નર્સિંગ સ્ટેશન`, `ICU Wing & Nursing Station`],
    description: [`સેન્ટ્રલ મોનિટરિંગ અને ઇમરજન્સી સ્ટ્રેચર સુવિધા સાથે સતત કાર્યરત નર્સિંગ સ્ટેશન.`, `Round-the-clock nursing station with central patient monitoring and emergency access.`],
    alt: [`આઈ.સી.યુ. પ્રવેશદ્વાર, નર્સિંગ સ્ટેશન અને સ્ટ્રેચર સાથેની કોરિડોર`, `ICU wing double doors, nursing station and emergency stretcher corridor`]
  },
  {
    id: `premier-opd-corridor`,
    src: `./assets/premier/gallery-opd-corridor.webp`,
    width: 1000,
    height: 800,
    title: [`ઓપીડી કન્સલ્ટેશન વિભાગ`, `OPD Consultation Suite`],
    description: [`નિષ્ણાત તબીબી સલાહ અને મુલાકાત માટે શાંત અને સુવ્યવસ્થિત કન્સલ્ટેશન ચેમ્બર.`, `Calm, dedicated outpatient consultation cabins for specialist evaluation and follow-ups.`],
    alt: [`ડૉ. જીગર પડલીયા કન્સલ્ટેશન કેબિન અને ઓપીડી કોરિડોર`, `Dr. Jigar Padalia consultation cabin door and OPD corridor`]
  },
  {
    id: `premier-patient-room`,
    src: `./assets/premier/gallery-patient-room.webp`,
    width: 1000,
    height: 800,
    title: [`ઇન્ડોર પેશન્ટ વોર્ડ અને પ્રાઇવેટ એ.સી. રૂમ`, `Indoor Patient Rooms & AC Ward`],
    description: [`દર્દીની સુવિધા, પ્રાઇવસી પડદા અને સતત તબીબી સંભાળ માટે આરામદાયક વોર્ડ અને સ્યુટ રૂમ.`, `Comfortable Private AC Wards and inpatient rooms designed for safe recovery and family rest.`],
    alt: [`હોસ્પિટલ બેડ અને પ્રાઇવસી પડદા સાથેનો દર્દીઓનો રૂમ`, `Clean indoor patient room with hospital beds and privacy curtains`]
  },
  {
    id: `premier-radiology`,
    src: `./assets/premier/gallery-radiology.webp`,
    width: 1000,
    height: 800,
    title: [`રેડિયોલોજી અને ડાયગ્નોસ્ટિક ઇમેજિંગ`, `Radiology & Diagnostic Imaging`],
    description: [`ત્વરિત અને ચોક્કસ નિદાન માટે અદ્યતન રેડિયોલોજી અને સીટી સ્કેન સુવિધા.`, `Modern radiology imaging suite supporting prompt critical care and specialist diagnosis.`],
    alt: [`પ્રીમિયર હોસ્પિટલનો રેડિયોલોજી અને સીટી સ્કેન વિભાગ`, `Radiology and CT imaging suite at Premier Hospital`]
  },
  {
    id: `premier-laboratory`,
    src: `./assets/premier/gallery-laboratory.webp`,
    width: 1000,
    height: 800,
    title: [`પેથોલોજી લેબોરેટરી`, `Pathology Laboratory`],
    description: [`આઈ.સી.યુ., ઇમરજન્સી અને ઓપીડી દર્દીઓ માટે ઝડપી અને વિશ્વસનીય લેબ તપાસ.`, `In-house clinical laboratory delivering timely diagnostic reports for ICU, emergency and OPD care.`],
    alt: [`પેથોલોજી લેબોરેટરીમાં માઇક્રોસ્કોપ સાથે તપાસ`, `Pathology laboratory technician analyzing diagnostic samples`]
  }
];

function Mf({ photo: e, index: t, featured: n = !1 }) {
  return (0, $.jsxs)(`figure`, {
    className: `gallery-photo${n ? ` gallery-photo--featured` : ``}`,
    "data-gallery-photo": e.id,
    children: [
      (0, $.jsx)(`div`, {
        className: `gallery-image`,
        children: (0, $.jsx)(`img`, { src: e.src, width: e.width, height: e.height, alt: e.alt[t], loading: `lazy`, decoding: `async` })
      }),
      (0, $.jsxs)(`figcaption`, {
        children: [(0, $.jsx)(`h3`, { children: e.title[t] }), (0, $.jsx)(`p`, { children: e.description[t] })]
      })
    ]
  });
}

function Nf({ lang: e, children: t }) {
  let n = e === `gu` ? 0 : 1, r = (e, t) => n === 0 ? e : t;
  return (0, $.jsxs)(`section`, {
    className: `gallery-section section-pad`,
    id: `hospital-gallery`,
    "aria-labelledby": `gallery-heading`,
    children: [
      (0, $.jsxs)(`div`, {
        className: `section-header gallery-heading`,
        children: [
          (0, $.jsxs)(`div`, {
            children: [
              (0, $.jsxs)(`div`, {
                className: `eyebrow`,
                children: [(0, $.jsx)(`span`, { className: `tiny-cross`, "aria-hidden": `true`, children: `+` }), r(`હોસ્પિટલની એક ઝલક`, `GET TO KNOW THE HOSPITAL`)]
              }),
              (0, $.jsx)(`h2`, { id: `gallery-heading`, children: r(`પ્રીમિયર હોસ્પિટલની અંદરની એક ઝલક.`, `A look inside Premier.`) })
            ]
          }),
          (0, $.jsx)(`p`, { children: r(`રિસેપ્શન, આઈ.સી.યુ. વોર્ડ, નર્સિંગ સ્ટેશન, ઓપીડી અને ડાયગ્નોસ્ટિક સુવિધાઓ — મુલાકાત પહેલાં હોસ્પિટલને ઓળખો.`, `Reception, ICU bays, nursing station, OPD consultation rooms and diagnostic labs — explore the hospital before your visit.`) })
        ]
      }),
      (0, $.jsxs)(`div`, {
        className: `gallery-feature`,
        children: [
          (0, $.jsx)(Mf, { photo: jf[0], index: n, featured: !0 }),
          (0, $.jsxs)(`aside`, {
            className: `gallery-visit`,
            "aria-labelledby": `gallery-visit-heading`,
            children: [
              (0, $.jsx)(`span`, { className: `gallery-visit-kicker`, children: r(`૨૪×૭ મદદ માટે ઉપલબ્ધ`, `OPEN 24 HOURS / 7 DAYS`) }),
              (0, $.jsx)(`h3`, { id: `gallery-visit-heading`, children: r(`આઈ.સી.યુ., રૂમ કે અપોઇન્ટમેન્ટ વિશે પૂછવું છે?`, `Questions before you visit?`) }),
              (0, $.jsx)(`p`, { children: r(`પ્રાઇવેટ એ.સી. વોર્ડ, સ્યુટ રૂમ, એમ્બ્યુલન્સ સુવિધા અથવા કન્સલ્ટેશન માટે અમારી ટીમનો સીધો સંપર્ક કરો.`, `Speak directly with our team about ICU admissions, Private AC Wards, Suite Rooms, ambulance support or OPD consultations.`) }),
              t,
              (0, $.jsx)(`p`, { className: `gallery-visit-note`, children: r(`ઓનલાઇન અપોઇન્ટમેન્ટ માટે MediQ ખુલશે. સમય અને બુકિંગની ખાતરી ત્યાં અથવા હોસ્પિટલ સાથે કરો.`, `Appointments open on MediQ. Confirm your consultation time and booking there or with the hospital.`) })
            ]
          })
        ]
      }),
      (0, $.jsx)(`div`, { className: `gallery-grid`, children: jf.slice(1).map(e => (0, $.jsx)(Mf, { photo: e, index: n }, e.id)) })
    ]
  });
}

var Pf = `__PREMIER_LOCKUP_BASE64__`,
    Ff = `__FONT_MANROPE_BASE64__`,
    If = `__FONT_GUJ_BASE64__`,
    Lf = `
.visit-handout { --vh-ink:#0b2e59; --vh-muted:#4b5e77; box-sizing:border-box; width:100%; max-width:184mm; margin:0 auto; color:var(--vh-ink); background:#fff; font-family:"Manrope Variable","Noto Sans Gujarati Variable",sans-serif; font-size:10.5pt; line-height:1.5; text-align:left; }
.visit-handout[lang="gu"] { font-family:"Noto Sans Gujarati Variable","Manrope Variable",sans-serif; }
.visit-handout *, .visit-handout *::before, .visit-handout *::after { box-sizing:border-box; }
.visit-handout h2, .visit-handout h3, .visit-handout p { margin:0; }
.visit-handout a { color:inherit; text-decoration:none; }
.visit-handout img { display:block; max-width:100%; }
.vh-header { display:flex; justify-content:space-between; align-items:center; gap:8mm; border-bottom:0.45mm solid #0b2e59; padding-bottom:4mm; }
.vh-brand { width:66mm; height:auto; }
.vh-header-note { text-align:right; }
.vh-header-note span { display:block; font-size:7.5pt; letter-spacing:0.7px; margin-bottom:2mm; color:#d92626; font-weight:700; }
.vh-header-note strong { font-size:13pt; line-height:1.4; font-weight:650; }
.vh-title { margin-top:5mm; }
.vh-eyebrow { font-size:7.5pt; font-weight:750; letter-spacing:1px; color:#10458c; }
.visit-handout h2 { margin:1mm 0 2mm; font-size:26pt; line-height:1.25; letter-spacing:-0.6px; font-weight:650; }
.visit-handout[lang="gu"] h2 { font-size:24pt; line-height:1.5; }
.vh-title > p:last-child { max-width:155mm; color:var(--vh-muted); }
.vh-details { display:grid; grid-template-columns:1fr 1fr; gap:8mm; margin:5mm 0; }
.vh-details div { display:flex; gap:3mm; align-items:baseline; font-size:9pt; }
.vh-details i { flex:1; min-width:10mm; border-bottom:0.25mm solid #a3b6ce; height:6mm; }
.vh-body { display:grid; grid-template-columns:1.1fr 1fr; gap:7mm; padding:4mm 0; border-top:0.25mm solid #c5d4e6; border-bottom:0.25mm solid #c5d4e6; }
.visit-handout h3 { display:flex; align-items:baseline; gap:2.5mm; font-size:12pt; font-weight:750; line-height:1.5; }
.visit-handout h3 b { font-size:8pt; color:#d92626; font-weight:700; }
.vh-checks { list-style:none; margin:3mm 0 0; padding:0; display:grid; gap:3mm; }
.vh-checks li { display:flex; align-items:flex-start; gap:3mm; }
.vh-box { display:block; flex:0 0 4.5mm; height:4.5mm; border:0.35mm solid #4b5e77; border-radius:0.6mm; margin-top:0.6mm; }
.vh-box svg { display:block; width:100%; height:100%; fill:none; stroke:#0b2e59; stroke-width:2.5; stroke-linecap:round; stroke-linejoin:round; }
.vh-before { border-left:0.7mm solid #d92626; padding:0 0 0 4mm; }
.vh-before p { margin-top:3mm; font-size:9.5pt; color:var(--vh-muted); }
.vh-before .vh-referral { color:var(--vh-ink); font-weight:650; }
.vh-notes { margin:4mm 0; }
.vh-notes p { font-size:9pt; color:var(--vh-muted); margin-top:1.5mm; }
.vh-writing-lines i { display:block; height:8mm; border-bottom:0.25mm solid #b9c9dc; }
.vh-footer { display:grid; grid-template-columns:minmax(0,1fr) 31mm; align-items:center; gap:6mm; border:0.3mm solid #c5d4e6; border-radius:3mm; padding:4mm; margin-top:5mm; background:#edf2f8; }
.vh-phone { display:block; font-size:21pt; font-weight:750; line-height:1.45; letter-spacing:0.3px; color:#0b2e59; }
.vh-links { display:flex; flex-wrap:wrap; gap:1mm 3mm; margin-bottom:2mm; font-size:9pt; font-weight:700; color:#10458c; }
.vh-links a { text-decoration:underline; text-underline-offset:2px; }
.vh-address { font-size:9.5pt; }
.vh-booking-note { margin-top:2mm !important; font-size:8pt; color:var(--vh-muted); }
.vh-qr { display:flex !important; flex-direction:column; align-items:center; text-align:center; font-size:7.5pt; line-height:1.4; }
.vh-qr img { width:28mm; height:28mm; margin-bottom:1mm; }
.vh-qr span { color:var(--vh-muted); font-size:7pt; }
.vh-safety { margin-top:4mm !important; padding-left:3mm; border-left:0.7mm solid #d92626; font-size:8.5pt; line-height:1.5; color:#33465f; }
.vh-safety strong { color:var(--vh-ink); }
.vh-sr { position:absolute; width:1px; height:1px; padding:0; overflow:hidden; clip:rect(0,0,0,0); white-space:nowrap; }
.handout-document { margin:0; padding:24px; background:#e7eef7; }
.handout-document .visit-handout { padding:10mm; max-width:204mm; box-shadow:0 12px 45px #0b2e5918; }
.handout-toolbar { max-width:204mm; margin:0 auto 20px; font:14px/1.6 "Manrope Variable","Noto Sans Gujarati Variable",sans-serif; color:#0b2e59; }
.handout-toolbar button { padding:12px 18px; background:#0b2e59; color:#fff; border:0; border-radius:8px; font:inherit; cursor:pointer; }
.handout-toolbar p { margin:8px 0; }
.handout-toolbar button:focus-visible, .visit-handout a:focus-visible { outline:3px solid #d92626; outline-offset:4px; }
@media screen and (max-width:600px) {
  .handout-document { padding:12px; }
  .handout-document .visit-handout { padding:6mm; }
  .handout-document .vh-header { gap:4mm; }
  .handout-document .vh-brand { width:54%; }
  .handout-document .vh-header-note strong { font-size:10pt; }
  .handout-document .vh-header-note span { font-size:6.5pt; }
  .handout-document .vh-body { grid-template-columns:1fr; }
  .handout-document .vh-details { grid-template-columns:1fr; gap:3mm; }
  .handout-document .vh-footer { grid-template-columns:minmax(0,1fr); }
  .handout-document .vh-qr { align-items:flex-start; text-align:left; }
  .handout-document .vh-phone { font-size:19pt; }
}
@media print {
  @page { size:auto; margin:12mm; }
  html, body { background:#fff !important; color:#0b2e59; }
  body { margin:0 !important; padding:0 !important; overflow:visible !important; }
  #root > * { display:none !important; }
  #root > .print-only { display:block !important; }
  .handout-toolbar { display:none !important; }
  .handout-document .visit-handout { max-width:184mm; padding:0; box-shadow:none; }
  .visit-handout { print-color-adjust:exact; -webkit-print-color-adjust:exact; }
  .vh-header, .vh-details, .vh-body, .vh-notes, .vh-footer, .vh-safety { break-inside:avoid; }
}
`;

var Rf = `https://www.google.com/maps/search/?api=1&query=Premier+Hospital+%26+ICU+RK+Prime+Plus+Near+Balaji+Hall+150+Feet+Ring+Road+Padmi+Society+Mavdi+Rajkot+Gujarat`,
    zf = `+91 99256 01601`,
    Bf = `tel:+919925601601`,
    Vf = `https://wa.me/919925601601`,
    Hf = `https://mediqconnecthealthcare.com/view-hospital-details/premier-hospital-icu`,
    WfUrl = `https://www.premierhospital.co.in/`,
    Uf = {
      gu: `આર.કે. પ્રાઈમ પ્લસ, ૧લો અને ૭મો માળ, બાલાજી હોલ પાસે, ૧૫૦ ફૂટ રિંગ રોડ, પદ્મી સોસાયટી, મવડી, રાજકોટ, ગુજરાત`,
      en: `RK PRIME PLUS, 1st & 7th Floor, Near Balaji Hall, 150 Feet Ring Road, Padmi Society, Mavdi, Rajkot, Gujarat, India`
    },
    Wf = {
      gu: `ઓનલાઇન અપોઇન્ટમેન્ટ માટે MediQનું પ્રીમિયર હોસ્પિટલ પાનું ખુલશે. સમય અને બુકિંગની ખાતરી ત્યાં અથવા હોસ્પિટલ પાસેથી કરો.`,
      en: `Appointments open on MediQ. Confirm your consultation time and booking there or directly with the hospital.`
    },
    Gf = {
      gu: `આઈ.સી.યુ., ઇમરજન્સી કે ઓપીડી મુલાકાત વિશે +91 99256 01601 પર સીધો સંપર્ક કરો (૨૪ કલાક / ૭ દિવસ ખુલ્લું).`,
      en: `Open 24 Hours / 7 Days. Contact +91 99256 01601 anytime for ICU, emergency or OPD consultation enquiries.`
    };

var Kf = [
  {
    id: `icu-care`,
    icon: `HeartPulse`,
    n: `01`,
    tag: [`એડવાન્સ આઈ.સી.યુ. કેર`, `ADVANCED ICU CARE`],
    title: [`એડવાન્સ આઈ.સી.યુ. અને મોનિટરિંગ`, `Advanced ICU & Monitoring`],
    description: [`૨૪×૭ આઈ.સી.યુ. ઉપલબ્ધતા, અદ્યતન વેન્ટિલેટર, સતત દર્દી મોનિટરિંગ, સેન્ટ્રલ અને મોબાઇલ મોનિટરિંગ સિસ્ટમ.`, `24×7 ICU availability equipped with advanced ventilators and continuous central & mobile patient monitoring.`],
    items: [
      [`એડવાન્સ આઈ.સી.યુ. સુવિધાઓ`, `Advanced ICU Facilities`],
      [`૨૪×૭ આઈ.સી.યુ. ઉપલબ્ધતા`, `24×7 ICU Availability`],
      [`અદ્યતન વેન્ટિલેટર સુવિધા`, `Advanced Ventilators`],
      [`સતત દર્દી મોનિટરિંગ`, `Continuous Patient Monitoring`],
      [`સેન્ટ્રલ મોનિટરિંગ સિસ્ટમ`, `Central Monitoring System`],
      [`મોબાઇલ મોનિટરિંગ સિસ્ટમ`, `Mobile Monitoring System`]
    ],
    keywords: `icu intensive critical ventilator central mobile monitoring ૨૪×૭ આઈસીયુ વેન્ટિલેટર મોનિટરિંગ`,
    accent: `teal`
  },
  {
    id: `emergency-care`,
    icon: `ShieldPlus`,
    n: `02`,
    tag: [`ઇમરજન્સી કેર`, `24×7 EMERGENCY CARE`],
    title: [`૨૪×૭ ઇમરજન્સી અને ક્રિટિકલ કેર`, `Emergency & Critical Care`],
    description: [`તાત્કાલિક તબીબી સ્થિતિ માટે ૨૪×૭ ઇમરજન્સી સેવાઓ, ઇમરજન્સી દર્દી સંભાળ અને સઘન વ્યવસ્થાપન.`, `Round-the-clock 24×7 emergency services, rapid emergency patient care and dedicated critical care management.`],
    items: [
      [`૨૪×૭ ઇમરજન્સી સેવાઓ`, `24×7 Emergency Services`],
      [`તાત્કાલિક ઇમરજન્સી દર્દી સંભાળ`, `Emergency Patient Care`],
      [`ક્રિટિકલ કેર મેનેજમેન્ટ`, `Critical Care Management`],
      [`ઇમરજન્સી એમ્બ્યુલન્સ સંકલન`, `Ambulance Transfer Support`]
    ],
    keywords: `emergency 24x7 critical trauma ambulance ઇમરજન્સી તાત્કાલિક ક્રિટિકલ એમ્બ્યુલન્સ`,
    accent: `coral`
  },
  {
    id: `dialysis`,
    icon: `Activity`,
    n: `03`,
    tag: [`રેનલ સપોર્ટ`, `CRITICAL RENAL SUPPORT`],
    title: [`બેડસાઇડ હિમોડાયાલિસિસ`, `Bedside Hemodialysis`],
    description: [`આઈ.સી.યુ.માં દાખલ ગંભીર દર્દીઓ માટે બેડસાઇડ હિમોડાયાલિસિસની વિશેષ સુવિધા.`, `Dedicated bedside hemodialysis facilities inside the ICU to safely support critically ill patients.`],
    items: [
      [`બેડસાઇડ હિમોડાયાલિસિસ સુવિધા`, `Bedside Hemodialysis Facilities`],
      [`ગંભીર દર્દીઓ માટે સતત મોનિટરિંગ સાથે ડાયાલિસિસ`, `In-ICU Dialysis Under Continuous Monitoring`],
      [`ક્રિટિકલ કેર ટીમ દ્વારા સંકલિત સંભાળ`, `Coordinated Critical Care Management`]
    ],
    keywords: `dialysis hemodialysis bedside kidney renal icu ડાયાલિસિસ હિમોડાયાલિસિસ`,
    accent: `teal`
  },
  {
    id: `opd-superspeciality`,
    icon: `Stethoscope`,
    n: `04`,
    tag: [`ઓપીડી અને સુપરસ્પેશિયાલિટી`, `OPD & SUPERSPECIALITY`],
    title: [`ઓપીડી અને સુપરસ્પેશિયાલિટી સેવાઓ`, `OPD & Superspeciality Care`],
    description: [`નિષ્ણાત ઓપીડી કન્સલ્ટેશન તેમજ વિશિષ્ટ સારવાર માટે જોડાયેલી બહુવિધ સુપરસ્પેશિયાલિટી સેવાઓ.`, `Outpatient OPD consultations supported by multiple attached superspecialities for specialized care.`],
    items: [
      [`ઓપીડી કન્સલ્ટેશન સેવાઓ`, `OPD Services`],
      [`જોડાયેલ સુપરસ્પેશિયાલિટી મેડિકલ સેવાઓ`, `Superspeciality Medical Services`],
      [`ક્રિટિકલ કેર નિષ્ણાતો દ્વારા માર્ગદર્શન`, `Specialist Critical Care Consultation`]
    ],
    keywords: `opd superspeciality consultation specialist doctor ઓપીડી સુપરસ્પેશિયાલિટી કન્સલ્ટેશન`,
    accent: `sand`
  },
  {
    id: `indoor-wards`,
    icon: `BedDouble`,
    n: `05`,
    tag: [`ઇન્ડોર વિભાગ અને રૂમ`, `INDOOR DEPARTMENT & ROOMS`],
    title: [`ઇન્ડોર પેશન્ટ, એ.સી. વોર્ડ અને સ્યુટ રૂમ`, `Indoor Care, AC Wards & Suites`],
    description: [`દાખલ દર્દીઓની સંભાળ માટે ઇન્ડોર પેશન્ટ ડિપાર્ટમેન્ટ, પ્રાઇવેટ એ.સી. વોર્ડ અને સ્યુટ રૂમ.`, `Comprehensive Indoor Patient Department with comfortable Private AC Wards, Suite Rooms and family waiting space.`],
    items: [
      [`ઇન્ડોર પેશન્ટ ડિપાર્ટમેન્ટ (IPD)`, `Indoor Patient Department`],
      [`પ્રાઇવેટ એ.સી. વોર્ડ`, `Private AC Ward`],
      [`સ્યુટ રૂમ`, `Suite Rooms`],
      [`મુલાકાતીઓ માટે પ્રતીક્ષા વિસ્તાર`, `Dedicated Waiting Area`]
    ],
    keywords: `ipd indoor ward private ac suite room waiting room વોર્ડ સ્યુટ રૂમ એસી`,
    accent: `teal`
  },
  {
    id: `diagnostics`,
    icon: `ScanLine`,
    n: `06`,
    tag: [`ડાયગ્નોસ્ટિક્સ, ફાર્મસી અને એમ્બ્યુલન્સ`, `DIAGNOSTICS, PHARMACY & AMBULANCE`],
    title: [`લેબોરેટરી, રેડિયોલોજી અને ફાર્મસી`, `Lab, Radiology, Pharmacy & Ambulance`],
    description: [`હોસ્પિટલ પરિસરમાં જ લેબોરેટરી, રેડિયોલોજી તપાસ, ફાર્મસી અને એમ્બ્યુલન્સ સુવિધા.`, `On-site diagnostic laboratory, radiology imaging, pharmacy counter and ambulance transport support.`],
    items: [
      [`લેબોરેટરી તપાસ સુવિધા`, `Laboratory`],
      [`રેડિયોલોજી અને ઇમેજિંગ`, `Radiology`],
      [`ઇન-હાઉસ ફાર્મસી`, `Pharmacy`],
      [`એમ્બ્યુલન્સ સેવા`, `Ambulance`],
      [`મુલાકાતીઓ માટે પ્રતીક્ષા વિસ્તાર`, `Waiting Area`]
    ],
    keywords: `lab laboratory radiology ct scan x-ray pharmacy ambulance waiting area લેબ રેડિયોલોજી ફાર્મસી એમ્બ્યુલન્સ`,
    accent: `coral`
  }
];

var qf = [
  {
    id: `jigar-padalia`,
    src: `./assets/premier/dr-jigar-padalia.webp`,
    name: `Dr. Jigar Padalia`,
    qualifications: `MBBS, CTCCM, IDCCM`,
    specialty: [`ક્રિટિકલ કેર નિષ્ણાત`, `Critical Care Specialist`],
    experience: [`૧૫ વર્ષનો અનુભવ`, `15 Years Experience`],
    focus: [`ક્રિટિકલ અને આઈ.સી.યુ. સંભાળ`, `Critical Care & ICU`],
    bio: [
      `૧૫ વર્ષના ક્લિનિકલ અનુભવ સાથે એડવાન્સ આઈ.સી.યુ. મેનેજમેન્ટ, વેન્ટિલેટર સારવાર, સતત સેન્ટ્રલ અને મોબાઇલ મોનિટરિંગ તથા બેડસાઇડ હિમોડાયાલિસિસનું સંચાલન કરે છે.`,
      `With 15 years of clinical experience, he leads intensive care management, ventilator support, continuous central & mobile monitoring, and bedside hemodialysis at Premier Hospital & ICU.`
    ]
  },
  {
    id: `darshan-jani`,
    src: `./assets/premier/dr-darshan-jani.webp`,
    name: `Dr. Darshan Jani`,
    qualifications: `MBBS, CTCCM, IDCCM`,
    specialty: [`ક્રિટિકલ કેર નિષ્ણાત`, `Critical Care Specialist`],
    experience: [`૧૪ વર્ષનો અનુભવ`, `14 Years Experience`],
    focus: [`ઇમરજન્સી અને સઘન સારવાર`, `Emergency & Intensive Care`],
    bio: [
      `૧૪ વર્ષના અનુભવ સાથે ૨૪×૭ ઇમરજન્સી દર્દી સંભાળ, ગંભીર સ્થિતિનું સ્થિરીકરણ, આઈ.સી.યુ. મોનિટરિંગ અને સુપરસ્પેશિયાલિટી સંકલિત સારવાર પર ધ્યાન આપે છે.`,
      `Bringing 14 years of experience, he focuses on 24×7 emergency stabilization, critical care management, continuous ICU monitoring, and coordinated superspeciality treatment.`
    ]
  }
];

var amenitiesList = [
  { icon: `HeartPulse`, label: [`આઈ.સી.યુ. (ICU)`, `Intensive Care Unit (ICU)`] },
  { icon: `BedDouble`, label: [`પ્રાઇવેટ એ.સી. વોર્ડ`, `Private AC Ward`] },
  { icon: `Building`, label: [`સ્યુટ રૂમ`, `Suite Rooms`] },
  { icon: `Ambulance`, label: [`એમ્બ્યુલન્સ`, `Ambulance`] },
  { icon: `Pill`, label: [`ફાર્મસી`, `Pharmacy`] },
  { icon: `Flask`, label: [`લેબોરેટરી`, `Laboratory`] },
  { icon: `ScanLine`, label: [`રેડિયોલોજી`, `Radiology`] },
  { icon: `Clock`, label: [`પ્રતીક્ષા વિસ્તાર · ૨૪×૭`, `Waiting Area · 24×7`] }
];

var Jf = [
  [`reports`, `અગાઉના રિપોર્ટ અને પ્રિસ્ક્રિપ્શન`, `Previous medical reports & prescriptions`],
  [`medicines`, `હાલની દવાઓની યાદી`, `A list of current medicines`],
  [`identity`, `ઓળખપત્ર`, `An identification document`],
  [`questions`, `ડૉક્ટરને પૂછવાના પ્રશ્નો`, `Questions to ask your doctor`],
  [`companion`, `જરૂર હોય તો સાથે આવનાર વ્યક્તિ`, `A family member or companion, if needed`]
];

var Yf = {
  call: { href: Bf, label: [`હોસ્પિટલને કૉલ કરો`, `Call the hospital`] },
  whatsapp: { href: Vf, label: [`WhatsApp પર પૂછો`, `Ask on WhatsApp`], external: !0 },
  directions: { href: Rf, label: [`રસ્તો બતાવો`, `Get directions`], external: !0 },
  booking: { href: Hf, label: [`MediQ પર અપોઇન્ટમેન્ટ બુક કરો`, `Book an appointment on MediQ`], external: !0 },
  doctors: { href: `#doctors`, label: [`અમારા ડૉક્ટરોને જાણો`, `Meet our specialists`] },
  checklist: { href: `#prepare`, label: [`તૈયારીની યાદી જુઓ`, `Open the visit checklist`] }
};

var Xf = [
  {
    id: `cleanliness`,
    q: [`શું પ્રીમિયર હોસ્પિટલ & આઈ.સી.યુ.માં સ્વચ્છતા અને હાઇજીનનું ધ્યાન રાખવામાં આવે છે?`, `Is Premier Hospital & ICU clean and hygienic?`],
    a: [
      `દર્દીઓને ચેપથી સુરક્ષિત રાખવા માટે હોસ્પિટલના આઈ.સી.યુ., વોર્ડ અને તપાસ વિસ્તારોમાં ઉચ્ચ સ્તરની સ્વચ્છતા જાળવવામાં આવે છે. પ્રીમિયર હોસ્પિટલ & આઈ.સી.યુ. ખાતે સ્વચ્છતા વિશે વધુ જાણવા માટે તમે દર્દીઓના રિવ્યૂ જોઈ શકો છો અથવા રૂબરૂ મુલાકાત લઈ શકો છો.`,
      `High standards of cleanliness and infection control are maintained across the ICU, wards, and patient spaces to help keep patients safe. You can also check patient reviews or visit Premier Hospital & ICU in person to see our facilities firsthand.`
    ],
    actions: [`directions`, `call`]
  },
  {
    id: `ambulance`,
    q: [`શું હોસ્પિટલ દ્વારા એમ્બ્યુલન્સ સુવિધા પૂરી પાડવામાં આવે છે?`, `Does Premier Hospital & ICU provide ambulance services?`],
    a: [
      `હા, દર્દીઓને હોસ્પિટલ લાવવા અને લઈ જવા માટે એમ્બ્યુલન્સ સુવિધા ઉપલબ્ધ છે. ઉપલબ્ધતા અને તાત્કાલિક વ્યવસ્થા માટે કૃપા કરીને +91 99256 01601 પર પ્રીમિયર હોસ્પિટલ & આઈ.સી.યુ.નો સીધો સંપર્ક કરો.`,
      `Yes, ambulance services are listed among our core facilities for patient transport to and from the hospital. Please call Premier Hospital & ICU directly at +91 99256 01601 to confirm immediate availability and dispatch details.`
    ],
    actions: [`call`]
  },
  {
    id: `visiting-hours`,
    q: [`શું હું દિવસના કોઈપણ સમયે દર્દીની મુલાકાત લઈ શકું?`, `Can I visit a patient at any time of the day?`],
    a: [
      `ના, હોસ્પિટલમાં દર્દીઓના આરામ અને આઈ.સી.યુ. સુરક્ષા માટે નિર્ધારિત મુલાકાતના કલાકો નક્કી કરવામાં આવ્યા છે. હાલના મુલાકાતના નિયમો અને સમય જાણવા માટે કૃપા કરીને +91 99256 01601 પર સંપર્ક કરો.`,
      `No, fixed visiting hours are observed to protect patient rest and ICU infection control. Please contact Premier Hospital & ICU on +91 99256 01601 for current ward and ICU visiting timings.`
    ],
    actions: [`call`, `whatsapp`]
  },
  {
    id: `contact-150ft`,
    q: [`૧૫૦ ફૂટ રિંગ રોડ, રાજકોટ ખાતે પ્રીમિયર હોસ્પિટલ & આઈ.સી.યુ.નો સંપર્ક કેવી રીતે કરવો?`, `How can I contact Premier Hospital & ICU on 150 Feet Ring Road, Rajkot?`],
    a: [
      `તમે ${zf} પર ૨૪×૭ કૉલ કરી શકો છો અથવા WhatsApp પર પૂછપરછ કરી શકો છો. સરનામું: ${Uf.gu}. ઑનલાઇન અપોઇન્ટમેન્ટ માટે MediQ પાનું પણ ઉપલબ્ધ છે.`,
      `You can call ${zf} anytime (Open 24 Hours / 7 Days) or reach us via WhatsApp. We are located at ${Uf.en}. You can also open our MediQ page for consultation enquiries.`
    ],
    actions: [`call`, `whatsapp`, `directions`, `booking`]
  },
  {
    id: `what-to-bring`,
    q: [`પ્રથમ મુલાકાતમાં સાથે શું લાવવું?`, `What should I bring to my visit?`],
    a: [
      `અગાઉના રિપોર્ટ અને પ્રિસ્ક્રિપ્શન, હાલની દવાઓની યાદી, ઓળખપત્ર અને ડૉક્ટરને પૂછવાના પ્રશ્નો સાથે રાખો. રેફરલ પત્ર હોય તો તે પણ લાવો. ઇમરજન્સીમાં આ યાદી પૂરી કરવા સારવારમાં વિલંબ ન કરો.`,
      `Bring previous medical reports and prescriptions, a list of current medicines, an ID document, and your questions for the doctor (plus any referral letter). Do not delay emergency care to complete the checklist.`
    ],
    actions: [`checklist`]
  },
  {
    id: `urgent-help`,
    q: [`તાત્કાલિક ઇમરજન્સી સારવાર જોઈએ તો શું કરવું?`, `What should I do in a medical emergency?`],
    a: [
      `મેડિકલ ઇમરજન્સીમાં તરત જ +91 99256 01601 પર કૉલ કરો અથવા નજીકની તાત્કાલિક તબીબી સહાય લો. WhatsAppના જવાબ અથવા ઑનલાઇન બુકિંગની રાહ ન જુઓ. પ્રીમિયર હોસ્પિટલ & આઈ.સી.યુ. ૨૪×૭ ઇમરજન્સી અને ક્રિટિકલ કેર માટે ખુલ્લી છે.`,
      `In a medical emergency, call +91 99256 01601 immediately or seek urgent local emergency assistance. Do not wait for a WhatsApp reply or online appointment. Our ICU and emergency services operate 24 hours a day, 7 days a week.`
    ],
    actions: [`call`]
  }
];

function Zf({ lang: e, checked: t = [], qr: n }) {
  let r = (t, n) => e === `gu` ? t : n;
  return (0, $.jsxs)(`article`, {
    className: `visit-handout`,
    lang: e,
    "aria-label": r(`મુલાકાતની તૈયારીની યાદી`, `Visit preparation handout`),
    children: [
      (0, $.jsxs)(`header`, {
        className: `vh-header`,
        children: [
          (0, $.jsx)(`img`, { className: `vh-brand`, src: Pf, width: `940`, height: `310`, alt: `Premier Hospital & ICU — Because Every Life Matters.` }),
          (0, $.jsxs)(`div`, {
            className: `vh-header-note`,
            children: [
              (0, $.jsx)(`span`, { children: r(`૨૪×૭ ક્રિટિકલ & ઇમરજન્સી કેર`, `24×7 CRITICAL & EMERGENCY CARE`) }),
              (0, $.jsxs)(`strong`, { children: [r(`મુલાકાતની તૈયારી`, `Because Every Life`), (0, $.jsx)(`br`, {}), r(`સરળ બનાવીએ.`, `Matters.`)] })
            ]
          })
        ]
      }),
      (0, $.jsxs)(`div`, {
        className: `vh-title`,
        children: [
          (0, $.jsx)(`p`, { className: `vh-eyebrow`, children: r(`સાથે રાખવા માટેની માર્ગદર્શિકા`, `YOUR TAKE-ALONG GUIDE`) }),
          (0, $.jsx)(`h2`, { children: r(`મુલાકાત પહેલાંની યાદી`, `Your visit checklist`) }),
          (0, $.jsx)(`p`, { children: r(`જરૂરી રિપોર્ટ અને દવાઓની માહિતી એક જગ્યાએ રાખો. આ પાનું સાથે લાવો.`, `Keep the essentials together. Write down your questions. Bring this page along.`) })
        ]
      }),
      (0, $.jsxs)(`div`, {
        className: `vh-details`,
        children: [
          (0, $.jsxs)(`div`, { children: [(0, $.jsx)(`span`, { children: r(`નામ (વૈકલ્પિક)`, `Name (optional)`) }), (0, $.jsx)(`i`, {})] }),
          (0, $.jsxs)(`div`, { children: [(0, $.jsx)(`span`, { children: r(`મુલાકાતની તારીખ / સમય`, `Visit date / time`) }), (0, $.jsx)(`i`, {})] })
        ]
      }),
      (0, $.jsxs)(`div`, {
        className: `vh-body`,
        children: [
          (0, $.jsxs)(`section`, {
            className: `vh-check-section`,
            children: [
              (0, $.jsxs)(`h3`, { children: [(0, $.jsx)(`b`, { "aria-hidden": `true`, children: `01` }), r(`સાથે શું રાખવું`, `What to bring`)] }),
              (0, $.jsx)(`ul`, {
                className: `vh-checks`,
                children: Jf.map(([e, n, i]) => (0, $.jsxs)(`li`, {
                  "data-check-id": e,
                  "data-checked": t.includes(e) ? `true` : `false`,
                  children: [
                    (0, $.jsx)(`span`, { className: `vh-box`, "aria-hidden": `true`, children: t.includes(e) ? (0, $.jsx)(`svg`, { viewBox: `0 0 20 20`, children: (0, $.jsx)(`path`, { d: `m4 10 4 4 8-9` }) }) : null }),
                    (0, $.jsxs)(`span`, { children: [r(n, i), t.includes(e) && (0, $.jsx)(`span`, { className: `vh-sr`, children: r(` — તૈયાર`, ` — ready`) })] })
                  ]
                }, e))
              })
            ]
          }),
          (0, $.jsxs)(`aside`, {
            className: `vh-before`,
            children: [
              (0, $.jsxs)(`h3`, { children: [(0, $.jsx)(`b`, { "aria-hidden": `true`, children: `02` }), r(`આવતાં પહેલાં પૂછો`, `Before you leave`)] }),
              (0, $.jsx)(`p`, { children: r(`ઓપીડી સમય, મુલાકાતના કલાકો અને ઉપલબ્ધ સુવિધાઓ હોસ્પિટલ પાસેથી ખાતરી કરો.`, `Confirm OPD hours, visiting timings and your visit details with the hospital.`) }),
              (0, $.jsx)(`p`, { children: r(`તપાસ પહેલાં ઉપવાસ કે દવામાં ફેરફાર માત્ર સારવાર આપનાર ડૉક્ટરની સૂચના મુજબ જ કરો.`, `Only fast or adjust regular medicines if instructed by your treating doctor.`) }),
              (0, $.jsx)(`p`, { className: `vh-referral`, children: r(`રેફરલ પત્ર હોય તો સાથે લાવો.`, `Have a referral letter? Bring it along.`) })
            ]
          })
        ]
      }),
      (0, $.jsxs)(`section`, {
        className: `vh-notes`,
        children: [
          (0, $.jsxs)(`h3`, { children: [(0, $.jsx)(`b`, { "aria-hidden": `true`, children: `03` }), r(`ડૉક્ટર માટે મારા પ્રશ્નો`, `My questions for the doctor`)] }),
          (0, $.jsx)(`p`, { children: r(`લક્ષણો, દવાઓ અથવા આગળની સારવાર વિશે પૂછવાનું અહીં લખો.`, `Note anything you want to discuss about symptoms, medicines or care.`) }),
          (0, $.jsxs)(`div`, { className: `vh-writing-lines`, "aria-hidden": `true`, children: [(0, $.jsx)(`i`, {}), (0, $.jsx)(`i`, {})] })
        ]
      }),
      (0, $.jsxs)(`footer`, {
        className: `vh-footer`,
        children: [
          (0, $.jsxs)(`div`, {
            className: `vh-contact`,
            children: [
              (0, $.jsx)(`p`, { className: `vh-eyebrow`, children: r(`મદદ માટે સંપર્ક કરો · ૨૪×૭`, `WE’RE HERE TO HELP · 24 HOURS / 7 DAYS`) }),
              (0, $.jsx)(`a`, { className: `vh-phone`, href: Bf, children: zf }),
              (0, $.jsxs)(`nav`, {
                className: `vh-links`,
                "aria-label": r(`હોસ્પિટલનો સંપર્ક`, `Hospital contact links`),
                children: [
                  (0, $.jsx)(`a`, { href: Bf, children: r(`કૉલ કરો`, `Call`) }),
                  (0, $.jsx)(`a`, { href: Vf, children: `WhatsApp` }),
                  (0, $.jsx)(`a`, { href: Rf, children: r(`રસ્તો બતાવો`, `Directions`) }),
                  (0, $.jsx)(`a`, { href: Hf, children: r(`અપોઇન્ટમેન્ટ · MediQ`, `Appointment · MediQ`) }),
                  (0, $.jsx)(`a`, { href: WfUrl, children: `premierhospital.co.in` })
                ]
              }),
              (0, $.jsx)(`p`, { className: `vh-address`, children: Uf[e] }),
              (0, $.jsx)(`p`, { className: `vh-booking-note`, children: r(`અપોઇન્ટમેન્ટની ખાતરી MediQ અથવા હોસ્પિટલ પાસેથી કરો.`, `Confirm your appointment with MediQ or the hospital.`) })
            ]
          }),
          (0, $.jsxs)(`a`, {
            className: `vh-qr`,
            href: Rf,
            "aria-label": r(`Google Mapsમાં હોસ્પિટલનું લોકેશન ખોલો`, `Open Premier Hospital location in Google Maps`),
            children: [
              n && (0, $.jsx)(`img`, { src: n, width: `260`, height: `260`, alt: r(`રસ્તા માટે Google Maps QR કોડ`, `Google Maps directions QR code`) }),
              (0, $.jsx)(`strong`, { children: r(`રસ્તા માટે સ્કેન કરો`, `Scan for directions`) }),
              (0, $.jsx)(`span`, { children: `Google Maps` })
            ]
          })
        ]
      }),
      (0, $.jsxs)(`p`, {
        className: `vh-safety`,
        children: [
          (0, $.jsx)(`strong`, { children: r(`ઇમરજન્સીમાં રાહ ન જુઓ.`, `Urgent care comes first.`) }),
          ` `,
          r(`આ સામાન્ય તૈયારી છે, ફરજિયાત યાદી નથી. ઇમરજન્સીમાં તરત +91 99256 01601 પર કૉલ કરો અથવા તાત્કાલિક મદદ મેળવો.`, `General preparation only. In an emergency, call +91 99256 01601 immediately or seek urgent local help.`)
        ]
      })
    ]
  });
}

function Qf(e, t) {
  return `<!doctype html><html lang="${t}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="referrer" content="no-referrer"><title>${t === `gu` ? `પ્રીમિયર હોસ્પિટલ & આઈ.સી.યુ. — મુલાકાતની તૈયારી` : `Premier Hospital & ICU — Visit preparation`}</title><style>
@font-face{font-family:'Manrope Variable';font-style:normal;font-weight:200 800;font-display:swap;src:url('${Ff}') format('woff2')}
@font-face{font-family:'Noto Sans Gujarati Variable';font-style:normal;font-weight:100 900;font-display:swap;src:url('${If}') format('woff2');unicode-range:U+0A80-0AFF,U+200C-200D,U+25CC}
${Lf}
</style></head><body class="handout-document"><div class="handout-toolbar"><button type="button" id="handout-print">${t === `gu` ? `પ્રિન્ટ કરો / PDF સાચવો` : `Print / Save as PDF`}</button><p>${t === `gu` ? `A4 અથવા Letter પસંદ કરો. હેડર અને ફૂટર બંધ રાખો. PDF સાચવીને પરિવાર સાથે શેર કરી શકો છો.` : `Choose A4 or Letter. Turn off headers and footers. Save as PDF to share with your family.`}</p></div>${e.innerHTML}<script>document.getElementById('handout-print').addEventListener('click',async()=>{await document.fonts.ready;window.print()});<\/script></body></html>`;
}

function $f(e, t) {
  if (!e) return;
  let n = new Blob([Qf(e, t)], { type: `text/html;charset=utf-8` }),
      r = URL.createObjectURL(n),
      i = document.createElement(`a`);
  i.href = r, i.download = `Premier-Hospital-Checklist-${t === `gu` ? `Gujarati` : `English`}.html`, document.body.appendChild(i), i.click(), i.remove(), setTimeout(() => URL.revokeObjectURL(r), 1e4);
}

var np = { HeartPulse: _e, Wind: Qe, Heart: ve, Activity: N, ShieldPlus: Je, Stethoscope: Xe, Brain: L, ScanLine: Be, BedDouble: BedDoubleIcon, Building: BuildingIcon, Ambulance: AmbulanceIcon, Pill: PillIcon, Flask: FlaskIcon, Clock: ClockIcon },
    rp = {
      get(e, t) { try { return JSON.parse(localStorage.getItem(e)) ?? t; } catch { return t; } },
      set(e, t) { try { return localStorage.setItem(e, JSON.stringify(t)), !0; } catch { return !1; } }
    },
    ip = e => String(e).replace(/\d/g, e => `૦૧૨૩૪૫૬૭૮૯`[e]);

function ap({ small: e = !1 }) {
  return (0, $.jsxs)(`svg`, {
    className: e ? `cross-logo small` : `cross-logo`,
    viewBox: `0 0 48 48`,
    fill: `none`,
    "aria-hidden": `true`,
    children: [
      (0, $.jsx)(`path`, { d: `M17 5h14v12h12v14H31v12H17V31H5V17h12V5Z`, stroke: `currentColor`, strokeWidth: `3.8`, strokeLinejoin: `round` }),
      (0, $.jsx)(`path`, { d: `M17 31v12h14V31h12`, stroke: `#d92626`, strokeWidth: `3.8`, strokeLinejoin: `round` })
    ]
  });
}

function op({ lang: e }) {
  let t = e === `gu` ? `મુખ્ય પાનું` : `Home`,
      n = e === `gu` ? `પ્રીમિયર હોસ્પિટલ & આઈ.સી.યુ.` : `Premier Hospital & ICU`;
  return (0, $.jsx)(`a`, {
    className: `brand brand-lockup`,
    href: `#`,
    "aria-label": `${n} — Because Every Life Matters. — ${t}`,
    children: (0, $.jsx)(`img`, { src: Pf, width: `940`, height: `310`, alt: `${n} — Because Every Life Matters.`, decoding: `async` })
  });
}

function sp({ lang: e, placement: t, onNavigate: n }) {
  let r = e === `gu`,
      i = (e, t) => r ? e : t,
      a = { call: i(`કૉલ`, `Call`), whatsapp: `WhatsApp`, directions: i(`રસ્તો`, `Directions`), booking: i(`બુક કરો`, `Book`) },
      o = [
        { id: `call`, href: Bf, Icon: Me, label: i(`કૉલ કરો`, `Call hospital`) },
        { id: `whatsapp`, href: Vf, Icon: Ee, label: `WhatsApp` },
        { id: `directions`, href: Rf, Icon: Ae, label: i(`રસ્તો બતાવો`, `Get directions`) },
        { id: `booking`, href: Hf, Icon: z, label: i(`અપોઇન્ટમેન્ટ બુક કરો`, `Book appointment`) }
      ];
  return (0, $.jsx)(`div`, {
    className: `contact-actions contact-actions--${t}`,
    role: `group`,
    "aria-label": i(`સંપર્ક અને અપોઇન્ટમેન્ટ`, `Contact and appointments`),
    "data-contact-placement": t,
    children: o.map(({ id: e, href: r, Icon: o, label: s }) => (0, $.jsxs)(`a`, {
      href: r,
      className: `button contact-action contact-action--${e}`,
      "data-contact-action": e,
      target: e === `call` ? void 0 : `_blank`,
      rel: e === `call` ? void 0 : `noopener noreferrer`,
      "aria-label": e === `call` ? `${s}: ${zf}` : `${s}${e === `booking` ? ` — MediQ` : ``} (${i(`નવી ટૅબમાં ખુલશે`, `opens in a new tab`)})`,
      onClick: n,
      children: [
        (0, $.jsx)(o, { size: 19, "aria-hidden": `true` }),
        (0, $.jsxs)(`span`, {
          children: [
            t === `mobile` ? a[e] : s,
            e === `call` && [`hero`, `location`].includes(t) && (0, $.jsx)(`small`, { children: zf })
          ]
        })
      ]
    }, e))
  });
}

function cp() {
  let [e, t] = (0, D.useState)(() => window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches ?? !1);
  return (0, D.useEffect)(() => {
    let e = window.matchMedia?.(`(prefers-reduced-motion: reduce)`);
    if (!e) return;
    let n = () => t(e.matches);
    return n(), e.addEventListener ? (e.addEventListener(`change`, n), () => e.removeEventListener(`change`, n)) : (e.addListener?.(n), () => e.removeListener?.(n));
  }, []), e;
}

function lp() {
  let [e, t] = (0, D.useState)(() => rp.get(`premier-lang`, `en`) === `gu` ? `gu` : `en`),
      [n, r] = (0, D.useState)(!1),
      [i, a] = (0, D.useState)(null),
      [o, s] = (0, D.useState)(null),
      [c, l] = (0, D.useState)(``),
      [u, d] = (0, D.useState)(`all`),
      [f, p] = (0, D.useState)(() => {
        let e = rp.get(`premier-checklist`, []);
        return Array.isArray(e) ? e.filter(e => Jf.some(t => t[0] === e)) : [];
      }),
      m = cp(),
      [h, g] = (0, D.useState)(``),
      [_, v] = (0, D.useState)(``),
      [y, b] = (0, D.useState)(null),
      [x, S] = (0, D.useState)(!1),
      C = (0, D.useRef)(),
      w = (0, D.useRef)(),
      T = (0, D.useRef)(),
      E = (0, D.useRef)(),
      O = (0, D.useRef)(),
      k = (0, D.useRef)(),
      A = (0, D.useRef)(!1),
      j = e === `gu`,
      M = (e, t) => j ? e : t,
      N = e => e[+!j],
      P = e => j ? ip(e) : String(e);

  (0, D.useEffect)(() => {
    document.documentElement.lang = e,
    rp.set(`premier-lang`, e),
    document.title = M(`પ્રીમિયર હોસ્પિટલ & આઈ.સી.યુ. — રાજકોટ`, `Premier Hospital & ICU — Rajkot | Because Every Life Matters.`);
  }, [e]);

  (0, D.useEffect)(() => { document.documentElement.classList.toggle(`motion-paused`, m); }, [m]);

  (0, D.useEffect)(() => {
    At.toDataURL(Rf, { width: 260, margin: 2, color: { dark: `#0b2e59`, light: `#ffffff` }, errorCorrectionLevel: `M` }).then(v).catch(() => {});
  }, []);

  (0, D.useEffect)(() => {
    if (!i) return;
    let e = document.activeElement, t = document.body.style.overflow;
    document.body.style.overflow = `hidden`;
    let n = setTimeout(() => w.current?.querySelector(`button, a, input`)?.focus(), 30),
        r = e => {
          if (e.key === `Escape` && a(null), e.key === `Tab`) {
            let t = [...w.current.querySelectorAll(`button:not([disabled]), a[href], input, [tabindex="0"]`)],
                n = t[0],
                r = t[t.length - 1];
            e.shiftKey && document.activeElement === n ? (e.preventDefault(), r?.focus()) : !e.shiftKey && document.activeElement === r && (e.preventDefault(), n?.focus());
          }
        };
    return document.addEventListener(`keydown`, r), () => { clearTimeout(n), document.body.style.overflow = t, document.removeEventListener(`keydown`, r), e?.focus?.(); };
  }, [i]);

  (0, D.useLayoutEffect)(() => { n && A.current && k.current?.querySelector(`a[href]`)?.focus({ preventScroll: !0 }), A.current = !1; }, [n]);

  (0, D.useEffect)(() => {
    if (!n) return;
    let e = O.current,
        t = (t = !1) => { r(!1), t && e?.focus({ preventScroll: !0 }); },
        i = e => { e.key === `Escape` && (e.preventDefault(), t(!0)); },
        a = e => { E.current?.contains(e.target) || t(!!k.current?.contains(document.activeElement)); },
        o = e => { E.current?.contains(e.target) || t(); },
        s = () => { e && window.getComputedStyle(e).display === `none` && t(); };
    return document.addEventListener(`keydown`, i), document.addEventListener(`click`, a), document.addEventListener(`focusin`, o), window.addEventListener(`resize`, s), () => { document.removeEventListener(`keydown`, i), document.removeEventListener(`click`, a), document.removeEventListener(`focusin`, o), window.removeEventListener(`resize`, s); };
  }, [n]);

  (0, D.useEffect)(() => () => clearTimeout(C.current), []);

  let F = e => { g(e), clearTimeout(C.current), C.current = setTimeout(() => g(``), 4200); },
      te = e => {
        r(!1);
        let t = e?.currentTarget?.getAttribute(`href`);
        if (t?.startsWith(`#`) && t.length > 1) {
          let e = document.getElementById(t.slice(1));
          e && (e.setAttribute(`tabindex`, `-1`), e.focus({ preventScroll: !0 }));
        } else k.current?.contains(e?.currentTarget) && O.current?.focus({ preventScroll: !0 });
      },
      re = e => { s(e), a(`service`); },
      L = () => { S(!1), a(`share`); },
      R = e => {
        let t = f.includes(e) ? f.filter(t => t !== e) : [...f, e];
        p(t), rp.set(`premier-checklist`, t) || F(M(`તમારી યાદી સાચવી શકાઈ નથી. આ પાનું બંધ કરતાં પહેલાં તેને પ્રિન્ટ કરો.`, `Your checklist could not be saved. Print it before closing this page.`));
      },
      ie = async () => {
        try { await navigator.clipboard.writeText(Rf), F(M(`લોકેશન લિંક કોપી થઈ.`, `Location link copied.`)); } catch { S(!0); }
      },
      oe = async () => {
        if (!navigator.share) { await ie(); return; }
        try {
          await navigator.share({
            title: M(`પ્રીમિયર હોસ્પિટલ & આઈ.સી.યુ.`, `Premier Hospital & ICU`),
            text: M(`પ્રીમિયર હોસ્પિટલ & આઈ.સી.યુ., RK પ્રાઇમ પ્લસ, ૧૫૦ ફૂટ રિંગ રોડ, રાજકોટ.`, `Premier Hospital & ICU — RK Prime Plus, 150 Feet Ring Road, Rajkot.`),
            url: Rf
          });
        } catch (e) { e.name !== `AbortError` && await ie(); }
      },
      ce = async () => {
        try {
          await document.fonts.ready;
          let t = document.createElement(`canvas`);
          t.width = 1080, t.height = 1350;
          let n = t.getContext(`2d`);
          n.fillStyle = `#f7f9fc`, n.fillRect(0, 0, 1080, 1350),
          n.fillStyle = `#0b2e59`, n.fillRect(0, 0, 1080, 290),
          n.fillStyle = `#d92626`, n.fillRect(0, 290, 1080, 10),
          n.fillStyle = `#ffffff`, n.font = `700 64px "Manrope Variable", "Noto Sans Gujarati Variable", sans-serif`, n.fillText(M(`પ્રીમિયર`, `PREMIER`), 78, 125),
          n.fillStyle = `#9fc4f5`, n.font = `600 28px "Manrope Variable", "Noto Sans Gujarati Variable", sans-serif`, n.fillText(M(`હોસ્પિટલ & આઈ.સી.યુ. · રાજકોટ · ૨૪×૭`, `HOSPITAL & ICU · RAJKOT · 24×7`), 78, 185),
          n.fillStyle = `#ffffff`, n.font = `500 22px "Manrope Variable", "Noto Sans Gujarati Variable", sans-serif`, n.fillText(M(`કારણ કે દરેક જીવન મહત્વપૂર્ણ છે.`, `Because Every Life Matters.`), 78, 238),
          n.fillStyle = `#0b2e59`, n.font = `700 38px "Manrope Variable", "Noto Sans Gujarati Variable", sans-serif`, n.fillText(M(`હોસ્પિટલનો રસ્તો અને સંપર્ક`, `Directions & Contact`), 78, 385),
          n.font = `500 26px "Manrope Variable", "Noto Sans Gujarati Variable", sans-serif`, n.fillText(Uf[e], 78, 445, 924),
          n.fillStyle = `#d92626`, n.font = `700 28px "Manrope Variable", sans-serif`, n.fillText(`24×7 Helpline: ${zf}`, 78, 505);
          let r = new Image;
          r.src = _, await r.decode(), n.drawImage(r, 305, 565, 470, 470),
          n.fillStyle = `#0b2e59`, n.textAlign = `center`, n.font = `700 30px "Manrope Variable", "Noto Sans Gujarati Variable", sans-serif`, n.fillText(M(`Google Maps માટે સ્કેન કરો`, `Scan to open Google Maps`), 540, 1095),
          n.fillStyle = `#4b5e77`, n.font = `500 24px "Manrope Variable", sans-serif`, n.fillText(`www.premierhospital.co.in`, 540, 1152),
          n.fillStyle = `#4b5e77`, n.font = `400 23px "Manrope Variable", "Noto Sans Gujarati Variable", sans-serif`, n.fillText(M(`સાથે આવનાર પરિવારને પણ લોકેશન મોકલો`, `Share the location with family travelling with you`), 540, 1255);
          let i = document.createElement(`a`);
          i.download = `premier-hospital-location-${e}.png`, i.href = t.toDataURL(`image/png`), i.click(), F(M(`લોકેશન કાર્ડ ડાઉનલોડ માટે તૈયાર છે.`, `Location card prepared for download.`));
        } catch {
          F(M(`કાર્ડ બની શક્યું નહીં. લોકેશન લિંક કોપી કરો.`, `Could not create the card. Copy the location link instead.`));
        }
      },
      ue = Kf.filter(e => (u === `all` || (u === `support` ? [`indoor-wards`, `diagnostics`].includes(e.id) : ![`indoor-wards`, `diagnostics`].includes(e.id))) && `${e.keywords} ${e.title.join(` `)} ${e.items.flat().join(` `)}`.toLocaleLowerCase().includes(c.toLocaleLowerCase().trim())),
      fe = o ? N(o.title) : ``,
      me = i === `service` ? fe : i === `share` ? M(`પરિવાર સુધી રસ્તો પહોંચાડો`, `Send the way to your family`) : M(`તમારી ગોપનીયતા`, `Your privacy`);

  return (0, $.jsxs)($.Fragment, {
    children: [
      (0, $.jsx)(`a`, { href: `#main`, className: `skip-link`, children: M(`મુખ્ય માહિતી પર જાઓ`, `Skip to main content`) }),
      (0, $.jsxs)(`header`, {
        className: `site-header`,
        ref: E,
        children: [
          (0, $.jsx)(op, { lang: e }),
          (0, $.jsxs)(`nav`, {
            id: `primary-navigation`,
            ref: k,
            className: n ? `main-nav open` : `main-nav`,
            "aria-label": M(`મુખ્ય નેવિગેશન`, `Main navigation`),
            children: [
              (0, $.jsx)(sp, { lang: e, placement: `menu`, onNavigate: te }),
              (0, $.jsx)(`a`, { href: `#care`, onClick: te, children: M(`સારવાર અને સુવિધા`, `Services`) }),
              (0, $.jsx)(`a`, { href: `#doctors`, onClick: te, children: M(`ડૉક્ટરો`, `Doctors`) }),
              (0, $.jsx)(`a`, { href: `#hospital`, onClick: te, children: M(`હોસ્પિટલ`, `About & ICU`) }),
              (0, $.jsx)(`a`, { href: `#location`, onClick: te, children: M(`સંપર્ક`, `Location`) }),
              (0, $.jsx)(`a`, { href: `#answers`, onClick: te, children: M(`તમારા પ્રશ્નો`, `FAQs`) })
            ]
          }),
          (0, $.jsxs)(`div`, {
            className: `header-actions`,
            children: [
              (0, $.jsxs)(`button`, {
                className: `language-switch`,
                onClick: () => { t(j ? `en` : `gu`), r(!1); },
                "aria-label": M(`Switch to English`, `ગુજરાતીમાં વાંચો`),
                children: [(0, $.jsx)(xe, { size: 16 }), (0, $.jsx)(`span`, { children: M(`EN`, `ગુજ`) })]
              }),
              (0, $.jsxs)(`a`, {
                className: `button small dark header-call`,
                href: Bf,
                "aria-label": `${M(`હોસ્પિટલને કૉલ કરો`, `Call hospital`)}: ${zf}`,
                children: [(0, $.jsx)(Me, { size: 17, "aria-hidden": `true` }), (0, $.jsx)(`span`, { children: M(`૨૪×૭ કૉલ કરો`, `24×7 Call`) })]
              }),
              (0, $.jsx)(`button`, {
                type: `button`,
                ref: O,
                className: `menu-button icon-button`,
                "aria-controls": `primary-navigation`,
                "aria-expanded": n,
                "aria-label": n ? M(`મેનુ બંધ કરો`, `Close menu`) : M(`મેનુ ખોલો`, `Open menu`),
                onClick: e => { A.current = !n && e.detail === 0, e.detail > 0 && e.currentTarget.focus({ preventScroll: !0 }), r(e => !e); },
                onKeyDown: e => { e.key === `ArrowDown` && (e.preventDefault(), n ? k.current?.querySelector(`a[href]`)?.focus({ preventScroll: !0 }) : (A.current = !0, r(!0))); },
                children: n ? (0, $.jsx)(et, { "aria-hidden": `true` }) : (0, $.jsx)(we, { "aria-hidden": `true` })
              })
            ]
          })
        ]
      }),
      (0, $.jsxs)(`main`, {
        id: `main`,
        children: [
          /* HERO */
          (0, $.jsxs)(`section`, {
            className: `hero`,
            children: [
              (0, $.jsxs)(`div`, {
                className: `hero-copy`,
                children: [
                  (0, $.jsxs)(`div`, {
                    className: `eyebrow`,
                    children: [
                      (0, $.jsx)(`span`, { className: `tiny-cross`, children: `+` }),
                      M(`પ્રીમિયર હોસ્પિટલ & આઈ.સી.યુ.`, `PREMIER HOSPITAL & ICU`),
                      (0, $.jsx)(`span`, { className: `eyebrow-divider` }),
                      M(`રાજકોટ · ૨૪×૭`, `RAJKOT · 24×7`)
                    ]
                  }),
                  (0, $.jsxs)(`h1`, {
                    children: [
                      M(`કારણ કે દરેક જીવન`, `Because Every Life`),
                      (0, $.jsx)(`br`, {}),
                      (0, $.jsx)(`span`, { className: `hero-italic`, children: M(`મહત્વપૂર્ણ છે`, `Matters`) }),
                      (0, $.jsx)(`span`, { className: `hero-accent-dot`, children: `.` })
                    ]
                  }),
                  (0, $.jsx)(`p`, {
                    className: `hero-intro`,
                    children: M(
                      `રાજકોટમાં ૨૪×૭ અદ્યતન આઈ.સી.યુ., ઇમરજન્સી સંભાળ, બેડસાઇડ હિમોડાયાલિસિસ, ઓપીડી કન્સલ્ટેશન અને ઇન્ડોર સારવાર — ગંભીર પરિસ્થિતિમાં ઝડપી અને વિશ્વસનીય તબીબી સહાય.`,
                      `Dedicated to critical care, intensive care management and 24×7 emergency medical services in Rajkot — with advanced ventilators, continuous monitoring, bedside hemodialysis and attached superspecialities.`
                    )
                  }),
                  (0, $.jsx)(sp, { lang: e, placement: `hero` }),
                  (0, $.jsx)(`p`, { className: `booking-note`, children: Wf[e] }),
                  (0, $.jsxs)(`div`, {
                    className: `hero-secondary-links`,
                    children: [
                      (0, $.jsxs)(`a`, { className: `text-link`, href: `#care`, children: [M(`આઈ.સી.યુ. અને સેવાઓ જુઓ`, `Explore ICU & services`), (0, $.jsx)(ne, { size: 17 })] }),
                      (0, $.jsxs)(`a`, { className: `text-link`, href: `#prepare`, children: [M(`મુલાકાતની તૈયારી`, `Prepare for your visit`), (0, $.jsx)(I, { size: 17 })] })
                    ]
                  }),
                  (0, $.jsxs)(`div`, {
                    className: `hero-bottom`,
                    children: [
                      (0, $.jsx)(`span`, { className: `hero-line` }),
                      (0, $.jsxs)(`p`, {
                        children: [
                          M(`૨૪ કલાક / ૭ દિવસ ખુલ્લું`, `Open 24 Hours / 7 Days · Critical & Emergency Care`),
                          (0, $.jsx)(`br`, {}),
                          (0, $.jsx)(`small`, { children: M(`આર.કે. પ્રાઈમ પ્લસ, ૧લો અને ૭મો માળ, ૧૫૦ ફૂટ રિંગ રોડ, રાજકોટ`, `RK Prime Plus, 1st & 7th Floor, Near Balaji Hall, 150 Ft Ring Rd, Rajkot`) })
                        ]
                      })
                    ]
                  })
                ]
              }),
              (0, $.jsxs)(`div`, {
                className: `hero-visual`,
                children: [
                  (0, $.jsx)(`div`, { className: `scene-grid` }),
                  (0, $.jsx)(`div`, { className: `scene-coordinate top`, children: `PREMIER / CRITICAL CARE & ICU` }),
                  (0, $.jsx)(Af, { paused: m }),
                  (0, $.jsxs)(`div`, {
                    className: `floating-label label-icu`,
                    children: [
                      (0, $.jsx)(`span`, { className: `float-icon`, children: (0, $.jsx)(_e, { size: 21 }) }),
                      (0, $.jsxs)(`span`, {
                        children: [
                          (0, $.jsx)(`small`, { children: M(`૨૪×૭ આઈ.સી.યુ. ઉપલબ્ધ`, `24×7 ICU AVAILABILITY`) }),
                          (0, $.jsx)(`strong`, { children: M(`એડવાન્સ વેન્ટિલેટર & મોનિટરિંગ`, `Ventilators & Central Monitoring`) })
                        ]
                      })
                    ]
                  }),
                  (0, $.jsxs)(`div`, {
                    className: `floating-label label-lungs`,
                    children: [
                      (0, $.jsx)(`span`, { className: `float-icon coral`, children: (0, $.jsx)(Je, { size: 21 }) }),
                      (0, $.jsxs)(`span`, {
                        children: [
                          (0, $.jsx)(`small`, { children: M(`સઘન અને ઇમરજન્સી સંભાળ`, `CRITICAL & RENAL SUPPORT`) }),
                          (0, $.jsx)(`strong`, { children: M(`ઇમરજન્સી & બેડસાઇડ ડાયાલિસિસ`, `Emergency & Bedside Hemodialysis`) })
                        ]
                      })
                    ]
                  })
                ]
              }),
              (0, $.jsx)(`a`, { className: `scroll-indicator`, href: `#pathways`, "aria-label": M(`નીચે જુઓ`, `Explore below`), children: (0, $.jsx)(ee, { size: 18 }) })
            ]
          }),

          /* QUICK PATHWAYS */
          (0, $.jsxs)(`section`, {
            className: `pathways`,
            id: `pathways`,
            "aria-label": M(`ઝડપી મદદ`, `Quick help`),
            children: [
              (0, $.jsxs)(`a`, {
                href: `#care`,
                className: `pathway`,
                children: [
                  (0, $.jsx)(`span`, { className: `path-number`, children: `01` }),
                  (0, $.jsx)(_e, {}),
                  (0, $.jsxs)(`div`, { children: [(0, $.jsx)(`small`, { children: M(`૨૪×૭ ક્રિટિકલ અને ઇમરજન્સી કેર`, `24×7 CRITICAL & EMERGENCY`) }), (0, $.jsx)(`h2`, { children: M(`સેવાઓ અને સુવિધાઓ જુઓ`, `Explore ICU & medical services`) })] }),
                  (0, $.jsx)(ne, { className: `path-arrow` })
                ]
              }),
              (0, $.jsxs)(`a`, {
                href: Rf,
                target: `_blank`,
                rel: `noopener noreferrer`,
                className: `pathway`,
                children: [
                  (0, $.jsx)(`span`, { className: `path-number`, children: `02` }),
                  (0, $.jsx)(Ae, {}),
                  (0, $.jsxs)(`div`, { children: [(0, $.jsx)(`small`, { children: M(`આર.કે. પ્રાઈમ પ્લસ · મવડી`, `RK PRIME PLUS · 150 FT RING RD`) }), (0, $.jsx)(`h2`, { children: M(`હોસ્પિટલનો રસ્તો મેળવો`, `Get hospital directions`) })] }),
                  (0, $.jsx)(ne, { className: `path-arrow` })
                ]
              }),
              (0, $.jsxs)(`a`, {
                href: Hf,
                target: `_blank`,
                rel: `noopener noreferrer`,
                className: `pathway`,
                children: [
                  (0, $.jsx)(`span`, { className: `path-number`, children: `03` }),
                  (0, $.jsx)(z, { "aria-hidden": `true` }),
                  (0, $.jsxs)(`div`, { children: [(0, $.jsx)(`small`, { children: M(`MediQ પર અપોઇન્ટમેન્ટ`, `APPOINTMENTS ON MEDIQ`) }), (0, $.jsx)(`h2`, { children: M(`કન્સલ્ટેશન બુક કરો`, `Book consultation`) })] }),
                  (0, $.jsx)(ne, { className: `path-arrow`, "aria-label": M(`નવી ટૅબમાં ખુલશે`, `opens in a new tab`) })
                ]
              })
            ]
          }),

          /* MEDICAL SERVICES & FACILITIES (3x2 grid tailored for Premier) */
          (0, $.jsxs)(`section`, {
            className: `care-section section-pad`,
            id: `care`,
            children: [
              (0, $.jsxs)(`div`, {
                className: `section-header`,
                children: [
                  (0, $.jsxs)(`div`, {
                    children: [
                      (0, $.jsxs)(`div`, { className: `eyebrow`, children: [(0, $.jsx)(`span`, { className: `tiny-cross`, children: `+` }), M(`મેડિકલ સેવાઓ અને સુવિધાઓ`, `MEDICAL SERVICES & FACILITIES`)] }),
                      (0, $.jsxs)(`h2`, { children: [M(`સઘન સંભાળ માટે`, `Critical care &`), (0, $.jsx)(`br`, {}), (0, $.jsx)(`span`, { className: `muted-heading`, children: M(`સંપૂર્ણ તબીબી સુવિધાઓ.`, `specialized hospital support.`) })] })
                    ]
                  }),
                  (0, $.jsx)(`div`, {
                    className: `section-aside`,
                    children: (0, $.jsx)(`p`, { children: M(`એડવાન્સ આઈ.સી.યુ., ૨૪×૭ ઇમરજન્સી, બેડસાઇડ હિમોડાયાલિસિસ, ઓપીડી, સુપરસ્પેશિયાલિટી અને ડાયગ્નોસ્ટિક સુવિધાઓ વિશે જાણો.`, `From 24×7 ICU ventilators and bedside hemodialysis to OPD consultations, private wards and diagnostics — explore our care pillars.`) })
                  })
                ]
              }),
              (0, $.jsxs)(`div`, {
                className: `care-toolbar`,
                children: [
                  (0, $.jsx)(`div`, {
                    className: `filter-pills`,
                    role: `group`,
                    "aria-label": M(`સેવાઓ ગાળો`, `Filter services`),
                    children: [[`all`, `બધી સેવાઓ`, `All services`], [`medical`, `આઈ.સી.યુ. અને સારવાર`, `Critical & medical care`], [`support`, `રૂમ અને સહાયક સુવિધા`, `Rooms & support`]].map(([e, t, n]) => (0, $.jsx)(`button`, {
                      onClick: () => d(e),
                      className: u === e ? `active` : ``,
                      "aria-pressed": u === e,
                      children: M(t, n)
                    }, e))
                  }),
                  (0, $.jsxs)(`label`, {
                    className: `search-box`,
                    children: [
                      (0, $.jsx)(He, { size: 17 }),
                      (0, $.jsx)(`input`, { value: c, onChange: e => l(e.target.value), "aria-label": M(`સેવા શોધો`, `Search services`), placeholder: M(`આઈ.સી.યુ., વેન્ટિલેટર, ડાયાલિસિસ શોધો...`, `Search ICU, ventilator, dialysis, lab...`) }),
                      c && (0, $.jsx)(`button`, { onClick: () => l(``), "aria-label": M(`શોધ સાફ કરો`, `Clear search`), children: (0, $.jsx)(et, { size: 14 }) })
                    ]
                  })
                ]
              }),
              (0, $.jsxs)(`p`, { className: `sr-only`, "aria-live": `polite`, children: [P(ue.length), ` `, M(`સેવાઓ મળી`, `services found`)] }),
              (0, $.jsx)(`div`, {
                className: `services-grid`,
                children: ue.map(e => {
                  let t = np[e.icon];
                  return (0, $.jsxs)(`button`, {
                    className: `service-card ${e.accent}`,
                    onClick: () => re(e),
                    children: [
                      (0, $.jsxs)(`div`, { className: `service-top`, children: [(0, $.jsx)(`span`, { className: `service-icon`, children: (0, $.jsx)(t, { size: 26, strokeWidth: 1.5 }) }), (0, $.jsx)(`span`, { className: `service-number`, children: e.n })] }),
                      (0, $.jsx)(`span`, { className: `service-tag`, children: N(e.tag) }),
                      (0, $.jsx)(`h3`, { children: N(e.title) }),
                      (0, $.jsx)(`p`, { children: N(e.description) }),
                      (0, $.jsxs)(`div`, { className: `card-bottom`, children: [(0, $.jsx)(`span`, { children: M(`વિગતો જુઓ`, `View details`) }), (0, $.jsx)(`span`, { className: `circle-arrow`, children: (0, $.jsx)(ne, { size: 18 }) })] })
                    ]
                  }, e.id);
                })
              }),
              !ue.length && (0, $.jsxs)(`div`, {
                className: `empty-results`,
                children: [
                  (0, $.jsx)(He, { size: 28 }),
                  (0, $.jsx)(`h3`, { children: M(`આ શબ્દ માટે સેવા મળી નથી.`, `No service matched that search.`) }),
                  (0, $.jsx)(`p`, { children: M(`બીજો શબ્દ અજમાવો અથવા +91 99256 01601 પર સીધો સંપર્ક કરો.`, `Try another keyword or call +91 99256 01601 directly.`) }),
                  (0, $.jsx)(`button`, { className: `button outline`, onClick: () => { l(``), d(`all`); }, children: M(`બધી સેવાઓ જુઓ`, `Show all services`) })
                ]
              }),
              (0, $.jsxs)(`div`, { className: `visit-note`, children: [(0, $.jsx)(be, { size: 16 }), (0, $.jsx)(`p`, { children: Gf[e] })] })
            ]
          }),

          /* DOCTORS SECTION (2 Lead Critical Care Specialists side-by-side) */
          (0, $.jsxs)(`section`, {
            className: `doctors-section section-pad`,
            id: `doctors`,
            "aria-labelledby": `doctors-heading`,
            children: [
              (0, $.jsxs)(`div`, {
                className: `section-header`,
                children: [
                  (0, $.jsxs)(`div`, {
                    children: [
                      (0, $.jsxs)(`div`, { className: `eyebrow`, children: [(0, $.jsx)(`span`, { className: `tiny-cross`, "aria-hidden": `true`, children: `+` }), M(`અમારા નિષ્ણાત ડૉક્ટરો`, `MEET OUR SPECIALISTS`)] }),
                      (0, $.jsxs)(`h2`, { id: `doctors-heading`, children: [M(`અનુભવી ક્રિટિકલ કેર`, `Dedicated critical care`), (0, $.jsx)(`br`, {}), (0, $.jsx)(`span`, { className: `muted-heading`, children: M(`નિષ્ણાતોનું માર્ગદર્શન.`, `specialists leading your recovery.`) })] })
                    ]
                  }),
                  (0, $.jsx)(`div`, {
                    className: `section-aside`,
                    children: (0, $.jsx)(`p`, { children: M(`અમારા ક્રિટિકલ કેર નિષ્ણાત ડૉક્ટરો અને તેમની લાયકાત વિશે જાણો. મુલાકાત કે કન્સલ્ટેશન માટે હોસ્પિટલનો સંપર્ક કરો.`, `Meet the critical care specialists guiding ICU management, emergency stabilization and inpatient recovery at Premier Hospital & ICU.`) })
                  })
                ]
              }),
              (0, $.jsx)(`div`, {
                className: `doctor-grid`,
                children: qf.map(e => (0, $.jsxs)(`article`, {
                  className: `doctor-card`,
                  "data-doctor-id": e.id,
                  "aria-labelledby": `doctor-${e.id}`,
                  children: [
                    (0, $.jsx)(`div`, {
                      className: `doctor-portrait`,
                      children: (0, $.jsx)(`img`, { src: e.src, alt: e.name, lang: `en`, width: `700`, height: `700`, loading: `lazy`, decoding: `async` })
                    }),
                    (0, $.jsxs)(`div`, {
                      className: `doctor-info`,
                      children: [
                        (0, $.jsxs)(`div`, {
                          className: `doctor-meta-row`,
                          children: [
                            (0, $.jsx)(`span`, { className: `doctor-focus`, children: N(e.focus) }),
                            (0, $.jsx)(`span`, { className: `doctor-exp`, children: N(e.experience) })
                          ]
                        }),
                        (0, $.jsx)(`h3`, { id: `doctor-${e.id}`, lang: `en`, children: e.name }),
                        (0, $.jsx)(`p`, { className: `doctor-qualifications`, lang: `en`, children: e.qualifications }),
                        (0, $.jsx)(`p`, { className: `doctor-specialty`, children: N(e.specialty) }),
                        (0, $.jsx)(`p`, { className: `doctor-bio`, children: N(e.bio) })
                      ]
                    })
                  ]
                }, e.id))
              }),
              (0, $.jsxs)(`div`, {
                className: `doctor-help`,
                children: [
                  (0, $.jsxs)(`div`, {
                    className: `doctor-help-copy`,
                    children: [
                      (0, $.jsx)(`h3`, { children: M(`ડૉક્ટર કન્સલ્ટેશન કે આઈ.સી.યુ. માહિતી જોઈએ છે?`, `Plan a consultation or enquire about ICU care.`) }),
                      (0, $.jsx)(`p`, { children: M(`ઓપીડી સમય, સુપરસ્પેશિયાલિટી ઉપલબ્ધતા અને તાત્કાલિક દાખલ પ્રક્રિયા વિશે જાણવા કૉલ કરો અથવા WhatsApp પર પૂછો.`, `Call +91 99256 01601 or WhatsApp the hospital to confirm OPD consultation times, superspeciality availability, or ICU admission guidance.`) }),
                      (0, $.jsx)(`p`, { className: `contact-safety`, children: M(`ઇમરજન્સીમાં તરત જ +91 99256 01601 પર કૉલ કરો અથવા સ્થાનિક સહાય મેળવો. WhatsAppના જવાબ કે અપોઇન્ટમેન્ટની રાહ ન જુઓ.`, `In a medical emergency, call +91 99256 01601 immediately or seek local emergency care. Do not wait for WhatsApp or online booking.`) })
                    ]
                  }),
                  (0, $.jsxs)(`div`, { className: `doctor-help-actions`, children: [(0, $.jsx)(sp, { lang: e, placement: `doctors` }), (0, $.jsx)(`p`, { className: `booking-note`, children: Wf[e] })] })
                ]
              })
            ]
          }),

          /* ABOUT PREMIER HOSPITAL & INFRASTRUCTURE AMENITIES */
          (0, $.jsxs)(`section`, {
            className: `hospital-section section-pad`,
            id: `hospital`,
            children: [
              (0, $.jsxs)(`figure`, {
                className: `hospital-exterior`,
                "aria-labelledby": `exterior-caption`,
                children: [
                  (0, $.jsx)(`div`, {
                    className: `hospital-exterior-image`,
                    children: (0, $.jsx)(`img`, {
                      src: `./assets/premier/building.webp`,
                      alt: M(`રાજકોટમાં આર.કે. પ્રાઈમ પ્લસ ખાતે પ્રીમિયર હોસ્પિટલ & આઈ.સી.યુ.નું બિલ્ડિંગ`, `RK Prime Plus building exterior with Premier Hospital & ICU signage in Rajkot`),
                      width: `900`,
                      height: `1157`,
                      loading: `lazy`,
                      decoding: `async`
                    })
                  }),
                  (0, $.jsxs)(`figcaption`, {
                    id: `exterior-caption`,
                    className: `hospital-exterior-caption`,
                    children: [
                      (0, $.jsx)(`span`, { className: `exterior-kicker`, children: M(`પ્રીમિયર હોસ્પિટલ & આઈ.સી.યુ. · રાજકોટ`, `PREMIER HOSPITAL & ICU · RAJKOT`) }),
                      (0, $.jsx)(`h3`, { children: M(`આર.કે. પ્રાઈમ પ્લસ — ૧લો અને ૭મો માળ`, `RK Prime Plus — 1st & 7th Floor`) }),
                      (0, $.jsx)(`p`, { children: Uf[e] }),
                      (0, $.jsxs)(`div`, {
                        className: `exterior-actions`,
                        children: [
                          (0, $.jsxs)(`a`, { className: `button exterior-call`, href: Bf, "aria-label": M(`હોસ્પિટલને કૉલ કરો: ${zf}`, `Call hospital: ${zf}`), children: [(0, $.jsx)(Me, { size: 18, "aria-hidden": `true` }), (0, $.jsx)(`span`, { children: M(`કૉલ કરો`, `Call hospital`) })] }),
                          (0, $.jsxs)(`a`, { className: `button exterior-directions`, href: Rf, target: `_blank`, rel: `noopener noreferrer`, "aria-label": M(`રસ્તો બતાવો (નવી ટૅબમાં ખુલશે)`, `Get directions (opens in a new tab)`), children: [(0, $.jsx)(Ae, { size: 18, "aria-hidden": `true` }), (0, $.jsx)(`span`, { children: M(`રસ્તો બતાવો`, `Get directions`) })] })
                        ]
                      })
                    ]
                  })
                ]
              }),
              (0, $.jsxs)(`div`, {
                className: `hospital-copy`,
                children: [
                  (0, $.jsxs)(`div`, { className: `eyebrow light`, children: [(0, $.jsx)(`span`, { className: `tiny-cross`, children: `+` }), M(`હોસ્પિટલ વિશે`, `ABOUT PREMIER HOSPITAL & ICU`)] }),
                  (0, $.jsxs)(`h2`, { children: [M(`ક્રિટિકલ કેર માટે`, `Focused on critical care.`), (0, $.jsx)(`br`, {}), (0, $.jsx)(`span`, { children: M(`૨૪×૭ સજ્જ હોસ્પિટલ.`, `Ready round the clock.`) })] }),
                  (0, $.jsx)(`p`, {
                    children: M(
                      `પ્રીમિયર હોસ્પિટલ & આઈ.સી.યુ., રાજકોટ એ ક્રિટિકલ કેર, સઘન આઈ.સી.યુ. વ્યવસ્થાપન અને ઇમરજન્સી તબીબી સેવાઓ પર કેન્દ્રિત આરોગ્ય સંસ્થા છે — જ્યાં અદ્યતન સાધનો, સતત મોનિટરિંગ, બેડસાઇડ હિમોડાયાલિસિસ, ઓપીડી અને ઇન્ડોર સેવાઓ સાથે બહુવિધ સુપરસ્પેશિયાલિટી ઉપલબ્ધ છે.`,
                      `Premier Hospital & ICU in Rajkot, Gujarat is a dedicated healthcare facility focused on critical care, intensive care management and emergency medical services — combining advanced equipment, continuous monitoring, bedside hemodialysis, OPD & indoor services, and multiple attached superspecialities.`
                    )
                  }),
                  (0, $.jsxs)(`div`, {
                    className: `facility-list`,
                    children: [
                      (0, $.jsxs)(`div`, { children: [(0, $.jsx)(_e, {}), (0, $.jsxs)(`span`, { children: [(0, $.jsx)(`strong`, { children: M(`૨૪×૭ એડવાન્સ આઈ.સી.યુ. & વેન્ટિલેટર`, `24×7 Advanced ICU & Ventilators`) }), (0, $.jsx)(`small`, { children: M(`સેન્ટ્રલ અને મોબાઇલ મોનિટરિંગ સિસ્ટમ સાથે સતત દેખરેખ`, `Continuous patient monitoring with central & mobile monitoring systems`) })] })] }),
                      (0, $.jsxs)(`div`, { children: [(0, $.jsx)(N, {}), (0, $.jsxs)(`span`, { children: [(0, $.jsx)(`strong`, { children: M(`ઇમરજન્સી કેર & બેડસાઇડ હિમોડાયાલિસિસ`, `Emergency Care & Bedside Hemodialysis`) }), (0, $.jsx)(`small`, { children: M(`ગંભીર દર્દીઓ માટે તાત્કાલિક સારવાર અને આઈ.સી.યુ. બેડસાઇડ ડાયાલિસિસ`, `Immediate emergency care, critical stabilization & bedside renal support`) })] })] }),
                      (0, $.jsxs)(`div`, { children: [(0, $.jsx)(Xe, {}), (0, $.jsxs)(`span`, { children: [(0, $.jsx)(`strong`, { children: M(`ઓપીડી, ઇન્ડોર વોર્ડ & સુપરસ્પેશિયાલિટી`, `OPD, Indoor Care & Superspecialities`) }), (0, $.jsx)(`small`, { children: M(`વિશિષ્ટ સારવાર માટે જોડાયેલી બહુવિધ સુપરસ્પેશિયાલિટી સેવાઓ`, `Outpatient consultations, indoor admissions & attached superspeciality care`) })] })] })
                    ]
                  }),
                  (0, $.jsxs)(`div`, {
                    className: `availability-highlight`,
                    children: [
                      (0, $.jsx)(`strong`, { children: `24/7` }),
                      (0, $.jsxs)(`div`, { children: [(0, $.jsx)(`span`, { children: M(`૨૪ કલાક / ૭ દિવસ કાર્યરત · આઈ.સી.યુ. · ઇમરજન્સી`, `OPEN 24 HOURS / 7 DAYS · ICU · EMERGENCY`) }), (0, $.jsx)(`small`, { children: M(`કોઈપણ સમયે કૉલ કરો: +91 99256 01601`, `Call anytime at +91 99256 01601 for immediate assistance.`) })] })
                    ]
                  }),
                  (0, $.jsxs)(`div`, {
                    className: `amenities-block`,
                    children: [
                      (0, $.jsx)(`span`, { className: `amenities-label`, children: M(`હોસ્પિટલની સુવિધાઓ અને આવાસ`, `INFRASTRUCTURE & AMENITIES`) }),
                      (0, $.jsx)(`div`, {
                        className: `amenities-grid`,
                        children: amenitiesList.map(item => {
                          let IconComp = np[item.icon];
                          return (0, $.jsxs)(`div`, {
                            className: `amenity-chip`,
                            children: [(0, $.jsx)(IconComp, { size: 16, "aria-hidden": `true` }), (0, $.jsx)(`span`, { children: N(item.label) })]
                          }, item.label[1]);
                        })
                      })
                    ]
                  }),
                  (0, $.jsxs)(`a`, { className: `text-link on-dark`, href: `#care`, children: [M(`બધી સેવાઓ અને સુવિધાઓ જુઓ`, `Explore all services & facilities`), (0, $.jsx)(ne, { size: 18 })] })
                ]
              })
            ]
          }),

          /* GALLERY (premier-cinematic mounts right before this via premier-cinematic.js!) */
          (0, $.jsx)(Nf, { lang: e, children: (0, $.jsx)(sp, { lang: e, placement: `gallery` }) }),

          /* PREPARE CHECKLIST */
          (0, $.jsxs)(`section`, {
            className: `prepare-section section-pad`,
            id: `prepare`,
            children: [
              (0, $.jsxs)(`div`, {
                className: `prepare-copy`,
                children: [
                  (0, $.jsxs)(`div`, { className: `eyebrow`, children: [(0, $.jsx)(`span`, { className: `tiny-cross`, children: `+` }), M(`નાની તૈયારી, સરળ મુલાકાત`, `A LITTLE PREPARATION HELPS`)] }),
                  (0, $.jsxs)(`h2`, { children: [M(`મુલાકાત પહેલાં,`, `Before the visit,`), (0, $.jsx)(`br`, {}), (0, $.jsx)(`span`, { className: `muted-heading`, children: M(`આટલું સાથે રાખો.`, `a few things to bring.`) })] }),
                  (0, $.jsx)(`p`, { children: M(`રિપોર્ટ શોધવાની દોડધામ ઓછી અને જરૂરી પ્રશ્નોની સ્પષ્ટતા વધુ. આ યાદી તમારા અને પરિવાર માટે મદદરૂપ છે.`, `Less time searching for reports and less stress during admission or consultation. A practical checklist for patients and families.`) }),
                  (0, $.jsxs)(`div`, { className: `preparation-note`, children: [(0, $.jsx)(Ke, { size: 21 }), (0, $.jsx)(`p`, { children: M(`આ સામાન્ય મુલાકાતની તૈયારી માટે છે. ઇમરજન્સીમાં આ યાદી પૂરી કરવા સારવારમાં વિલંબ ન કરો.`, `This is a general preparation guide. In an emergency, never delay care to complete this checklist.`) })] }),
                  (0, $.jsxs)(`div`, {
                    className: `preparation-exports`,
                    children: [
                      (0, $.jsxs)(`button`, { className: `text-link`, onClick: () => window.print(), children: [(0, $.jsx)(Ie, { size: 17, "aria-hidden": `true` }), M(`યાદી પ્રિન્ટ કરો`, `Print your checklist`), (0, $.jsx)(ne, { size: 16, "aria-hidden": `true` })] }),
                      (0, $.jsxs)(`button`, {
                        className: `text-link`,
                        "data-download-handout": !0,
                        disabled: !_,
                        onClick: () => {
                          try { $f(T.current, e); } catch { F(M(`ડાઉનલોડ થઈ શક્યું નહીં. યાદી પ્રિન્ટ કરીને PDF તરીકે સાચવો.`, `Download unavailable. Print the checklist and save it as a PDF instead.`)); }
                        },
                        children: [(0, $.jsx)(he, { size: 17, "aria-hidden": `true` }), M(`ખાલી માર્ગદર્શિકા ડાઉનલોડ કરો`, `Download a blank handout`)]
                      }),
                      (0, $.jsx)(`p`, { className: `preparation-export-help`, children: M(`પસંદ કરેલી ભાષામાં પ્રિન્ટ/PDF માટે તૈયાર માર્ગદર્શિકા — પરિવાર સાથે શેર કરવા માટે ઉપયોગી.`, `A printable handout in your selected language, without saved ticks. Save as PDF to share with family.`) })
                    ]
                  })
                ]
              }),
              (0, $.jsxs)(`div`, {
                className: `checklist-card`,
                children: [
                  (0, $.jsxs)(`div`, { className: `checklist-header`, children: [(0, $.jsx)(`span`, { className: `small-label`, children: M(`તમારી મુલાકાતની યાદી`, `YOUR VISIT CHECKLIST`) }), (0, $.jsx)(de, { size: 21 })] }),
                  (0, $.jsxs)(`div`, {
                    className: `checklist-progress`,
                    children: [
                      (0, $.jsxs)(`strong`, { children: [P(f.length), (0, $.jsxs)(`span`, { children: [` / `, P(Jf.length)] })] }),
                      (0, $.jsx)(`span`, { children: M(`તૈયાર`, `ready to go`) }),
                      (0, $.jsx)(`div`, { className: `progress-track`, children: (0, $.jsx)(`span`, { style: { width: `${f.length / Jf.length * 100}%` } }) })
                    ]
                  }),
                  (0, $.jsx)(`div`, {
                    className: `checklist-items`,
                    children: Jf.map(([e, t, n]) => (0, $.jsxs)(`label`, {
                      className: f.includes(e) ? `check-item checked` : `check-item`,
                      children: [
                        (0, $.jsx)(`input`, { type: `checkbox`, checked: f.includes(e), onChange: () => R(e) }),
                        (0, $.jsx)(`span`, { className: `custom-check`, children: f.includes(e) && (0, $.jsx)(se, { size: 14 }) }),
                        (0, $.jsx)(`span`, { children: M(t, n) })
                      ]
                    }, e))
                  }),
                  (0, $.jsxs)(`div`, {
                    className: `checklist-footer`,
                    children: [
                      (0, $.jsxs)(`span`, { children: [(0, $.jsx)(ae, { size: 14 }), M(`તૈયાર થાય તેમ ટિક કરો`, `Tick each item as you get ready`)] }),
                      (0, $.jsx)(`button`, { onClick: () => { p([]), rp.set(`premier-checklist`, []); }, "aria-label": M(`યાદી ફરી શરૂ કરો`, `Reset checklist`), children: (0, $.jsx)(Re, { size: 15 }) })
                    ]
                  }),
                  f.length === Jf.length && (0, $.jsxs)(`p`, { className: `all-ready`, role: `status`, children: [(0, $.jsx)(le, { size: 17 }), M(`તમારી તૈયારીની યાદી પૂરી થઈ.`, `Your preparation checklist is complete.`)] })
                ]
              })
            ]
          }),

          /* LOCATION SECTION */
          (0, $.jsxs)(`section`, {
            className: `location-section section-pad`,
            id: `location`,
            children: [
              (0, $.jsxs)(`div`, {
                className: `location-heading`,
                children: [
                  (0, $.jsxs)(`div`, { className: `eyebrow`, children: [(0, $.jsx)(`span`, { className: `tiny-cross`, children: `+` }), M(`મળીએ, રાજકોટમાં`, `FIND US IN RAJKOT`)] }),
                  (0, $.jsxs)(`h2`, { children: [M(`૧૫૦ ફૂટ રિંગ રોડ, મવડી.`, `150 Feet Ring Road, Mavdi.`), (0, $.jsx)(`br`, {}), (0, $.jsx)(`span`, { className: `muted-heading`, children: M(`પહોંચવું સરળ.`, `Simple to reach anytime.`) })] })
                ]
              }),
              (0, $.jsxs)(`div`, {
                className: `location-layout`,
                children: [
                  (0, $.jsxs)(`div`, {
                    className: `location-art`,
                    children: [
                      (0, $.jsx)(`div`, { className: `location-art-grid` }),
                      (0, $.jsx)(`span`, { className: `location-coordinate`, children: `RAJKOT / 150 FT RING ROAD · NEAR BALAJI HALL` }),
                      (0, $.jsx)(`div`, { className: `abstract-road road-one` }),
                      (0, $.jsx)(`div`, { className: `abstract-road road-two` }),
                      (0, $.jsx)(`div`, { className: `abstract-road road-three` }),
                      (0, $.jsx)(`div`, { className: `map-block block-one` }),
                      (0, $.jsx)(`div`, { className: `map-block block-two` }),
                      (0, $.jsx)(`div`, { className: `map-block block-three` }),
                      (0, $.jsxs)(`div`, { className: `location-marker`, children: [(0, $.jsx)(ap, {}), (0, $.jsx)(`span`, { className: `marker-ring` })] }),
                      (0, $.jsxs)(`div`, { className: `map-label`, children: [(0, $.jsx)(`strong`, { children: M(`પ્રીમિયર હોસ્પિટલ & આઈ.સી.યુ.`, `Premier Hospital & ICU`) }), (0, $.jsx)(`span`, { children: M(`આર.કે. પ્રાઈમ પ્લસ · ૧લો & ૭મો માળ`, `RK Prime Plus · 1st & 7th Floor`) })] }),
                      (0, $.jsxs)(`a`, { className: `button dark map-button`, href: Rf, target: `_blank`, rel: `noopener noreferrer`, children: [(0, $.jsx)(Ae, { size: 17 }), M(`Google Maps ખોલો`, `Open Google Maps`), (0, $.jsx)(ne, { size: 17 })] }),
                      (0, $.jsx)(`small`, { className: `map-disclaimer`, children: M(`પ્રતીકાત્મક ચિત્ર — વાસ્તવિક રસ્તા માટે Google Maps ખોલો`, `Illustration only — open Google Maps for live turn-by-turn directions`) })
                    ]
                  }),
                  (0, $.jsxs)(`div`, {
                    className: `location-details`,
                    children: [
                      (0, $.jsx)(`span`, { className: `small-label`, children: M(`હોસ્પિટલનું સરનામું અને સંપર્ક`, `ADDRESS & HELPLINE`) }),
                      (0, $.jsxs)(`h3`, { children: [M(`પ્રીમિયર હોસ્પિટલ`, `Premier Hospital`), (0, $.jsx)(`br`, {}), (0, $.jsx)(`span`, { children: M(`& આઈ.સી.યુ.`, `& ICU · Rajkot`) })] }),
                      (0, $.jsxs)(`div`, {
                        className: `address-row`,
                        children: [
                          (0, $.jsx)(Se, { size: 21 }),
                          (0, $.jsxs)(`div`, {
                            children: [
                              (0, $.jsx)(`p`, { children: Uf[e] }),
                              (0, $.jsx)(`small`, { children: M(`બાલાજી હોલ પાસે, ૧૫૦ ફૂટ રિંગ રોડ પર સરળ પ્રવેશ.`, `Conveniently located near Balaji Hall on 150 Feet Ring Road, Mavdi.`) }),
                              (0, $.jsxs)(`span`, { className: `location-hours-pill`, children: [(0, $.jsx)(`span`, { className: `status-dot`, "aria-hidden": `true` }), M(`૨૪ કલાક / ૭ દિવસ ખુલ્લું`, `Working Hours: 24 Hours / 7 Days`)] })
                            ]
                          })
                        ]
                      }),
                      (0, $.jsx)(sp, { lang: e, placement: `location` }),
                      (0, $.jsx)(`p`, { className: `booking-note`, children: Wf[e] }),
                      (0, $.jsx)(`p`, { className: `contact-safety`, children: M(`તાત્કાલિક ઇમરજન્સીમાં તરત જ +91 99256 01601 પર કૉલ કરો અથવા નજીકની ઇમરજન્સી સહાય લો.`, `For a medical emergency, call +91 99256 01601 immediately or seek urgent local emergency assistance.`) }),
                      (0, $.jsx)(`div`, { className: `location-divider` }),
                      (0, $.jsxs)(`div`, { className: `family-share`, children: [(0, $.jsx)(We, { size: 22 }), (0, $.jsxs)(`div`, { children: [(0, $.jsx)(`strong`, { children: M(`પરિવાર સાથે આવો છો?`, `Coming with family?`) }), (0, $.jsx)(`p`, { children: M(`એક લિંક કે QR લોકેશન કાર્ડ શેર કરો. બધાને એક જ રસ્તો મળે.`, `Share one link or save a QR location card so everyone has the exact address.`) })] })] }),
                      (0, $.jsxs)(`button`, { className: `button outline`, onClick: L, children: [M(`લોકેશન શેર કરો`, `Share the location`), (0, $.jsx)(We, { size: 17 })] }),
                      (0, $.jsxs)(`p`, { className: `contact-note`, children: [(0, $.jsx)(GlobeIcon, { size: 14 }), (0, $.jsxs)(`span`, { children: [M(`સત્તાવાર વેબસાઇટ: `, `Official website: `), (0, $.jsx)(`a`, { href: WfUrl, target: `_blank`, rel: `noopener noreferrer`, style: { textDecoration: `underline` }, children: `www.premierhospital.co.in` })] })] })
                    ]
                  })
                ]
              })
            ]
          }),

          /* FAQs */
          (0, $.jsxs)(`section`, {
            className: `faq-section section-pad`,
            id: `answers`,
            "aria-labelledby": `answers-heading`,
            children: [
              (0, $.jsxs)(`div`, {
                className: `faq-intro`,
                children: [
                  (0, $.jsxs)(`div`, { className: `eyebrow`, children: [(0, $.jsx)(`span`, { className: `tiny-cross`, "aria-hidden": `true`, children: `+` }), M(`મુલાકાત પહેલાં`, `FREQUENTLY ASKED QUESTIONS`)] }),
                  (0, $.jsxs)(`h2`, { id: `answers-heading`, children: [M(`તમારા પ્રશ્નો.`, `Your questions.`), (0, $.jsx)(`br`, {}), (0, $.jsx)(`span`, { className: `muted-heading`, children: M(`સ્પષ્ટ જવાબો.`, `Clear answers.`) })] }),
                  (0, $.jsx)(`p`, { children: M(`સ્વચ્છતા, એમ્બ્યુલન્સ, મુલાકાતના કલાકો અને ૧૫૦ ફૂટ રિંગ રોડ પર સંપર્ક વિશે ઉપયોગી માહિતી.`, `Helpful answers about hygiene, ambulance support, visiting timings, appointments and contacting Premier Hospital & ICU.`) }),
                  (0, $.jsxs)(`div`, {
                    className: `faq-support`,
                    children: [
                      (0, $.jsx)(`h3`, { children: M(`હજુ કોઈ પ્રશ્ન છે?`, `Need immediate assistance?`) }),
                      (0, $.jsx)(`p`, { children: M(`મુલાકાત કે આઈ.સી.યુ. માહિતી માટે હોસ્પિટલ સાથે ૨૪×૭ સીધી વાત કરો.`, `Speak directly with Premier Hospital & ICU anytime — open 24 hours / 7 days.`) }),
                      (0, $.jsx)(sp, { lang: e, placement: `faq` }),
                      (0, $.jsx)(`p`, { className: `contact-safety`, children: M(`ઇમરજન્સીમાં તરત +91 99256 01601 પર કૉલ કરો. WhatsAppના જવાબ કે ઑનલાઇન બુકિંગની રાહ ન જુઓ.`, `In an emergency, call +91 99256 01601 immediately. Do not wait for WhatsApp or online booking.`) })
                    ]
                  })
                ]
              }),
              (0, $.jsx)(`div`, {
                className: `faq-list`,
                children: Xf.map((e, t) => (0, $.jsxs)(`div`, {
                  className: y === e.id ? `faq-item expanded` : `faq-item`,
                  "data-faq-id": e.id,
                  children: [
                    (0, $.jsx)(`h3`, {
                      children: (0, $.jsxs)(`button`, {
                        type: `button`,
                        id: `faq-trigger-${e.id}`,
                        "aria-expanded": y === e.id,
                        "aria-controls": `faq-${e.id}`,
                        onClick: () => b(y === e.id ? null : e.id),
                        children: [
                          (0, $.jsx)(`span`, { className: `faq-index`, "aria-hidden": `true`, children: P(String(t + 1).padStart(2, `0`)) }),
                          (0, $.jsx)(`span`, { children: N(e.q) }),
                          y === e.id ? (0, $.jsx)(Oe, { size: 18, "aria-hidden": `true` }) : (0, $.jsx)(Pe, { size: 18, "aria-hidden": `true` })
                        ]
                      })
                    }),
                    (0, $.jsxs)(`div`, {
                      id: `faq-${e.id}`,
                      role: `region`,
                      "aria-labelledby": `faq-trigger-${e.id}`,
                      hidden: y !== e.id,
                      children: [
                        (0, $.jsx)(`p`, { children: N(e.a) }),
                        e.actions.length > 0 && (0, $.jsx)(`div`, {
                          className: `faq-answer-actions`,
                          children: e.actions.map(e => {
                            let t = Yf[e], n = N(t.label);
                            return (0, $.jsxs)(`a`, {
                              className: `text-link`,
                              "data-faq-action": e,
                              href: t.href,
                              target: t.external ? `_blank` : void 0,
                              rel: t.external ? `noopener noreferrer` : void 0,
                              "aria-label": e === `call` ? `${n}: ${zf}` : t.external ? `${n} (${M(`નવી ટૅબમાં ખુલશે`, `opens in a new tab`)})` : void 0,
                              children: [n, (0, $.jsx)(ne, { size: 16, "aria-hidden": `true` })]
                            }, e);
                          })
                        })
                      ]
                    })
                  ]
                }, e.id))
              })
            ]
          }),

          /* CLOSING BAND */
          (0, $.jsxs)(`section`, {
            className: `closing-section`,
            children: [
              (0, $.jsx)(`span`, { className: `closing-cross`, "aria-hidden": `true`, children: `+` }),
              (0, $.jsxs)(`div`, {
                children: [
                  (0, $.jsxs)(`div`, { className: `eyebrow light`, children: [(0, $.jsx)(`span`, { className: `tiny-cross`, children: `+` }), M(`૨૪×૭ આઈ.સી.યુ. & ઇમરજન્સી સંભાળ`, `PREMIER HOSPITAL & ICU · RAJKOT`)] }),
                  (0, $.jsxs)(`h2`, { children: [M(`કારણ કે દરેક જીવન મહત્વપૂર્ણ છે.`, `Because Every Life Matters.`), (0, $.jsx)(`br`, {}), M(`રાજકોટમાં ૨૪×૭ ક્રિટિકલ અને ઇમરજન્સી કેર.`, `24×7 Critical & Emergency Care in Rajkot.`)] })
                ]
              }),
              (0, $.jsxs)(`div`, { className: `closing-contact`, children: [(0, $.jsx)(sp, { lang: e, placement: `closing` }), (0, $.jsx)(`p`, { className: `booking-note`, children: Wf[e] })] })
            ]
          })
        ]
      }),

      /* FOOTER */
      (0, $.jsxs)(`footer`, {
        className: `site-footer`,
        children: [
          (0, $.jsxs)(`div`, {
            className: `footer-main`,
            children: [
              (0, $.jsx)(op, { lang: e }),
              (0, $.jsxs)(`p`, {
                children: [
                  M(`કારણ કે દરેક જીવન મહત્વપૂર્ણ છે · ૨૪ કલાક / ૭ દિવસ`, `Because Every Life Matters. · Open 24 Hours / 7 Days`),
                  (0, $.jsx)(`br`, {}),
                  (0, $.jsx)(`span`, { children: M(`આર.કે. પ્રાઈમ પ્લસ, ૧લો & ૭મો માળ, ૧૫૦ ફૂટ રિંગ રોડ, મવડી, રાજકોટ`, `RK Prime Plus, 1st & 7th Floor, Near Balaji Hall, 150 Feet Ring Road, Mavdi, Rajkot`) })
                ]
              })
            ]
          }),
          (0, $.jsxs)(`div`, {
            className: `footer-bottom`,
            children: [
              (0, $.jsx)(`p`, { children: M(`પ્રીમિયર હોસ્પિટલ & આઈ.સી.યુ. · રાજકોટ · ${zf}`, `Premier Hospital & ICU · Rajkot · ${zf}`) }),
              (0, $.jsxs)(`div`, {
                children: [
                  (0, $.jsx)(`a`, { href: WfUrl, target: `_blank`, rel: `noopener noreferrer`, children: `premierhospital.co.in` }),
                  (0, $.jsx)(`button`, { onClick: () => a(`privacy`), children: M(`ગોપનીયતા`, `Privacy`) })
                ]
              })
            ]
          }),
          (0, $.jsx)(`div`, {
            className: `medical-note`,
            children: M(
              `આ વેબસાઇટ તબીબી સલાહ કે નિદાન નથી. ગંભીર તકલીફમાં તાત્કાલિક +91 99256 01601 પર કૉલ કરો અથવા સ્થાનિક ઇમરજન્સી સહાય મેળવો.`,
              `This site provides general hospital information and is not medical advice or diagnosis. In an emergency, call +91 99256 01601 immediately or seek urgent local medical help.`
            )
          })
        ]
      }),

      /* MOBILE FIXED ACTION DOCK */
      (0, $.jsx)(`nav`, { className: `mobile-action-bar`, "aria-label": M(`હોસ્પિટલનો ઝડપી સંપર્ક`, `Quick hospital contact`), children: (0, $.jsx)(sp, { lang: e, placement: `mobile`, onNavigate: te }) }),

      /* TOAST */
      (0, $.jsx)(`div`, { className: `toast`, role: `status`, "aria-live": `polite`, "data-visible": !!h, children: h && (0, $.jsxs)($.Fragment, { children: [(0, $.jsx)(le, { size: 18 }), h] }) }),

      /* MODALS */
      i && (0, $.jsx)(`div`, {
        className: `modal-backdrop`,
        onClick: e => { e.target === e.currentTarget && a(null); },
        children: (0, $.jsxs)(`section`, {
          className: `modal modal-${i}`,
          role: `dialog`,
          "aria-modal": `true`,
          "aria-labelledby": `modal-title`,
          ref: w,
          children: [
            (0, $.jsxs)(`div`, {
              className: `modal-header`,
              children: [
                (0, $.jsxs)(`div`, { children: [(0, $.jsxs)(`span`, { className: `small-label`, children: [`PREMIER / `, M(`ઉપયોગી માહિતી`, `USEFUL INFORMATION`)] }), (0, $.jsx)(`h2`, { id: `modal-title`, children: me })] }),
                (0, $.jsx)(`button`, { className: `icon-button`, onClick: () => a(null), "aria-label": M(`બંધ કરો`, `Close`), children: (0, $.jsx)(et, { size: 21 }) })
              ]
            }),
            i === `service` && o && (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(`p`, { className: `modal-lead`, children: N(o.description) }),
                (0, $.jsx)(`div`, { className: `service-detail-list`, children: o.items.map((e, t) => (0, $.jsxs)(`div`, { children: [(0, $.jsx)(le, { size: 18 }), N(e)] }, t)) }),
                (0, $.jsxs)(`div`, { className: `notice-box`, children: [(0, $.jsx)(be, { size: 19 }), (0, $.jsxs)(`p`, { children: [Gf[e], ` `, M(`આ માહિતી નિદાન કે સારવારની ભલામણ નથી.`, `This information is not a diagnosis or a treatment recommendation.`)] })] }),
                (0, $.jsx)(sp, { lang: e, placement: `service` }),
                (0, $.jsx)(`p`, { className: `booking-note`, children: Wf[e] }),
                (0, $.jsxs)(`a`, { className: `text-link`, href: `#prepare`, onClick: () => a(null), children: [M(`મુલાકાતની તૈયારી`, `Prepare for a visit`), (0, $.jsx)(I, { size: 17 })] })
              ]
            }),
            i === `share` && (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(`p`, { className: `modal-lead`, children: M(`પરિવાર સાથે હોસ્પિટલનું લોકેશન શેર કરો અથવા QR કોડવાળું લોકેશન કાર્ડ સાચવો.`, `Share the hospital location with family, or save a location card with a scannable QR code.`) }),
                (0, $.jsxs)(`div`, {
                  className: `share-preview`,
                  children: [
                    (0, $.jsx)(ap, { small: !0 }),
                    (0, $.jsx)(`h3`, { children: M(`પ્રીમિયર હોસ્પિટલ & આઈ.સી.યુ.`, `Premier Hospital & ICU`) }),
                    (0, $.jsx)(`p`, { children: M(`આર.કે. પ્રાઈમ પ્લસ, ૧૫૦ ફૂટ રિંગ રોડ, રાજકોટ`, `RK Prime Plus, 150 Feet Ring Road, Rajkot`) }),
                    _ ? (0, $.jsx)(`img`, { src: _, width: `184`, height: `184`, alt: M(`Google Mapsમાં હોસ્પિટલનું લોકેશન ખોલવા QR કોડ`, `QR code to open Premier Hospital location in Google Maps`) }) : (0, $.jsx)(`a`, { href: Rf, target: `_blank`, rel: `noopener noreferrer`, children: `Google Maps` }),
                    (0, $.jsx)(`small`, { children: M(`Google Maps માટે સ્કેન કરો`, `Scan for Google Maps`) })
                  ]
                }),
                (0, $.jsxs)(`div`, {
                  className: `share-buttons`,
                  children: [
                    (0, $.jsxs)(`button`, { className: `button dark`, onClick: oe, children: [(0, $.jsx)(We, { size: 17 }), M(`શેર કરો`, `Share`)] }),
                    (0, $.jsxs)(`button`, { className: `button outline`, onClick: ie, children: [(0, $.jsx)(pe, { size: 17 }), M(`લિંક કોપી`, `Copy link`)] }),
                    (0, $.jsxs)(`button`, { className: `button outline`, onClick: ce, disabled: !_, children: [(0, $.jsx)(he, { size: 17 }), M(`કાર્ડ સાચવો`, `Save card`)] })
                  ]
                }),
                x && (0, $.jsxs)(`label`, { className: `copy-fallback`, children: [M(`આ લિંક પસંદ કરીને કોપી કરો:`, `Select and copy this link:`), (0, $.jsx)(`input`, { readOnly: !0, value: Rf, onFocus: e => e.target.select() })] }),
                (0, $.jsx)(`p`, { className: `modal-footnote`, children: M(`નીકળતાં પહેલાં ગંતવ્યની ખાતરી કરો અને સાથે આવનારને લોકેશન મોકલો.`, `Check the destination before travelling and send the location to anyone coming with you.`) })
              ]
            }),
            i === `privacy` && (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(`p`, { className: `modal-lead`, children: M(`તમારા સ્વાસ્થ્ય વિશે કોઈ વ્યક્તિગત વિગતો અહીં સંગ્રહિત કરવામાં આવતી નથી.`, `No personal health information is collected here.`) }),
                (0, $.jsxs)(`ul`, {
                  className: `plain-list`,
                  children: [
                    (0, $.jsx)(`li`, { children: M(`તમારી યાદીના ટિક અને ભાષા પસંદગી તમારા બ્રાઉઝરમાં જ સચવાય છે; તે હોસ્પિટલને મોકલાતાં નથી.`, `Your checklist selections and language preference stay locally in your browser; they are not sent to the hospital.`) }),
                    (0, $.jsx)(`li`, { children: M(`WhatsApp, MediQ અથવા Google Maps ખોલવાથી તે સેવાની ગોપનીયતાની શરતો લાગુ પડે છે. ખાનગી તબીબી રિપોર્ટ મોકલતાં પહેલાં હોસ્પિટલ સાથે ખાતરી કરો.`, `WhatsApp, MediQ, and Google Maps have their own privacy policies. Confirm with the hospital before sending confidential medical records.`) })
                  ]
                }),
                (0, $.jsxs)(`button`, {
                  className: `button outline`,
                  onClick: () => {
                    p([]), t(`en`), [`premier-checklist`, `premier-large`, `premier-paused`, `premier-lang`].forEach(e => { try { localStorage.removeItem(e); } catch {} }), F(M(`સ્થાનિક પસંદગીઓ રીસેટ થઈ.`, `Local preferences reset.`));
                  },
                  children: [(0, $.jsx)(Re, { size: 17 }), M(`સ્થાનિક પસંદગીઓ રીસેટ કરો`, `Reset local preferences`)]
                })
              ]
            })
          ]
        })
      }),
      (0, $.jsx)(`section`, { className: `print-only`, children: (0, $.jsx)(Zf, { lang: e, checked: f, qr: _ }) }),
      (0, $.jsx)(`div`, { hidden: !0, ref: T, "data-blank-handout": !0, children: (0, $.jsx)(Zf, { lang: e, qr: _ }) })
    ]
  });
}

(0, kt.createRoot)(document.getElementById(`root`)).render((0, $.jsx)(lp, {}));
