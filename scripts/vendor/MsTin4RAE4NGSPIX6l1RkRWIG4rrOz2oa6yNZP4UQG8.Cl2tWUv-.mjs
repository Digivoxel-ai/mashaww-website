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
                                  children: `We make brands people stop for`,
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
                                            nbJ2d9xaO: `Events`,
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
                                            nbJ2d9xaO: `Collaboration`,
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
                                            nbJ2d9xaO: `Marketing`,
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
                                            nbJ2d9xaO: `Brand Building`,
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
                                            nbJ2d9xaO: `Business Development`,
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
                                            nbJ2d9xaO: `Partnerships`,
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
                                /*#__PURE__*/ o(`div`, {
                                  "aria-label": `AH Monogram`,
                                  className: `framer-ah-monogram`,
                                  children: /*#__PURE__*/ s(`svg`, {
                                    fill: `none`,
                                    height: `44`,
                                    viewBox: `0 0 64 44`,
                                    width: `64`,
                                    xmlns: `http://www.w3.org/2000/svg`,
                                    children: [
                                      /*#__PURE__*/ o(`rect`, {
                                        height: `42`,
                                        rx: `8`,
                                        stroke: `rgba(168,234,24,0.45)`,
                                        strokeWidth: `1.2`,
                                        width: `62`,
                                        x: `1`,
                                        y: `1`,
                                      }),
                                      /*#__PURE__*/ o(`path`, {
                                        d: `M13 32L21.5 12H24.5L33 32H29.6L27.5 26.8H18.5L16.4 32H13ZM19.6 24H26.4L23 15.5L19.6 24Z`,
                                        fill: `#F5F5F3`,
                                      }),
                                      /*#__PURE__*/ o(`path`, {
                                        d: `M36 32V12H39.2V20.4H48.8V12H52V32H48.8V23.2H39.2V32H36Z`,
                                        fill: `#A8EA18`,
                                      }),
                                    ],
                                  }),
                                }),
                                /*#__PURE__*/ o(`p`, {
                                  className: `framer-text framer-styles-preset-1tnw7uc framer-hero-intro-title`,
                                  dir: `auto`,
                                  children: `Driven by Vision. Built Through Experience.`,
                                }),
                                /*#__PURE__*/ o(`p`, {
                                  className: `framer-text framer-styles-preset-16vyte9 framer-hero-intro-sub`,
                                  dir: `auto`,
                                  children: `Building businesses, creating meaningful experiences and developing lasting industry relationships.`,
                                }),
                                /*#__PURE__*/ o(`p`, {
                                  className: `framer-text framer-styles-preset-16vyte9 framer-hero-intro-role`,
                                  dir: `auto`,
                                  children: `ALI KHADAR | FOUNDER & EXECUTIVE DIRECTOR`,
                                }),
                              ],
                            }),
                          }),
                        ],
                      }),
                      /*#__PURE__*/ o(`section`, {
                        className: `framer-kvlyx5 framer-founder-section`,
                        "data-framer-name": `Section - Founder`,
                        children: /*#__PURE__*/ o(`div`, {
                          className: `framer-47fbwq`,
                          "data-framer-name": `Container`,
                          children: /*#__PURE__*/ s(`div`, {
                            className: `framer-founder-grid`,
                            children: [
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-founder-content`,
                                children: [
                                  /*#__PURE__*/ o(`p`, {
                                    className: `framer-text framer-styles-preset-16vyte9 framer-founder-eyebrow`,
                                    children: `MEET OUR FOUNDER`,
                                  }),
                                  /*#__PURE__*/ o(`h2`, {
                                    className: `framer-text framer-founder-name`,
                                    children: `Ali Khadar`,
                                  }),
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-founder-role-wrap`,
                                    children: [
                                      /*#__PURE__*/ o(`p`, {
                                        className: `framer-text framer-styles-preset-1tnw7uc framer-founder-designation`,
                                        children: `Founder & Executive Director`,
                                      }),
                                      /*#__PURE__*/ o(`p`, {
                                        className: `framer-text framer-styles-preset-16vyte9 framer-founder-company`,
                                        children: `Masshaw Events & Advertising LLP`,
                                      }),
                                    ],
                                  }),
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-founder-bio`,
                                    children: [
                                      /*#__PURE__*/ o(`p`, {
                                        className: `framer-text framer-styles-preset-16vyte9 framer-founder-para`,
                                        children: `Ali Khadar is an entrepreneur and events industry professional with a career spanning event management, advertising, brand promotions, business development and corporate associations.`,
                                      }),
                                      /*#__PURE__*/ o(`p`, {
                                        className: `framer-text framer-styles-preset-16vyte9 framer-founder-para`,
                                        children: `Beginning his professional journey in 2006, he brings extensive industry experience and business understanding to the growth of Masshaw.`,
                                      }),
                                      /*#__PURE__*/ o(`p`, {
                                        className: `framer-text framer-styles-preset-16vyte9 framer-founder-para`,
                                        children: `His approach focuses on building strong industry relationships, developing business opportunities and delivering professionally coordinated events.`,
                                      }),
                                    ],
                                  }),
                                  /*#__PURE__*/ o(`a`, {
                                    className: `framer-text framer-styles-preset-16vyte9 framer-founder-cta`,
                                    href: `#professional-journey`,
                                    onClick: (e) => {
                                      e.preventDefault();
                                      const target = document.getElementById(`professional-journey`);
                                      if (target) target.scrollIntoView({ behavior: `smooth` });
                                    },
                                    children: `EXPLORE HIS JOURNEY \u2192`,
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ o(`div`, {
                                className: `framer-founder-media`,
                                children: /*#__PURE__*/ o(`div`, {
                                  className: `framer-founder-image-frame`,
                                  children: /*#__PURE__*/ o(`img`, {
                                    alt: `Ali Khadar \u2013 Founder & Executive Director, Masshaw Events & Advertising LLP`,
                                    className: `framer-founder-image`,
                                    decoding: `async`,
                                    loading: `lazy`,
                                    src: `assets/images/ali-khadar-founder.jpg`,
                                  }),
                                }),
                              }),
                            ],
                          }),
                        }),
                      }),
                      /*#__PURE__*/ o(`div`, {
                        className: `framer-1kqvpvp`,
                        "data-framer-name": `Section - Expertise`,
                        children: /*#__PURE__*/ s(`div`, {
                          className: `framer-t7fll7`,
                          "data-framer-name": `Container`,
                          children: [
                            /*#__PURE__*/ s(`div`, {
                              className: `framer-hkedui`,
                              "data-framer-name": `Heading Wrapper`,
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
                                      children: `What we bring to the table`,
                                    }),
                                  }),
                                  className: `framer-23qkd`,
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
                                      children: `Expertise`,
                                    }),
                                  }),
                                  className: `framer-1um7gb9`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            /*#__PURE__*/ o(b, {
                              children: /*#__PURE__*/ o(v, {
                                className: `framer-12oqyai-container`,
                                "data-code-component-plugin-id": `api`,
                                isAuthoredByUser: !0,
                                nodeId: `cBbS2pVk8`,
                                scopeId: `ANii2oB8a`,
                                children: /*#__PURE__*/ o(y, {
                                  breakpoint: C,
                                  overrides: {
                                    pd3iqHg2s: {
                                      linesSpace: 10,
                                      noteFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `14px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.01em`,
                                        lineHeight: `1.3em`,
                                        textAlign: `left`,
                                      },
                                      numberFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `64px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.045em`,
                                        lineHeight: `0.8em`,
                                        textAlign: `left`,
                                      },
                                      rowsGap: 32,
                                      smallFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `14px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.01em`,
                                        lineHeight: `1.3em`,
                                        textAlign: `left`,
                                      },
                                      wordFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `24px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.02em`,
                                        lineHeight: `1.15em`,
                                        textAlign: `left`,
                                      },
                                      wordSpacing: 3.8,
                                    },
                                    QWb5B2cLM: {
                                      linesSpace: 16,
                                      noteFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `14px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.01em`,
                                        lineHeight: `1.3em`,
                                        textAlign: `left`,
                                      },
                                      numberFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `96px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.045em`,
                                        lineHeight: `0.8em`,
                                        textAlign: `left`,
                                      },
                                      rowsGap: 20,
                                      smallFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `14px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.01em`,
                                        lineHeight: `1.3em`,
                                        textAlign: `left`,
                                      },
                                      wordFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `36px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.03em`,
                                        lineHeight: `1.15em`,
                                        textAlign: `left`,
                                      },
                                      wordSpacing: 3.4,
                                    },
                                  },
                                  children: /*#__PURE__*/ o(P, {
                                    color: `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                    columnsGap: 120,
                                    height: `100%`,
                                    id: `cBbS2pVk8`,
                                    items: [
                                      {
                                        id: `default-item-0`,
                                        includes: `Event planning, operations, coordination, execution`,
                                        name: `Event Management & Coordination`,
                                        note: `Planning, coordinating and delivering events through organised execution, stakeholder communication and professional event operations.`,
                                      },
                                      {
                                        id: `default-item-1`,
                                        includes: `Advertising, brand activations, promotions, BTL marketing`,
                                        name: `Advertising & Brand Promotions`,
                                        note: `Building brand visibility through promotional campaigns, brand activations, product promotions and marketing initiatives.`,
                                      },
                                      {
                                        id: `default-item-2`,
                                        includes: `Business opportunities, commercial strategy, growth`,
                                        name: `Business Development`,
                                        note: `Identifying business opportunities, developing commercial relationships and supporting organisational growth through industry experience.`,
                                      },
                                      {
                                        id: `default-item-3`,
                                        includes: `Customer relationships, marketing, brand communication`,
                                        name: `Customer Engagement & Marketing`,
                                        note: `Connecting businesses with their target audiences through customer engagement, brand communication and promotional initiatives.`,
                                      },
                                      {
                                        id: `default-item-4`,
                                        includes: `Corporate associations, partnerships, networking, collaboration`,
                                        name: `Industry Partnerships & Collaborations`,
                                        note: `Strengthening professional networks and coordinating with clients, artists, vendors, partners and creative professionals.`,
                                      },
                                    ],
                                    layoutId: `cBbS2pVk8`,
                                    lineFill: `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                    lines: !0,
                                    linesGap: 6,
                                    linesSpace: 24,
                                    lineThickness: 2,
                                    noteFont: {
                                      fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                      fontSize: `24px`,
                                      fontStyle: `normal`,
                                      fontWeight: 600,
                                      letterSpacing: `-0.01em`,
                                      lineHeight: `1.3em`,
                                      textAlign: `left`,
                                    },
                                    noteGap: 15,
                                    noteWidth: 440,
                                    numberFont: {
                                      fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                      fontSize: `120px`,
                                      fontStyle: `normal`,
                                      fontWeight: 600,
                                      letterSpacing: `-0.045em`,
                                      lineHeight: `0.8em`,
                                      textAlign: `left`,
                                    },
                                    rest: 36,
                                    rolledOpacity: 0.22,
                                    rowsGap: 200,
                                    showNumber: !0,
                                    smallFont: {
                                      fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                      fontSize: `12px`,
                                      fontStyle: `normal`,
                                      fontWeight: 600,
                                      letterSpacing: `-0.01em`,
                                      lineHeight: `1.3em`,
                                      textAlign: `left`,
                                    },
                                    smoothing: 0.09,
                                    stackBelow: 900,
                                    style: { height: `100%`, width: `100%` },
                                    track: `var(--token-02d66031-c8b0-4178-a549-ddc382c6c676)`,
                                    turn: 26,
                                    width: `100%`,
                                    wordFont: {
                                      fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                      fontSize: `52px`,
                                      fontStyle: `normal`,
                                      fontWeight: 600,
                                      letterSpacing: `-0.03em`,
                                      lineHeight: `1.15em`,
                                      textAlign: `left`,
                                    },
                                    wordNumbers: !0,
                                    wordSpacing: 3.2,
                                  }),
                                }),
                              }),
                            }),
                          ],
                        }),
                      }),
                      /*#__PURE__*/ o(`div`, {
                        className: `framer-1dcmv6k`,
                        "data-framer-name": `Section - Approach`,
                        children: /*#__PURE__*/ s(`div`, {
                          className: `framer-fyj5nc`,
                          "data-framer-name": `Container`,
                          children: [
                            /*#__PURE__*/ s(`div`, {
                              className: `framer-1kyt9h3`,
                              "data-framer-name": `Heading Wrapper`,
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
                                      children: `How we think`,
                                    }),
                                  }),
                                  className: `framer-9aqekg`,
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
                                      children: `Our approach`,
                                    }),
                                  }),
                                  className: `framer-1hxsypg`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            /*#__PURE__*/ s(`div`, {
                              className: `framer-12ewu3u`,
                              "data-border": !0,
                              "data-framer-name": `List`,
                              children: [
                                /*#__PURE__*/ o(y, {
                                  breakpoint: C,
                                  overrides: {
                                    pd3iqHg2s: {
                                      width: `calc(${p?.width || `100vw`} - 36px)`,
                                      y: (p?.y || 0) + 5592.2,
                                    },
                                    QWb5B2cLM: {
                                      width: `calc(${p?.width || `100vw`} - 64px)`,
                                      y: (p?.y || 0) + 5628.2,
                                    },
                                  },
                                  children: /*#__PURE__*/ o(b, {
                                    height: 146,
                                    width: `calc(${p?.width || `100vw`} - 88px)`,
                                    y: (p?.y || 0) + 5246.2,
                                    children: /*#__PURE__*/ o(v, {
                                      className: `framer-15p2hxj-container`,
                                      nodeId: `b3vjs1_xq`,
                                      scopeId: `ANii2oB8a`,
                                      children: /*#__PURE__*/ o(y, {
                                        breakpoint: C,
                                        overrides: {
                                          pd3iqHg2s: { variant: Y(`u5Hi4jg_p`) },
                                          QWb5B2cLM: { variant: Y(`u5Hi4jg_p`) },
                                        },
                                        children: /*#__PURE__*/ o(M, {
                                          BzhC3IOOu: `Answers first`,
                                          Gp_tDIJ79: `We ask better questions before making anything.`,
                                          height: `100%`,
                                          id: `b3vjs1_xq`,
                                          layoutId: `b3vjs1_xq`,
                                          MXVUH0XnZ: `Curiosity first`,
                                          style: { width: `100%` },
                                          variant: Y(`UP2JoWA4X`),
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
                                      y: (p?.y || 0) + 5738.2,
                                    },
                                    QWb5B2cLM: {
                                      width: `calc(${p?.width || `100vw`} - 64px)`,
                                      y: (p?.y || 0) + 5774.2,
                                    },
                                  },
                                  children: /*#__PURE__*/ o(b, {
                                    height: 146,
                                    width: `calc(${p?.width || `100vw`} - 88px)`,
                                    y: (p?.y || 0) + 5392.2,
                                    children: /*#__PURE__*/ o(v, {
                                      className: `framer-1nzf98c-container`,
                                      nodeId: `oOIIkSrHP`,
                                      scopeId: `ANii2oB8a`,
                                      children: /*#__PURE__*/ o(y, {
                                        breakpoint: C,
                                        overrides: {
                                          pd3iqHg2s: { variant: Y(`u5Hi4jg_p`) },
                                          QWb5B2cLM: { variant: Y(`u5Hi4jg_p`) },
                                        },
                                        children: /*#__PURE__*/ o(M, {
                                          BzhC3IOOu: `Make it pretty`,
                                          Gp_tDIJ79: `Every creative decision should have a reason.`,
                                          height: `100%`,
                                          id: `oOIIkSrHP`,
                                          layoutId: `oOIIkSrHP`,
                                          MXVUH0XnZ: `Make it matter`,
                                          style: { width: `100%` },
                                          variant: Y(`UP2JoWA4X`),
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
                                      y: (p?.y || 0) + 5884.2,
                                    },
                                    QWb5B2cLM: {
                                      width: `calc(${p?.width || `100vw`} - 64px)`,
                                      y: (p?.y || 0) + 5920.2,
                                    },
                                  },
                                  children: /*#__PURE__*/ o(b, {
                                    height: 146,
                                    width: `calc(${p?.width || `100vw`} - 88px)`,
                                    y: (p?.y || 0) + 5538.2,
                                    children: /*#__PURE__*/ o(v, {
                                      className: `framer-1v5ig2o-container`,
                                      nodeId: `OaWFRamqL`,
                                      scopeId: `ANii2oB8a`,
                                      children: /*#__PURE__*/ o(y, {
                                        breakpoint: C,
                                        overrides: {
                                          pd3iqHg2s: { variant: Y(`u5Hi4jg_p`) },
                                          QWb5B2cLM: { variant: Y(`u5Hi4jg_p`) },
                                        },
                                        children: /*#__PURE__*/ o(M, {
                                          BzhC3IOOu: `Good enough`,
                                          Gp_tDIJ79: `We keep refining until the work feels right.`,
                                          height: `100%`,
                                          id: `OaWFRamqL`,
                                          layoutId: `OaWFRamqL`,
                                          MXVUH0XnZ: `Never settle`,
                                          style: { width: `100%` },
                                          variant: Y(`UP2JoWA4X`),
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
                      /*#__PURE__*/ o(`div`, {
                        className: `framer-loud8a`,
                        "data-framer-name": `Section - Testimonials`,
                        children: /*#__PURE__*/ s(`div`, {
                          className: `framer-4hoo3r`,
                          "data-framer-name": `Container`,
                          children: [
                            /*#__PURE__*/ s(`div`, {
                              className: `framer-1855w3g`,
                              "data-framer-name": `Heading Wrapper`,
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
                                      children: `THE JOURNEY SO FAR`,
                                    }),
                                  }),
                                  className: `framer-1dh0dh2`,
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
                                      children: `Building the vision.`,
                                    }),
                                  }),
                                  className: `framer-yhlu8d`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            /*#__PURE__*/ o(`div`, {
                              className: `framer-hs2khc`,
                              "data-framer-name": `Rail Wrapper`,
                              children: /*#__PURE__*/ o(b, {
                                children: /*#__PURE__*/ o(v, {
                                  className: `framer-hjk176-container`,
                                  "data-code-component-plugin-id": `api`,
                                  isAuthoredByUser: !0,
                                  nodeId: `ckI1roPii`,
                                  scopeId: `ANii2oB8a`,
                                  children: /*#__PURE__*/ o(y, {
                                    breakpoint: C,
                                    overrides: {
                                      pd3iqHg2s: {
                                        brandFont: {
                                          fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                          fontSize: `14px`,
                                          fontStyle: `normal`,
                                          fontWeight: 600,
                                          letterSpacing: `-0.01em`,
                                          lineHeight: `1.3em`,
                                          textAlign: `left`,
                                        },
                                        brandHeight: 80,
                                        brandWidth: 150,
                                        quoteFont: {
                                          fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                          fontSize: `28px`,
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
                                        style: { maxWidth: `100%`, width: `100%` },
                                      },
                                      QWb5B2cLM: {
                                        brandFont: {
                                          fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                          fontSize: `14px`,
                                          fontStyle: `normal`,
                                          fontWeight: 600,
                                          letterSpacing: `-0.01em`,
                                          lineHeight: `1.3em`,
                                          textAlign: `left`,
                                        },
                                        brandWidth: 170,
                                        quoteFont: {
                                          fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                          fontSize: `28px`,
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
                                        style: { maxWidth: `100%`, width: `100%` },
                                      },
                                    },
                                    children: /*#__PURE__*/ o(F, {
                                      accent: `var(--token-de8a898b-6e5c-428e-a93e-3e4f85ab4784)`,
                                      autoplay: 0,
                                      brandFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `12px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.01em`,
                                        lineHeight: `1.3em`,
                                        textAlign: `left`,
                                      },
                                      brandHeight: 96,
                                      brandWidth: 210,
                                      clients: [
                                        {
                                          brand: `2006 \u2013 The Beginning`,
                                          id: `ak2006`,
                                          kind: `Auto`,
                                          name: `Ali Khadar`,
                                          picture: X(
                                            {
                                              pixelHeight: 1500,
                                              pixelWidth: 1200,
                                              positionX: `50%`,
                                              positionY: `15%`,
                                              src: `assets/images/ali-khadar-founder.jpg`,
                                            },
                                            `Ali Khadar \u2013 Founder & Executive Director`
                                          ),
                                          quote: `01 \u2013 2006 | THE BEGINNING \u2014 The Beginning\nAli Khadar began his professional journey with Dimension Event & Promotions Agency, gaining practical experience in advertising, brand promotions and event-related activities.\nAdvertising \u00b7 Brand Promotions \u00b7 Events`,
                                          role: `Founder & Executive Director, Masshaw Events & Advertising LLP`,
                                        },
                                        {
                                          brand: `2007 \u2013 Business Exposure`,
                                          id: `ak2007`,
                                          kind: `Auto`,
                                          name: `Ali Khadar`,
                                          picture: X(
                                            {
                                              pixelHeight: 1500,
                                              pixelWidth: 1200,
                                              positionX: `50%`,
                                              positionY: `15%`,
                                              src: `assets/images/ali-khadar-founder.jpg`,
                                            },
                                            `Ali Khadar \u2013 Founder & Executive Director`
                                          ),
                                          quote: `02 \u2013 2007 | BUSINESS EXPOSURE \u2014 Business Exposure\nExpanded his professional experience through his association with Country Club, gaining exposure to customer relationships and membership-based business operations.\nCustomer Relationships \u00b7 Business Operations`,
                                          role: `Founder & Executive Director, Masshaw Events & Advertising LLP`,
                                        },
                                        {
                                          brand: `2018 \u2013 Entrepreneurial Direction`,
                                          id: `ak2018`,
                                          kind: `Auto`,
                                          name: `Ali Khadar`,
                                          picture: X(
                                            {
                                              pixelHeight: 1500,
                                              pixelWidth: 1200,
                                              positionX: `50%`,
                                              positionY: `15%`,
                                              src: `assets/images/ali-khadar-founder.jpg`,
                                            },
                                            `Ali Khadar \u2013 Founder & Executive Director`
                                          ),
                                          quote: `03 \u2013 2018 | ENTREPRENEURIAL DIRECTION \u2014 An Independent Vision\nMoved towards an independent entrepreneurial direction, bringing together his experience in advertising, promotions and event management.\nEntrepreneurship \u00b7 Business Identity`,
                                          role: `Founder & Executive Director, Masshaw Events & Advertising LLP`,
                                        },
                                        {
                                          brand: `2019 \u2013 Masshaw`,
                                          id: `ak2019`,
                                          kind: `Auto`,
                                          name: `Ali Khadar`,
                                          picture: X(
                                            {
                                              pixelHeight: 1500,
                                              pixelWidth: 1200,
                                              positionX: `50%`,
                                              positionY: `15%`,
                                              src: `assets/images/ali-khadar-founder.jpg`,
                                            },
                                            `Ali Khadar \u2013 Founder & Executive Director`
                                          ),
                                          quote: `04 \u2013 2019 | MASSHAW \u2014 Masshaw Takes Shape\nDeveloped Masshaw as an independent business presence in the events and advertising sector, combining business promotion and event management.\nMasshaw \u00b7 Events \u00b7 Advertising`,
                                          role: `Founder & Executive Director, Masshaw Events & Advertising LLP`,
                                        },
                                        {
                                          brand: `2020 \u2013 Expanding Connections`,
                                          id: `ak2020`,
                                          kind: `Auto`,
                                          name: `Ali Khadar`,
                                          picture: X(
                                            {
                                              pixelHeight: 1500,
                                              pixelWidth: 1200,
                                              positionX: `50%`,
                                              positionY: `15%`,
                                              src: `assets/images/ali-khadar-founder.jpg`,
                                            },
                                            `Ali Khadar \u2013 Founder & Executive Director`
                                          ),
                                          quote: `05 \u2013 2020 | EXPANDING CONNECTIONS \u2014 Expanding Connections\nContinued developing business relationships and collaborative opportunities, including an association noted with Wonderla.\nBusiness Relationships \u00b7 Collaborations`,
                                          role: `Founder & Executive Director, Masshaw Events & Advertising LLP`,
                                        },
                                        {
                                          brand: `2026 \u2013 Industry Recognition`,
                                          id: `ak2026`,
                                          kind: `Auto`,
                                          name: `Ali Khadar`,
                                          picture: X(
                                            {
                                              pixelHeight: 1500,
                                              pixelWidth: 1200,
                                              positionX: `50%`,
                                              positionY: `15%`,
                                              src: `assets/images/ali-khadar-founder.jpg`,
                                            },
                                            `Ali Khadar \u2013 Founder & Executive Director`
                                          ),
                                          quote: `06 \u2013 2026 | INDUSTRY RECOGNITION \u2014 A Wider Industry Presence\nJoined WV Connect 2026 \u2013 Weddings & Films Edition, held in Hyderabad from September 1 to 3, as Conclave Director.\nWV Connect 2026 \u00b7 Conclave Director`,
                                          role: `Founder & Executive Director, Masshaw Events & Advertising LLP`,
                                        },
                                      ],
                                      color: `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                      darkInk: `var(--token-e86be319-df32-4c2f-86ba-c8055700726a)`,
                                      dotSize: 1,
                                      height: `100%`,
                                      id: `ckI1roPii`,
                                      layoutId: `ckI1roPii`,
                                      lightInk: `var(--token-938b5458-111c-4576-912a-41404028a8f1)`,
                                      line: `var(--token-02d66031-c8b0-4178-a549-ddc382c6c676)`,
                                      lineSpacing: 5,
                                      logoColor: `White`,
                                      logoHeight: 26,
                                      panel: `var(--token-c5c31ff2-846c-4f2f-bc7b-60894810cca6)`,
                                      photoStyle: `Colour`,
                                      quoteCaps: !1,
                                      quoteFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `20px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.02em`,
                                        lineHeight: `1.35em`,
                                        textAlign: `left`,
                                      },
                                      railPosition: `Right`,
                                      smallFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `12px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.01em`,
                                        lineHeight: `1.3em`,
                                        textAlign: `left`,
                                      },
                                      stackBelow: 760,
                                      style: { height: `100%`, maxWidth: `100%`, width: `100%` },
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                            }),
                          ],
                        }),
                      }),
                      /*#__PURE__*/ o(`div`, {
                        className: `framer-spcz2b`,
                        "data-framer-name": `Section - Brands`,
                        children: /*#__PURE__*/ s(`div`, {
                          className: `framer-1cfqeo`,
                          "data-framer-name": `Container`,
                          children: [
                            /*#__PURE__*/ s(`div`, {
                              className: `framer-sua9dm`,
                              "data-framer-name": `Heading Wrapper`,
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
                                      children: `A JOURNEY BUILT THROUGH EXPERIENCE`,
                                    }),
                                  }),
                                  className: `framer-1mtktaf`,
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
                                      children: `Milestones & Growth`,
                                    }),
                                  }),
                                  className: `framer-jsqzhf`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            /*#__PURE__*/ o(b, {
                              children: /*#__PURE__*/ o(v, {
                                className: `framer-1jgz7d4-container`,
                                "data-code-component-plugin-id": `api`,
                                isAuthoredByUser: !0,
                                nodeId: `j8MxCchJn`,
                                scopeId: `ANii2oB8a`,
                                children: /*#__PURE__*/ o(y, {
                                  breakpoint: C,
                                  overrides: {
                                    pd3iqHg2s: {
                                      labelFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `14px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.01em`,
                                        lineHeight: `1.3em`,
                                        textAlign: `left`,
                                      },
                                      openWidth: 214,
                                      shelfHeight: 360,
                                      spineFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `28px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.01em`,
                                        lineHeight: `1.3em`,
                                        textAlign: `left`,
                                      },
                                      spineWidth: 54,
                                      yearFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `14px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.01em`,
                                        lineHeight: `1.3em`,
                                        textAlign: `left`,
                                      },
                                    },
                                    QWb5B2cLM: {
                                      labelFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `14px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.01em`,
                                        lineHeight: `1.3em`,
                                        textAlign: `left`,
                                      },
                                      openWidth: 260,
                                      shelfHeight: 400,
                                      spineFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `28px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.01em`,
                                        lineHeight: `1.3em`,
                                        textAlign: `left`,
                                      },
                                      spineWidth: 58,
                                      yearFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `14px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.01em`,
                                        lineHeight: `1.3em`,
                                        textAlign: `left`,
                                      },
                                    },
                                  },
                                  children: /*#__PURE__*/ o(A, {
                                    align: `Center`,
                                    brands: [
                                      {
                                        height: 0,
                                        id: `akm2006`,
                                        made: `Started his professional journey with Dimension Event & Promotions Agency.`,
                                        name: `The Beginning`,
                                        sector: `Events & Promotions`,
                                        tone: `Linen`,
                                        year: `2006`,
                                      },
                                      {
                                        height: 0,
                                        id: `akm2007`,
                                        made: `Expanded professional exposure through his association with Country Club.`,
                                        name: `Country Club`,
                                        sector: `Lifestyle & Membership`,
                                        tone: `Smoke`,
                                        year: `2007`,
                                      },
                                      {
                                        height: 0,
                                        id: `akm2018`,
                                        made: `Moved towards an independent entrepreneurial direction.`,
                                        name: `New Direction`,
                                        sector: `Entrepreneurial`,
                                        tone: `Graphite`,
                                        year: `2018`,
                                      },
                                      {
                                        height: 0,
                                        id: `akm2019`,
                                        made: `Developed Masshaw as an independent business presence in the events and advertising sector.`,
                                        name: `Masshaw`,
                                        sector: `Events & Advertising`,
                                        tone: `Charcoal`,
                                        year: `2019`,
                                      },
                                      {
                                        height: 0,
                                        id: `akm2020`,
                                        made: `Continued developing business relationships and collaborative opportunities, including an association noted with Wonderla.`,
                                        name: `Expanding Connections`,
                                        sector: `Collaborations`,
                                        tone: `Linen`,
                                        year: `2020`,
                                      },
                                      {
                                        height: 0,
                                        id: `akm2026`,
                                        made: `Joined WV Connect 2026 \u2013 Weddings & Films Edition as Conclave Director.`,
                                        name: `Industry Recognition`,
                                        sector: `WV Connect 2026`,
                                        tone: `Iron`,
                                        year: `2026`,
                                      },
                                    ],
                                    charcoal: `var(--token-c5c31ff2-846c-4f2f-bc7b-60894810cca6)`,
                                    darkText: `var(--token-1c54820c-3b59-45d8-bc0a-d96f56d72dd2)`,
                                    fill: !0,
                                    firstOpen: !1,
                                    gap: 0,
                                    graphite: `var(--token-bd80d484-149b-4b00-b6b2-8643283a313a)`,
                                    height: `100%`,
                                    id: `j8MxCchJn`,
                                    iron: `var(--token-1baed765-9a81-4889-b244-7d195e2226c1)`,
                                    labelFont: {
                                      fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                      fontSize: `12px`,
                                      fontStyle: `normal`,
                                      fontWeight: 600,
                                      letterSpacing: `-0.01em`,
                                      lineHeight: `1.3em`,
                                      textAlign: `left`,
                                    },
                                    layoutId: `j8MxCchJn`,
                                    lightText: `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                    line: `var(--token-1baed765-9a81-4889-b244-7d195e2226c1)`,
                                    linen: `var(--token-3bd700ae-4477-4861-ab1f-37bef36135e0)`,
                                    maxSpine: 30,
                                    openWidth: 300,
                                    shelfHeight: 460,
                                    smoke: `var(--token-ad177613-eb4b-4ea2-9fdf-acd896c930d3)`,
                                    spineFont: {
                                      fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                      fontSize: `18px`,
                                      fontStyle: `normal`,
                                      fontWeight: 600,
                                      letterSpacing: `-0.02em`,
                                      lineHeight: `1.3em`,
                                      textAlign: `left`,
                                    },
                                    spineWidth: 64,
                                    style: { height: `100%`, width: `100%` },
                                    width: `100%`,
                                    yearFont: {
                                      fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                      fontSize: `12px`,
                                      fontStyle: `normal`,
                                      fontWeight: 600,
                                      letterSpacing: `-0.01em`,
                                      lineHeight: `1.3em`,
                                      textAlign: `left`,
                                    },
                                  }),
                                }),
                              }),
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
                                    children: /*#__PURE__*/ o(`p`, {
                                      className: `framer-styles-preset-16vyte9`,
                                      "data-styles-preset": `Ux8syKjd1`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-alignment": `start`,
                                        "--framer-text-color": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                      },
                                      children: `ALI KHADAR'S JOURNEY`,
                                    }),
                                  }),
                                  className: `framer-16pe91c`,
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
                                      children: `From Experience to Enterprise`,
                                    }),
                                  }),
                                  className: `framer-1stmbk5`,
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
                                        fontSize: `130px`,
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
                                    color: `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                    earlier: `Earlier`,
                                    entries: [
                                      {
                                        id: `ak2006`,
                                        ongoing: !1,
                                        place: `Coastal Andhra`,
                                        text: `Began his professional journey in advertising, on-ground brand activations, product promotions, and BTL marketing initiatives across Coastal Andhra.`,
                                        title: `Dimension Event & Promotions Agency`,
                                        to: 0,
                                        year: 2006,
                                      },
                                      {
                                        id: `ak2007`,
                                        ongoing: !1,
                                        place: `Lifestyle & Membership`,
                                        text: `Expanded into the lifestyle, fitness, and membership-based business sector, building expertise in customer relationships and business operations.`,
                                        title: `Country Club Association`,
                                        to: 0,
                                        year: 2007,
                                      },
                                      {
                                        id: `ak2018`,
                                        ongoing: !1,
                                        place: `Entrepreneurial Transition`,
                                        text: `Moved towards an independent entrepreneurial direction, uniting his experience across advertising, promotions, and event management.`,
                                        title: `Entrepreneurial Direction`,
                                        to: 0,
                                        year: 2018,
                                      },
                                      {
                                        id: `ak2019`,
                                        ongoing: !1,
                                        place: `Masshaw Events & Advertising LLP`,
                                        text: `Established Masshaw as an independent presence in the events and advertising sector, focused on organised execution and commercial relationships.`,
                                        title: `Masshaw`,
                                        to: 0,
                                        year: 2019,
                                      },
                                      {
                                        id: `ak2020`,
                                        ongoing: !1,
                                        place: `Corporate Collaborations`,
                                        text: `Expanded agency collaborations and corporate associations, including an association with Wonderla.`,
                                        title: `Expanding Connections`,
                                        to: 0,
                                        year: 2020,
                                      },
                                      {
                                        id: `ak2026`,
                                        ongoing: !0,
                                        place: `Hyderabad`,
                                        text: `Joined WV Connect 2026 \u2013 Weddings & Films Edition (September 1\u20133, Hyderabad) as Conclave Director.`,
                                        title: `WV Connect 2026, Conclave Director`,
                                        to: 0,
                                        year: 2026,
                                      },
                                    ],
                                    gap: 60,
                                    height: `100%`,
                                    id: `STZYF1cE8`,
                                    later: `Later`,
                                    layoutId: `STZYF1cE8`,
                                    line: `var(--token-1baed765-9a81-4889-b244-7d195e2226c1)`,
                                    metaFont: {
                                      fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                      fontSize: `12px`,
                                      fontStyle: `normal`,
                                      fontWeight: 600,
                                      letterSpacing: `-0.01em`,
                                      lineHeight: `1.3em`,
                                      textAlign: `left`,
                                    },
                                    needle: `var(--token-de8a898b-6e5c-428e-a93e-3e4f85ab4784)`,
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
                                    spanColor: `var(--token-3bd700ae-4477-4861-ab1f-37bef36135e0)`,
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
                                    textWidth: 300,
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
                                      fontSize: `176px`,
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
                      /*#__PURE__*/ o(`section`, {
                        className: `framer-kvlyx5 framer-recognition-section`,
                        "data-framer-name": `Section - Recognition`,
                        children: /*#__PURE__*/ o(`div`, {
                          className: `framer-47fbwq`,
                          "data-framer-name": `Container`,
                          children: /*#__PURE__*/ s(`div`, {
                            className: `framer-ot3x5s`,
                            "data-framer-name": `Row`,
                            children: [
                              /*#__PURE__*/ o(`div`, {
                                className: `framer-136t2q1`,
                                "data-framer-name": `Label`,
                                children: /*#__PURE__*/ o(`p`, {
                                  className: `framer-text framer-styles-preset-16vyte9 framer-recognition-eyebrow`,
                                  children: `INDUSTRY RECOGNITION`,
                                }),
                              }),
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-recognition-body`,
                                children: [
                                  /*#__PURE__*/ o(`h3`, {
                                    className: `framer-text framer-recognition-title`,
                                    children: `WV Connect 2026 \u2013 Weddings & Films Edition`,
                                  }),
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-recognition-meta`,
                                    children: [
                                      /*#__PURE__*/ o(`span`, {
                                        className: `framer-text framer-styles-preset-16vyte9`,
                                        children: `September 1\u20133, Hyderabad`,
                                      }),
                                      /*#__PURE__*/ o(`span`, {
                                        className: `framer-text framer-styles-preset-16vyte9 framer-recognition-role`,
                                        children: `Role: Conclave Director`,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                      }),
                      /*#__PURE__*/ o(`div`, {
                        className: `framer-i04708`,
                        "data-framer-name": `Section - Team`,
                        children: /*#__PURE__*/ s(`div`, {
                          className: `framer-kv1v9b`,
                          "data-framer-name": `Container`,
                          children: [
                            /*#__PURE__*/ o(`div`, {
                              className: `framer-9saw2u`,
                              "data-framer-name": `Intro`,
                              children: /*#__PURE__*/ o(l, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ o(t, {
                                  children: /*#__PURE__*/ o(`p`, {
                                    className: `framer-styles-preset-1tnw7uc`,
                                    "data-styles-preset": `FpQe8aJpt`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-alignment": `start`,
                                      "--framer-text-color": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                    },
                                    children: `Four of us share one bench in Het Zuid, in what was a frame maker’s workshop. The person who draws your mark also sets it on the box and builds the site.`,
                                  }),
                                }),
                                className: `framer-pls98n`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            }),
                            /*#__PURE__*/ s(`div`, {
                              className: `framer-ot3x5s`,
                              "data-framer-name": `Row`,
                              children: [
                                /*#__PURE__*/ o(`div`, {
                                  className: `framer-136t2q1`,
                                  "data-framer-name": `Label`,
                                  children: /*#__PURE__*/ o(l, {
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
                                        children: `At the bench`,
                                      }),
                                    }),
                                    className: `framer-j85s05`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                }),
                                /*#__PURE__*/ s(`div`, {
                                  className: `framer-1dv9mbo`,
                                  "data-framer-name": `Grid`,
                                  children: [
                                    /*#__PURE__*/ o(y, {
                                      breakpoint: C,
                                      overrides: {
                                        pd3iqHg2s: {
                                          width: `max(${p?.width || `100vw`} - 36px, 50px)`,
                                          y: (p?.y || 0) + 8626.8,
                                        },
                                        QWb5B2cLM: {
                                          width: `max((${p?.width || `100vw`} - 76px) / 2, 50px)`,
                                          y: (p?.y || 0) + 8930.8,
                                        },
                                      },
                                      children: /*#__PURE__*/ o(b, {
                                        height: 490,
                                        width: `max((max((${p?.width || `100vw`} - 100px) * 3 / 4, 1px) - 24px) / 3, 50px)`,
                                        y: (p?.y || 0) + 8874.8,
                                        children: /*#__PURE__*/ o(v, {
                                          className: `framer-avamar-container`,
                                          nodeId: `r2lFOAgIj`,
                                          scopeId: `ANii2oB8a`,
                                          children: /*#__PURE__*/ o(y, {
                                            breakpoint: C,
                                            overrides: { pd3iqHg2s: { variant: Y(`ahC046CNF`) } },
                                            children: /*#__PURE__*/ o(N, {
                                              height: `100%`,
                                              id: `r2lFOAgIj`,
                                              iPzDIIimA: `https://www.instagram.com/`,
                                              layoutId: `r2lFOAgIj`,
                                              qheyygO90: `Founder, creative direction`,
                                              style: { width: `100%` },
                                              Tr4d_CQMz: `https://www.linkedin.com/`,
                                              TvEaUPKfQ: `Tomás Reis`,
                                              variant: Y(`bfWyc10kC`),
                                              VGvtuNiOw: X(
                                                {
                                                  pixelHeight: 1920,
                                                  pixelWidth: 1280,
                                                  positionX: `56.3%`,
                                                  positionY: `24.4%`,
                                                  src: `../../assets/images/cTorObxAqa2SlR6fcxJb7AtTWyk.jpg?width=1280&height=1920`,
                                                  srcSet: `../../assets/images/cTorObxAqa2SlR6fcxJb7AtTWyk.jpg 682w,../../assets/images/cTorObxAqa2SlR6fcxJb7AtTWyk.jpg?width=1280&height=1920 1280w`,
                                                },
                                                `Portrait of Tomás Reis`
                                              ),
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
                                          width: `max(${p?.width || `100vw`} - 36px, 50px)`,
                                          y: (p?.y || 0) + 9152.8,
                                        },
                                        QWb5B2cLM: {
                                          width: `max((${p?.width || `100vw`} - 76px) / 2, 50px)`,
                                          y: (p?.y || 0) + 8930.8,
                                        },
                                      },
                                      children: /*#__PURE__*/ o(b, {
                                        height: 490,
                                        width: `max((max((${p?.width || `100vw`} - 100px) * 3 / 4, 1px) - 24px) / 3, 50px)`,
                                        y: (p?.y || 0) + 8874.8,
                                        children: /*#__PURE__*/ o(v, {
                                          className: `framer-18vs0bc-container`,
                                          nodeId: `xFAswrLzo`,
                                          scopeId: `ANii2oB8a`,
                                          children: /*#__PURE__*/ o(y, {
                                            breakpoint: C,
                                            overrides: { pd3iqHg2s: { variant: Y(`ahC046CNF`) } },
                                            children: /*#__PURE__*/ o(N, {
                                              height: `100%`,
                                              id: `xFAswrLzo`,
                                              iPzDIIimA: `https://www.instagram.com/`,
                                              layoutId: `xFAswrLzo`,
                                              qheyygO90: `Identity and type`,
                                              RsjCIfCTN: `https://www.behance.net/`,
                                              style: { width: `100%` },
                                              Tr4d_CQMz: `https://www.linkedin.com/`,
                                              TvEaUPKfQ: `Hugo Marchetti`,
                                              variant: Y(`bfWyc10kC`),
                                              VGvtuNiOw: X(
                                                {
                                                  pixelHeight: 1920,
                                                  pixelWidth: 1280,
                                                  src: `../../assets/images/yo2fYMXAlzZJGe0rzyytCZVKuE.jpg?width=1280&height=1920`,
                                                  srcSet: `../../assets/images/yo2fYMXAlzZJGe0rzyytCZVKuE.jpg 682w,../../assets/images/yo2fYMXAlzZJGe0rzyytCZVKuE.jpg?width=1280&height=1920 1280w`,
                                                },
                                                `Portrait of Hugo Marchetti`
                                              ),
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
                                          width: `max(${p?.width || `100vw`} - 36px, 50px)`,
                                          y: (p?.y || 0) + 9678.8,
                                        },
                                        QWb5B2cLM: {
                                          width: `max((${p?.width || `100vw`} - 76px) / 2, 50px)`,
                                          y: (p?.y || 0) + 9464.8,
                                        },
                                      },
                                      children: /*#__PURE__*/ o(b, {
                                        height: 490,
                                        width: `max((max((${p?.width || `100vw`} - 100px) * 3 / 4, 1px) - 24px) / 3, 50px)`,
                                        y: (p?.y || 0) + 8874.8,
                                        children: /*#__PURE__*/ o(v, {
                                          className: `framer-gnrcqw-container`,
                                          nodeId: `vE90YAG95`,
                                          scopeId: `ANii2oB8a`,
                                          children: /*#__PURE__*/ o(y, {
                                            breakpoint: C,
                                            overrides: { pd3iqHg2s: { variant: Y(`ahC046CNF`) } },
                                            children: /*#__PURE__*/ o(N, {
                                              height: `100%`,
                                              id: `vE90YAG95`,
                                              iPzDIIimA: `https://www.instagram.com/`,
                                              layoutId: `vE90YAG95`,
                                              qheyygO90: `Film and motion`,
                                              style: { width: `100%` },
                                              TvEaUPKfQ: `Duarte Lobo`,
                                              variant: Y(`bfWyc10kC`),
                                              VGvtuNiOw: X(
                                                {
                                                  pixelHeight: 1920,
                                                  pixelWidth: 1280,
                                                  src: `../../assets/images/YJaA8Pf5fXl2cupZaXYIjmbAxZM.jpg?width=1280&height=1920`,
                                                  srcSet: `../../assets/images/YJaA8Pf5fXl2cupZaXYIjmbAxZM.jpg 682w,../../assets/images/YJaA8Pf5fXl2cupZaXYIjmbAxZM.jpg?width=1280&height=1920 1280w`,
                                                },
                                                `Portrait of Duarte Lobo`
                                              ),
                                              wbYpd2T9w: `https://vimeo.com/`,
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
                          ],
                        }),
                      }),
                      /*#__PURE__*/ o(`div`, {
                        className: `framer-f9q88r`,
                        "data-framer-name": `Section - Awards`,
                        children: /*#__PURE__*/ o(`div`, {
                          className: `framer-lxk2q4`,
                          "data-framer-name": `Container`,
                          children: /*#__PURE__*/ s(`div`, {
                            className: `framer-8uf05n`,
                            "data-framer-name": `Row`,
                            children: [
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-15lr3qe`,
                                "data-framer-name": `Side`,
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
                                        children: `Point at a prize to see the work it was for.`,
                                      }),
                                    }),
                                    className: `framer-1f3medy`,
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
                                        children: `Awards`,
                                      }),
                                    }),
                                    className: `framer-651z9b`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ s(G, {
                                className: `framer-pnoopv`,
                                "data-border": !0,
                                "data-framer-name": `List`,
                                children: [
                                  /*#__PURE__*/ o(m, {
                                    links: [
                                      {
                                        href: {
                                          pathVariables: { kbOrhagx5: `velmora` },
                                          unresolvedPathSlugs: {
                                            kbOrhagx5: {
                                              collectionId: `XiNQ2iofv`,
                                              collectionItemId: `MYLIKAJyK`,
                                            },
                                          },
                                          webPageId: `JBJZbgRJf`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: {
                                          pathVariables: { kbOrhagx5: `velmora` },
                                          unresolvedPathSlugs: {
                                            kbOrhagx5: {
                                              collectionId: `XiNQ2iofv`,
                                              collectionItemId: `MYLIKAJyK`,
                                            },
                                          },
                                          webPageId: `JBJZbgRJf`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: {
                                          pathVariables: { kbOrhagx5: `velmora` },
                                          unresolvedPathSlugs: {
                                            kbOrhagx5: {
                                              collectionId: `XiNQ2iofv`,
                                              collectionItemId: `MYLIKAJyK`,
                                            },
                                          },
                                          webPageId: `JBJZbgRJf`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                    ],
                                    children: (e) =>
                                      /*#__PURE__*/ o(y, {
                                        breakpoint: C,
                                        overrides: {
                                          pd3iqHg2s: {
                                            width: `calc(${p?.width || `100vw`} - 36px)`,
                                            y: (p?.y || 0) + 10482.8,
                                          },
                                          QWb5B2cLM: {
                                            width: `calc(${p?.width || `100vw`} - 64px)`,
                                            y: (p?.y || 0) + 10322.8,
                                          },
                                        },
                                        children: /*#__PURE__*/ o(b, {
                                          height: 90,
                                          width: `max((${p?.width || `100vw`} - 100px) * 3 / 4, 1px)`,
                                          y: (p?.y || 0) + 9664.8,
                                          children: /*#__PURE__*/ o(v, {
                                            className: `framer-3lwteu-container`,
                                            nodeId: `C_GQHYNkO`,
                                            rendersWithMotion: !0,
                                            scopeId: `ANii2oB8a`,
                                            children: /*#__PURE__*/ o(y, {
                                              breakpoint: C,
                                              overrides: {
                                                pd3iqHg2s: {
                                                  GaewdPPVF: e[2],
                                                  variant: Y(`qXmR1rrow`),
                                                },
                                                QWb5B2cLM: { GaewdPPVF: e[1] },
                                              },
                                              children: /*#__PURE__*/ o(j, {
                                                EnLNETk9F: `2025`,
                                                GaewdPPVF: e[0],
                                                height: `100%`,
                                                id: `C_GQHYNkO`,
                                                layoutId: `C_GQHYNkO`,
                                                p7itlcxq6: `Silver`,
                                                pQMdyYeD1: !1,
                                                SoEBN4Ask: `Brand Impact Awards`,
                                                sP69GQPpZ: X(
                                                  {
                                                    pixelHeight: 1248,
                                                    pixelWidth: 1664,
                                                    src: `../../assets/images/IMGb75wCKA6s2FPIQDwnOYJAXs.png?width=1664&height=1248`,
                                                    srcSet: `../../assets/images/IMGb75wCKA6s2FPIQDwnOYJAXs.png 512w,../../assets/images/IMGb75wCKA6s2FPIQDwnOYJAXs.png?scale-down-to=1024&width=1664&height=1248 1024w,../../assets/images/IMGb75wCKA6s2FPIQDwnOYJAXs.png?width=1664&height=1248 1664w`,
                                                  },
                                                  `Velmora`
                                                ),
                                                style: { width: `100%` },
                                                variant: Y(`sJNNAuwPn`),
                                                width: `100%`,
                                              }),
                                            }),
                                          }),
                                        }),
                                      }),
                                  }),
                                  /*#__PURE__*/ o(m, {
                                    links: [
                                      {
                                        href: {
                                          pathVariables: { kbOrhagx5: `noctelle` },
                                          unresolvedPathSlugs: {
                                            kbOrhagx5: {
                                              collectionId: `XiNQ2iofv`,
                                              collectionItemId: `lYLJgVV28`,
                                            },
                                          },
                                          webPageId: `JBJZbgRJf`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: {
                                          pathVariables: { kbOrhagx5: `noctelle` },
                                          unresolvedPathSlugs: {
                                            kbOrhagx5: {
                                              collectionId: `XiNQ2iofv`,
                                              collectionItemId: `lYLJgVV28`,
                                            },
                                          },
                                          webPageId: `JBJZbgRJf`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: {
                                          pathVariables: { kbOrhagx5: `noctelle` },
                                          unresolvedPathSlugs: {
                                            kbOrhagx5: {
                                              collectionId: `XiNQ2iofv`,
                                              collectionItemId: `lYLJgVV28`,
                                            },
                                          },
                                          webPageId: `JBJZbgRJf`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                    ],
                                    children: (e) =>
                                      /*#__PURE__*/ o(y, {
                                        breakpoint: C,
                                        overrides: {
                                          pd3iqHg2s: {
                                            width: `calc(${p?.width || `100vw`} - 36px)`,
                                            y: (p?.y || 0) + 10572.8,
                                          },
                                          QWb5B2cLM: {
                                            width: `calc(${p?.width || `100vw`} - 64px)`,
                                            y: (p?.y || 0) + 10412.8,
                                          },
                                        },
                                        children: /*#__PURE__*/ o(b, {
                                          height: 90,
                                          width: `max((${p?.width || `100vw`} - 100px) * 3 / 4, 1px)`,
                                          y: (p?.y || 0) + 9754.8,
                                          children: /*#__PURE__*/ o(v, {
                                            className: `framer-f8pc6f-container`,
                                            nodeId: `aJy6Rq1R1`,
                                            rendersWithMotion: !0,
                                            scopeId: `ANii2oB8a`,
                                            children: /*#__PURE__*/ o(y, {
                                              breakpoint: C,
                                              overrides: {
                                                pd3iqHg2s: {
                                                  GaewdPPVF: e[2],
                                                  variant: Y(`qXmR1rrow`),
                                                },
                                                QWb5B2cLM: { GaewdPPVF: e[1] },
                                              },
                                              children: /*#__PURE__*/ o(j, {
                                                EnLNETk9F: `2024`,
                                                GaewdPPVF: e[0],
                                                height: `100%`,
                                                id: `aJy6Rq1R1`,
                                                layoutId: `aJy6Rq1R1`,
                                                p7itlcxq6: `Gold`,
                                                pQMdyYeD1: !0,
                                                SoEBN4Ask: `Pentawards`,
                                                sP69GQPpZ: X(
                                                  {
                                                    pixelHeight: 1664,
                                                    pixelWidth: 1248,
                                                    src: `../../assets/images/43rD0J3nPCKOKXXTFqUsNzyYXc.png?width=1248&height=1664`,
                                                    srcSet: `../../assets/images/43rD0J3nPCKOKXXTFqUsNzyYXc.png 768w,../../assets/images/43rD0J3nPCKOKXXTFqUsNzyYXc.png?width=1248&height=1664 1248w`,
                                                  },
                                                  `Noctelle`
                                                ),
                                                style: { width: `100%` },
                                                variant: Y(`sJNNAuwPn`),
                                                width: `100%`,
                                              }),
                                            }),
                                          }),
                                        }),
                                      }),
                                  }),
                                  /*#__PURE__*/ o(m, {
                                    links: [
                                      {
                                        href: {
                                          pathVariables: { kbOrhagx5: `halvane` },
                                          unresolvedPathSlugs: {
                                            kbOrhagx5: {
                                              collectionId: `XiNQ2iofv`,
                                              collectionItemId: `OTbjNIcnI`,
                                            },
                                          },
                                          webPageId: `JBJZbgRJf`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: {
                                          pathVariables: { kbOrhagx5: `halvane` },
                                          unresolvedPathSlugs: {
                                            kbOrhagx5: {
                                              collectionId: `XiNQ2iofv`,
                                              collectionItemId: `OTbjNIcnI`,
                                            },
                                          },
                                          webPageId: `JBJZbgRJf`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: {
                                          pathVariables: { kbOrhagx5: `halvane` },
                                          unresolvedPathSlugs: {
                                            kbOrhagx5: {
                                              collectionId: `XiNQ2iofv`,
                                              collectionItemId: `OTbjNIcnI`,
                                            },
                                          },
                                          webPageId: `JBJZbgRJf`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                    ],
                                    children: (e) =>
                                      /*#__PURE__*/ o(y, {
                                        breakpoint: C,
                                        overrides: {
                                          pd3iqHg2s: {
                                            width: `calc(${p?.width || `100vw`} - 36px)`,
                                            y: (p?.y || 0) + 10662.8,
                                          },
                                          QWb5B2cLM: {
                                            width: `calc(${p?.width || `100vw`} - 64px)`,
                                            y: (p?.y || 0) + 10502.8,
                                          },
                                        },
                                        children: /*#__PURE__*/ o(b, {
                                          height: 90,
                                          width: `max((${p?.width || `100vw`} - 100px) * 3 / 4, 1px)`,
                                          y: (p?.y || 0) + 9844.8,
                                          children: /*#__PURE__*/ o(v, {
                                            className: `framer-15fgoo1-container`,
                                            nodeId: `ub8n1u8Jq`,
                                            rendersWithMotion: !0,
                                            scopeId: `ANii2oB8a`,
                                            children: /*#__PURE__*/ o(y, {
                                              breakpoint: C,
                                              overrides: {
                                                pd3iqHg2s: {
                                                  GaewdPPVF: e[2],
                                                  variant: Y(`qXmR1rrow`),
                                                },
                                                QWb5B2cLM: { GaewdPPVF: e[1] },
                                              },
                                              children: /*#__PURE__*/ o(j, {
                                                EnLNETk9F: `2024`,
                                                GaewdPPVF: e[0],
                                                height: `100%`,
                                                id: `ub8n1u8Jq`,
                                                layoutId: `ub8n1u8Jq`,
                                                p7itlcxq6: `Silver`,
                                                pQMdyYeD1: !1,
                                                SoEBN4Ask: `Brand Impact Awards`,
                                                sP69GQPpZ: X(
                                                  {
                                                    pixelHeight: 1440,
                                                    pixelWidth: 1440,
                                                    src: `../../assets/images/BRgwo5EL6UsLRir7NOzKTNmDYEk.png?width=1440&height=1440`,
                                                    srcSet: `../../assets/images/BRgwo5EL6UsLRir7NOzKTNmDYEk.png 512w,../../assets/images/BRgwo5EL6UsLRir7NOzKTNmDYEk.png?scale-down-to=1024&width=1440&height=1440 1024w,../../assets/images/BRgwo5EL6UsLRir7NOzKTNmDYEk.png?width=1440&height=1440 1440w`,
                                                  },
                                                  `Halvane`
                                                ),
                                                style: { width: `100%` },
                                                variant: Y(`sJNNAuwPn`),
                                                width: `100%`,
                                              }),
                                            }),
                                          }),
                                        }),
                                      }),
                                  }),
                                  /*#__PURE__*/ o(m, {
                                    links: [
                                      {
                                        href: {
                                          pathVariables: { kbOrhagx5: `corvelle` },
                                          unresolvedPathSlugs: {
                                            kbOrhagx5: {
                                              collectionId: `XiNQ2iofv`,
                                              collectionItemId: `ytcOhyGeL`,
                                            },
                                          },
                                          webPageId: `JBJZbgRJf`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: {
                                          pathVariables: { kbOrhagx5: `corvelle` },
                                          unresolvedPathSlugs: {
                                            kbOrhagx5: {
                                              collectionId: `XiNQ2iofv`,
                                              collectionItemId: `ytcOhyGeL`,
                                            },
                                          },
                                          webPageId: `JBJZbgRJf`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: {
                                          pathVariables: { kbOrhagx5: `corvelle` },
                                          unresolvedPathSlugs: {
                                            kbOrhagx5: {
                                              collectionId: `XiNQ2iofv`,
                                              collectionItemId: `ytcOhyGeL`,
                                            },
                                          },
                                          webPageId: `JBJZbgRJf`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                    ],
                                    children: (e) =>
                                      /*#__PURE__*/ o(y, {
                                        breakpoint: C,
                                        overrides: {
                                          pd3iqHg2s: {
                                            width: `calc(${p?.width || `100vw`} - 36px)`,
                                            y: (p?.y || 0) + 10752.8,
                                          },
                                          QWb5B2cLM: {
                                            width: `calc(${p?.width || `100vw`} - 64px)`,
                                            y: (p?.y || 0) + 10592.8,
                                          },
                                        },
                                        children: /*#__PURE__*/ o(b, {
                                          height: 90,
                                          width: `max((${p?.width || `100vw`} - 100px) * 3 / 4, 1px)`,
                                          y: (p?.y || 0) + 9934.8,
                                          children: /*#__PURE__*/ o(v, {
                                            className: `framer-1j58wpd-container`,
                                            nodeId: `GkL07XEoE`,
                                            rendersWithMotion: !0,
                                            scopeId: `ANii2oB8a`,
                                            children: /*#__PURE__*/ o(y, {
                                              breakpoint: C,
                                              overrides: {
                                                pd3iqHg2s: {
                                                  GaewdPPVF: e[2],
                                                  variant: Y(`qXmR1rrow`),
                                                },
                                                QWb5B2cLM: { GaewdPPVF: e[1] },
                                              },
                                              children: /*#__PURE__*/ o(j, {
                                                EnLNETk9F: `2024`,
                                                GaewdPPVF: e[0],
                                                height: `100%`,
                                                id: `GkL07XEoE`,
                                                layoutId: `GkL07XEoE`,
                                                p7itlcxq6: `Certificate`,
                                                pQMdyYeD1: !1,
                                                SoEBN4Ask: `Type Directors Club`,
                                                sP69GQPpZ: X(
                                                  {
                                                    pixelHeight: 1080,
                                                    pixelWidth: 1920,
                                                    src: `../../assets/images/muXSyHMzzSAConBri0jqS6cqBMU.png?width=1920&height=1080`,
                                                    srcSet: `../../assets/images/muXSyHMzzSAConBri0jqS6cqBMU.png 512w,../../assets/images/muXSyHMzzSAConBri0jqS6cqBMU.png?scale-down-to=1024&width=1920&height=1080 1024w,../../assets/images/muXSyHMzzSAConBri0jqS6cqBMU.png?width=1920&height=1080 1920w`,
                                                  },
                                                  `Corvelle`
                                                ),
                                                style: { width: `100%` },
                                                variant: Y(`sJNNAuwPn`),
                                                width: `100%`,
                                              }),
                                            }),
                                          }),
                                        }),
                                      }),
                                  }),
                                  /*#__PURE__*/ o(m, {
                                    links: [
                                      {
                                        href: {
                                          pathVariables: { kbOrhagx5: `ondessa` },
                                          unresolvedPathSlugs: {
                                            kbOrhagx5: {
                                              collectionId: `XiNQ2iofv`,
                                              collectionItemId: `Ped42tMSz`,
                                            },
                                          },
                                          webPageId: `JBJZbgRJf`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: {
                                          pathVariables: { kbOrhagx5: `ondessa` },
                                          unresolvedPathSlugs: {
                                            kbOrhagx5: {
                                              collectionId: `XiNQ2iofv`,
                                              collectionItemId: `Ped42tMSz`,
                                            },
                                          },
                                          webPageId: `JBJZbgRJf`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: {
                                          pathVariables: { kbOrhagx5: `ondessa` },
                                          unresolvedPathSlugs: {
                                            kbOrhagx5: {
                                              collectionId: `XiNQ2iofv`,
                                              collectionItemId: `Ped42tMSz`,
                                            },
                                          },
                                          webPageId: `JBJZbgRJf`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                    ],
                                    children: (e) =>
                                      /*#__PURE__*/ o(y, {
                                        breakpoint: C,
                                        overrides: {
                                          pd3iqHg2s: {
                                            width: `calc(${p?.width || `100vw`} - 36px)`,
                                            y: (p?.y || 0) + 10842.8,
                                          },
                                          QWb5B2cLM: {
                                            width: `calc(${p?.width || `100vw`} - 64px)`,
                                            y: (p?.y || 0) + 10682.8,
                                          },
                                        },
                                        children: /*#__PURE__*/ o(b, {
                                          height: 90,
                                          width: `max((${p?.width || `100vw`} - 100px) * 3 / 4, 1px)`,
                                          y: (p?.y || 0) + 10024.8,
                                          children: /*#__PURE__*/ o(v, {
                                            className: `framer-1hyis8l-container`,
                                            nodeId: `XsOoSIrN4`,
                                            rendersWithMotion: !0,
                                            scopeId: `ANii2oB8a`,
                                            children: /*#__PURE__*/ o(y, {
                                              breakpoint: C,
                                              overrides: {
                                                pd3iqHg2s: {
                                                  GaewdPPVF: e[2],
                                                  variant: Y(`qXmR1rrow`),
                                                },
                                                QWb5B2cLM: { GaewdPPVF: e[1] },
                                              },
                                              children: /*#__PURE__*/ o(j, {
                                                EnLNETk9F: `2023`,
                                                GaewdPPVF: e[0],
                                                height: `100%`,
                                                id: `XsOoSIrN4`,
                                                layoutId: `XsOoSIrN4`,
                                                p7itlcxq6: `Featured`,
                                                pQMdyYeD1: !1,
                                                SoEBN4Ask: `Creative Review Annual`,
                                                sP69GQPpZ: X(
                                                  {
                                                    pixelHeight: 1080,
                                                    pixelWidth: 1920,
                                                    src: `../../assets/images/ihmm5mXdtUqHn1rv2o48diwm0.png?width=1920&height=1080`,
                                                    srcSet: `../../assets/images/ihmm5mXdtUqHn1rv2o48diwm0.png 512w,../../assets/images/ihmm5mXdtUqHn1rv2o48diwm0.png?scale-down-to=1024&width=1920&height=1080 1024w,../../assets/images/ihmm5mXdtUqHn1rv2o48diwm0.png?width=1920&height=1080 1920w`,
                                                  },
                                                  `Ondessa`
                                                ),
                                                style: { width: `100%` },
                                                variant: Y(`sJNNAuwPn`),
                                                width: `100%`,
                                              }),
                                            }),
                                          }),
                                        }),
                                      }),
                                  }),
                                  /*#__PURE__*/ o(m, {
                                    links: [
                                      {
                                        href: {
                                          pathVariables: { kbOrhagx5: `lumarie` },
                                          unresolvedPathSlugs: {
                                            kbOrhagx5: {
                                              collectionId: `XiNQ2iofv`,
                                              collectionItemId: `gAo8cma74`,
                                            },
                                          },
                                          webPageId: `JBJZbgRJf`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: {
                                          pathVariables: { kbOrhagx5: `lumarie` },
                                          unresolvedPathSlugs: {
                                            kbOrhagx5: {
                                              collectionId: `XiNQ2iofv`,
                                              collectionItemId: `gAo8cma74`,
                                            },
                                          },
                                          webPageId: `JBJZbgRJf`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: {
                                          pathVariables: { kbOrhagx5: `lumarie` },
                                          unresolvedPathSlugs: {
                                            kbOrhagx5: {
                                              collectionId: `XiNQ2iofv`,
                                              collectionItemId: `gAo8cma74`,
                                            },
                                          },
                                          webPageId: `JBJZbgRJf`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                    ],
                                    children: (e) =>
                                      /*#__PURE__*/ o(y, {
                                        breakpoint: C,
                                        overrides: {
                                          pd3iqHg2s: {
                                            width: `calc(${p?.width || `100vw`} - 36px)`,
                                            y: (p?.y || 0) + 10932.8,
                                          },
                                          QWb5B2cLM: {
                                            width: `calc(${p?.width || `100vw`} - 64px)`,
                                            y: (p?.y || 0) + 10772.8,
                                          },
                                        },
                                        children: /*#__PURE__*/ o(b, {
                                          height: 90,
                                          width: `max((${p?.width || `100vw`} - 100px) * 3 / 4, 1px)`,
                                          y: (p?.y || 0) + 10114.8,
                                          children: /*#__PURE__*/ o(v, {
                                            className: `framer-dezkds-container`,
                                            nodeId: `BtvPlv8M8`,
                                            rendersWithMotion: !0,
                                            scopeId: `ANii2oB8a`,
                                            children: /*#__PURE__*/ o(y, {
                                              breakpoint: C,
                                              overrides: {
                                                pd3iqHg2s: {
                                                  GaewdPPVF: e[2],
                                                  variant: Y(`qXmR1rrow`),
                                                },
                                                QWb5B2cLM: { GaewdPPVF: e[1] },
                                              },
                                              children: /*#__PURE__*/ o(j, {
                                                EnLNETk9F: `2022`,
                                                GaewdPPVF: e[0],
                                                height: `100%`,
                                                id: `BtvPlv8M8`,
                                                layoutId: `BtvPlv8M8`,
                                                p7itlcxq6: `Gold`,
                                                pQMdyYeD1: !0,
                                                SoEBN4Ask: `European Design Awards`,
                                                sP69GQPpZ: X(
                                                  {
                                                    pixelHeight: 1080,
                                                    pixelWidth: 1920,
                                                    src: `../../assets/images/gN8Ofp5um7KU4xwIX7ISFcyQo2c.png?width=1920&height=1080`,
                                                    srcSet: `../../assets/images/gN8Ofp5um7KU4xwIX7ISFcyQo2c.png 512w,../../assets/images/gN8Ofp5um7KU4xwIX7ISFcyQo2c.png?scale-down-to=1024&width=1920&height=1080 1024w,../../assets/images/gN8Ofp5um7KU4xwIX7ISFcyQo2c.png?width=1920&height=1080 1920w`,
                                                  },
                                                  `Lumarie`
                                                ),
                                                style: { width: `100%` },
                                                variant: Y(`sJNNAuwPn`),
                                                width: `100%`,
                                              }),
                                            }),
                                          }),
                                        }),
                                      }),
                                  }),
                                  /*#__PURE__*/ o(m, {
                                    links: [
                                      {
                                        href: {
                                          pathVariables: { kbOrhagx5: `folienne` },
                                          unresolvedPathSlugs: {
                                            kbOrhagx5: {
                                              collectionId: `XiNQ2iofv`,
                                              collectionItemId: `WG5Zq823u`,
                                            },
                                          },
                                          webPageId: `JBJZbgRJf`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: {
                                          pathVariables: { kbOrhagx5: `folienne` },
                                          unresolvedPathSlugs: {
                                            kbOrhagx5: {
                                              collectionId: `XiNQ2iofv`,
                                              collectionItemId: `WG5Zq823u`,
                                            },
                                          },
                                          webPageId: `JBJZbgRJf`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: {
                                          pathVariables: { kbOrhagx5: `folienne` },
                                          unresolvedPathSlugs: {
                                            kbOrhagx5: {
                                              collectionId: `XiNQ2iofv`,
                                              collectionItemId: `WG5Zq823u`,
                                            },
                                          },
                                          webPageId: `JBJZbgRJf`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                    ],
                                    children: (e) =>
                                      /*#__PURE__*/ o(y, {
                                        breakpoint: C,
                                        overrides: {
                                          pd3iqHg2s: {
                                            width: `calc(${p?.width || `100vw`} - 36px)`,
                                            y: (p?.y || 0) + 11022.8,
                                          },
                                          QWb5B2cLM: {
                                            width: `calc(${p?.width || `100vw`} - 64px)`,
                                            y: (p?.y || 0) + 10862.8,
                                          },
                                        },
                                        children: /*#__PURE__*/ o(b, {
                                          height: 90,
                                          width: `max((${p?.width || `100vw`} - 100px) * 3 / 4, 1px)`,
                                          y: (p?.y || 0) + 10204.8,
                                          children: /*#__PURE__*/ o(v, {
                                            className: `framer-1rd4m4z-container`,
                                            nodeId: `gHmFCiY7N`,
                                            rendersWithMotion: !0,
                                            scopeId: `ANii2oB8a`,
                                            children: /*#__PURE__*/ o(y, {
                                              breakpoint: C,
                                              overrides: {
                                                pd3iqHg2s: {
                                                  GaewdPPVF: e[2],
                                                  variant: Y(`qXmR1rrow`),
                                                },
                                                QWb5B2cLM: { GaewdPPVF: e[1] },
                                              },
                                              children: /*#__PURE__*/ o(j, {
                                                EnLNETk9F: `2021`,
                                                GaewdPPVF: e[0],
                                                height: `100%`,
                                                id: `gHmFCiY7N`,
                                                layoutId: `gHmFCiY7N`,
                                                p7itlcxq6: `Commended`,
                                                pQMdyYeD1: !1,
                                                SoEBN4Ask: `Pentawards`,
                                                sP69GQPpZ: X(
                                                  {
                                                    pixelHeight: 1080,
                                                    pixelWidth: 1920,
                                                    src: `../../assets/images/cNPDiqEC39SSnUp74Bqb4oS4HZc.png?width=1920&height=1080`,
                                                    srcSet: `../../assets/images/cNPDiqEC39SSnUp74Bqb4oS4HZc.png 512w,../../assets/images/cNPDiqEC39SSnUp74Bqb4oS4HZc.png?scale-down-to=1024&width=1920&height=1080 1024w,../../assets/images/cNPDiqEC39SSnUp74Bqb4oS4HZc.png?width=1920&height=1080 1920w`,
                                                  },
                                                  `Folienne`
                                                ),
                                                style: { width: `100%` },
                                                variant: Y(`sJNNAuwPn`),
                                                width: `100%`,
                                              }),
                                            }),
                                          }),
                                        }),
                                      }),
                                  }),
                                  /*#__PURE__*/ o(m, {
                                    links: [
                                      {
                                        href: {
                                          pathVariables: { kbOrhagx5: `olivane` },
                                          unresolvedPathSlugs: {
                                            kbOrhagx5: {
                                              collectionId: `XiNQ2iofv`,
                                              collectionItemId: `ai9aio8Ej`,
                                            },
                                          },
                                          webPageId: `JBJZbgRJf`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: {
                                          pathVariables: { kbOrhagx5: `olivane` },
                                          unresolvedPathSlugs: {
                                            kbOrhagx5: {
                                              collectionId: `XiNQ2iofv`,
                                              collectionItemId: `ai9aio8Ej`,
                                            },
                                          },
                                          webPageId: `JBJZbgRJf`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: {
                                          pathVariables: { kbOrhagx5: `olivane` },
                                          unresolvedPathSlugs: {
                                            kbOrhagx5: {
                                              collectionId: `XiNQ2iofv`,
                                              collectionItemId: `ai9aio8Ej`,
                                            },
                                          },
                                          webPageId: `JBJZbgRJf`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                    ],
                                    children: (e) =>
                                      /*#__PURE__*/ o(y, {
                                        breakpoint: C,
                                        overrides: {
                                          pd3iqHg2s: {
                                            width: `calc(${p?.width || `100vw`} - 36px)`,
                                            y: (p?.y || 0) + 11112.8,
                                          },
                                          QWb5B2cLM: {
                                            width: `calc(${p?.width || `100vw`} - 64px)`,
                                            y: (p?.y || 0) + 10952.8,
                                          },
                                        },
                                        children: /*#__PURE__*/ o(b, {
                                          height: 90,
                                          width: `max((${p?.width || `100vw`} - 100px) * 3 / 4, 1px)`,
                                          y: (p?.y || 0) + 10294.8,
                                          children: /*#__PURE__*/ o(v, {
                                            className: `framer-3ljahj-container`,
                                            nodeId: `scJIsSUlw`,
                                            rendersWithMotion: !0,
                                            scopeId: `ANii2oB8a`,
                                            children: /*#__PURE__*/ o(y, {
                                              breakpoint: C,
                                              overrides: {
                                                pd3iqHg2s: {
                                                  GaewdPPVF: e[2],
                                                  variant: Y(`qXmR1rrow`),
                                                },
                                                QWb5B2cLM: { GaewdPPVF: e[1] },
                                              },
                                              children: /*#__PURE__*/ o(j, {
                                                EnLNETk9F: `2020`,
                                                GaewdPPVF: e[0],
                                                height: `100%`,
                                                id: `scJIsSUlw`,
                                                layoutId: `scJIsSUlw`,
                                                p7itlcxq6: `Wood Pencil`,
                                                pQMdyYeD1: !1,
                                                SoEBN4Ask: `D&AD`,
                                                sP69GQPpZ: X(
                                                  {
                                                    pixelHeight: 1080,
                                                    pixelWidth: 810,
                                                    src: `../../assets/images/JJsNf8dIxgSyNbWSS0PTdYVqTkM.png?width=810&height=1080`,
                                                    srcSet: `../../assets/images/JJsNf8dIxgSyNbWSS0PTdYVqTkM.png 768w,../../assets/images/JJsNf8dIxgSyNbWSS0PTdYVqTkM.png?width=810&height=1080 810w`,
                                                  },
                                                  `Olivane`
                                                ),
                                                style: { width: `100%` },
                                                variant: Y(`sJNNAuwPn`),
                                                width: `100%`,
                                              }),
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
                                            JWOdaWDuQ: `An identity takes six to eight weeks from the first workshop to the final files. A website adds four to six.`,
                                            layoutId: `dwKA5p2Y2`,
                                            qFFiQkwk5: `How long does a project take?`,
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
                                            JWOdaWDuQ: `Most projects start at €25,000. After the first call we send a fixed quote, and it only changes if the brief does.`,
                                            layoutId: `kWjoaJ8gK`,
                                            qFFiQkwk5: `Where does a budget start?`,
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
                                            JWOdaWDuQ: `Most of our clients are abroad. We meet in person for the first workshop and on a call every week after that.`,
                                            layoutId: `QYgJJx_e9`,
                                            qFFiQkwk5: `Do you produce destination events worldwide?`,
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
                                            JWOdaWDuQ: `The people on this page. One of the founders leads every project, from the first call through to the launch.`,
                                            layoutId: `lVpCfIROJ`,
                                            qFFiQkwk5: `Who will we work with?`,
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
                                            JWOdaWDuQ: `A month of fixes at no cost. After that, a monthly retainer keeps us on hand for small updates and new pages.`,
                                            layoutId: `BGeJ4PJ9x`,
                                            qFFiQkwk5: `What happens after launch?`,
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
                                            JWOdaWDuQ: `You do, once the last invoice is paid: every source file, with the font and image licences in your name.`,
                                            layoutId: `qEnw_pcX1`,
                                            qFFiQkwk5: `Who owns the work?`,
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
