import { n as e, t } from "./rolldown-runtime.CsN_8e7u.mjs";
import {
  F as n,
  M as r,
  T as i,
  c as a,
  j as o,
  m as s,
  s as c,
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
import { _ as E, b as D, v as O, y as k } from "./toplevel-deps.mUirbRft.mjs";
var A = /* @__PURE__ */ e({ __FramerMetadata__: () => W, default: () => U });
function j(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var M, N, P, F, I, L, R, z, B, V, H, U, W;
function G() {
  return (G = t(() => {
    (a(),
      _(),
      T(),
      i(),
      D(),
      (M = [`wu0_ZPv_a`, `O4EWYSnah`]),
      (N = `framer-K7vBE`),
      (P = { O4EWYSnah: `framer-v-138j12q`, wu0_ZPv_a: `framer-v-1pups07` }),
      (F = { delay: 0, duration: 0.5, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (I = ({ value: e, children: t }) => {
        let n = o(C),
          i = e ?? n.transition,
          a = r(() => ({ ...n, transition: i }), [JSON.stringify(i)]);
        return /*#__PURE__*/ c(C.Provider, { value: a, children: t });
      }),
      (L = { Default: `wu0_ZPv_a`, Open: `O4EWYSnah` }),
      (R = S.create(n)),
      (z = ({ height: e, id: t, label: n, width: r, ...i }) => ({
        ...i,
        pTHsgWIHK: n ?? i.pTHsgWIHK ?? `Enter the hall`,
        variant: L[i.variant] ?? i.variant ?? `wu0_ZPv_a`,
      })),
      (B = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (V = /*#__PURE__*/ s(function (e, t) {
        let r = u(null),
          i = t ?? r,
          a = l(),
          { activeLocale: o, setLocale: s } = v();
        b();
        let { style: f, className: m, layoutId: h, variant: g, pTHsgWIHK: _, ...y } = z(e),
          {
            baseVariant: C,
            classNames: T,
            clearLoadingGesture: D,
            gestureHandlers: O,
            gestureVariant: k,
            isLoading: A,
            setGestureState: L,
            setVariant: V,
            variants: H,
          } = x({
            cycleOrder: M,
            defaultVariant: `wu0_ZPv_a`,
            ref: i,
            variant: g,
            variantClassNames: P,
          }),
          U = B(e, H),
          W = p(N, E);
        return /*#__PURE__*/ c(w, {
          id: h ?? a,
          children: /*#__PURE__*/ c(R, {
            animate: H,
            initial: !1,
            children: /*#__PURE__*/ c(I, {
              value: F,
              children: /*#__PURE__*/ c(S.div, {
                ...y,
                ...O,
                className: p(W, `framer-1pups07`, m, T),
                "data-framer-name": `Default`,
                layoutDependency: U,
                layoutId: `wu0_ZPv_a`,
                ref: i,
                style: {
                  background: `linear-gradient(180deg, #171C17 0%, #0B0E0B 100%)`,
                  border: `1px solid rgba(168, 234, 24, 0.36)`,
                  borderBottomLeftRadius: 4,
                  borderBottomRightRadius: 4,
                  borderTopLeftRadius: 4,
                  borderTopRightRadius: 4,
                  boxShadow: `0px 0px 18px 2px rgba(82, 107, 62, 0.22), 0px 8px 26px rgba(0, 0, 0, 0.72)`,
                  ...f,
                },
                variants: {
                  O4EWYSnah: {
                    border: `1px solid rgba(168, 234, 24, 0.65)`,
                    boxShadow: `0px 0px 26px 4px rgba(139, 167, 106, 0.34), 0px 12px 34px rgba(0, 0, 0, 0.82)`,
                  },
                },
                ...j({ O4EWYSnah: { "data-framer-name": `Open` } }, C, k),
                children: /*#__PURE__*/ c(d, {
                  __fromCanvasComponent: !0,
                  children: /*#__PURE__*/ c(n, {
                    children: /*#__PURE__*/ c(S.p, {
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
                  className: `framer-3un3a2`,
                  fonts: [`Inter`],
                  layoutDependency: U,
                  layoutId: `RjkH9bVqG`,
                  style: {
                    "--extracted-r6o4lv": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                  },
                  text: _,
                  verticalAlignment: `top`,
                  withExternalLayout: !0,
                }),
              }),
            }),
          }),
        });
      })),
      (H = [
        `.framer-K7vBE.framer-azgg67, .framer-K7vBE .framer-azgg67 { display: block; }`,
        `.framer-K7vBE.framer-1pups07 { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 30px; justify-content: center; padding: 0px 18px 0px 18px; position: relative; width: min-content; }`,
        `.framer-K7vBE .framer-3un3a2 { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-K7vBE.framer-v-138j12q.framer-1pups07 { padding: 0px 30px 0px 30px; }`,
        ...O,
      ]),
      (U = h(V, H, `framer-K7vBE`)),
      (U.displayName = `Light Slot`),
      (U.defaultProps = { height: 30, width: 118 }),
      f(U, {
        variant: {
          options: [`wu0_ZPv_a`, `O4EWYSnah`],
          optionTitles: [`Default`, `Open`],
          title: `Variant`,
          type: y.Enum,
        },
        pTHsgWIHK: { defaultValue: `Enter the hall`, title: `Label`, type: y.String },
        onpTHsgWIHKChange: { changes: `pTHsgWIHK`, type: y.ChangeHandler },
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
                url: `https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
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
          ...m(k),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (W = {
        exports: {
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          default: {
            type: `reactComponent`,
            name: `FramerExdtsnyRn`,
            slots: [],
            annotations: {
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["auto","fixed"]},"O4EWYSnah":{"layout":["auto","fixed"]}}}`,
              framerVariables: `{"pTHsgWIHK":"label"}`,
              framerColorSyntax: `true`,
              framerIntrinsicWidth: `118`,
              framerAutoSizeImages: `true`,
              framerContractVersion: `1`,
              framerDisplayContentsDiv: `false`,
              framerComponentViewportWidth: `true`,
              framerIntrinsicHeight: `30`,
              framerImmutableVariables: `true`,
            },
          },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
export { U as n, G as r, A as t };
//# sourceMappingURL=ExdtsnyRn.CFQAhONZ.mjs.map
