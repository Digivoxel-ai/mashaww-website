import { t as e } from "./rolldown-runtime.CsN_8e7u.mjs";
import {
  F as t,
  M as n,
  T as r,
  c as i,
  j as a,
  l as o,
  m as s,
  s as c,
  u as l,
  w as ee,
  x as te,
} from "./react.CH8lQWY-.mjs";
import {
  A as ne,
  C as u,
  Ct as d,
  Et as re,
  L as f,
  O as p,
  R as ie,
  S as ae,
  St as oe,
  T as m,
  W as h,
  Z as g,
  a as _,
  b as v,
  d as y,
  et as b,
  ft as x,
  gt as se,
  ht as ce,
  i as S,
  lt as le,
  mt as ue,
  n as de,
  st as fe,
  tt as pe,
  ut as me,
  vt as C,
  y as he,
  yt as ge,
} from "./framer.qSYtVn4T.mjs";
import { S as w, a as _e, r as T, t as E } from "./motion.BX11JWkk.mjs";
import { _ as ve, b as D, d as O, f as k, v as A, y as ye } from "./toplevel-deps.mUirbRft.mjs";
import { n as be, r as xe, t as j } from "./vIGuM9Vi2.CKlQeNx8.mjs";
import { a as Se, i as Ce, t as M } from "./Journal.CQAUi0_R.mjs";
import { a as we, i as Te, n as Ee } from "./LHO3vFvXt.CCYsByxl.mjs";
import { n as De, r as Oe } from "./UsOKlhnXA.EYrNK6Pa.mjs";
var N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, ke, Ae, je, Q, $, Me;
function Ne() {
  return (Ne = e(() => {
    (i(),
      h(),
      E(),
      r(),
      be(),
      Ce(),
      O(),
      we(),
      D(),
      De(),
      (N = f(M)),
      (P = f(j)),
      (F = d(j, { nodeId: `e7VYUqR3o`, override: Se, scopeId: `UsOKlhnXA` })),
      (I = re(F, xe)),
      (L = d(w.div, { nodeId: `woDWq6m99`, override: k, scopeId: `UsOKlhnXA` })),
      (R = {
        DyRcu2CZh: `(min-width: 1200px)`,
        ONgE4Q9R4: `(min-width: 810px) and (max-width: 1199.98px)`,
        XT9bh4neT: `(max-width: 809.98px)`,
      }),
      (z = () => typeof document < `u`),
      (B = []),
      (V = `framer-7PA13`),
      (H = {
        DyRcu2CZh: `framer-v-155e6j2`,
        ONgE4Q9R4: `framer-v-1su9ob4`,
        XT9bh4neT: `framer-v-bviher`,
      }),
      (U = (e, t, n) => (e && t ? `position` : n)),
      (W = (e, t, n) => {
        if (typeof e != `string`) return ``;
        let r = new Date(e);
        if (isNaN(r.getTime())) return ``;
        let i = `en-US`;
        try {
          return r.toLocaleString(n || i, t);
        } catch {
          return r.toLocaleString(i, t);
        }
      }),
      (G = { dateStyle: `long`, timeZone: `UTC` }),
      (K = (e, t) => W(e, G, t)),
      (q = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (J = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Y = () => ({
        from: { alias: `woDWq6m99`, data: Ee, type: `Collection` },
        limit: { type: `LiteralValue`, value: 5001 },
        orderBy: [
          { collection: `woDWq6m99`, direction: `desc`, name: `ZtHPLbC6l`, type: `Identifier` },
        ],
        select: [
          { collection: `woDWq6m99`, name: `ZtHPLbC6l`, type: `Identifier` },
          { collection: `woDWq6m99`, name: `M25zNCavE`, type: `Identifier` },
          { collection: `woDWq6m99`, name: `EzTw4XvZU`, type: `Identifier` },
          { collection: `woDWq6m99`, name: `tBHZRAJu8`, type: `Identifier` },
          { collection: `woDWq6m99`, name: `mOoDXEuiw`, type: `Identifier` },
          { collection: `woDWq6m99`, name: `Ne2x0TKzV`, type: `Identifier` },
          { collection: `woDWq6m99`, name: `id`, type: `Identifier` },
        ],
      })),
      (X = ({ query: e, pageSize: t, children: n }) => n(C(e))),
      (Z = { Desktop: `DyRcu2CZh`, Phone: `XT9bh4neT`, Tablet: `ONgE4Q9R4` }),
      (ke = ({ value: e }) =>
        x()
          ? null
          : /*#__PURE__*/ c(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (Ae = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Z[r.variant] ?? r.variant ?? `DyRcu2CZh`,
      })),
      (je = /*#__PURE__*/ s(function (e, r) {
        let i = te(null),
          s = r ?? i;
        ee();
        let { activeLocale: ne, contentLocale: d, setLocale: re } = ce(),
          f = fe(),
          { style: ie, className: oe, layoutId: m, variant: h, ...g } = Ae(e),
          b = n(() => Oe({}, d), [d]);
        se(b);
        let [x, pe] = me(h, R, !1),
          C = p(V, ve),
          E = a(y)?.isLayoutTemplate,
          D = !!a(_e)?.transition?.layout,
          O = U(E, D),
          k = ue();
        ge();
        let A = () => !z() || ![`ONgE4Q9R4`, `XT9bh4neT`].includes(x);
        return (
          le({}),
          /*#__PURE__*/ c(y.Provider, {
            value: {
              activeVariantId: x,
              humanReadableVariantMap: Z,
              primaryVariantId: `DyRcu2CZh`,
              variantClassNames: H,
            },
            children: /*#__PURE__*/ l(T, {
              id: m ?? `UsOKlhnXA`,
              children: [
                /*#__PURE__*/ c(ke, { value: `html body { background: none; }` }),
                /*#__PURE__*/ c(w.div, {
                  ...g,
                  className: p(C, `framer-155e6j2`, oe),
                  ref: s,
                  style: { ...ie },
                  children: /*#__PURE__*/ c(w.main, {
                    className: `framer-1amcfjm`,
                    "data-framer-name": `Main`,
                    layout: O,
                    children: /*#__PURE__*/ l(`div`, {
                      className: `framer-4lc7c8`,
                      "data-framer-name": `Section - Journal`,
                      children: [
                        /*#__PURE__*/ l(`div`, {
                          className: `framer-1hbvnph`,
                          "data-framer-name": `Heading Wrapper`,
                          children: [
                            /*#__PURE__*/ c(u, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ c(t, {
                                children: /*#__PURE__*/ c(`h1`, {
                                  className: `framer-styles-preset-16vyte9`,
                                  "data-styles-preset": `Ux8syKjd1`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-alignment": `start`,
                                    "--framer-text-color": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                  },
                                  children: `Journal`,
                                }),
                              }),
                              className: `framer-14dybhc`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ c(u, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ c(t, {
                                children: /*#__PURE__*/ c(`p`, {
                                  className: `framer-styles-preset-16vyte9`,
                                  "data-styles-preset": `Ux8syKjd1`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                  },
                                  children: `Notes from live production`,
                                }),
                              }),
                              className: `framer-1q9dabh`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          ],
                        }),
                        /*#__PURE__*/ l(`div`, {
                          className: `framer-15tcsy7`,
                          "data-framer-name": `Reading List`,
                          children: [
                            /*#__PURE__*/ c(S, {
                              children: /*#__PURE__*/ c(_, {
                                className: `framer-9feohq-container`,
                                "data-code-component-plugin-id": `api`,
                                "data-framer-name": `Topics`,
                                isAuthoredByUser: !0,
                                name: `Topics`,
                                nodeId: `hQRKncA8w`,
                                scopeId: `UsOKlhnXA`,
                                children: /*#__PURE__*/ c(v, {
                                  breakpoint: x,
                                  overrides: {
                                    ONgE4Q9R4: { direction: `horizontal` },
                                    XT9bh4neT: { direction: `horizontal` },
                                  },
                                  children: /*#__PURE__*/ c(M, {
                                    allLabel: `All`,
                                    direction: `vertical`,
                                    dot: `var(--token-de8a898b-6e5c-428e-a93e-3e4f85ab4784)`,
                                    font: {
                                      fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                      fontSize: `14px`,
                                      fontStyle: `normal`,
                                      fontWeight: 600,
                                      letterSpacing: `-0.01em`,
                                      lineHeight: `1.3em`,
                                      textAlign: `left`,
                                    },
                                    gap: 10,
                                    height: `100%`,
                                    id: `hQRKncA8w`,
                                    layoutId: `hQRKncA8w`,
                                    name: `Topics`,
                                    style: { width: `100%` },
                                    text: `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            }),
                            /*#__PURE__*/ c(L, {
                              className: `framer-1ucps3v`,
                              "data-framer-name": `List`,
                              children: /*#__PURE__*/ c(de, {
                                children: /*#__PURE__*/ c(X, {
                                  query: Y(),
                                  children: (e, t, n) =>
                                    /*#__PURE__*/ c(o, {
                                      children: e?.map(
                                        (
                                          {
                                            EzTw4XvZU: e,
                                            id: t,
                                            M25zNCavE: n,
                                            mOoDXEuiw: r,
                                            Ne2x0TKzV: i,
                                            tBHZRAJu8: a,
                                            ZtHPLbC6l: o,
                                          },
                                          s
                                        ) => (
                                          (n ??= ``),
                                          (a ??= ``),
                                          (i ??= ``),
                                          /*#__PURE__*/ c(
                                            T,
                                            {
                                              id: `woDWq6m99-${t}`,
                                              children: /*#__PURE__*/ c(he.Provider, {
                                                value: { Ne2x0TKzV: i },
                                                children: /*#__PURE__*/ c(ae, {
                                                  links: [
                                                    {
                                                      href: {
                                                        pathVariables: { Ne2x0TKzV: i },
                                                        webPageId: `mjimInFZY`,
                                                      },
                                                      implicitPathVariables: void 0,
                                                    },
                                                    {
                                                      href: {
                                                        pathVariables: { Ne2x0TKzV: i },
                                                        webPageId: `mjimInFZY`,
                                                      },
                                                      implicitPathVariables: void 0,
                                                    },
                                                    {
                                                      href: {
                                                        pathVariables: { Ne2x0TKzV: i },
                                                        webPageId: `mjimInFZY`,
                                                      },
                                                      implicitPathVariables: void 0,
                                                    },
                                                  ],
                                                  children: (t) =>
                                                    /*#__PURE__*/ c(v, {
                                                      breakpoint: x,
                                                      overrides: {
                                                        ONgE4Q9R4: {
                                                          width: `calc(${f?.width || `100vw`} - 64px)`,
                                                          y: (f?.y || 0) + 744.2,
                                                        },
                                                        XT9bh4neT: {
                                                          width: `calc(${f?.width || `100vw`} - 32px)`,
                                                          y: (f?.y || 0) + 718.2,
                                                        },
                                                      },
                                                      children: /*#__PURE__*/ c(S, {
                                                        height: 77,
                                                        width: `max(${f?.width || `100vw`} - 628px, 1px)`,
                                                        y: (f?.y || 0) + 590.2,
                                                        children: /*#__PURE__*/ c(_, {
                                                          className: `framer-1git29c-container`,
                                                          nodeId: `e7VYUqR3o`,
                                                          rendersWithMotion: !0,
                                                          scopeId: `UsOKlhnXA`,
                                                          children: /*#__PURE__*/ c(v, {
                                                            breakpoint: x,
                                                            overrides: {
                                                              ONgE4Q9R4: {
                                                                bNYfdt6yD: t[1],
                                                                variant: J(`qqd0mlKA7`),
                                                              },
                                                              XT9bh4neT: {
                                                                bNYfdt6yD: t[2],
                                                                variant: J(`qqd0mlKA7`),
                                                              },
                                                            },
                                                            children: /*#__PURE__*/ c(I, {
                                                              bNYfdt6yD: t[0],
                                                              FUk63gsrX: a,
                                                              height: `100%`,
                                                              id: `e7VYUqR3o`,
                                                              layoutId: `e7VYUqR3o`,
                                                              p0mzZCB4Q: q(r),
                                                              QUoN10N5_: Te.EzTw4XvZU?.(e, d),
                                                              style: { width: `100%` },
                                                              UmIEVIQHj: n,
                                                              v9Wxv7OG6: K(o, k),
                                                              variant: J(`EwhvCnUZr`),
                                                              width: `100%`,
                                                            }),
                                                          }),
                                                        }),
                                                      }),
                                                    }),
                                                }),
                                              }),
                                            },
                                            t
                                          )
                                        )
                                      ),
                                    }),
                                }),
                              }),
                            }),
                            A() &&
                              /*#__PURE__*/ c(`div`, {
                                className: `framer-1heo1b4 hidden-1su9ob4 hidden-bviher`,
                                "data-framer-name": `Picture Column`,
                              }),
                          ],
                        }),
                      ],
                    }),
                  }),
                }),
                /*#__PURE__*/ c(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (Q = [
        `.framer-7PA13.framer-1at6wr, .framer-7PA13 .framer-1at6wr { display: block; }`,
        `.framer-7PA13.framer-155e6j2 { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1200px; }`,
        `.framer-7PA13 .framer-1amcfjm { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-7PA13 .framer-4lc7c8 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 44px; height: min-content; justify-content: flex-start; padding: 120px 44px 100px 44px; position: relative; width: 100%; }`,
        `.framer-7PA13 .framer-1hbvnph { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; padding: 0px; position: relative; width: 100%; }`,
        `.framer-7PA13 .framer-14dybhc { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-7PA13 .framer-1q9dabh { flex: none; height: auto; opacity: 0.6; position: relative; white-space: pre; width: auto; }`,
        `.framer-7PA13 .framer-15tcsy7 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 100px 0px 80px 0px; position: relative; width: 100%; }`,
        `.framer-7PA13 .framer-9feohq-container { flex: none; height: auto; position: relative; width: 160px; }`,
        `.framer-7PA13 .framer-1ucps3v { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-7PA13 .framer-1git29c-container { flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-7PA13 .framer-1heo1b4 { flex: none; height: 1px; position: relative; width: 300px; }`,
        ...A,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-7PA13.framer-155e6j2 { width: 810px; } .framer-7PA13 .framer-4lc7c8 { padding: 110px 32px 80px 32px; } .framer-7PA13 .framer-15tcsy7 { flex-direction: column; gap: 32px; padding: 32px 0px 0px 0px; } .framer-7PA13 .framer-9feohq-container { width: 100%; } .framer-7PA13 .framer-1ucps3v { flex: none; width: 100%; }}`,
        `@media (max-width: 809.98px) { .framer-7PA13.framer-155e6j2 { width: 390px; } .framer-7PA13 .framer-4lc7c8 { padding: 100px 16px 64px 16px; } .framer-7PA13 .framer-15tcsy7 { flex-direction: column; gap: 28px; padding: 20px 0px 0px 0px; } .framer-7PA13 .framer-9feohq-container { width: 100%; } .framer-7PA13 .framer-1ucps3v { flex: none; width: 100%; }}`,
      ]),
      ($ = oe(je, Q, `framer-7PA13`)),
      ($.displayName = `Journal`),
      ($.defaultProps = { height: 2055, width: 1200 }),
      m(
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
          ...N,
          ...P,
          ...ie(ye),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      ($.loader = {
        load: (e, t) => {
          let n = t.locale,
            r = t.priority,
            i = g.get(Y(), n, r);
          return b(
            [
              () => i.preload(),
              async () => {
                let e = (await pe(() => i.readMaybeAsync(), t)) ?? [];
                return b(
                  e.flatMap((e) => () => ne(j, {}, t)),
                  t
                );
              },
            ],
            t
          );
        },
      }),
      (Me = {
        exports: {
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          default: {
            type: `reactComponent`,
            name: `FramerUsOKlhnXA`,
            slots: [],
            annotations: {
              framerResponsiveScreen: `true`,
              framerScrollSections: `false`,
              framerContractVersion: `1`,
              framerIntrinsicWidth: `1200`,
              framerIntrinsicHeight: `2055`,
              framerDisplayContentsDiv: `false`,
              framerAcceptsLayoutTemplate: `true`,
              framerImmutableVariables: `true`,
              framerComponentViewportWidth: `true`,
              framerAutoSizeImages: `true`,
              framerColorSyntax: `true`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"ONgE4Q9R4":{"layout":["fixed","auto"]},"XT9bh4neT":{"layout":["fixed","auto"]}}}`,
              framerLayoutTemplateFlowEffect: `true`,
            },
          },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
Ne();
export { Me as __FramerMetadata__, $ as default, B as queryParamNames };
//# sourceMappingURL=QM1VaZGukR7xcvelSx-gY3AK_l8q90KV9rahfcT-y2w.Cu4jshYA.mjs.map
