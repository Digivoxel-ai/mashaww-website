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
                                /*#__PURE__*/ o(`div`, { className: `masshaw-hero-rule`, "aria-hidden": true }),
                                /*#__PURE__*/ o(`p`, {
                                  className: `framer-text framer-styles-preset-1tnw7uc framer-hero-intro-title`,
                                  dir: `auto`,
                                  children: `Events. Advertising. Meaningful experiences.`,
                                }),
                                /*#__PURE__*/ o(`p`, {
                                  className: `framer-text framer-styles-preset-16vyte9 framer-hero-intro-sub`,
                                  dir: `auto`,
                                  children: `Bringing brands and audiences together.`,
                                }),
                              ],
                            }),
                          }),
                        ],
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
                                /*#__PURE__*/ s("header", {
                                  "className": "masshaw-founder-identity",
                                  children: [
                                    /*#__PURE__*/ o("p", {
                                      "className": "masshaw-founder-eyebrow",
                                      children: "Meet our founder",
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
                                /*#__PURE__*/ o("figure", {
                                  "className": "masshaw-founder-portrait",
                                  children: /*#__PURE__*/ o("div", {
                                    "className": "masshaw-founder-portrait-frame",
                                    children: /*#__PURE__*/ o("img", {
                                      "className": "masshaw-founder-image",
                                      "src": "assets/images/ali-khadar-founder.jpg",
                                      "alt": "Ali Khadar, founder and executive director of MASSHAW",
                                      "decoding": "async",
                                      "loading": "lazy",
                                    }),
                                  }),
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
                                      children: "Ali Khadar built his career in event coordination, media and brand promotions, including roles at Ramoji Film City and Country Club India Limited. In 2019, he established Masshaw in Hyderabad, bringing his industry experience and professional relationships into an independent events and advertising company.",
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ s("div", {
                                  "className": "masshaw-founder-actions",
                                  children: [
                                    /*#__PURE__*/ s("a", {
                                      "className": "masshaw-founder-primary",
                                      "href": "#professional-journey",
                                      children: [
                                        "Explore his journey",
                                        /*#__PURE__*/ o("span", {
                                          "className": "masshaw-founder-link-arrow",
                                          "aria-hidden": "true",
                                          children: "↗",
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
                                          children: "Founded MASSHAW",
                                        }),
                                        /*#__PURE__*/ o("p", {
                                          "className": "masshaw-founder-milestone-detail",
                                          children: "Masshaw Events & Advertising LLP, Hyderabad",
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ s("li", {
                                      "className": "masshaw-founder-milestone",
                                      children: [
                                        /*#__PURE__*/ o("span", {
                                          "className": "masshaw-founder-year",
                                          children: "2020–24",
                                        }),
                                        /*#__PURE__*/ o("h4", {
                                          "className": "masshaw-founder-milestone-role",
                                          children: "Association leadership",
                                        }),
                                        /*#__PURE__*/ o("p", {
                                          "className": "masshaw-founder-milestone-detail",
                                          children: "Executive member (2020–22) and treasurer (2022–24), Telangana Event Managers Association",
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ s("li", {
                                      "className": "masshaw-founder-milestone",
                                      children: [
                                        /*#__PURE__*/ o("span", {
                                          "className": "masshaw-founder-year",
                                          children: "2026",
                                        }),
                                        /*#__PURE__*/ o("h4", {
                                          "className": "masshaw-founder-milestone-role",
                                          children: "Conclave Director",
                                        }),
                                        /*#__PURE__*/ o("p", {
                                          "className": "masshaw-founder-milestone-detail",
                                          children: "WV Connect – Weddings & Films Edition",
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
                                      children: `From concept to showtime`,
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
                                      children: `Event expertise`,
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
                                        fontSize: `16px`,
                                        fontStyle: `normal`,
                                        fontWeight: 500,
                                        letterSpacing: `-0.01em`,
                                        lineHeight: `1.45em`,
                                        textAlign: `left`,
                                      },
                                      numberFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `52px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.045em`,
                                        lineHeight: `0.8em`,
                                        textAlign: `left`,
                                      },
                                      rowsGap: 32,
                                      smallFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `13px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.01em`,
                                        lineHeight: `1.5em`,
                                        textAlign: `left`,
                                      },
                                      wordFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `26px`,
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
                                        fontSize: `18px`,
                                        fontStyle: `normal`,
                                        fontWeight: 500,
                                        letterSpacing: `-0.01em`,
                                        lineHeight: `1.45em`,
                                        textAlign: `left`,
                                      },
                                      numberFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `76px`,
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
                                        lineHeight: `1.5em`,
                                        textAlign: `left`,
                                      },
                                      wordFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `40px`,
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
                                    columnsGap: 92,
                                    height: `100%`,
                                    id: `cBbS2pVk8`,
                                    items: [
                                      {
                                        id: `default-item-0`,
                                        includes: `Venue coordination · Event planning · On-site management`,
                                        name: `Event Management`,
                                        note: `From the first brief to the final guest departure, we coordinate venues, suppliers, schedules and on-site operations around your event objectives.`,
                                      },
                                      {
                                        id: `default-item-1`,
                                        includes: `Staging · Audio & lighting · Technical coordination`,
                                        name: `Live Production`,
                                        note: `We translate an event concept into a live setting, coordinating stage design, lighting, sound and technical rehearsals to support the show.`,
                                      },
                                      {
                                        id: `default-item-2`,
                                        includes: `Conferences · Conclaves · Product launches`,
                                        name: `Corporate Events`,
                                        note: `We bring business audiences together through professionally organised conferences, conclaves and launches, coordinating agenda flow, speakers and guest logistics.`,
                                      },
                                      {
                                        id: `default-item-3`,
                                        includes: `Promotional events · Product showcases · Audience engagement`,
                                        name: `Brand Activations`,
                                        note: `We take brands directly to their audiences through live promotional experiences, product demonstrations and interactive engagements.`,
                                      },
                                      {
                                        id: `default-item-4`,
                                        includes: `Artist coordination · Event programming · Show flow`,
                                        name: `Live Entertainment`,
                                        note: `We coordinate entertainment programming, artist requirements and backstage teams so performances fit the event, venue and audience.`,
                                      },
                                    ],
                                    layoutId: `cBbS2pVk8`,
                                    lineFill: `#A8EA18`,
                                    lines: !0,
                                    linesGap: 6,
                                    linesSpace: 24,
                                    lineThickness: 2,
                                    noteFont: {
                                      fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                      fontSize: `23px`,
                                      fontStyle: `normal`,
                                      fontWeight: 500,
                                      letterSpacing: `-0.01em`,
                                      lineHeight: `1.4em`,
                                      textAlign: `left`,
                                    },
                                    noteGap: 15,
                                    noteWidth: 480,
                                    numberFont: {
                                      fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                      fontSize: `98px`,
                                      fontStyle: `normal`,
                                      fontWeight: 600,
                                      letterSpacing: `-0.045em`,
                                      lineHeight: `0.8em`,
                                      textAlign: `left`,
                                    },
                                    rest: 36,
                                    rolledOpacity: 0.32,
                                    rowsGap: 20,
                                    showNumber: !0,
                                    smallFont: {
                                      fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                      fontSize: `14px`,
                                      fontStyle: `normal`,
                                      fontWeight: 600,
                                      letterSpacing: `-0.01em`,
                                      lineHeight: `1.5em`,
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
                                      fontSize: `60px`,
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
                                          BzhC3IOOu: `Assumptions`,
                                          Gp_tDIJ79: `Begin with the purpose, audience and practical requirements.`,
                                          height: `100%`,
                                          id: `b3vjs1_xq`,
                                          layoutId: `b3vjs1_xq`,
                                          MXVUH0XnZ: `Understand`,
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
                                          BzhC3IOOu: `Decoration`,
                                          Gp_tDIJ79: `Shape ideas around the brand and the people it wants to reach.`,
                                          height: `100%`,
                                          id: `oOIIkSrHP`,
                                          layoutId: `oOIIkSrHP`,
                                          MXVUH0XnZ: `Create`,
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
                                          BzhC3IOOu: `Shortcuts`,
                                          Gp_tDIJ79: `Coordinate the details, people and delivery from brief to event.`,
                                          height: `100%`,
                                          id: `OaWFRamqL`,
                                          layoutId: `OaWFRamqL`,
                                          MXVUH0XnZ: `Execute`,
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
                                          brand: "2006 – Early industry experience",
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
                                          quote: "His early experience included senior event coordination at Ramoji Film City, promotions and audience engagement.",
                                          role: `Founder & Executive Director, Masshaw Events & Advertising LLP`,
                                        },
                                        {
                                          brand: "2008 – Media & events leadership",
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
                                          quote: "Developed experience in media, event management and customer-focused business operations at Country Club.",
                                          role: `Founder & Executive Director, Masshaw Events & Advertising LLP`,
                                        },
                                        {
                                          brand: "2018 – Entrepreneurial direction",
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
                                          quote: "Moved towards building an independent business in events and advertising.",
                                          role: `Founder & Executive Director, Masshaw Events & Advertising LLP`,
                                        },
                                        {
                                          brand: "2019 – Masshaw takes shape",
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
                                          quote: "Masshaw Events and Advertising LLP was incorporated on 28 August 2019 in Hyderabad.",
                                          role: `Founder & Executive Director, Masshaw Events & Advertising LLP`,
                                        },
                                        {
                                          brand: "2020 – Industry leadership",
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
                                          quote: "Executive member from 2020 to 2022, followed by treasurer from 2022 to 2024.",
                                          role: `Founder & Executive Director, Masshaw Events & Advertising LLP`,
                                        },
                                        {
                                          brand: "2026 – WV Connect 2026",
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
                                          quote: "Served as Conclave Director for WV Connect 2026 – Weddings & Films Edition, 1–3 September.",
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
                                        height: 0, id: `akm2006`,
                                        made: "Early experience in event coordination and brand promotions.", name: "Early experience",
                                        sector: "Events & promotions", tone: `Linen`, year: `2006`,
                                      },
                                      {
                                        height: 0, id: `akm2008`,
                                        made: "Media and event leadership, membership and customer engagement.", name: "Country Club",
                                        sector: "Media & events", tone: `Smoke`, year: `2008`,
                                      },
                                      {
                                        height: 0, id: `akm2018`,
                                        made: "Development of an independent entrepreneurial direction.", name: "New direction",
                                        sector: "Entrepreneurship", tone: `Graphite`, year: `2018`,
                                      },
                                      {
                                        height: 0, id: `akm2019`,
                                        made: "Established in Hyderabad in 2019.", name: "Masshaw",
                                        sector: "Events & advertising", tone: `Charcoal`, year: `2019`,
                                      },
                                      {
                                        height: 0, id: `akm2020`,
                                        made: "Executive member 2020–2022; treasurer 2022–2024.", name: "Industry leadership",
                                        sector: "Association roles", tone: `Linen`, year: `2020`,
                                      },
                                      {
                                        height: 0, id: `akm2026`,
                                        made: "Conclave Director, Weddings & Films Edition.", name: "WV Connect",
                                        sector: "Industry engagement", tone: `Iron`, year: `2026`,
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
                                        place: "Events & promotions",
                                        text: "His early experience included senior event coordination at Ramoji Film City, promotions and audience engagement.",
                                        title: "Early industry experience",
                                        to: 0,
                                        year: 2006,
                                      },
                                      {
                                        id: `ak2008`,
                                        ongoing: !1,
                                        place: "Country Club India Limited",
                                        text: "Developed experience in media, event management and customer-focused business operations at Country Club.",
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
                                        id: `ak2026`,
                                        ongoing: !1,
                                        place: "Hyderabad",
                                        text: "Served as Conclave Director for WV Connect 2026 – Weddings & Films Edition, 1–3 September.",
                                        title: "WV Connect 2026",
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
                        "data-framer-name": `Section - Team`, hidden: true, "aria-hidden": true,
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
                        "data-framer-name": `Section - Awards`, hidden: true, "aria-hidden": true,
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
                                            JWOdaWDuQ: `Planning time depends on the event format, venue, scale and requirements. Share your intended date when making an enquiry.`,
                                            layoutId: `dwKA5p2Y2`,
                                            qFFiQkwk5: `How much planning time does an event need?`,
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
        ".framer-founder-section{border-top:1px solid var(--token-ad177613-eb4b-4ea2-9fdf-acd896c930d3)}.framer-founder-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;align-items:center;width:100%}.framer-founder-content{display:flex;flex-direction:column;align-items:flex-start;gap:16px;animation:founderFadeUp .7s cubic-bezier(.22,1,.36,1) both}.framer-founder-section .framer-founder-eyebrow{--framer-text-color:#a8ea18;color:#a8ea18;letter-spacing:.12em;text-transform:uppercase;font-size:12px;font-weight:600}.framer-founder-section .framer-founder-name{font-family:\"Inter Display\",\"Inter Display Placeholder\",sans-serif;font-size:clamp(40px,5vw,68px);font-weight:600;line-height:1.05em;letter-spacing:-0.03em;--framer-text-color:#f5f5f3;color:#f5f5f3}.framer-founder-role-wrap{display:flex;flex-direction:column;gap:4px}.framer-founder-section .framer-founder-designation{--framer-text-color:#f5f5f3;color:#f5f5f3;font-weight:600}.framer-founder-section .framer-founder-company{--framer-text-color:#a8ea18;color:#a8ea18;font-weight:500}.framer-founder-bio{display:flex;flex-direction:column;gap:10px;max-width:600px}.framer-founder-section .framer-founder-para{--framer-text-color:#f5f5f3;color:#f5f5f3;opacity:.85;font-weight:400;line-height:1.55em;font-size:15px}.framer-founder-section .framer-founder-cta{display:inline-flex;align-items:center;gap:8px;margin-top:4px;--framer-text-color:#a8ea18;--framer-link-text-color:#a8ea18;--framer-link-hover-text-color:#a8ea18;color:#a8ea18;text-decoration:none;letter-spacing:.08em;font-size:12px;font-weight:600;transition:opacity .25s ease,transform .25s ease}.framer-founder-section .framer-founder-cta:hover{opacity:.85;transform:translateX(4px)}.framer-founder-media{width:100%;display:flex;justify-content:flex-start;animation:founderFadeUp .85s cubic-bezier(.22,1,.36,1) both}.framer-founder-image-frame{width:100%;max-width:580px;aspect-ratio:4/5;overflow:hidden;border-radius:4px;background:#070907}.framer-founder-image{width:100%;height:100%;display:block;object-fit:cover;object-position:center top}.framer-recognition-section{border-top:1px solid var(--token-ad177613-eb4b-4ea2-9fdf-acd896c930d3);padding-top:96px;padding-bottom:96px}.framer-recognition-section .framer-recognition-eyebrow{--framer-text-color:#a8ea18;color:#a8ea18;letter-spacing:.12em;text-transform:uppercase;font-size:12px;font-weight:600}.framer-recognition-body{flex:3 0 0;width:1px;display:flex;flex-direction:column;gap:12px;padding-top:24px}.framer-recognition-section .framer-recognition-title{font-family:\"Inter Display\",\"Inter Display Placeholder\",sans-serif;font-size:clamp(24px,2.8vw,36px);font-weight:600;line-height:1.2em;letter-spacing:-0.02em;--framer-text-color:#f5f5f3;color:#f5f5f3}.framer-recognition-meta{display:flex;flex-wrap:wrap;gap:12px 24px;--framer-text-color:#f5f5f3;color:#f5f5f3;opacity:.85}.framer-recognition-section .framer-recognition-meta span{--framer-text-color:#f5f5f3;color:#f5f5f3}.framer-recognition-section .framer-recognition-role{--framer-text-color:#a8ea18!important;color:#a8ea18!important;opacity:1}@keyframes founderFadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}@media(max-width:1199.98px){.framer-founder-grid{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:36px}.framer-recognition-body{flex:none;width:100%;padding-top:0}}@media(max-width:809.98px){.framer-1jgz7d4-container{overflow-x:auto!important;-webkit-overflow-scrolling:touch}.framer-founder-grid{grid-template-columns:1fr;gap:32px}.framer-founder-media{order:-1;justify-content:flex-start}.framer-founder-image-frame{max-width:100%;aspect-ratio:4/5}.framer-recognition-section{padding-top:72px;padding-bottom:72px}}\n/* MASSHAW About — scoped editorial refinement */\n.framer-xOudb .framer-1uw6b7d {height:auto!important;min-height:100vh;min-height:100svh;justify-content:space-between;gap:clamp(52px,8vh,110px);padding-bottom:clamp(40px,6vh,72px)!important}\n.framer-xOudb .framer-1akptoe {width:100%;min-width:0;flex-shrink:0}\n.framer-xOudb .framer-1akptoe .framer-1cue2yl,.framer-xOudb .framer-1akptoe .framer-1rmyilr {box-sizing:border-box;width:100%!important;padding:0!important;display:flex;flex-flow:row nowrap;align-items:flex-start;justify-content:space-between;gap:0;overflow:visible}\n.framer-xOudb .framer-1akptoe .framer-1cue2yl {height:0}\n.framer-xOudb .framer-1akptoe .framer-1rmyilr {height:auto}\n.framer-xOudb .framer-1akptoe :is(.framer-5l3vwr-container,.framer-1dcfn3u-container,.framer-t9n34k-container,.framer-x3deti-container,.framer-edbeaz-container,.framer-1g82msp-container) {padding:0!important;flex:1 1 0!important;width:0!important;min-width:0;display:flex;justify-content:center}\n.framer-xOudb .framer-1akptoe .framer-fDprH.framer-th4wxr {width:100%!important;max-width:100%;min-width:0;align-items:center}\n.framer-xOudb .framer-1akptoe .framer-fDprH .framer-fa7r7a {width:max-content!important;max-width:100%;align-items:center}\n.framer-xOudb .framer-1akptoe .framer-fDprH .framer-1i3hhvt {box-sizing:border-box;width:max-content!important;max-width:100%;padding:clamp(4px,.42vw,9px) clamp(10px,1.15vw,23px)!important;overflow:visible}\n.framer-xOudb .framer-1akptoe .framer-fDprH .framer-s5xsj9 {max-width:100%;width:max-content;white-space:nowrap!important;text-align:center!important}\n.framer-xOudb .framer-1akptoe .framer-fDprH .framer-s5xsj9 p.framer-text {--framer-font-size-scale:1!important;--framer-font-size:clamp(34px,4.15vw,83px)!important;font-size:clamp(34px,4.15vw,83px)!important;--framer-line-height:1!important;line-height:1.06!important;letter-spacing:-.065em;white-space:nowrap!important}\n.framer-xOudb .framer-o1ez0v {justify-content:center;align-items:center;width:100%;padding:0!important}\n.framer-xOudb .framer-v63cmg.framer-hero-intro-block {display:flex;flex-direction:column;flex:none;align-items:center;text-align:center;width:min(100%,640px)!important;max-width:640px;margin:0 auto;gap:13px;opacity:1}\n.framer-xOudb .masshaw-hero-rule {width:32px;height:2px;background:#a8ea18;margin-bottom:5px}\n.framer-xOudb .framer-hero-intro-block .framer-hero-intro-title {--framer-text-alignment:center;--framer-text-color:#f5f5f3!important;color:#f5f5f3!important;font-size:clamp(18px,1.4vw,24px)!important;line-height:1.3;font-weight:600;text-wrap:balance}\n.framer-xOudb .framer-hero-intro-block .framer-hero-intro-sub {--framer-text-alignment:center;--framer-text-color:#a9aba7!important;color:#a9aba7!important;font-size:clamp(14px,1.02vw,18px)!important;line-height:1.5;font-weight:400}\n.framer-xOudb .framer-founder-section .framer-founder-grid {gap:clamp(32px,6vw,104px)}\n.framer-xOudb .framer-founder-section .framer-founder-bio {gap:14px;max-width:52ch}\n.framer-xOudb .framer-founder-section .framer-founder-para {font-size:clamp(15px,1.1vw,19px);line-height:1.65;opacity:.88}\n.framer-xOudb .framer-founder-section .framer-founder-name {font-size:clamp(46px,6vw,108px);letter-spacing:-.055em;line-height:1.02}\n.framer-xOudb .framer-founder-section .framer-founder-image-frame {border:1px solid #2b3026;border-radius:2px}\n.framer-xOudb .masshaw-founder-socials {display:flex;gap:24px;flex-wrap:wrap;margin-top:8px;align-items:center}\n.framer-xOudb .masshaw-founder-socials a {display:inline-flex;gap:6px;align-items:center;color:#f5f5f3;text-decoration:none;font:500 14px/1.4 Inter,Arial,sans-serif;border-bottom:1px solid #494e45;padding-bottom:4px;transition:color .2s,border-color .2s}\n.framer-xOudb .masshaw-founder-socials a:hover,.framer-xOudb .masshaw-founder-socials a:focus-visible {color:#a8ea18;border-color:#a8ea18}\n.framer-xOudb .masshaw-founder-socials a:focus-visible {outline:2px solid #a8ea18;outline-offset:5px}\n.framer-xOudb [hidden][data-framer-name=\"Section - Team\"],.framer-xOudb [hidden][data-framer-name=\"Section - Awards\"]{display:none!important}\n.framer-xOudb #professional-journey {scroll-margin-top:115px}\n.framer-xOudb .framer-1xieaoz-container [aria-live=\"polite\"] p {font-size:clamp(13px,1.04vw,16px)!important;line-height:1.55!important;max-width:42ch!important}\n.framer-xOudb .framer-1xieaoz-container [aria-live=\"polite\"] h3 {font-size:clamp(20px,2vw,32px)!important}\n@media (max-width:1199.98px){\n .framer-xOudb .framer-1uw6b7d {min-height:0;padding-top:30px!important;padding-bottom:60px!important;gap:48px}\n .framer-xOudb .framer-1akptoe {padding-bottom:0!important;gap:22px}\n .framer-xOudb .framer-1akptoe .framer-1cue2yl,.framer-xOudb .framer-1akptoe .framer-1rmyilr {height:auto;gap:10px}\n .framer-xOudb .framer-1akptoe .framer-1qdy9y4,.framer-xOudb .framer-1akptoe .framer-1bxceqm {display:none!important}\n .framer-xOudb .framer-1akptoe .framer-1cue2yl .framer-1gwjj1x-container > div {height:clamp(100px,13vw,130px)!important}\n .framer-xOudb .framer-1akptoe .framer-1rmyilr .framer-1gwjj1x-container > div {height:36px!important}\n .framer-xOudb .framer-1akptoe .framer-fDprH .framer-s5xsj9 p.framer-text {font-size:clamp(29px,4.1vw,46px)!important;--framer-font-size:clamp(29px,4.1vw,46px)!important}\n}\n@media (max-width:809.98px){\n .framer-xOudb .framer-1uw6b7d {padding-top:30px!important;padding-bottom:48px!important;gap:38px}\n .framer-xOudb .framer-1akptoe {gap:10px}\n .framer-xOudb .framer-1akptoe .framer-1cue2yl,.framer-xOudb .framer-1akptoe .framer-1rmyilr {gap:8px}\n .framer-xOudb .framer-1akptoe .framer-1cue2yl .framer-1gwjj1x-container > div {height:94px!important}\n .framer-xOudb .framer-1akptoe .framer-1rmyilr .framer-1gwjj1x-container > div {height:24px!important}\n .framer-xOudb .framer-1akptoe .framer-fDprH .framer-1i3hhvt {padding:5px clamp(5px,1.7vw,12px)!important}\n .framer-xOudb .framer-1akptoe .framer-fDprH .framer-s5xsj9 p.framer-text {font-size:clamp(17px,5.2vw,34px)!important;--framer-font-size:clamp(17px,5.2vw,34px)!important}\n .framer-xOudb .framer-founder-section .framer-founder-grid {grid-template-columns:minmax(0,1fr);gap:34px}\n .framer-xOudb .framer-founder-section .framer-founder-bio {max-width:none}\n}\n@media(prefers-reduced-motion:reduce){\n .framer-xOudb .framer-founder-content,.framer-xOudb .framer-founder-media {animation:none!important}\n .framer-xOudb .masshaw-founder-socials a {transition:none}\n}\n",
        "\n/* About: event expertise only */\n.framer-xOudb [data-framer-name=\"Section - Expertise\"] {height:320vh;}\n.framer-xOudb [data-framer-name=\"Section - Expertise\"] .framer-23qkd p {--framer-text-color:#a8ea18!important;color:#a8ea18!important;}\n.framer-xOudb [data-framer-name=\"Section - Expertise\"] [aria-live=\"polite\"] p {text-wrap:pretty!important;}\n.framer-xOudb [data-framer-name=\"Section - Expertise\"] [aria-live=\"polite\"] p+p {opacity:.76!important;}\n@media (max-width:959px){\n .framer-xOudb [data-framer-name=\"Section - Expertise\"] {height:300vh;}\n .framer-xOudb [data-framer-name=\"Section - Expertise\"] .ssr-variant > div {grid-template-columns:minmax(0,1fr)!important;grid-template-rows:minmax(130px,1fr) auto auto!important;column-gap:0!important;}\n .framer-xOudb [data-framer-name=\"Section - Expertise\"] .ssr-variant > div > div:first-child {min-height:130px!important;}\n}\n",
        "\n/* About founder: editorial profile. No rules target other sections. */\n.framer-xOudb .masshaw-founder-editorial {box-sizing:border-box;position:relative;width:100%;padding:clamp(72px,8vw,144px) clamp(20px,5vw,88px) clamp(64px,7vw,116px)!important;background:radial-gradient(ellipse at 83% 23%,rgba(119,149,61,.065),transparent 47%),#0b0c0a;border-top:1px solid #30362b;color:#f5f5f3;font-family:\"Inter Display\",\"Inter Display Placeholder\",Inter,Arial,sans-serif;}\n.framer-xOudb .masshaw-founder-editorial .masshaw-founder-shell {box-sizing:border-box;display:flex;flex-direction:column;align-items:stretch;max-width:1380px;width:100%;margin:0 auto;gap:clamp(42px,5vw,76px);padding:0!important;}\n.framer-xOudb .masshaw-founder-editorial .masshaw-founder-grid {display:grid;width:100%;min-width:0;grid-template-columns:minmax(0,1.12fr) minmax(0,.88fr);grid-template-areas:\"identity portrait\" \"story portrait\" \"actions portrait\";grid-template-rows:auto auto 1fr;column-gap:clamp(44px,7vw,112px);row-gap:clamp(22px,2.6vw,40px);align-items:start;}\n.framer-xOudb .masshaw-founder-editorial :is(h2,h3,h4,p,figure,ul,li){margin:0;padding:0;box-sizing:border-box;}\n.framer-xOudb .masshaw-founder-editorial .masshaw-founder-identity {grid-area:identity;min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:10px;}\n.framer-xOudb .masshaw-founder-editorial .masshaw-founder-eyebrow {color:#a8ea18;letter-spacing:.12em;text-transform:uppercase;font-size:12px;line-height:1.4;font-weight:600;display:flex;align-items:center;gap:12px;}\n.framer-xOudb .masshaw-founder-editorial .masshaw-founder-eyebrow:before {content:\"\";width:26px;height:1px;background:#a8ea18;display:block;}\n.framer-xOudb .masshaw-founder-editorial .masshaw-founder-name {color:#f5f5f3;font-size:clamp(48px,6.8vw,112px);line-height:.99;letter-spacing:-.06em;font-weight:600;margin:10px 0 7px;overflow-wrap:normal;}\n.framer-xOudb .masshaw-founder-editorial .masshaw-founder-role {font-size:clamp(17px,1.5vw,22px);font-weight:600;line-height:1.35;color:#f5f5f3;}\n.framer-xOudb .masshaw-founder-editorial .masshaw-founder-company {font-size:clamp(14px,1.1vw,17px);line-height:1.45;color:#a8ea18;}\n.framer-xOudb .masshaw-founder-editorial .masshaw-founder-portrait {grid-area:portrait;position:relative;align-self:stretch;min-width:0;display:flex;align-items:stretch;}\n.framer-xOudb .masshaw-founder-editorial .masshaw-founder-portrait-frame {position:relative;width:100%;min-height:0;aspect-ratio:4/5;max-height:680px;align-self:center;margin:0;overflow:hidden;background:#111610;border:1px solid #33392d;}\n.framer-xOudb .masshaw-founder-editorial .masshaw-founder-portrait-frame:after {content:\"\";position:absolute;pointer-events:none;inset:0;box-shadow:inset 0 -40px 95px rgba(4,7,3,.33);border-bottom:2px solid #a8ea18;}\n.framer-xOudb .masshaw-founder-editorial .masshaw-founder-image {display:block;width:100%;height:100%;object-fit:cover;object-position:50% 22%;filter:saturate(.17) contrast(1.04);transition:filter .55s ease,transform .75s cubic-bezier(.22,1,.36,1);}\n@media(hover:hover) and (pointer:fine){.framer-xOudb .masshaw-founder-editorial .masshaw-founder-portrait:hover .masshaw-founder-image{filter:saturate(.82) contrast(1.02);transform:scale(1.025);}}\n.framer-xOudb .masshaw-founder-editorial .masshaw-founder-story {grid-area:story;min-width:0;display:grid;gap:17px;align-content:start;max-width:620px;}\n.framer-xOudb .masshaw-founder-editorial .masshaw-founder-lead {font-size:clamp(24px,2.35vw,38px);font-weight:500;letter-spacing:-.035em;line-height:1.16;color:#f5f5f3;text-wrap:balance;}\n.framer-xOudb .masshaw-founder-editorial .masshaw-founder-bio-copy {font-size:clamp(16px,1.35vw,19px);font-weight:400;line-height:1.65;color:#bbc1b6;max-width:61ch;}\n.framer-xOudb .masshaw-founder-editorial .masshaw-founder-actions {grid-area:actions;display:flex;align-items:flex-start;flex-wrap:wrap;gap:20px 26px;min-width:0;align-self:start;}\n.framer-xOudb .masshaw-founder-editorial .masshaw-founder-primary {background:#a8ea18;color:#10150a;border:1px solid #a8ea18;display:inline-flex;gap:24px;align-items:center;justify-content:space-between;min-height:48px;padding:12px 19px;text-decoration:none;font-size:15px;line-height:1.3;font-weight:600;transition:background .2s,color .2s;}\n.framer-xOudb .masshaw-founder-editorial .masshaw-founder-primary:hover {background:transparent;color:#a8ea18;}\n.framer-xOudb .masshaw-founder-editorial .masshaw-founder-links {display:flex;flex-wrap:wrap;align-items:center;gap:20px;padding-top:12px;}\n.framer-xOudb .masshaw-founder-editorial .masshaw-founder-social {display:inline-flex;gap:7px;align-items:center;font-size:14px;line-height:1.45;font-weight:500;color:#e5e8e1;text-decoration:none;padding-bottom:5px;border-bottom:1px solid #444d3b;transition:color .2s,border-color .2s;}\n.framer-xOudb .masshaw-founder-editorial .masshaw-founder-social:hover {color:#a8ea18;border-color:#a8ea18;}\n.framer-xOudb .masshaw-founder-editorial .masshaw-founder-link-arrow {font-size:1.1em;line-height:1;}\n.framer-xOudb .masshaw-founder-editorial a:focus-visible {outline:2px solid #d1ff78;outline-offset:5px;}\n.framer-xOudb .masshaw-founder-editorial .masshaw-founder-milestones {border-top:1px solid #363d30;padding-top:22px;min-width:0;display:grid;gap:22px;}\n.framer-xOudb .masshaw-founder-editorial .masshaw-founder-milestones-title {font-size:14px;font-weight:500;color:#aeb6a8;line-height:1.35;}\n.framer-xOudb .masshaw-founder-editorial .masshaw-founder-milestone-list {display:grid;grid-template-columns:1fr 1.2fr 1fr;list-style:none;gap:0;}\n.framer-xOudb .masshaw-founder-editorial .masshaw-founder-milestone {display:grid;align-content:start;gap:9px;min-width:0;padding:2px clamp(18px,3vw,42px) 6px;position:relative;border-left:1px solid #33392d;}\n.framer-xOudb .masshaw-founder-editorial .masshaw-founder-milestone:first-child {border-left:0;padding-left:0;}\n.framer-xOudb .masshaw-founder-editorial .masshaw-founder-milestone:last-child {padding-right:0;}\n.framer-xOudb .masshaw-founder-editorial .masshaw-founder-year {color:#a8ea18;font-size:clamp(31px,3.55vw,54px);font-weight:500;line-height:1.05;letter-spacing:-.047em;font-variant-numeric:tabular-nums;}\n.framer-xOudb .masshaw-founder-editorial .masshaw-founder-milestone-role {color:#f5f5f3;font-size:clamp(17px,1.55vw,23px);line-height:1.25;font-weight:600;letter-spacing:-.022em;}\n.framer-xOudb .masshaw-founder-editorial .masshaw-founder-milestone-detail {color:#b6bdaf;font-size:14px;line-height:1.55;max-width:38ch;}\n@media(max-width:899px){.framer-xOudb .masshaw-founder-editorial .masshaw-founder-grid {grid-template-columns:minmax(0,1fr);grid-template-areas:\"identity\" \"portrait\" \"story\" \"actions\";grid-template-rows:auto;row-gap:28px;}.framer-xOudb .masshaw-founder-editorial .masshaw-founder-portrait-frame{max-height:none;max-width:520px;aspect-ratio:4/5;}.framer-xOudb .masshaw-founder-editorial .masshaw-founder-name {font-size:clamp(48px,10vw,85px);}.framer-xOudb .masshaw-founder-editorial .masshaw-founder-milestone-list {grid-template-columns:repeat(3,minmax(0,1fr));}}\n@media(max-width:599px){.framer-xOudb .masshaw-founder-editorial {padding:54px 20px 58px!important;}.framer-xOudb .masshaw-founder-editorial .masshaw-founder-milestone-list {grid-template-columns:minmax(0,1fr);}.framer-xOudb .masshaw-founder-editorial .masshaw-founder-milestone {padding:19px 0;border-left:0;border-top:1px solid #33392d;grid-template-columns:minmax(88px,auto) minmax(0,1fr);column-gap:16px;row-gap:5px;}.framer-xOudb .masshaw-founder-editorial .masshaw-founder-milestone:first-child {border-top:0;padding-top:0;}.framer-xOudb .masshaw-founder-editorial .masshaw-founder-year{grid-row:span 2;font-size:clamp(23px,5.7vw,32px);}.framer-xOudb .masshaw-founder-editorial .masshaw-founder-milestone-detail{grid-column:2;}.framer-xOudb .masshaw-founder-editorial .masshaw-founder-actions {flex-direction:column;gap:8px;}.framer-xOudb .masshaw-founder-editorial .masshaw-founder-portrait-frame{aspect-ratio:4/4.7;}}\n@media(prefers-reduced-motion:reduce){.framer-xOudb .masshaw-founder-editorial * {transition:none!important;}.framer-xOudb .masshaw-founder-editorial .masshaw-founder-portrait:hover .masshaw-founder-image {transform:none;}}\n",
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
