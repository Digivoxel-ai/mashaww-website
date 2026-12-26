import { t as e } from "./rolldown-runtime.CsN_8e7u.mjs";
import {
  F as t,
  M as n,
  T as r,
  c as i,
  j as a,
  m as ee,
  s as o,
  u as s,
  w as te,
  x as ne,
} from "./react.CH8lQWY-.mjs";
import {
  A as c,
  C as l,
  Ct as u,
  L as d,
  O as f,
  R as p,
  S as m,
  St as h,
  T as g,
  W as _,
  a as v,
  b as y,
  d as re,
  et as ie,
  ft as ae,
  gt as oe,
  ht as se,
  i as b,
  lt as ce,
  st as le,
  ut as ue,
  yt as de,
} from "./framer.qSYtVn4T.mjs";
import { S as x, a as fe, r as pe, t as S } from "./motion.BX11JWkk.mjs";
import {
  _ as me,
  b as C,
  c as he,
  d as w,
  f as T,
  l as E,
  s as ge,
  u as D,
  v as O,
  y as _e,
} from "./toplevel-deps.mUirbRft.mjs";
import {
  _ as k,
  a as A,
  b as ve,
  c as ye,
  d as j,
  f as be,
  i as xe,
  l as M,
  m as Se,
  n as Ce,
  o as we,
  p as N,
  r as P,
  s as F,
  t as I,
  u as Te,
  v as Ee,
  y as L,
} from "./TimelineDial.Bv358O3v.mjs";
import { i as De, n as Oe, r as ke, t as Ae } from "./FpQe8aJpt.79InB7ng.mjs";
import { n as je, r as Me } from "./ANii2oB8a.ZgljhW35.mjs";
import { aboutEventManifest } from "../../assets/about-event-manifest.mjs";
import { getFeaturedEvent, hasLiveNowEvent } from "../events-data.mjs";
var R, z, B, V, Ne, H, U, W, G, K, q, J, Pe, Fe, Ie, Le, Re, Y, X, Z, Q, ze, Be, Ve, $, He;
function Ue() {
  return (Ue = e(() => {
    (i(),
      _(),
      S(),
      r(),
      ve(),
      Ee(),
      Se(),
      be(),
      Te(),
      ye(),
      we(),
      xe(),
      w(),
      Ce(),
      De(),
      D(),
      C(),
      je(),
      (R = d(L)),
      (z = d(P)),
      (B = d(M)),
      (V = d(F)),
      (Ne = d(A)),
      (H = d(I)),
      (U = d(N)),
      (W = d(j)),
      (G = u(x.div, { nodeId: `mZtTBSbIY`, override: T, scopeId: `ANii2oB8a` })),
      (K = d(k)),
      (q = {
        e5h6HAlqT: `(min-width: 1200px)`,
        pd3iqHg2s: `(max-width: 809.98px)`,
        QWb5B2cLM: `(min-width: 810px) and (max-width: 1199.98px)`,
      }),
      (J = () => typeof document < `u`),
      (Pe = []),
      (Fe = `framer-xOudb`),
      (Ie = {
        e5h6HAlqT: `framer-v-1q9ngjx`,
        pd3iqHg2s: `framer-v-1w2ltfd`,
        QWb5B2cLM: `framer-v-18sfchh`,
      }),
      (Le = (e, t, n) => (e && t ? `position` : n)),
      (Re = (e, t) => `translate(-50%, -50%) ${t}`),
      (Y = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (X = (e, t) => {
        if (e && typeof e == `object`) return { ...e, alt: t };
      }),
      (Z = { Desktop: `e5h6HAlqT`, Phone: `pd3iqHg2s`, Tablet: `QWb5B2cLM` }),
      (Q = ({ value: e }) =>
        ae()
          ? null
          : /*#__PURE__*/ o(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (ze = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Z[r.variant] ?? r.variant ?? `e5h6HAlqT`,
      })),
      (Be = /*#__PURE__*/ ee(function (e, r) {
        let i = ne(null),
          ee = r ?? i;
        te();
        let { activeLocale: c, contentLocale: u, setLocale: d } = se(),
          p = le(),
          { style: h, className: g, layoutId: _, variant: ie, ...ae } = ze(e),
          S = n(() => Me({}, u), [u]);
        oe(S);
        let [C, he] = ue(ie, q, !1),
          w = f(Fe, ge, Ae, me),
          T = a(re)?.isLayoutTemplate,
          E = !!a(fe)?.transition?.layout,
          D = Le(T, E),
          O = () => !J() || ![`QWb5B2cLM`, `pd3iqHg2s`].includes(C);
        let nextechEvent = aboutEventManifest.find((e) => e.id === "nextech-cio-summit-2025"),
          holi2022Event = aboutEventManifest.find((e) => e.id === "holi-bash-2022"),
          maha2022Event = aboutEventManifest.find((e) => e.id === "maha-navratri-utsav-2022"),
          sunburnEvent = aboutEventManifest.find((e) => e.id === "sunburn-reload-new-years-eve"),
          maha2023Event = aboutEventManifest.find((e) => e.id === "maha-navaratri-utsav-2023"),
          tceiEvent = aboutEventManifest.find((e) => e.id === "tcei-badminton-championship-2024"),
          wvEvent = aboutEventManifest.find((e) => e.id === "wv-connect-2026"),
          shreyaEvent = aboutEventManifest.find((e) => e.id === "shreya-ghoshal-the-unstoppable-india-tour-vizag"),
          upcomingPreviewEvent = getFeaturedEvent(),
          upcomingPreviewLiveNow = hasLiveNowEvent();
        return (
          de(),
          ce({}),
          /*#__PURE__*/ o(re.Provider, {
            value: {
              activeVariantId: C,
              humanReadableVariantMap: Z,
              primaryVariantId: `e5h6HAlqT`,
              variantClassNames: Ie,
            },
            children: /*#__PURE__*/ s(pe, {
              id: _ ?? `ANii2oB8a`,
              children: [
                /*#__PURE__*/ o(Q, {
                  value: `html body { background: var(--token-e86be319-df32-4c2f-86ba-c8055700726a); }`,
                }),
                /*#__PURE__*/ o(x.div, {
                  ...ae,
                  className: f(w, `framer-1q9ngjx`, g),
                  ref: ee,
                  style: { ...h },
                  children: /*#__PURE__*/ s(x.main, {
                    className: `framer-vj79u6`,
                    "data-framer-name": `Main`,
                    layout: D,
                    children: [
                      /*#__PURE__*/ s(`div`, {
                        className: `framer-1uw6b7d`,
                        "data-framer-name": `Section - Hero`,
                        children: [
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-1m7do53`,
                            "data-framer-name": `Page Title`,
                            children: /*#__PURE__*/ o(l, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ o(t, {
                                children: /*#__PURE__*/ o(`h1`, {
                                  className: `framer-styles-preset-14ejy6b`,
                                  "data-styles-preset": `J7b0_gC1G`,
                                  dir: `auto`,
                                  children: `We create events that connect people`,
                                }),
                              }),
                              className: `framer-h0c704`,
                              fonts: [`Inter`],
                              transformTemplate: Re,
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          }),
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-154qhue`,
                            "data-framer-name": `Ceiling`,
                          }),
                          /*#__PURE__*/ s(`div`, {
                            className: `framer-1akptoe`,
                            "data-framer-name": `Words`,
                            children: [
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-1cue2yl`,
                                "data-framer-name": `Line 1`,
                                children: [
                                  /*#__PURE__*/ o(y, {
                                    breakpoint: C,
                                    overrides: {
                                      pd3iqHg2s: { width: void 0 },
                                      QWb5B2cLM: { width: void 0 },
                                    },
                                    children: /*#__PURE__*/ o(b, {
                                      height: 200,
                                      width: `max((${p?.width || `100vw`} - 88px) * 1.1667 / 3.5, 1px)`,
                                      y: p?.y || 0,
                                      children: /*#__PURE__*/ o(v, {
                                        className: `framer-5l3vwr-container`,
                                        nodeId: `UHSEYS4A7`,
                                        scopeId: `ANii2oB8a`,
                                        children: /*#__PURE__*/ o(y, {
                                          breakpoint: C,
                                          overrides: {
                                            pd3iqHg2s: { gfYeZktlH: 110 },
                                            QWb5B2cLM: { gfYeZktlH: 130 },
                                          },
                                          children: /*#__PURE__*/ o(L, {
                                            gfYeZktlH: 120,
                                            height: `100%`,
                                            id: `UHSEYS4A7`,
                                            layoutId: `UHSEYS4A7`,
                                            nbJ2d9xaO: `We`,
                                            style: { width: `100%` },
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ o(y, {
                                    breakpoint: C,
                                    overrides: {
                                      pd3iqHg2s: { width: void 0, y: (p?.y || 0) + 200 },
                                      QWb5B2cLM: { width: void 0, y: (p?.y || 0) + 200 },
                                    },
                                    children: /*#__PURE__*/ o(b, {
                                      height: 200,
                                      width: `max((${p?.width || `100vw`} - 88px) * 1.1667 / 3.5, 1px)`,
                                      y: p?.y || 0,
                                      children: /*#__PURE__*/ o(v, {
                                        className: `framer-1dcfn3u-container`,
                                        nodeId: `qjPRDZLqW`,
                                        scopeId: `ANii2oB8a`,
                                        children: /*#__PURE__*/ o(y, {
                                          breakpoint: C,
                                          overrides: {
                                            pd3iqHg2s: { gfYeZktlH: 24 },
                                            QWb5B2cLM: { gfYeZktlH: 30 },
                                          },
                                          children: /*#__PURE__*/ o(L, {
                                            gfYeZktlH: 120,
                                            height: `100%`,
                                            id: `qjPRDZLqW`,
                                            layoutId: `qjPRDZLqW`,
                                            nbJ2d9xaO: `Create`,
                                            style: { width: `100%` },
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ o(y, {
                                    breakpoint: C,
                                    overrides: {
                                      pd3iqHg2s: { width: void 0, y: (p?.y || 0) + 400 },
                                      QWb5B2cLM: { width: void 0, y: (p?.y || 0) + 400 },
                                    },
                                    children: /*#__PURE__*/ o(b, {
                                      height: 200,
                                      width: `max((${p?.width || `100vw`} - 88px) * 1.1667 / 3.5, 1px)`,
                                      y: p?.y || 0,
                                      children: /*#__PURE__*/ o(v, {
                                        className: `framer-t9n34k-container`,
                                        nodeId: `K80bw_Gg6`,
                                        scopeId: `ANii2oB8a`,
                                        children: /*#__PURE__*/ o(y, {
                                          breakpoint: C,
                                          overrides: {
                                            pd3iqHg2s: { gfYeZktlH: 24 },
                                            QWb5B2cLM: { gfYeZktlH: 30 },
                                          },
                                          children: /*#__PURE__*/ o(L, {
                                            gfYeZktlH: 120,
                                            height: `100%`,
                                            id: `K80bw_Gg6`,
                                            layoutId: `K80bw_Gg6`,
                                            nbJ2d9xaO: `Events`,
                                            style: { width: `100%` },
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                  }),
                                  O() &&
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-1qdy9y4 hidden-18sfchh hidden-1w2ltfd`,
                                      "data-framer-name": `Offset`,
                                    }),
                                ],
                              }),
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-1rmyilr`,
                                "data-framer-name": `Line 2`,
                                children: [
                                  O() &&
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-1bxceqm hidden-18sfchh hidden-1w2ltfd`,
                                      "data-framer-name": `Offset`,
                                    }),
                                  /*#__PURE__*/ o(y, {
                                    breakpoint: C,
                                    overrides: {
                                      pd3iqHg2s: { width: void 0, y: (p?.y || 0) + 600 },
                                      QWb5B2cLM: { width: void 0, y: (p?.y || 0) + 600 },
                                    },
                                    children: /*#__PURE__*/ o(b, {
                                      height: 200,
                                      width: `max((${p?.width || `100vw`} - 88px) * 1.1667 / 3.5, 1px)`,
                                      y: p?.y || 0,
                                      children: /*#__PURE__*/ o(v, {
                                        className: `framer-x3deti-container`,
                                        nodeId: `DzgWynzqY`,
                                        scopeId: `ANii2oB8a`,
                                        children: /*#__PURE__*/ o(y, {
                                          breakpoint: C,
                                          overrides: {
                                            pd3iqHg2s: { gfYeZktlH: 24 },
                                            QWb5B2cLM: { gfYeZktlH: 30 },
                                          },
                                          children: /*#__PURE__*/ o(L, {
                                            gfYeZktlH: 300,
                                            height: `100%`,
                                            id: `DzgWynzqY`,
                                            layoutId: `DzgWynzqY`,
                                            nbJ2d9xaO: `That`,
                                            style: { width: `100%` },
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ o(y, {
                                    breakpoint: C,
                                    overrides: {
                                      pd3iqHg2s: { width: void 0, y: (p?.y || 0) + 800 },
                                      QWb5B2cLM: { width: void 0, y: (p?.y || 0) + 800 },
                                    },
                                    children: /*#__PURE__*/ o(b, {
                                      height: 200,
                                      width: `max((${p?.width || `100vw`} - 88px) * 1.1667 / 3.5, 1px)`,
                                      y: p?.y || 0,
                                      children: /*#__PURE__*/ o(v, {
                                        className: `framer-edbeaz-container`,
                                        nodeId: `n0c6a7wwC`,
                                        scopeId: `ANii2oB8a`,
                                        children: /*#__PURE__*/ o(y, {
                                          breakpoint: C,
                                          overrides: {
                                            pd3iqHg2s: { gfYeZktlH: 24 },
                                            QWb5B2cLM: { gfYeZktlH: 30 },
                                          },
                                          children: /*#__PURE__*/ o(L, {
                                            gfYeZktlH: 300,
                                            height: `100%`,
                                            id: `n0c6a7wwC`,
                                            layoutId: `n0c6a7wwC`,
                                            nbJ2d9xaO: `Connect`,
                                            style: { width: `100%` },
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ o(y, {
                                    breakpoint: C,
                                    overrides: {
                                      pd3iqHg2s: { width: void 0, y: (p?.y || 0) + 1e3 },
                                      QWb5B2cLM: { width: void 0, y: (p?.y || 0) + 1e3 },
                                    },
                                    children: /*#__PURE__*/ o(b, {
                                      height: 200,
                                      width: `max((${p?.width || `100vw`} - 88px) * 1.1667 / 3.5, 1px)`,
                                      y: p?.y || 0,
                                      children: /*#__PURE__*/ o(v, {
                                        className: `framer-1g82msp-container`,
                                        nodeId: `q5I2qgZ0c`,
                                        scopeId: `ANii2oB8a`,
                                        children: /*#__PURE__*/ o(y, {
                                          breakpoint: C,
                                          overrides: {
                                            pd3iqHg2s: { gfYeZktlH: 24 },
                                            QWb5B2cLM: { gfYeZktlH: 30 },
                                          },
                                          children: /*#__PURE__*/ o(L, {
                                            gfYeZktlH: 300,
                                            height: `100%`,
                                            id: `q5I2qgZ0c`,
                                            layoutId: `q5I2qgZ0c`,
                                            nbJ2d9xaO: `People`,
                                            style: { width: `100%` },
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                  }),
                                ],
                              }),
                            ],
                          }),
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-o1ez0v`,
                            "data-framer-name": `Foot`,
                            children: /*#__PURE__*/ s(`div`, {
                              className: `framer-v63cmg framer-hero-intro-block`,
                              children: [
                                                                /*#__PURE__*/ o(`p`, {
                                  className: `framer-text framer-styles-preset-1tnw7uc framer-hero-intro-title`,
                                  dir: `auto`,
                                  style: { "--framer-text-alignment": "center", textAlign: "center" },
                                  children: `Events. Advertising. Meaningful experiences.`,
                                }),
                                /*#__PURE__*/ o(`p`, {
                                  className: `framer-text framer-styles-preset-16vyte9 framer-hero-intro-sub`,
                                  dir: `auto`,
                                  style: { "--framer-text-alignment": "center", textAlign: "center" },
                                  children: `Bringing brands and audiences together.`,
                                }),
                                upcomingPreviewEvent &&
                                  /*#__PURE__*/ s(`a`, {
                                    className: `masshaw-about-upcoming-preview`,
                                    href: `/events`,
                                    children: [
                                      /*#__PURE__*/ s(`span`, {
                                        className: `masshaw-about-upcoming-kicker`,
                                        children: [
                                          /*#__PURE__*/ o(`span`, {
                                            className: `masshaw-about-upcoming-dot`,
                                            "aria-hidden": `true`,
                                          }),
                                          /*#__PURE__*/ o(`span`, {
                                            children: upcomingPreviewLiveNow ? `Live now` : `Upcoming events`,
                                          }),
                                        ],
                                      }),
                                      /*#__PURE__*/ o(`span`, {
                                        className: `masshaw-about-upcoming-event`,
                                        children: `${upcomingPreviewEvent.artist} · ${upcomingPreviewEvent.city}${upcomingPreviewEvent.displayDate ? ` · ${upcomingPreviewEvent.day} ${upcomingPreviewEvent.monthYear}` : ``}`,
                                      }),
                                      /*#__PURE__*/ s(`span`, {
                                        className: `masshaw-about-upcoming-cta`,
                                        children: [
                                          `View upcoming events `,
                                          /*#__PURE__*/ o(`span`, {
                                            className: `masshaw-about-upcoming-arrow`,
                                            "aria-hidden": `true`,
                                            children: `→`,
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                              ],
                            }),
                          }),
                        ],
                      }),
                      /*#__PURE__*/ o("section", {
                        className: "masshaw-company-section",
                        "data-framer-name": "Section - Company Intro",
                        "aria-labelledby": "masshaw-company-heading",
                        children: /*#__PURE__*/ o("div", {
                          className: "masshaw-company-shell",
                          children: /*#__PURE__*/ s("div", {
                            className: "masshaw-company-grid",
                            children: [
                              /*#__PURE__*/ s("header", {
                                className: "masshaw-company-head",
                                children: [
                                  /*#__PURE__*/ o("p", {
                                    className: "masshaw-section-eyebrow",
                                    children: "Hyderabad · Established 2019",
                                  }),
                                  /*#__PURE__*/ s("h2", {
                                    className: "masshaw-company-heading",
                                    id: "masshaw-company-heading",
                                    children: [
                                      /*#__PURE__*/ o("span", {
                                        className: "masshaw-company-heading-line",
                                        children: "Meet",
                                      }),
                                      " ",
                                      /*#__PURE__*/ o("span", {
                                        className: "masshaw-company-heading-line masshaw-company-heading-brand",
                                        children: "MASSHAW.",
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ o("div", {
                                className: "masshaw-company-copy",
                                children: /*#__PURE__*/ s("p", {
                                  className: "masshaw-company-lead",
                                  children: [
                                    "A concept-led events and advertising company bringing ",
                                    /*#__PURE__*/ o("span", {
                                      className: "masshaw-company-highlight",
                                      children: "people, brands and entertainment together",
                                    }),
                                    ".",
                                  ],
                                }),
                              }),
                            ],
                          }),
                          }),
                      }),
                      /*#__PURE__*/ o("section", {
                        className: "masshaw-brands-section",
                        "data-framer-name": "Section - Brand Identities",
                        "aria-label": "Masshaw Events & Advertising and MASSHAW LIVE",
                        children: /*#__PURE__*/ o("div", {
                          className: "masshaw-brands-shell",
                          children: /*#__PURE__*/ s("div", {
                            className: "masshaw-brands-grid",
                            children: [
                              /*#__PURE__*/ s("article", {
                                className: "masshaw-brand-panel",
                                children: [
                                  /*#__PURE__*/ o("h2", {
                                    className: "masshaw-brand-panel-title",
                                    children: "Masshaw Events & Advertising",
                                  }),
                                  /*#__PURE__*/ o("div", {
                                    className: "masshaw-brand-panel-copy",
                                    children: /*#__PURE__*/ o("p", {
                                      children:
                                        "Bringing event concepts to life through planning, production, advertising and audience engagement.",
                                    }),
                                  }),
                                  /*#__PURE__*/ s("div", {
                                    className: "masshaw-brand-focus",
                                    children: [
                                      /*#__PURE__*/ o("h3", {
                                        className: "masshaw-brand-focus-title",
                                        children: "Core focus",
                                      }),
                                      /*#__PURE__*/ s("ul", {
                                        className: "masshaw-brand-focus-list",
                                        children: [
                                          /*#__PURE__*/ o("li", { children: "Concept event planning" }),
                                          /*#__PURE__*/ o("li", { children: "Cultural celebrations" }),
                                          /*#__PURE__*/ o("li", { children: "Event management" }),
                                          /*#__PURE__*/ o("li", { children: "Advertising and promotions" }),
                                          /*#__PURE__*/ o("li", { children: "Production support" }),
                                          /*#__PURE__*/ o("li", { children: "Audience engagement" }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  /*#__PURE__*/ s("a", {
                                    className: "masshaw-editorial-row-link",
                                    href: "https://www.instagram.com/masshawevents/",
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    children: [
                                      /*#__PURE__*/ o("span", { children: "Explore on Instagram" }),
                                      /*#__PURE__*/ o("span", {
                                        className: "masshaw-editorial-row-link-arrow",
                                        "aria-hidden": "true",
                                        children: "↗",
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ s("article", {
                                className: "masshaw-brand-panel",
                                children: [
                                  /*#__PURE__*/ o("h2", {
                                    className: "masshaw-brand-panel-title",
                                    children: "MASSHAW LIVE",
                                  }),
                                  /*#__PURE__*/ o("div", {
                                    className: "masshaw-brand-panel-copy",
                                    children: /*#__PURE__*/ o("p", {
                                      children:
                                        "Connecting audiences with music, live entertainment and performances through event collaborations.",
                                    }),
                                  }),
                                  /*#__PURE__*/ s("div", {
                                    className: "masshaw-brand-focus",
                                    children: [
                                      /*#__PURE__*/ o("h3", {
                                        className: "masshaw-brand-focus-title",
                                        children: "Core focus",
                                      }),
                                      /*#__PURE__*/ s("ul", {
                                        className: "masshaw-brand-focus-list",
                                        children: [
                                          /*#__PURE__*/ o("li", { children: "Live concerts" }),
                                          /*#__PURE__*/ o("li", { children: "Live entertainment" }),
                                          /*#__PURE__*/ o("li", { children: "Concert collaborations" }),
                                          /*#__PURE__*/ o("li", { children: "Local partnerships" }),
                                          /*#__PURE__*/ o("li", { children: "Talent platforms" }),
                                          /*#__PURE__*/ o("li", { children: "Industry collaborations" }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  /*#__PURE__*/ s("a", {
                                    className: "masshaw-editorial-row-link",
                                    href: "https://www.instagram.com/masshawlive/",
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    children: [
                                      /*#__PURE__*/ o("span", { children: "Explore on Instagram" }),
                                      /*#__PURE__*/ o("span", {
                                        className: "masshaw-editorial-row-link-arrow",
                                        "aria-hidden": "true",
                                        children: "↗",
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          }),
                      }),
                      /*#__PURE__*/ o("section", {
                        className: "framer-1kqvpvp masshaw-expertise",
                        "data-framer-name": "Section - Expertise",
                        "aria-labelledby": "masshaw-expertise-heading",
                        children: /*#__PURE__*/ o("div", {
                          className: "framer-t7fll7 masshaw-expertise-sticky",
                          "data-framer-name": "Container",
                          children: /*#__PURE__*/ s("div", {
                            className: "masshaw-expertise-shell",
                            children: [
                              /*#__PURE__*/ s("header", {
                                className: "masshaw-expertise-header",
                                children: [
                                  /*#__PURE__*/ o("p", { className: "masshaw-expertise-eyebrow", children: "From concept to showtime" }),
                                  /*#__PURE__*/ o("h2", { className: "masshaw-expertise-title", id: "masshaw-expertise-heading", children: "Event expertise" }),
                                ],
                              }),
                              /*#__PURE__*/ o(b, {
                                children: /*#__PURE__*/ o(v, {
                                  className: "framer-12oqyai-container",
                                  "data-code-component-plugin-id": "api",
                                  isAuthoredByUser: !0,
                                  nodeId: "cBbS2pVk8",
                                  scopeId: "ANii2oB8a",
                                  children: /*#__PURE__*/ o(y, {
                                    breakpoint: C,
                                    overrides: {
                                      pd3iqHg2s: {
                                        linesSpace: 14,
                                        noteFont: {
                                          fontFamily: '"Inter Display", "Inter Display Placeholder", Inter, Arial, sans-serif',
                                          fontSize: "17px",
                                          fontStyle: "normal",
                                          fontWeight: 400,
                                          letterSpacing: "-0.01em",
                                          lineHeight: "1.5em",
                                          textAlign: "left",
                                        },
                                        numberFont: {
                                          fontFamily: '"Inter Display", "Inter Display Placeholder", Inter, Arial, sans-serif',
                                          fontSize: "52px",
                                          fontStyle: "normal",
                                          fontWeight: 500,
                                          letterSpacing: "-0.04em",
                                          lineHeight: "0.9em",
                                          textAlign: "left",
                                        },
                                        rowsGap: 20,
                                        smallFont: {
                                          fontFamily: "Inter, Arial, sans-serif",
                                          fontSize: "13px",
                                          fontStyle: "normal",
                                          fontWeight: 500,
                                          letterSpacing: "0.01em",
                                          lineHeight: "1.5em",
                                          textAlign: "left",
                                        },
                                        wordFont: {
                                          fontFamily: '"Inter Display", "Inter Display Placeholder", Inter, Arial, sans-serif',
                                          fontSize: "24px",
                                          fontStyle: "normal",
                                          fontWeight: 500,
                                          letterSpacing: "-0.025em",
                                          lineHeight: "1.15em",
                                          textAlign: "left",
                                        },
                                        wordSpacing: 3.1,
                                      },
                                      QWb5B2cLM: {
                                        linesSpace: 18,
                                        noteFont: {
                                          fontFamily: '"Inter Display", "Inter Display Placeholder", Inter, Arial, sans-serif',
                                          fontSize: "19px",
                                          fontStyle: "normal",
                                          fontWeight: 400,
                                          letterSpacing: "-0.01em",
                                          lineHeight: "1.5em",
                                          textAlign: "left",
                                        },
                                        numberFont: {
                                          fontFamily: '"Inter Display", "Inter Display Placeholder", Inter, Arial, sans-serif',
                                          fontSize: "72px",
                                          fontStyle: "normal",
                                          fontWeight: 500,
                                          letterSpacing: "-0.045em",
                                          lineHeight: "0.9em",
                                          textAlign: "left",
                                        },
                                        rowsGap: 22,
                                        smallFont: {
                                          fontFamily: "Inter, Arial, sans-serif",
                                          fontSize: "13px",
                                          fontStyle: "normal",
                                          fontWeight: 500,
                                          letterSpacing: "0.01em",
                                          lineHeight: "1.5em",
                                          textAlign: "left",
                                        },
                                        wordFont: {
                                          fontFamily: '"Inter Display", "Inter Display Placeholder", Inter, Arial, sans-serif',
                                          fontSize: "36px",
                                          fontStyle: "normal",
                                          fontWeight: 500,
                                          letterSpacing: "-0.03em",
                                          lineHeight: "1.12em",
                                          textAlign: "left",
                                        },
                                        wordSpacing: 2.8,
                                      },
                                    },
                                    children: /*#__PURE__*/ o(P, {
                                      color: "#F5F5F2",
                                      columnsGap: 72,
                                      height: "100%",
                                      id: "cBbS2pVk8",
                                      items: [
                                        {
                                          id: "default-item-0",
                                          name: "Event Management",
                                          note: "Event planning, venue coordination and on-ground execution.",
                                        },
                                        {
                                          id: "default-item-1",
                                          name: "Live Production",
                                          note: "Stage production, sound, lighting and technical coordination.",
                                        },
                                        {
                                          id: "default-item-2",
                                          name: "Concerts & Entertainment",
                                          note: "Live performances, concert collaborations and entertainment experiences.",
                                        },
                                        {
                                          id: "default-item-3",
                                          name: "Corporate Events",
                                          note: "Conferences, business gatherings and corporate experiences.",
                                        },
                                        {
                                          id: "default-item-4",
                                          name: "Weddings & Social Celebrations",
                                          note: "Wedding celebrations, private gatherings and special occasions.",
                                        },
                                      ],
                                      layoutId: "cBbS2pVk8",
                                      lineFill: "#A8D83E",
                                      lines: !0,
                                      linesGap: 8,
                                      linesSpace: 24,
                                      lineThickness: 2,
                                      noteFont: {
                                        fontFamily: '"Inter Display", "Inter Display Placeholder", Inter, Arial, sans-serif',
                                        fontSize: "22px",
                                        fontStyle: "normal",
                                        fontWeight: 400,
                                        letterSpacing: "-0.015em",
                                        lineHeight: "1.45em",
                                        textAlign: "left",
                                      },
                                      noteGap: 16,
                                      noteWidth: 480,
                                      numberFont: {
                                        fontFamily: '"Inter Display", "Inter Display Placeholder", Inter, Arial, sans-serif',
                                        fontSize: "88px",
                                        fontStyle: "normal",
                                        fontWeight: 500,
                                        letterSpacing: "-0.045em",
                                        lineHeight: "0.88em",
                                        textAlign: "left",
                                      },
                                      rest: 24,
                                      rolledOpacity: 0.28,
                                      rowsGap: 20,
                                      showNumber: !0,
                                      smallFont: {
                                        fontFamily: "Inter, Arial, sans-serif",
                                        fontSize: "13px",
                                        fontStyle: "normal",
                                        fontWeight: 500,
                                        letterSpacing: "0.02em",
                                        lineHeight: "1.5em",
                                        textAlign: "left",
                                      },
                                      smoothing: 0.08,
                                      stackBelow: 900,
                                      style: { height: "100%", width: "100%" },
                                      track: "#282828",
                                      turn: 26,
                                      width: "100%",
                                      wordFont: {
                                        fontFamily: '"Inter Display", "Inter Display Placeholder", Inter, Arial, sans-serif',
                                        fontSize: "48px",
                                        fontStyle: "normal",
                                        fontWeight: 500,
                                        letterSpacing: "-0.03em",
                                        lineHeight: "1.08em",
                                        textAlign: "left",
                                      },
                                      wordNumbers: !0,
                                      wordSpacing: 2.6,
                                    }),
                                  }),
                                }),
                              }),
                            ],
                          }),
                        }),
                      }),
                      /*#__PURE__*/ o("section", {
                        "className": "framer-kvlyx5 framer-founder-section masshaw-founder-editorial",
                        "data-framer-name": "Section - Founder",
                        "aria-labelledby": "masshaw-founder-name",
                        children: /*#__PURE__*/ s("div", {
                          "className": "framer-47fbwq masshaw-founder-shell",
                          "data-framer-name": "Container",
                          children: [
                            /*#__PURE__*/ s("div", {
                              "className": "masshaw-founder-grid",
                              children: [
                                /*#__PURE__*/ s("div", {
                                  "className": "masshaw-founder-content",
                                  children: [
                                    /*#__PURE__*/ s("header", {
                                      "className": "masshaw-founder-identity",
                                      children: [
                                        /*#__PURE__*/ o("p", {
                                          "className": "masshaw-founder-eyebrow",
                                          children: "Meet the founder",
                                        }),
                                        /*#__PURE__*/ o("h2", {
                                          "className": "masshaw-founder-name",
                                          "id": "masshaw-founder-name",
                                          children: "Ali Khadar",
                                        }),
                                        /*#__PURE__*/ o("p", {
                                          "className": "masshaw-founder-role",
                                          children: "Founder & Executive Director",
                                        }),
                                        /*#__PURE__*/ o("p", {
                                          "className": "masshaw-founder-company",
                                          children: "Masshaw Events & Advertising LLP",
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ s("div", {
                                      "className": "masshaw-founder-story",
                                      children: [
                                        /*#__PURE__*/ o("h3", {
                                          "className": "masshaw-founder-lead",
                                          children: "From event coordination to event leadership.",
                                        }),
                                        /*#__PURE__*/ o("p", {
                                          "className": "masshaw-founder-bio-copy",
                                          children:
                                            "Ali Khadar founded MASSHAW in 2019, bringing his experience in event coordination, media and brand promotions into an independent events and advertising company.",
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ s("div", {
                                      "className": "masshaw-founder-actions",
                                      children: [
                                        /*#__PURE__*/ s("a", {
                                          "className": "masshaw-founder-primary",
                                          "href": "/about#professional-journey",
                                          "onClick": (e) => {
                                            const target = document.getElementById("professional-journey");
                                            if (target) {
                                              e.preventDefault();
                                              target.scrollIntoView({ behavior: "smooth", block: "start" });
                                            }
                                          },
                                          children: [
                                            "Explore his journey",
                                            /*#__PURE__*/ o("span", {
                                              "className": "masshaw-founder-link-arrow",
                                              "aria-hidden": "true",
                                              children: "↓",
                                            }),
                                          ],
                                        }),
                                        /*#__PURE__*/ s("div", {
                                          "className": "masshaw-founder-links",
                                          "aria-label": "Ali Khadar social profiles",
                                          children: [
                                            /*#__PURE__*/ s("a", {
                                              "className": "masshaw-founder-social",
                                              "href": "https://www.instagram.com/alikhadar786/",
                                              "target": "_blank",
                                              "rel": "noopener noreferrer",
                                              "aria-label": "Instagram (opens in a new tab)",
                                              children: [
                                                "Instagram",
                                                /*#__PURE__*/ o("span", {
                                                  "className": "masshaw-founder-link-arrow",
                                                  "aria-hidden": "true",
                                                  children: "↗",
                                                }),
                                              ],
                                            }),
                                            /*#__PURE__*/ s("a", {
                                              "className": "masshaw-founder-social",
                                              "href": "https://www.facebook.com/share/18Ps8euH8f/?mibextid=wwXIfr",
                                              "target": "_blank",
                                              "rel": "noopener noreferrer",
                                              "aria-label": "Facebook (opens in a new tab)",
                                              children: [
                                                "Facebook",
                                                /*#__PURE__*/ o("span", {
                                                  "className": "masshaw-founder-link-arrow",
                                                  "aria-hidden": "true",
                                                  children: "↗",
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ o("figure", {
                                  "className": "masshaw-founder-portrait",
                                  children: /*#__PURE__*/ o("div", {
                                    "className": "masshaw-founder-portrait-frame",
                                    children: /*#__PURE__*/ o("img", {
                                      "className": "masshaw-founder-image",
                                      "src": "/assets/images/masshaw-founder-corporate-portrait.png",
                                      "alt": "Ali Khadar in a beige suit in front of the MASSHAW logo wall",
                                      "width": 1415,
                                      "height": 1111,
                                      "decoding": "async",
                                      "loading": "lazy",
                                    }),
                                  }),
                                }),
                              ],
                            }),
                            /*#__PURE__*/ s("div", {
                              "className": "masshaw-founder-milestones",
                              children: [
                                /*#__PURE__*/ o("h3", {
                                  "className": "masshaw-founder-milestones-title",
                                  children: "Career highlights",
                                }),
                                /*#__PURE__*/ s("ul", {
                                  "className": "masshaw-founder-milestone-list",
                                  children: [
                                    /*#__PURE__*/ s("li", {
                                      "className": "masshaw-founder-milestone",
                                      children: [
                                        /*#__PURE__*/ o("span", {
                                          "className": "masshaw-founder-year",
                                          children: "2019",
                                        }),
                                        /*#__PURE__*/ o("h4", {
                                          "className": "masshaw-founder-milestone-role",
                                          children: "Entrepreneurship",
                                        }),
                                        /*#__PURE__*/ o("p", {
                                          "className": "masshaw-founder-milestone-detail",
                                          children: "Founded Masshaw Events & Advertising LLP.",
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ s("li", {
                                      "className": "masshaw-founder-milestone",
                                      children: [
                                        /*#__PURE__*/ o("span", {
                                          "className": "masshaw-founder-year",
                                          children: "2020–2024",
                                        }),
                                        /*#__PURE__*/ o("h4", {
                                          "className": "masshaw-founder-milestone-role",
                                          children: "Industry Leadership",
                                        }),
                                        /*#__PURE__*/ o("p", {
                                          "className": "masshaw-founder-milestone-detail",
                                          children:
                                            "TEMA leadership and TCEI Event Excellence Awards Co-Convenor.",
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ s("li", {
                                      "className": "masshaw-founder-milestone",
                                      children: [
                                        /*#__PURE__*/ o("span", {
                                          "className": "masshaw-founder-year",
                                          children: "Present",
                                        }),
                                        /*#__PURE__*/ o("h4", {
                                          "className": "masshaw-founder-milestone-role",
                                          children: "Leading MASSHAW",
                                        }),
                                        /*#__PURE__*/ o("p", {
                                          "className": "masshaw-founder-milestone-detail",
                                          children:
                                            "Events, advertising and live entertainment collaborations.",
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                      }),
                      /*#__PURE__*/ o(`div`, {
                        className: `framer-kvlyx5`,
                        "data-framer-name": `Section - History`,
                        id: `professional-journey`,
                        children: /*#__PURE__*/ s(`div`, {
                          className: `framer-47fbwq`,
                          "data-framer-name": `Container`,
                          children: [
                            /*#__PURE__*/ s(`div`, {
                              className: `framer-efzxmg`,
                              "data-framer-name": `Heading Wrapper`,
                              children: [
                                /*#__PURE__*/ o(l, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ o(t, {
                                    children: /*#__PURE__*/ o(`h2`, {
                                      className: `framer-styles-preset-1tnw7uc`,
                                      "data-styles-preset": `FpQe8aJpt`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-alignment": `start`,
                                        "--framer-text-color": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                      },
                                      children: `ALI KHADAR'S JOURNEY`,
                                    }),
                                  }),
                                  className: `framer-1stmbk5`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ o(l, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ o(t, {
                                    children: /*#__PURE__*/ o(`p`, {
                                      className: `framer-styles-preset-16vyte9`,
                                      "data-styles-preset": `Ux8syKjd1`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-alignment": `start`,
                                        "--framer-text-color": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                      },
                                      children: `From experience to enterprise`,
                                    }),
                                  }),
                                  className: `framer-16pe91c`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            /*#__PURE__*/ o(b, {
                              children: /*#__PURE__*/ o(v, {
                                className: `framer-1xieaoz-container`,
                                "data-code-component-plugin-id": `api`,
                                isAuthoredByUser: !0,
                                nodeId: `STZYF1cE8`,
                                scopeId: `ANii2oB8a`,
                                children: /*#__PURE__*/ o(y, {
                                  breakpoint: C,
                                  overrides: {
                                    pd3iqHg2s: {
                                      metaFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `14px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.01em`,
                                        lineHeight: `1.3em`,
                                        textAlign: `left`,
                                      },
                                      smallFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `14px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.01em`,
                                        lineHeight: `1.3em`,
                                        textAlign: `left`,
                                      },
                                      textFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `14px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.01em`,
                                        lineHeight: `1.3em`,
                                        textAlign: `left`,
                                      },
                                      titleFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `28px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.01em`,
                                        lineHeight: `1.3em`,
                                        textAlign: `left`,
                                      },
                                      yearFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `96px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.045em`,
                                        lineHeight: `1em`,
                                        textAlign: `left`,
                                      },
                                      yearSpacing: 96,
                                    },
                                    QWb5B2cLM: {
                                      metaFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `14px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.01em`,
                                        lineHeight: `1.3em`,
                                        textAlign: `left`,
                                      },
                                      smallFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `14px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.01em`,
                                        lineHeight: `1.3em`,
                                        textAlign: `left`,
                                      },
                                      textFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `14px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.01em`,
                                        lineHeight: `1.3em`,
                                        textAlign: `left`,
                                      },
                                      titleFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `28px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.01em`,
                                        lineHeight: `1.3em`,
                                        textAlign: `left`,
                                      },
                                      yearFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `120px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.045em`,
                                        lineHeight: `1em`,
                                        textAlign: `left`,
                                      },
                                      yearSpacing: 120,
                                    },
                                  },
                                  children: /*#__PURE__*/ o(I, {
                                    buttons: !0,
                                    color: `#F2F1ED`,
                                    earlier: `Earlier`,
                                    growthPeriod: { from: 2008, to: 2018, label: "Professional Growth" },
                                    entries: [
                                      {
                                        id: `ak2006`,
                                        ongoing: !1,
                                        place: "Dimension Event & Promotions Agency, Visakhapatnam",
                                        text: "Early work in event coordination and promotional marketing built practical experience in audience engagement.",
                                        title: "Early industry experience",
                                        to: 0,
                                        year: 2006,
                                      },
                                      {
                                        id: `ak2008`,
                                        ongoing: !1,
                                        place: "Country Club India Limited",
                                        text: "Developed experience in media, event management and customer engagement, including work with Country Club.",
                                        title: "Media & events leadership",
                                        to: 0,
                                        year: 2008,
                                      },
                                      {
                                        id: `ak2018`,
                                        ongoing: !1,
                                        place: "Independent vision",
                                        text: "Moved towards building an independent business in events and advertising.",
                                        title: "Entrepreneurial direction",
                                        to: 0,
                                        year: 2018,
                                      },
                                      {
                                        id: `ak2019`,
                                        ongoing: !1,
                                        place: "Hyderabad",
                                        text: "Masshaw Events and Advertising LLP was incorporated on 28 August 2019 in Hyderabad.",
                                        title: "Masshaw takes shape",
                                        to: 0,
                                        year: 2019,
                                      },
                                      {
                                        id: `ak2020`,
                                        ongoing: !1,
                                        place: "Telangana Event Managers Association",
                                        text: "Served as an executive member from March 2020 to May 2022, contributing to industry relationships.",
                                        title: "Executive member",
                                        to: 0,
                                        year: 2020,
                                      },
                                      {
                                        id: `ak2022`,
                                        ongoing: !1,
                                        place: "Telangana Event Managers Association",
                                        text: "Served as treasurer from May 2022 to 2024, according to his professional profile.",
                                        title: "Treasurer",
                                        to: 0,
                                        year: 2022,
                                      },
                                      {
                                        id: `akPresent`,
                                        isPresent: !0,
                                        ongoing: !0,
                                        place: "Masshaw Events & Advertising LLP",
                                        text: "Continuing to lead events, advertising and live entertainment collaborations.",
                                        title: "Leading MASSHAW",
                                        to: 0,
                                        year: /* @__PURE__ */ new Date().getFullYear(),
                                      },
                                    ],
                                    gap: 40,
                                    height: `100%`,
                                    id: `STZYF1cE8`,
                                    later: `Later`,
                                    layoutId: `STZYF1cE8`,
                                    line: `#292E29`,
                                    metaFont: {
                                      fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                      fontSize: `12px`,
                                      fontStyle: `normal`,
                                      fontWeight: 600,
                                      letterSpacing: `-0.01em`,
                                      lineHeight: `1.3em`,
                                      textAlign: `left`,
                                    },
                                    needle: `#A8D83E`,
                                    nowWord: `present`,
                                    quarterTicks: !0,
                                    smallFont: {
                                      fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                      fontSize: `12px`,
                                      fontStyle: `normal`,
                                      fontWeight: 600,
                                      letterSpacing: `-0.01em`,
                                      lineHeight: `1.3em`,
                                      textAlign: `left`,
                                    },
                                    spanColor: `#292E29`,
                                    stackBelow: 760,
                                    startAt: `First`,
                                    style: { width: `100%` },
                                    textFont: {
                                      fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                      fontSize: `12px`,
                                      fontStyle: `normal`,
                                      fontWeight: 600,
                                      letterSpacing: `-0.01em`,
                                      lineHeight: `1.3em`,
                                      textAlign: `left`,
                                    },
                                    textWidth: 440,
                                    titleCaps: !1,
                                    titleFont: {
                                      fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                      fontSize: `24px`,
                                      fontStyle: `normal`,
                                      fontWeight: 600,
                                      letterSpacing: `-0.01em`,
                                      lineHeight: `1.3em`,
                                      textAlign: `left`,
                                    },
                                    toWord: `to`,
                                    width: `100%`,
                                    yearFont: {
                                      fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                      fontSize: `144px`,
                                      fontStyle: `normal`,
                                      fontWeight: 600,
                                      letterSpacing: `-0.045em`,
                                      lineHeight: `1em`,
                                      textAlign: `left`,
                                    },
                                    yearSpacing: 207,
                                  }),
                                }),
                              }),
                            }),
                          ],
                        }),
                      }),
                      /*#__PURE__*/ o("section", {
                        className: "masshaw-featured-work-section",
                        "data-framer-name": "Section - Featured Work",
                        "aria-labelledby": "masshaw-featured-work-heading",
                        children: /*#__PURE__*/ s("div", {
                          className: "masshaw-featured-shell",
                          children: [
                            /*#__PURE__*/ s("header", {
                              className: "masshaw-featured-header",
                              children: [
                                /*#__PURE__*/ o("h2", {
                                  id: "masshaw-featured-work-heading",
                                  children: "Featured work.",
                                }),
                                /*#__PURE__*/ o("p", {
                                  children: "Selected live entertainment and concert collaborations.",
                                }),
                              ],
                            }),
                            /*#__PURE__*/ s("div", {
                              className: "masshaw-featured-grid",
                              children: [
                                /*#__PURE__*/ s("a", {
                                  className: "masshaw-featured-card",
                                  href: "/work",
                                  children: [
                                    /*#__PURE__*/ o("div", {
                                      className: "masshaw-featured-art masshaw-featured-art-full",
                                      children: /*#__PURE__*/ o("img", {
                                        src: "/assets/images/about-events/ilaiyaraaja-goa.webp",
                                        alt: "Official poster for Ilaiyaraaja Live in Goa — Live in Concert on 5 December 2026 at Bambolim Athletic Stadium, Goa",
                                        width: 717,
                                        height: 880,
                                        loading: "lazy",
                                        decoding: "async",
                                      }),
                                    }),
                                    /*#__PURE__*/ s("div", {
                                      className: "masshaw-featured-meta-wrap",
                                      children: [
                                        /*#__PURE__*/ o("h3", {
                                          className: "masshaw-featured-title",
                                          children: "Ilaiyaraaja Live in Goa",
                                        }),
                                        /*#__PURE__*/ o("p", {
                                          className: "masshaw-featured-when",
                                          children: "5 December 2026 · Goa",
                                        }),
                                        /*#__PURE__*/ o("p", {
                                          className: "masshaw-featured-role",
                                          children: "Collaboration partner",
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ s("a", {
                                  className: "masshaw-featured-card",
                                  href: "https://www.district.in/events/shreya-ghoshal-the-unstoppable-india-tour-vizag-buy-tickets",
                                  target: "_blank",
                                  rel: "noopener noreferrer",
                                  children: [
                                    /*#__PURE__*/ o("div", {
                                      className: "masshaw-featured-art masshaw-featured-art-full",
                                      children: /*#__PURE__*/ o("img", {
                                        src: "/assets/images/about-events/shreya-ghoshal-vizag.webp",
                                        alt: "Official poster for Shreya Ghoshal’s The Unstoppable India Tour at Indira Priya Darshini Stadium, Visakhapatnam, on 23 January 2027",
                                        width: 701,
                                        height: 880,
                                        loading: "lazy",
                                        decoding: "async",
                                      }),
                                    }),
                                    /*#__PURE__*/ s("div", {
                                      className: "masshaw-featured-meta-wrap",
                                      children: [
                                        /*#__PURE__*/ s("h3", {
                                          className: "masshaw-featured-title",
                                          children: [
                                            "Shreya Ghoshal Live in Vizag",
                                            /*#__PURE__*/ o("span", {
                                              className: "masshaw-featured-sub",
                                              children: "The Unstoppable India Tour",
                                            }),
                                          ],
                                        }),
                                        /*#__PURE__*/ s("p", {
                                          className: "masshaw-featured-when",
                                          children: [
                                            /*#__PURE__*/ o("time", { dateTime: "2027-01-23", children: "23 January 2027" }),
                                            " · Indira Priya Darshini Stadium, Visakhapatnam",
                                          ],
                                        }),
                                        /*#__PURE__*/ s("p", {
                                          className: "masshaw-featured-role",
                                          children: "Upcoming",
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ s("a", {
                                  className: "masshaw-featured-card",
                                  href: "/work",
                                  children: [
                                    /*#__PURE__*/ o("div", {
                                      className: "masshaw-featured-art masshaw-featured-art-full",
                                      children: /*#__PURE__*/ o("img", {
                                        src: "/assets/images/about-events/ar-rahman-hyderabad.webp",
                                        alt: "Official poster for A. R. Rahman Live in Hyderabad on 8 November 2025 at Ramoji Film City, Hyderabad",
                                        width: 700,
                                        height: 880,
                                        loading: "lazy",
                                        decoding: "async",
                                      }),
                                    }),
                                    /*#__PURE__*/ s("div", {
                                      className: "masshaw-featured-meta-wrap",
                                      children: [
                                        /*#__PURE__*/ o("h3", {
                                          className: "masshaw-featured-title",
                                          children: "A. R. Rahman Live in Hyderabad",
                                        }),
                                        /*#__PURE__*/ o("p", {
                                          className: "masshaw-featured-when",
                                          children: "8 November 2025 · Hyderabad",
                                        }),
                                        /*#__PURE__*/ o("p", {
                                          className: "masshaw-featured-role",
                                          children: "Outreach partner",
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            /*#__PURE__*/ s("a", {
                              className: "masshaw-featured-all-cta",
                              href: "/work",
                              children: [
                                /*#__PURE__*/ o("span", { children: "View all work" }),
                                /*#__PURE__*/ o("span", {
                                  className: "masshaw-featured-all-cta-arrow",
                                  "aria-hidden": "true",
                                  children: "↗",
                                }),
                              ],
                            }),
                          ],
                        }),
                      }),
                      /*#__PURE__*/ o(`div`, {
                        className: `framer-5o3btb`,
                        "data-framer-name": `Section - FAQs`,
                        children: /*#__PURE__*/ o(`div`, {
                          className: `framer-sxpegz`,
                          "data-framer-name": `Container`,
                          children: /*#__PURE__*/ s(`div`, {
                            className: `framer-rgcau5`,
                            "data-framer-name": `Row`,
                            children: [
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-1p3e3ey`,
                                "data-framer-name": `Heading`,
                                children: [
                                  /*#__PURE__*/ o(l, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ o(t, {
                                      children: /*#__PURE__*/ o(`p`, {
                                        className: `framer-styles-preset-16vyte9`,
                                        "data-styles-preset": `Ux8syKjd1`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-alignment": `start`,
                                          "--framer-text-color": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                        },
                                        children: `What people ask before they write`,
                                      }),
                                    }),
                                    className: `framer-1ihd1zn`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ o(l, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ o(t, {
                                      children: /*#__PURE__*/ o(`h2`, {
                                        className: `framer-styles-preset-1tnw7uc`,
                                        "data-styles-preset": `FpQe8aJpt`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-alignment": `start`,
                                          "--framer-text-color": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                        },
                                        children: `Frequently asked questions`,
                                      }),
                                    }),
                                    className: `framer-12vesxr`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-5sdp3j`,
                                "data-border": !0,
                                "data-framer-name": `Chest`,
                                children: [
                                  /*#__PURE__*/ o(y, {
                                    breakpoint: C,
                                    overrides: {
                                      pd3iqHg2s: {
                                        width: `calc(${p?.width || `100vw`} - 36px)`,
                                        y: (p?.y || 0) + 11531.8,
                                      },
                                      QWb5B2cLM: {
                                        width: `calc(${p?.width || `100vw`} - 64px)`,
                                        y: (p?.y || 0) + 11415.8,
                                      },
                                    },
                                    children: /*#__PURE__*/ o(b, {
                                      height: 82,
                                      width: `max((${p?.width || `100vw`} - 100px) * 3 / 4, 1px)`,
                                      y: (p?.y || 0) + 10684.8,
                                      children: /*#__PURE__*/ o(v, {
                                        className: `framer-16j4zgw-container`,
                                        nodeId: `dwKA5p2Y2`,
                                        scopeId: `ANii2oB8a`,
                                        children: /*#__PURE__*/ o(y, {
                                          breakpoint: C,
                                          overrides: { pd3iqHg2s: { variant: Y(`oiOBffXe_`) } },
                                          children: /*#__PURE__*/ o(k, {
                                            height: `100%`,
                                            id: `dwKA5p2Y2`,
                                            JWOdaWDuQ: `MASSHAW works across concept-led public celebrations, cultural festivals, live concerts, brand activations, promotional outreach and live-event collaborations.`,
                                            layoutId: `dwKA5p2Y2`,
                                            qFFiQkwk5: `What types of events does MASSHAW work on?`,
                                            style: { width: `100%` },
                                            variant: Y(`CM9ShXlkW`),
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ o(y, {
                                    breakpoint: C,
                                    overrides: {
                                      pd3iqHg2s: {
                                        width: `calc(${p?.width || `100vw`} - 36px)`,
                                        y: (p?.y || 0) + 11613.8,
                                      },
                                      QWb5B2cLM: {
                                        width: `calc(${p?.width || `100vw`} - 64px)`,
                                        y: (p?.y || 0) + 11497.8,
                                      },
                                    },
                                    children: /*#__PURE__*/ o(b, {
                                      height: 82,
                                      width: `max((${p?.width || `100vw`} - 100px) * 3 / 4, 1px)`,
                                      y: (p?.y || 0) + 10766.8,
                                      children: /*#__PURE__*/ o(v, {
                                        className: `framer-1dww12e-container`,
                                        nodeId: `kWjoaJ8gK`,
                                        scopeId: `ANii2oB8a`,
                                        children: /*#__PURE__*/ o(y, {
                                          breakpoint: C,
                                          overrides: { pd3iqHg2s: { variant: Y(`qoCek7ePK`) } },
                                          children: /*#__PURE__*/ o(k, {
                                            height: `100%`,
                                            id: `kWjoaJ8gK`,
                                            JWOdaWDuQ: `Budget depends on the brief, audience, venue, production and other requirements. Discuss your scope with the team before confirming costs.`,
                                            layoutId: `kWjoaJ8gK`,
                                            qFFiQkwk5: `How is an event budget determined?`,
                                            style: { width: `100%` },
                                            variant: Y(`jQV7UIRgI`),
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ o(y, {
                                    breakpoint: C,
                                    overrides: {
                                      pd3iqHg2s: {
                                        width: `calc(${p?.width || `100vw`} - 36px)`,
                                        y: (p?.y || 0) + 11695.8,
                                      },
                                      QWb5B2cLM: {
                                        width: `calc(${p?.width || `100vw`} - 64px)`,
                                        y: (p?.y || 0) + 11579.8,
                                      },
                                    },
                                    children: /*#__PURE__*/ o(b, {
                                      height: 82,
                                      width: `max((${p?.width || `100vw`} - 100px) * 3 / 4, 1px)`,
                                      y: (p?.y || 0) + 10848.8,
                                      children: /*#__PURE__*/ o(v, {
                                        className: `framer-1cssom3-container`,
                                        nodeId: `QYgJJx_e9`,
                                        scopeId: `ANii2oB8a`,
                                        children: /*#__PURE__*/ o(y, {
                                          breakpoint: C,
                                          overrides: { pd3iqHg2s: { variant: Y(`qoCek7ePK`) } },
                                          children: /*#__PURE__*/ o(k, {
                                            height: `100%`,
                                            id: `QYgJJx_e9`,
                                            JWOdaWDuQ: `Share the proposed location, date and requirements so MASSHAW can assess the opportunity with you.`,
                                            layoutId: `QYgJJx_e9`,
                                            qFFiQkwk5: `Can I enquire about an event outside Hyderabad?`,
                                            style: { width: `100%` },
                                            variant: Y(`jQV7UIRgI`),
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ o(y, {
                                    breakpoint: C,
                                    overrides: {
                                      pd3iqHg2s: {
                                        width: `calc(${p?.width || `100vw`} - 36px)`,
                                        y: (p?.y || 0) + 11777.8,
                                      },
                                      QWb5B2cLM: {
                                        width: `calc(${p?.width || `100vw`} - 64px)`,
                                        y: (p?.y || 0) + 11661.8,
                                      },
                                    },
                                    children: /*#__PURE__*/ o(b, {
                                      height: 82,
                                      width: `max((${p?.width || `100vw`} - 100px) * 3 / 4, 1px)`,
                                      y: (p?.y || 0) + 10930.8,
                                      children: /*#__PURE__*/ o(v, {
                                        className: `framer-fjdjts-container`,
                                        nodeId: `lVpCfIROJ`,
                                        scopeId: `ANii2oB8a`,
                                        children: /*#__PURE__*/ o(y, {
                                          breakpoint: C,
                                          overrides: { pd3iqHg2s: { variant: Y(`qoCek7ePK`) } },
                                          children: /*#__PURE__*/ o(k, {
                                            height: `100%`,
                                            id: `lVpCfIROJ`,
                                            JWOdaWDuQ: `Tell us the event objective, audience, expected attendance, location, date and any production or promotional needs.`,
                                            layoutId: `lVpCfIROJ`,
                                            qFFiQkwk5: `What should I include in an enquiry?`,
                                            style: { width: `100%` },
                                            variant: Y(`jQV7UIRgI`),
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ o(y, {
                                    breakpoint: C,
                                    overrides: {
                                      pd3iqHg2s: {
                                        width: `calc(${p?.width || `100vw`} - 36px)`,
                                        y: (p?.y || 0) + 11859.8,
                                      },
                                      QWb5B2cLM: {
                                        width: `calc(${p?.width || `100vw`} - 64px)`,
                                        y: (p?.y || 0) + 11743.8,
                                      },
                                    },
                                    children: /*#__PURE__*/ o(b, {
                                      height: 82,
                                      width: `max((${p?.width || `100vw`} - 100px) * 3 / 4, 1px)`,
                                      y: (p?.y || 0) + 11012.8,
                                      children: /*#__PURE__*/ o(v, {
                                        className: `framer-fltp7r-container`,
                                        nodeId: `BGeJ4PJ9x`,
                                        scopeId: `ANii2oB8a`,
                                        children: /*#__PURE__*/ o(y, {
                                          breakpoint: C,
                                          overrides: { pd3iqHg2s: { variant: Y(`qoCek7ePK`) } },
                                          children: /*#__PURE__*/ o(k, {
                                            height: `100%`,
                                            id: `BGeJ4PJ9x`,
                                            JWOdaWDuQ: `Yes. Share the audience, campaign goals and promotional requirements so the right scope can be discussed.`,
                                            layoutId: `BGeJ4PJ9x`,
                                            qFFiQkwk5: `Can we discuss advertising and brand promotions?`,
                                            style: { width: `100%` },
                                            variant: Y(`jQV7UIRgI`),
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ o(y, {
                                    breakpoint: C,
                                    overrides: {
                                      pd3iqHg2s: {
                                        width: `calc(${p?.width || `100vw`} - 36px)`,
                                        y: (p?.y || 0) + 11941.8,
                                      },
                                      QWb5B2cLM: {
                                        width: `calc(${p?.width || `100vw`} - 64px)`,
                                        y: (p?.y || 0) + 11825.8,
                                      },
                                    },
                                    children: /*#__PURE__*/ o(b, {
                                      height: 82,
                                      width: `max((${p?.width || `100vw`} - 100px) * 3 / 4, 1px)`,
                                      y: (p?.y || 0) + 11094.8,
                                      children: /*#__PURE__*/ o(v, {
                                        className: `framer-vbh3e4-container`,
                                        nodeId: `qEnw_pcX1`,
                                        scopeId: `ANii2oB8a`,
                                        children: /*#__PURE__*/ o(y, {
                                          breakpoint: C,
                                          overrides: { pd3iqHg2s: { variant: Y(`qoCek7ePK`) } },
                                          children: /*#__PURE__*/ o(k, {
                                            height: `100%`,
                                            id: `qEnw_pcX1`,
                                            JWOdaWDuQ: `Use the Contact page to start a project enquiry or discuss a collaboration.`,
                                            layoutId: `qEnw_pcX1`,
                                            qFFiQkwk5: `How can I get in touch with MASSHAW?`,
                                            style: { width: `100%` },
                                            variant: Y(`jQV7UIRgI`),
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                      }),
                    ],
                  }),
                }),
                /*#__PURE__*/ o(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (Ve = [
        `.framer-xOudb.framer-9c9dq4, .framer-xOudb .framer-9c9dq4 { display: block; }`,
        `.framer-xOudb.framer-1q9ngjx { align-content: center; align-items: center; background-color: var(--token-e86be319-df32-4c2f-86ba-c8055700726a); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1200px; }`,
        `.framer-xOudb .framer-vj79u6, .framer-xOudb .framer-1akptoe { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-xOudb .framer-1uw6b7d { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; height: 100vh; justify-content: space-between; overflow: var(--overflow-clip-fallback, clip); padding: 0px 44px 40px 44px; position: relative; width: 100%; }`,
        `.framer-xOudb .framer-1m7do53 { flex: none; height: 1px; left: 0px; overflow: var(--overflow-clip-fallback, clip); position: absolute; top: 0px; width: 1px; }`,
        `.framer-xOudb .framer-h0c704 { flex: none; height: auto; left: 0%; position: absolute; top: 0%; transform: translate(-50%, -50%); white-space: pre; width: auto; }`,
        `.framer-xOudb .framer-154qhue { background-color: var(--token-02d66031-c8b0-4178-a549-ddc382c6c676); flex: none; height: 1px; left: 0px; position: absolute; right: 0px; top: 0px; }`,
        `.framer-xOudb .framer-1cue2yl { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 0px; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 117%; }`,
        `.framer-xOudb .framer-5l3vwr-container, .framer-xOudb .framer-1dcfn3u-container, .framer-xOudb .framer-t9n34k-container, .framer-xOudb .framer-x3deti-container, .framer-xOudb .framer-edbeaz-container, .framer-xOudb .framer-1g82msp-container { flex: 1 0 0px; height: auto; position: relative; width: 1px; }`,
        `.framer-xOudb .framer-1qdy9y4, .framer-xOudb .framer-1bxceqm { flex: 0.5 0 0px; height: 1px; position: relative; width: 1px; }`,
        `.framer-xOudb .framer-1rmyilr { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 117%; }`,
        `.framer-xOudb .framer-o1ez0v { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: center; padding: 0px; position: relative; width: 100%; }`,
        `.framer-xOudb .framer-v63cmg { --framer-text-wrap-override: balance; flex: 1 0 0px; height: auto; max-width: 420px; opacity: 0.8; position: relative; width: 1px; }`,
        `.framer-xOudb .framer-1kqvpvp { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 400vh; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-xOudb .framer-t7fll7 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 28px; height: 100vh; justify-content: flex-start; padding: 112px 44px 44px 44px; position: sticky; top: 0px; width: 100%; }`,
        `.framer-xOudb .framer-hkedui, .framer-xOudb .framer-1kyt9h3, .framer-xOudb .framer-sua9dm, .framer-xOudb .framer-efzxmg { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; height: min-content; justify-content: space-between; padding: 0px; position: relative; width: 100%; }`,
        `.framer-xOudb .framer-23qkd, .framer-xOudb .framer-9aqekg, .framer-xOudb .framer-1dh0dh2, .framer-xOudb .framer-1mtktaf, .framer-xOudb .framer-16pe91c { flex: none; height: auto; opacity: 0.6; position: relative; white-space: pre; width: auto; }`,
        `.framer-xOudb .framer-1um7gb9, .framer-xOudb .framer-1hxsypg, .framer-xOudb .framer-yhlu8d, .framer-xOudb .framer-jsqzhf, .framer-xOudb .framer-1stmbk5 { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-xOudb .framer-12oqyai-container { flex: 1 0 0px; height: 1px; position: relative; width: 100%; }`,
        `.framer-xOudb .framer-1dcmv6k, .framer-xOudb .framer-loud8a, .framer-xOudb .framer-spcz2b, .framer-xOudb .framer-kvlyx5, .framer-xOudb .framer-f9q88r, .framer-xOudb .framer-5o3btb { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 140px 44px 160px 44px; position: relative; width: 100%; }`,
        `.framer-xOudb .framer-fyj5nc { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-xOudb .framer-12ewu3u { --border-bottom-width: 0px; --border-color: var(--token-02d66031-c8b0-4178-a549-ddc382c6c676); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-xOudb .framer-15p2hxj-container, .framer-xOudb .framer-1nzf98c-container, .framer-xOudb .framer-1v5ig2o-container, .framer-xOudb .framer-1xieaoz-container, .framer-xOudb .framer-3lwteu-container, .framer-xOudb .framer-f8pc6f-container, .framer-xOudb .framer-15fgoo1-container, .framer-xOudb .framer-1j58wpd-container, .framer-xOudb .framer-1hyis8l-container, .framer-xOudb .framer-dezkds-container, .framer-xOudb .framer-1rd4m4z-container, .framer-xOudb .framer-3ljahj-container, .framer-xOudb .framer-16j4zgw-container, .framer-xOudb .framer-1dww12e-container, .framer-xOudb .framer-1cssom3-container, .framer-xOudb .framer-fjdjts-container, .framer-xOudb .framer-fltp7r-container, .framer-xOudb .framer-vbh3e4-container { flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-xOudb .framer-4hoo3r { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 48px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-xOudb .framer-1855w3g { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-xOudb .framer-hs2khc { -webkit-backdrop-filter: blur(5px); align-content: center; align-items: center; backdrop-filter: blur(5px); background-color: var(--token-c4a980cd-c48c-4958-9ee8-cffb83f77c58, rgba(8, 8, 8, 0.6)); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; max-width: 1200px; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-xOudb .framer-hjk176-container { flex: none; height: 500px; max-width: 1200px; position: relative; width: 100%; }`,
        `.framer-xOudb .framer-1cfqeo { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-xOudb .framer-1jgz7d4-container { flex: none; height: 480px; position: relative; width: 100%; }`,
        `.framer-xOudb .framer-47fbwq { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 56px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-xOudb .framer-i04708 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 200px 44px 160px 44px; position: relative; width: 100%; }`,
        `.framer-xOudb .framer-kv1v9b { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 140px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-xOudb .framer-9saw2u { display: grid; flex: none; gap: 12px; grid-auto-rows: min-content; grid-template-columns: repeat(4, minmax(50px, 1fr)); grid-template-rows: repeat(1, min-content); height: min-content; justify-content: start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-xOudb .framer-pls98n { --framer-text-wrap-override: balance; align-self: start; flex: none; height: auto; justify-self: start; position: relative; width: 100%; }`,
        `.framer-xOudb .framer-ot3x5s, .framer-xOudb .framer-8uf05n, .framer-xOudb .framer-rgcau5 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-xOudb .framer-136t2q1 { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 30px 0px 0px 0px; position: relative; width: 1px; }`,
        `.framer-xOudb .framer-j85s05, .framer-xOudb .framer-651z9b, .framer-xOudb .framer-12vesxr { --framer-text-wrap-override: balance; flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-xOudb .framer-1dv9mbo { display: grid; flex: 3 0 0px; gap: 56px 12px; grid-auto-rows: min-content; grid-template-columns: repeat(3, minmax(50px, 1fr)); grid-template-rows: repeat(1, min-content); height: min-content; justify-content: start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-xOudb .framer-avamar-container, .framer-xOudb .framer-18vs0bc-container, .framer-xOudb .framer-gnrcqw-container { align-self: start; flex: none; height: auto; justify-self: start; position: relative; width: 100%; }`,
        `.framer-xOudb .framer-lxk2q4, .framer-xOudb .framer-sxpegz { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-xOudb .framer-15lr3qe { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 5px; height: min-content; justify-content: flex-start; padding: 22px 0px 0px 0px; position: relative; width: 1px; }`,
        `.framer-xOudb .framer-1f3medy { --framer-text-wrap-override: balance; flex: none; height: auto; max-width: 220px; opacity: 0.6; position: relative; width: 100%; }`,
        `.framer-xOudb .framer-pnoopv { --border-bottom-width: 0px; --border-color: var(--token-02d66031-c8b0-4178-a549-ddc382c6c676); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; display: flex; flex: 3 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-xOudb .framer-1p3e3ey { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-xOudb .framer-1ihd1zn { --framer-text-wrap-override: balance; flex: none; height: auto; opacity: 0.6; position: relative; width: 100%; }`,
        `.framer-xOudb .framer-5sdp3j { --border-bottom-width: 1px; --border-color: var(--token-ad177613-eb4b-4ea2-9fdf-acd896c930d3); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 0px; align-content: flex-start; align-items: flex-start; display: flex; flex: 3 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        ...he,
        ...Oe,
        ...O,
        `.framer-xOudb[data-border="true"]::after, .framer-xOudb [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-xOudb.framer-1q9ngjx { width: 810px; } .framer-xOudb .framer-1uw6b7d { height: min-content; padding: 0px 32px 48px 32px; } .framer-xOudb .framer-1akptoe { padding: 0px 0px 64px 0px; } .framer-xOudb .framer-1cue2yl { align-content: center; align-items: center; flex-direction: column; height: min-content; width: 100%; } .framer-xOudb .framer-5l3vwr-container, .framer-xOudb .framer-1dcfn3u-container, .framer-xOudb .framer-t9n34k-container, .framer-xOudb .framer-x3deti-container, .framer-xOudb .framer-edbeaz-container, .framer-xOudb .framer-1g82msp-container { flex: none; width: auto; } .framer-xOudb .framer-1rmyilr { align-content: center; align-items: center; flex-direction: column; width: 100%; } .framer-xOudb .framer-t7fll7 { padding: 104px 32px 36px 32px; } .framer-xOudb .framer-1dcmv6k, .framer-xOudb .framer-loud8a, .framer-xOudb .framer-spcz2b, .framer-xOudb .framer-kvlyx5, .framer-xOudb .framer-f9q88r, .framer-xOudb .framer-5o3btb { padding: 110px 32px 120px 32px; } .framer-xOudb .framer-fyj5nc, .framer-xOudb .framer-47fbwq { gap: 44px; } .framer-xOudb .framer-4hoo3r { gap: 40px; } .framer-xOudb .framer-hjk176-container { height: auto; } .framer-xOudb .framer-1cfqeo { gap: 32px; } .framer-xOudb .framer-1jgz7d4-container { height: 420px; } .framer-xOudb .framer-i04708 { padding: 150px 32px 110px 32px; } .framer-xOudb .framer-kv1v9b { gap: 90px; } .framer-xOudb .framer-9saw2u { grid-template-columns: repeat(2, minmax(50px, 1fr)); } .framer-xOudb .framer-ot3x5s, .framer-xOudb .framer-8uf05n, .framer-xOudb .framer-rgcau5 { flex-direction: column; gap: 28px; } .framer-xOudb .framer-136t2q1, .framer-xOudb .framer-15lr3qe { flex: none; padding: 0px; width: 100%; } .framer-xOudb .framer-1dv9mbo { flex: none; gap: 44px 12px; grid-template-columns: repeat(2, minmax(50px, 1fr)); width: 100%; } .framer-xOudb .framer-pnoopv, .framer-xOudb .framer-1p3e3ey, .framer-xOudb .framer-5sdp3j { flex: none; width: 100%; }}`,
        `@media (max-width: 809.98px) { .framer-xOudb.framer-1q9ngjx { width: 390px; } .framer-xOudb .framer-1uw6b7d { height: min-content; padding: 0px 18px 40px 18px; } .framer-xOudb .framer-1akptoe { padding: 0px 0px 64px 0px; } .framer-xOudb .framer-1cue2yl { align-content: center; align-items: center; flex-direction: column; height: min-content; width: 100%; } .framer-xOudb .framer-5l3vwr-container, .framer-xOudb .framer-1dcfn3u-container, .framer-xOudb .framer-t9n34k-container, .framer-xOudb .framer-x3deti-container, .framer-xOudb .framer-edbeaz-container, .framer-xOudb .framer-1g82msp-container { flex: none; width: auto; } .framer-xOudb .framer-1rmyilr { align-content: center; align-items: center; flex-direction: column; width: 100%; } .framer-xOudb .framer-o1ez0v { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 16px; justify-content: flex-start; } .framer-xOudb .framer-v63cmg, .framer-xOudb .framer-pnoopv, .framer-xOudb .framer-1p3e3ey, .framer-xOudb .framer-5sdp3j { flex: none; width: 100%; } .framer-xOudb .framer-t7fll7 { gap: 18px; padding: 92px 18px 28px 18px; } .framer-xOudb .framer-hkedui, .framer-xOudb .framer-1kyt9h3, .framer-xOudb .framer-sua9dm, .framer-xOudb .framer-efzxmg { justify-content: flex-start; } .framer-xOudb .framer-1dcmv6k, .framer-xOudb .framer-loud8a, .framer-xOudb .framer-spcz2b, .framer-xOudb .framer-kvlyx5, .framer-xOudb .framer-f9q88r, .framer-xOudb .framer-5o3btb { padding: 90px 18px 100px 18px; } .framer-xOudb .framer-fyj5nc { gap: 36px; } .framer-xOudb .framer-4hoo3r, .framer-xOudb .framer-47fbwq { gap: 32px; } .framer-xOudb .framer-hjk176-container { height: auto; } .framer-xOudb .framer-1cfqeo { gap: 28px; } .framer-xOudb .framer-1jgz7d4-container { height: 380px; } .framer-xOudb .framer-i04708 { padding: 110px 18px 80px 18px; } .framer-xOudb .framer-kv1v9b { gap: 70px; } .framer-xOudb .framer-9saw2u { grid-template-columns: repeat(1, minmax(50px, 1fr)); } .framer-xOudb .framer-ot3x5s, .framer-xOudb .framer-8uf05n, .framer-xOudb .framer-rgcau5 { flex-direction: column; gap: 24px; } .framer-xOudb .framer-136t2q1, .framer-xOudb .framer-15lr3qe { flex: none; padding: 0px; width: 100%; } .framer-xOudb .framer-1dv9mbo { flex: none; gap: 36px 10px; grid-template-columns: repeat(1, minmax(50px, 1fr)); width: 100%; }}`,
      ]),
      ($ = h(Be, Ve, `framer-xOudb`)),
      ($.displayName = `About`),
      ($.defaultProps = { height: 11472, width: 1200 }),
      g(
        $,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `https://framerusercontent.com/assets/gazZKZuUEtvr9ULhdA4SprP0AZ0.woff2`,
                weight: `600`,
              },
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `https://framerusercontent.com/assets/pe8RoujoPxuTZhqoNzYqHX2MXA.woff2`,
                weight: `600`,
              },
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+1F00-1FFF`,
                url: `https://framerusercontent.com/assets/teGhWnhH3bCqefKGsIsqFy3hK8.woff2`,
                weight: `600`,
              },
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+0370-03FF`,
                url: `https://framerusercontent.com/assets/qQHxgTnEk6Czu1yW4xS82HQWFOk.woff2`,
                weight: `600`,
              },
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `https://framerusercontent.com/assets/MJ3N6lfN4iP5Um8rJGqLYl03tE.woff2`,
                weight: `600`,
              },
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/PfdOpgzFf7N2Uye9JX7xRKYTgSc.woff2`,
                weight: `600`,
              },
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `https://framerusercontent.com/assets/0SEEmmWc3vovhaai4RlRQSWRrz0.woff2`,
                weight: `600`,
              },
            ],
          },
          ...R,
          ...z,
          ...B,
          ...V,
          ...Ne,
          ...H,
          ...U,
          ...W,
          ...K,
          ...p(E),
          ...p(ke),
          ...p(_e),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      ($.loader = {
        load: (e, t) =>
          ie(
            [
              () => c(L, {}, t),
              () => c(M, {}, t),
              () => c(N, {}, t),
              () => c(j, {}, t),
              () => c(k, {}, t),
              () => t.collectionUtils?.get(`XiNQ2iofv`)?.getSlugByRecordId(`MYLIKAJyK`, t.locale),
              () => t.collectionUtils?.get(`XiNQ2iofv`)?.getSlugByRecordId(`lYLJgVV28`, t.locale),
              () => t.collectionUtils?.get(`XiNQ2iofv`)?.getSlugByRecordId(`OTbjNIcnI`, t.locale),
              () => t.collectionUtils?.get(`XiNQ2iofv`)?.getSlugByRecordId(`ytcOhyGeL`, t.locale),
              () => t.collectionUtils?.get(`XiNQ2iofv`)?.getSlugByRecordId(`Ped42tMSz`, t.locale),
              () => t.collectionUtils?.get(`XiNQ2iofv`)?.getSlugByRecordId(`gAo8cma74`, t.locale),
              () => t.collectionUtils?.get(`XiNQ2iofv`)?.getSlugByRecordId(`WG5Zq823u`, t.locale),
              () => t.collectionUtils?.get(`XiNQ2iofv`)?.getSlugByRecordId(`ai9aio8Ej`, t.locale),
            ],
            t
          ),
      }),
      (He = {
        exports: {
          default: {
            type: `reactComponent`,
            name: `FramerANii2oB8a`,
            slots: [],
            annotations: {
              framerComponentViewportWidth: `true`,
              framerDisplayContentsDiv: `false`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"QWb5B2cLM":{"layout":["fixed","auto"]},"pd3iqHg2s":{"layout":["fixed","auto"]}}}`,
              framerContractVersion: `1`,
              framerImmutableVariables: `true`,
              framerIntrinsicHeight: `11472`,
              framerColorSyntax: `true`,
              framerAcceptsLayoutTemplate: `true`,
              framerLayoutTemplateFlowEffect: `true`,
              framerIntrinsicWidth: `1200`,
              framerScrollSections: `false`,
              framerAutoSizeImages: `true`,
              framerResponsiveScreen: `true`,
            },
          },
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
Ue();
export { He as __FramerMetadata__, $ as default, Pe as queryParamNames };
//# sourceMappingURL=MsTin4RAE4NGSPIX6l1RkRWIG4rrOz2oa6yNZP4UQG8.Cl2tWUv-.mjs.map
