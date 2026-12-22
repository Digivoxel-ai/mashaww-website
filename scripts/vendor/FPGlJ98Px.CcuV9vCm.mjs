import { t as e } from "./rolldown-runtime.CsN_8e7u.mjs";
import {
  F as t,
  M as n,
  T as r,
  c as i,
  j as a,
  m as o,
  s,
  u as c,
  w as l,
  x as u,
} from "./react.CH8lQWY-.mjs";
import {
  C as d,
  E as f,
  O as p,
  R as m,
  St as h,
  T as g,
  W as _,
  ht as v,
  o as y,
  st as b,
  xt as x,
} from "./framer.qSYtVn4T.mjs";
import { S, a as C, r as w, t as T } from "./motion.BX11JWkk.mjs";
import { i as E, n as D, r as O, t as k } from "./wu7eV9612.6TAiwPSD.mjs";
function A(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var j, M, N, P, F, I, L, R, z, B, V, H, U;
function W() {
  return (W = e(() => {
    (i(),
      _(),
      T(),
      r(),
      E(),
      (j = { lTb4PQe1g: { hover: !0 } }),
      (M = [`lTb4PQe1g`, `zP39LVV8t`, `FhOYdzOIq`, `EkfdTJ7xS`]),
      (N = `framer-AZu9o`),
      (P = {
        EkfdTJ7xS: `framer-v-1isq4r0`,
        FhOYdzOIq: `framer-v-itywwk`,
        lTb4PQe1g: `framer-v-1nuv64y`,
        zP39LVV8t: `framer-v-1k9dygq`,
      }),
      (F = { delay: 0, duration: 0.5, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (I = ({ value: e, children: t }) => {
        let r = a(C),
          i = e ?? r.transition,
          o = n(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return /*#__PURE__*/ s(C.Provider, { value: o, children: t });
      }),
      (L = { Default: `lTb4PQe1g`, Error: `EkfdTJ7xS`, Sending: `zP39LVV8t`, Sent: `FhOYdzOIq` }),
      (R = S.create(t)),
      (z = ({
        errorLabel: e,
        height: t,
        id: n,
        label: r,
        sendingLabel: i,
        sentLabel: a,
        width: o,
        ...s
      }) => ({
        ...s,
        b0C3WMp_e: r ?? s.b0C3WMp_e ?? `Send it`,
        i5IH6q2Ak: e ?? s.i5IH6q2Ak ?? `That didn’t send. Try again, or write to us`,
        K6mvt4pS2: i ?? s.K6mvt4pS2 ?? `Sending`,
        muTbMpuJk: a ?? s.muTbMpuJk ?? `Thank you, we’ll write back soon`,
        variant: L[s.variant] ?? s.variant ?? `lTb4PQe1g`,
      })),
      (B = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (V = /*#__PURE__*/ o(function (e, n) {
        let r = u(null),
          i = n ?? r,
          a = l(),
          { activeLocale: o, setLocale: f } = v();
        b();
        let {
            style: m,
            className: h,
            layoutId: g,
            variant: _,
            b0C3WMp_e: y,
            K6mvt4pS2: C,
            muTbMpuJk: T,
            i5IH6q2Ak: E,
            ...D
          } = z(e),
          {
            baseVariant: O,
            classNames: L,
            clearLoadingGesture: V,
            gestureHandlers: H,
            gestureVariant: U,
            isLoading: W,
            setGestureState: G,
            setVariant: K,
            variants: q,
          } = x({
            cycleOrder: M,
            defaultVariant: `lTb4PQe1g`,
            enabledGestures: j,
            ref: i,
            variant: _,
            variantClassNames: P,
          }),
          J = B(e, q),
          Y = p(N, k),
          X = () => ![`zP39LVV8t`, `FhOYdzOIq`, `EkfdTJ7xS`].includes(O),
          Z = () => O === `zP39LVV8t`,
          Q = () => O === `FhOYdzOIq`,
          $ = () => O === `EkfdTJ7xS`;
        return /*#__PURE__*/ s(w, {
          id: g ?? a,
          children: /*#__PURE__*/ s(R, {
            animate: q,
            initial: !1,
            children: /*#__PURE__*/ s(I, {
              value: F,
              children: /*#__PURE__*/ c(S.button, {
                ...D,
                ...H,
                className: p(Y, `framer-1nuv64y`, h, L),
                "data-framer-name": `Default`,
                "data-reset": `button`,
                layoutDependency: J,
                layoutId: `lTb4PQe1g`,
                ref: i,
                style: { ...m },
                ...A(
                  {
                    "lTb4PQe1g-hover": { "data-framer-name": void 0 },
                    EkfdTJ7xS: { "data-framer-name": `Error` },
                    FhOYdzOIq: { "data-framer-name": `Sent` },
                    zP39LVV8t: { "data-framer-name": `Sending` },
                  },
                  O,
                  U
                ),
                children: [
                  /*#__PURE__*/ c(S.div, {
                    className: `framer-ikzpp`,
                    "data-framer-name": `Words`,
                    layoutDependency: J,
                    layoutId: `EzLJYkk0o`,
                    children: [
                      /*#__PURE__*/ s(S.div, {
                        className: `framer-1v3yo6p`,
                        "data-framer-name": `Bead`,
                        layoutDependency: J,
                        layoutId: `o2PItehay`,
                        style: {
                          backgroundColor: `var(--token-de8a898b-6e5c-428e-a93e-3e4f85ab4784)`,
                          borderBottomLeftRadius: 999,
                          borderBottomRightRadius: 999,
                          borderTopLeftRadius: 999,
                          borderTopRightRadius: 999,
                        },
                      }),
                      X() &&
                        /*#__PURE__*/ s(d, {
                          __fromCanvasComponent: !0,
                          children: /*#__PURE__*/ s(t, {
                            children: /*#__PURE__*/ s(S.p, {
                              className: `framer-styles-preset-1fb4x15`,
                              "data-styles-preset": `wu7eV9612`,
                              dir: `auto`,
                              style: {
                                "--framer-text-alignment": `start`,
                                "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081))`,
                              },
                              children: `Send it`,
                            }),
                          }),
                          className: `framer-jh2yvr`,
                          fonts: [`Inter`],
                          layoutDependency: J,
                          layoutId: `yUEIUO_o6`,
                          style: {
                            "--extracted-r6o4lv": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                          },
                          text: y,
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                        }),
                      Z() &&
                        /*#__PURE__*/ s(d, {
                          __fromCanvasComponent: !0,
                          children: /*#__PURE__*/ s(t, {
                            children: /*#__PURE__*/ s(S.h2, {
                              className: `framer-styles-preset-1fb4x15`,
                              "data-styles-preset": `wu7eV9612`,
                              dir: `auto`,
                              style: {
                                "--framer-text-alignment": `start`,
                                "--framer-text-color": `var(--extracted-1of0zx5, var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081))`,
                              },
                              children: `Sending`,
                            }),
                          }),
                          className: `framer-83otye`,
                          fonts: [`Inter`],
                          layoutDependency: J,
                          layoutId: `GQ_3jZdd1`,
                          style: {
                            "--extracted-1of0zx5": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                          },
                          text: C,
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                        }),
                      Q() &&
                        /*#__PURE__*/ s(d, {
                          __fromCanvasComponent: !0,
                          children: /*#__PURE__*/ s(t, {
                            children: /*#__PURE__*/ s(S.h2, {
                              className: `framer-styles-preset-1fb4x15`,
                              "data-styles-preset": `wu7eV9612`,
                              dir: `auto`,
                              style: {
                                "--framer-text-alignment": `start`,
                                "--framer-text-color": `var(--extracted-1of0zx5, var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081))`,
                              },
                              children: `Thank you, we’ll write back soon`,
                            }),
                          }),
                          className: `framer-1qkybw0`,
                          fonts: [`Inter`],
                          layoutDependency: J,
                          layoutId: `e1P6VMXsG`,
                          style: {
                            "--extracted-1of0zx5": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                          },
                          text: T,
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                        }),
                      $() &&
                        /*#__PURE__*/ s(d, {
                          __fromCanvasComponent: !0,
                          children: /*#__PURE__*/ s(t, {
                            children: /*#__PURE__*/ s(S.h2, {
                              className: `framer-styles-preset-1fb4x15`,
                              "data-styles-preset": `wu7eV9612`,
                              dir: `auto`,
                              style: {
                                "--framer-text-alignment": `start`,
                                "--framer-text-color": `var(--extracted-1of0zx5, var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081))`,
                              },
                              children: `That didn’t send. Try again, or write to us`,
                            }),
                          }),
                          className: `framer-4pga7b`,
                          fonts: [`Inter`],
                          layoutDependency: J,
                          layoutId: `TKIqWpggD`,
                          style: {
                            "--extracted-1of0zx5": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                          },
                          text: E,
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                        }),
                    ],
                  }),
                  /*#__PURE__*/ s(S.div, {
                    className: `framer-xh51in`,
                    "data-framer-name": `Rule`,
                    layoutDependency: J,
                    layoutId: `oNF3f4_Cp`,
                    style: { backgroundColor: `var(--token-1baed765-9a81-4889-b244-7d195e2226c1)` },
                    children: /*#__PURE__*/ s(S.div, {
                      className: `framer-7wffkk`,
                      "data-framer-name": `Ink`,
                      layoutDependency: J,
                      layoutId: `uYP9ywqoz`,
                      style: {
                        backgroundColor: `var(--token-0b7579e2-a5cf-41b6-81b9-e9ba380679a7)`,
                      },
                    }),
                  }),
                ],
              }),
            }),
          }),
        });
      })),
      (H = [
        `.framer-AZu9o.framer-1y8fi09, .framer-AZu9o .framer-1y8fi09 { display: block; }`,
        `.framer-AZu9o.framer-1nuv64y { align-content: flex-start; align-items: flex-start; cursor: pointer; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 4px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: min-content; }`,
        `.framer-AZu9o .framer-ikzpp { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: min-content; }`,
        `.framer-AZu9o .framer-1v3yo6p { flex: none; height: 9px; position: relative; width: 9px; }`,
        `.framer-AZu9o .framer-jh2yvr, .framer-AZu9o .framer-83otye, .framer-AZu9o .framer-1qkybw0, .framer-AZu9o .framer-4pga7b { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-AZu9o .framer-xh51in { flex: none; height: 2px; position: relative; width: 100%; }`,
        `.framer-AZu9o .framer-7wffkk { flex: none; height: 2px; left: 0px; position: absolute; top: 0px; width: 100%; }`,
        `.framer-AZu9o.framer-v-1k9dygq .framer-7wffkk, .framer-AZu9o.framer-v-1nuv64y.hover .framer-7wffkk { width: 0px; }`,
        `.framer-AZu9o.framer-v-1nuv64y.hover .framer-ikzpp { gap: 16px; }`,
        ...D,
      ]),
      (U = h(V, H, `framer-AZu9o`)),
      (U.displayName = `Send Button`),
      (U.defaultProps = { height: 200, width: 200 }),
      f(U, {
        variant: {
          options: [`lTb4PQe1g`, `zP39LVV8t`, `FhOYdzOIq`, `EkfdTJ7xS`],
          optionTitles: [`Default`, `Sending`, `Sent`, `Error`],
          title: `Variant`,
          type: y.Enum,
        },
        b0C3WMp_e: { defaultValue: `Send it`, title: `Label`, type: y.String },
        onb0C3WMp_eChange: { changes: `b0C3WMp_e`, type: y.ChangeHandler },
        K6mvt4pS2: { defaultValue: `Sending`, title: `Sending Label`, type: y.String },
        onK6mvt4pS2Change: { changes: `K6mvt4pS2`, type: y.ChangeHandler },
        muTbMpuJk: {
          defaultValue: `Thank you, we’ll write back soon`,
          title: `Sent Label`,
          type: y.String,
        },
        onmuTbMpuJkChange: { changes: `muTbMpuJk`, type: y.ChangeHandler },
        i5IH6q2Ak: {
          defaultValue: `That didn’t send. Try again, or write to us`,
          title: `Error Label`,
          type: y.String,
        },
        oni5IH6q2AkChange: { changes: `i5IH6q2Ak`, type: y.ChangeHandler },
      }),
      g(
        U,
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
          ...m(O),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
export { W as n, U as t };
//# sourceMappingURL=FPGlJ98Px.CcuV9vCm.mjs.map
