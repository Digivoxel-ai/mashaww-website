import { n as e, t } from "./rolldown-runtime.CsN_8e7u.mjs";
import {
  F as n,
  L as r,
  M as i,
  R as a,
  T as o,
  b as s,
  c,
  j as l,
  l as u,
  m as d,
  s as f,
  u as p,
  v as m,
  w as ee,
  x as h,
  z as g,
} from "./react.CH8lQWY-.mjs";
import {
  C as _,
  E as v,
  O as y,
  R as b,
  St as x,
  T as S,
  W as C,
  c as w,
  h as T,
  ht as te,
  o as E,
  pt as ne,
  st as D,
  xt as O,
} from "./framer.qSYtVn4T.mjs";
import { S as k, a as A, r as re, t as j } from "./motion.BX11JWkk.mjs";
import { _ as M, b as N, v as P, y as F } from "./toplevel-deps.mUirbRft.mjs";
function I(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var L, R, z, B, V, H, U, W, G, K, q, J;
function Y() {
  return (Y = t(() => {
    (c(),
      C(),
      j(),
      o(),
      N(),
      (L = [`oV8Ygbj8M`, `p8qA6ZhKc`]),
      (R = `framer-RJOtr`),
      (z = { oV8Ygbj8M: `framer-v-1gktvxu`, p8qA6ZhKc: `framer-v-14lf8l0` }),
      (B = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (V = ({ value: e, children: t }) => {
        let n = l(A),
          r = e ?? n.transition,
          a = i(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ f(A.Provider, { value: a, children: t });
      }),
      (H = { Checkbox: `oV8Ygbj8M`, Radio: `p8qA6ZhKc` }),
      (U = k.create(n)),
      (W = ({ fieldName: e, height: t, id: n, label: r, width: i, ...a }) => ({
        ...a,
        bMSspNpRp: e ?? a.bMSspNpRp ?? `Need: A film`,
        variant: H[a.variant] ?? a.variant ?? `oV8Ygbj8M`,
        xuyyGOzUC: r ?? a.xuyyGOzUC ?? `A film`,
      })),
      (G = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (K = /*#__PURE__*/ d(function (e, t) {
        let r = h(null),
          i = t ?? r,
          a = ee(),
          { activeLocale: o, setLocale: s } = te();
        D();
        let {
            style: c,
            className: l,
            layoutId: u,
            variant: d,
            xuyyGOzUC: m,
            bMSspNpRp: g,
            ...v
          } = W(e),
          {
            baseVariant: b,
            classNames: x,
            clearLoadingGesture: S,
            gestureHandlers: C,
            gestureVariant: T,
            isLoading: E,
            setGestureState: ne,
            setVariant: A,
            variants: j,
          } = O({
            cycleOrder: L,
            defaultVariant: `oV8Ygbj8M`,
            ref: i,
            variant: d,
            variantClassNames: z,
          }),
          N = G(e, j),
          P = y(R, M);
        return /*#__PURE__*/ f(re, {
          id: u ?? a,
          children: /*#__PURE__*/ f(U, {
            animate: j,
            initial: !1,
            children: /*#__PURE__*/ f(V, {
              value: B,
              children: /*#__PURE__*/ p(k.label, {
                ...v,
                ...C,
                className: y(P, `framer-1gktvxu`, l, x),
                "data-border": !0,
                "data-framer-name": `Checkbox`,
                layoutDependency: N,
                layoutId: `oV8Ygbj8M`,
                ref: i,
                style: {
                  "--border-bottom-width": `1px`,
                  "--border-color": `var(--token-1baed765-9a81-4889-b244-7d195e2226c1)`,
                  "--border-left-width": `1px`,
                  "--border-right-width": `1px`,
                  "--border-style": `solid`,
                  "--border-top-width": `1px`,
                  borderBottomLeftRadius: 999,
                  borderBottomRightRadius: 999,
                  borderTopLeftRadius: 999,
                  borderTopRightRadius: 999,
                  ...c,
                },
                ...I({ p8qA6ZhKc: { "data-framer-name": `Radio` } }, b, T),
                children: [
                  /*#__PURE__*/ f(k.div, {
                    className: `framer-1cmfals`,
                    "data-framer-name": `Tick`,
                    layoutDependency: N,
                    layoutId: `F5ezEJtEF`,
                    children: /*#__PURE__*/ f(w, {
                      className: `framer-1oiz9dp`,
                      "data-framer-name": `Input`,
                      defaultValue: m,
                      inputName: g,
                      layoutDependency: N,
                      layoutId: `WClrZqxcG`,
                      style: {
                        "--framer-input-boolean-checked-background": `#B2D96B`,
                        "--framer-input-border-bottom-width": `1px`,
                        "--framer-input-border-color": `var(--token-1baed765-9a81-4889-b244-7d195e2226c1)`,
                        "--framer-input-border-left-width": `1px`,
                        "--framer-input-border-radius-bottom-left": `999px`,
                        "--framer-input-border-radius-bottom-right": `999px`,
                        "--framer-input-border-radius-top-left": `999px`,
                        "--framer-input-border-radius-top-right": `999px`,
                        "--framer-input-border-right-width": `1px`,
                        "--framer-input-border-style": `solid`,
                        "--framer-input-border-top-width": `1px`,
                        "--framer-input-icon-mask-image": `none`,
                      },
                      type: `checkbox`,
                      ...I({ p8qA6ZhKc: { type: `radio` } }, b, T),
                    }),
                  }),
                  /*#__PURE__*/ f(_, {
                    __fromCanvasComponent: !0,
                    children: /*#__PURE__*/ f(n, {
                      children: /*#__PURE__*/ f(k.p, {
                        className: `framer-styles-preset-16vyte9`,
                        "data-styles-preset": `Ux8syKjd1`,
                        dir: `auto`,
                        style: {
                          "--framer-text-alignment": `start`,
                          "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081))`,
                        },
                        children: `Label`,
                      }),
                    }),
                    className: `framer-1czlpmc`,
                    fonts: [`Inter`],
                    layoutDependency: N,
                    layoutId: `llzUBwbc5`,
                    style: {
                      "--extracted-r6o4lv": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                    },
                    text: m,
                    verticalAlignment: `top`,
                    withExternalLayout: !0,
                  }),
                ],
              }),
            }),
          }),
        });
      })),
      (q = [
        `.framer-RJOtr.framer-n06bth, .framer-RJOtr .framer-n06bth { display: block; }`,
        `.framer-RJOtr.framer-1gktvxu { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 44px; justify-content: flex-start; padding: 0px 18px 0px 14px; position: relative; width: min-content; }`,
        `.framer-RJOtr .framer-1cmfals { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 10px; justify-content: flex-start; padding: 0px; position: relative; width: 10px; }`,
        `.framer-RJOtr .framer-1oiz9dp { --framer-input-focused-border-color: var(--token-0b7579e2-a5cf-41b6-81b9-e9ba380679a7); --framer-input-focused-border-style: solid; --framer-input-focused-border-width: 1px; flex: none; height: 10px; position: relative; width: 10px; }`,
        `.framer-RJOtr .framer-1czlpmc { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        ...P,
        `.framer-RJOtr[data-border="true"]::after, .framer-RJOtr [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
      ]),
      (J = x(K, q, `framer-RJOtr`)),
      (J.displayName = `Form Chip`),
      (J.defaultProps = { height: 200, width: 200 }),
      v(J, {
        variant: {
          options: [`oV8Ygbj8M`, `p8qA6ZhKc`],
          optionTitles: [`Checkbox`, `Radio`],
          title: `Variant`,
          type: E.Enum,
        },
        xuyyGOzUC: { defaultValue: `A film`, title: `Label`, type: E.String },
        onxuyyGOzUCChange: { changes: `xuyyGOzUC`, type: E.ChangeHandler },
        bMSspNpRp: { defaultValue: `Need: A film`, title: `Field Name`, type: E.String },
        onbMSspNpRpChange: { changes: `bMSspNpRp`, type: E.ChangeHandler },
      }),
      S(
        J,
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
            ],
          },
          ...b(F),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
var ie = /* @__PURE__ */ e({ __FramerMetadata__: () => ge, default: () => Q });
function ae(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var X, oe, se, ce, le, ue, de, fe, pe, me, he, Z, Q, ge;
function _e() {
  return (_e = t(() => {
    (c(),
      C(),
      j(),
      o(),
      N(),
      (X = { WRU7FOM9o: { hover: !0 } }),
      (oe = [`WRU7FOM9o`, `FO_B2EAQP`]),
      (se = `framer-KkEuu`),
      (ce = { FO_B2EAQP: `framer-v-9l848s`, WRU7FOM9o: `framer-v-q5hinc` }),
      (le = { delay: 0, duration: 0.3, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (ue = ({ value: e, children: t }) => {
        let n = l(A),
          r = e ?? n.transition,
          a = i(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ f(A.Provider, { value: a, children: t });
      }),
      (de = { Copied: `FO_B2EAQP`, Default: `WRU7FOM9o` }),
      (fe = k.create(n)),
      (pe = ({ email: e, height: t, id: n, link: r, width: i, ...a }) => ({
        ...a,
        k9Smrwc05: r ?? a.k9Smrwc05,
        u4uiL68KW: e ?? a.u4uiL68KW ?? `@masshawevents`,
        variant: de[a.variant] ?? a.variant ?? `WRU7FOM9o`,
      })),
      (me = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (he = /*#__PURE__*/ d(function (e, t) {
        let r = h(null),
          i = t ?? r,
          a = ee(),
          { activeLocale: o, setLocale: s } = te();
        D();
        let {
            style: c,
            className: l,
            layoutId: u,
            variant: d,
            u4uiL68KW: m,
            k9Smrwc05: g,
            ...v
          } = pe(e),
          {
            baseVariant: b,
            classNames: x,
            clearLoadingGesture: S,
            gestureHandlers: C,
            gestureVariant: w,
            isLoading: E,
            setGestureState: ne,
            setVariant: A,
            variants: j,
          } = O({
            cycleOrder: oe,
            defaultVariant: `WRU7FOM9o`,
            enabledGestures: X,
            ref: i,
            variant: d,
            variantClassNames: ce,
          }),
          N = me(e, j),
          P = y(se, M);
        return /*#__PURE__*/ f(re, {
          id: u ?? a,
          children: /*#__PURE__*/ f(fe, {
            animate: j,
            initial: !1,
            children: /*#__PURE__*/ f(ue, {
              value: le,
              children: /*#__PURE__*/ f(T, {
                href: g,
                motionChild: !0,
                nodeId: `WRU7FOM9o`,
                scopeId: `HYki02imv`,
                children: /*#__PURE__*/ p(k.a, {
                  ...v,
                  ...C,
                  className: `${y(P, `framer-q5hinc`, l, x)} framer-trof06`,
                  "data-framer-name": `Default`,
                  layoutDependency: N,
                  layoutId: `WRU7FOM9o`,
                  ref: i,
                  style: { ...c },
                  ...ae(
                    {
                      "WRU7FOM9o-hover": { "data-framer-name": void 0 },
                      FO_B2EAQP: { "data-framer-name": `Copied` },
                    },
                    b,
                    w
                  ),
                  children: [
                    /*#__PURE__*/ f(_, {
                      __fromCanvasComponent: !0,
                      children: /*#__PURE__*/ f(n, {
                        children: /*#__PURE__*/ f(k.p, {
                          className: `framer-styles-preset-16vyte9`,
                          "data-styles-preset": `Ux8syKjd1`,
                          dir: `auto`,
                          style: {
                            "--framer-text-alignment": `start`,
                            "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081))`,
                          },
                          children: `Email`,
                        }),
                      }),
                      className: `framer-mge5qt`,
                      fonts: [`Inter`],
                      layoutDependency: N,
                      layoutId: `qfUiYrI_O`,
                      style: {
                        "--extracted-r6o4lv": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                      },
                      text: m,
                      verticalAlignment: `top`,
                      withExternalLayout: !0,
                    }),
                    /*#__PURE__*/ f(k.div, {
                      className: `framer-16rp29y`,
                      "data-border": !0,
                      "data-framer-name": `Pill`,
                      layoutDependency: N,
                      layoutId: `KQr_bKw6Z`,
                      style: {
                        "--border-bottom-width": `1px`,
                        "--border-color": `var(--token-1baed765-9a81-4889-b244-7d195e2226c1)`,
                        "--border-left-width": `1px`,
                        "--border-right-width": `1px`,
                        "--border-style": `solid`,
                        "--border-top-width": `1px`,
                        borderBottomLeftRadius: 999,
                        borderBottomRightRadius: 999,
                        borderTopLeftRadius: 999,
                        borderTopRightRadius: 999,
                        opacity: 0,
                      },
                      variants: {
                        "WRU7FOM9o-hover": { opacity: 0.99 },
                        FO_B2EAQP: { opacity: 0.99 },
                      },
                      children: /*#__PURE__*/ f(_, {
                        __fromCanvasComponent: !0,
                        children: /*#__PURE__*/ f(n, {
                          children: /*#__PURE__*/ f(k.p, {
                            className: `framer-styles-preset-16vyte9`,
                            "data-styles-preset": `Ux8syKjd1`,
                            dir: `auto`,
                            style: {
                              "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081))`,
                            },
                            children: `Copy`,
                          }),
                        }),
                        className: `framer-1637dyy`,
                        fonts: [`Inter`],
                        layoutDependency: N,
                        layoutId: `olal43aAx`,
                        style: {
                          "--extracted-r6o4lv": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                        },
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                        ...ae(
                          {
                            FO_B2EAQP: {
                              children: /*#__PURE__*/ f(n, {
                                children: /*#__PURE__*/ f(k.p, {
                                  className: `framer-styles-preset-16vyte9`,
                                  "data-styles-preset": `Ux8syKjd1`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-alignment": `start`,
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081))`,
                                  },
                                  children: `Copied`,
                                }),
                              }),
                            },
                          },
                          b,
                          w
                        ),
                      }),
                    }),
                  ],
                }),
              }),
            }),
          }),
        });
      })),
      (Z = [
        `.framer-KkEuu.framer-trof06, .framer-KkEuu .framer-trof06 { display: block; }`,
        `.framer-KkEuu.framer-q5hinc { align-content: center; align-items: center; cursor: copy; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; text-decoration: none; width: min-content; }`,
        `.framer-KkEuu .framer-mge5qt, .framer-KkEuu .framer-1637dyy { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-KkEuu .framer-16rp29y { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 3px 9px 3px 9px; position: relative; width: min-content; }`,
        ...P,
        `.framer-KkEuu[data-border="true"]::after, .framer-KkEuu [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
      ]),
      (Q = x(he, Z, `framer-KkEuu`)),
      (Q.displayName = `Copy Email`),
      (Q.defaultProps = { height: 200, width: 200 }),
      v(Q, {
        variant: {
          options: [`WRU7FOM9o`, `FO_B2EAQP`],
          optionTitles: [`Default`, `Copied`],
          title: `Variant`,
          type: E.Enum,
        },
        u4uiL68KW: { defaultValue: `@masshawevents`, title: `Handle`, type: E.String },
        onu4uiL68KWChange: { changes: `u4uiL68KW`, type: E.ChangeHandler },
        k9Smrwc05: { title: `Link`, type: E.Link },
      }),
      S(
        Q,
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
            ],
          },
          ...b(F),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (ge = {
        exports: {
          default: {
            type: `reactComponent`,
            name: `FramerHYki02imv`,
            slots: [],
            annotations: {
              framerColorSyntax: `true`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["auto","auto"]},"FO_B2EAQP":{"layout":["auto","auto"]},"wTe9Opsmw":{"layout":["auto","auto"]}}}`,
              framerIntrinsicHeight: `200`,
              framerContractVersion: `1`,
              framerDisplayContentsDiv: `false`,
              framerComponentViewportWidth: `true`,
              framerVariables: `{"u4uiL68KW":"email","k9Smrwc05":"link"}`,
              framerImmutableVariables: `true`,
              framerIntrinsicWidth: `200`,
              framerAutoSizeImages: `true`,
            },
          },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
function $(e) {
  let t = ne(),
    [n, r] = m(null);
  s(() => {
    r(/* @__PURE__ */ new Date());
    let e = 0,
      t = () => {
        (r(/* @__PURE__ */ new Date()), (e = g.setTimeout(t, 6e4 - (Date.now() % 6e4) + 50)));
      };
    return ((e = g.setTimeout(t, 6e4 - (Date.now() % 6e4) + 50)), () => clearTimeout(e));
  }, []);
  let i = n || t ? ye(e.timeZone, n || /* @__PURE__ */ new Date()) : null,
    a = !!i && (i.weekday === `Sat` || i.weekday === `Sun`),
    o = !!i && (e.weekends || !a) && i.mins >= e.opens * 60 && i.mins < e.closes * 60,
    c = i ? `${i.label} in ${e.city}` : `${e.city} time`;
  if (i && e.showStatus !== false) c += `, ${o ? e.openLabel : e.closedLabel}`;
  return /*#__PURE__*/ p(`div`, {
    style: {
      ...e.style,
      display: `inline-flex`,
      alignItems: `center`,
      gap: 10,
      whiteSpace: `nowrap`,
    },
    children: [
      e.showStatus !== false && /*#__PURE__*/ f(`span`, {
        "aria-hidden": !0,
        style: {
          flex: `none`,
          width: 7,
          height: 7,
          borderRadius: 4,
          boxSizing: `border-box`,
          background: o ? e.dot : `transparent`,
          border: `1px solid ${e.dot}`,
          opacity: o ? 1 : 0.6,
          transition: `background 0.4s, opacity 0.4s`,
        },
      }),
      /*#__PURE__*/ f(`span`, { style: { ...e.font, color: e.text, margin: 0 }, children: c }),
    ],
  });
}
function ve(e) {
  return (t) => {
    let [n, r] = m(!1),
      i = h(null);
    return (
      s(() => {
        let e = 0,
          t = null,
          n = (n) => {
            let i = n.target?.closest?.(`a`)?.getAttribute(`href`) || ``,
              o = /^mailto:/i.test(i)
                ? decodeURIComponent(i.replace(/^mailto:/i, ``).split(`?`)[0] || ``)
                : ``;
            ((o ||= ((t?.textContent || ``).match(/[^\s@]+@[^\s@]+\.[a-z]{2,}/i) || [``])[0]),
              o &&
                a.clipboard?.writeText &&
                (n.preventDefault(),
                a.clipboard.writeText(o).then(
                  () => {
                    (r(!0), clearTimeout(e), (e = g.setTimeout(() => r(!1), 1800)));
                  },
                  () => {
                    g.location.href = `mailto:` + o;
                  }
                )));
          },
          o = 0,
          s = () => {
            ((t = be(i.current)),
              t && t.children.length > 1
                ? t.addEventListener(`click`, n)
                : o++ < 40 && ((t = null), (e = g.setTimeout(s, 150))));
          };
        return (
          s(),
          () => {
            (clearTimeout(e), t?.removeEventListener(`click`, n));
          }
        );
      }, []),
      /*#__PURE__*/ p(u, {
        children: [
          /*#__PURE__*/ f(`span`, { ref: i, "data-copy-email": !0, style: { display: `none` } }),
          /*#__PURE__*/ f(e, { ...t, variant: n ? `Copied` : t.variant }),
        ],
      })
    );
  };
}
var ye, be;
function xe() {
  return (xe = t(() => {
    (r(),
      c(),
      C(),
      o(),
      (ye = (e, t) => {
        try {
          let n = new Intl.DateTimeFormat(`en-GB`, {
              timeZone: e || `Europe/Brussels`,
              hour: `2-digit`,
              minute: `2-digit`,
              weekday: `short`,
              hourCycle: `h23`,
            }),
            r = {};
          for (let e of n.formatToParts(t)) r[e.type] = e.value;
          return {
            mins: r.hour * 60 + +r.minute,
            weekday: r.weekday,
            label: `${r.hour}:${r.minute}`,
          };
        } catch {
          return null;
        }
      }),
      ($.displayName = `Local Time`),
      v($, {
        timeZone: {
          type: E.String,
          title: `Time Zone`,
          defaultValue: `Asia/Kolkata`,
          description: `A name from the time zone list, e.g. Asia/Kolkata or Europe/London.`,
        },
        city: { type: E.String, title: `City`, defaultValue: `Hyderabad` },
        opens: {
          type: E.Number,
          title: `Opens`,
          min: 0,
          max: 24,
          step: 0.5,
          defaultValue: 10,
          displayStepper: !0,
        },
        closes: {
          type: E.Number,
          title: `Closes`,
          min: 0,
          max: 24,
          step: 0.5,
          defaultValue: 19,
          displayStepper: !0,
        },
        weekends: {
          type: E.Boolean,
          title: `Weekends`,
          enabledTitle: `Open`,
          disabledTitle: `Closed`,
          defaultValue: !1,
        },
        openLabel: { type: E.String, title: `Open Words`, defaultValue: `open now` },
        closedLabel: { type: E.String, title: `Closed Words`, defaultValue: `closed now` },
        font: {
          type: E.Font,
          title: `Font`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: { fontSize: `14px`, lineHeight: `1.3em`, letterSpacing: `-0.01em` },
        },
        text: { type: E.Color, title: `Text`, defaultValue: `#F5F5F3` },
        dot: { type: E.Color, title: `Dot`, defaultValue: `#A8EA18` },
      }),
      (be = (e) => {
        let t = e?.parentElement || null;
        for (; t && getComputedStyle(t).display === `contents`; ) t = t.parentElement;
        return t;
      }));
  }))();
}
export { ie as a, Y as c, Q as i, xe as n, _e as o, ve as r, J as s, $ as t };
//# sourceMappingURL=Contact.BTvZOEqA.mjs.map
