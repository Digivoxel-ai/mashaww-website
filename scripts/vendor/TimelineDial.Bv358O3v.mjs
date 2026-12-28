import { t as e } from "./rolldown-runtime.CsN_8e7u.mjs";
import {
  D as t,
  F as n,
  L as r,
  M as i,
  T as a,
  b as o,
  c as s,
  j as c,
  m as l,
  s as u,
  u as d,
  v as f,
  w as p,
  x as m,
  z as h,
} from "./react.CH8lQWY-.mjs";
import {
  A as g,
  C as _,
  Ct as v,
  E as y,
  L as b,
  O as x,
  R as S,
  St as C,
  T as w,
  Tt as T,
  W as E,
  et as D,
  h as O,
  ht as k,
  i as A,
  o as j,
  ot as M,
  p as N,
  pt as ee,
  st as P,
  w as F,
  xt as I,
  z as L,
} from "./framer.qSYtVn4T.mjs";
import { L as R, S as z, U as B, a as V, r as H, t as U, z as W } from "./motion.BX11JWkk.mjs";
import {
  _ as G,
  b as K,
  c as q,
  l as J,
  s as te,
  u as Y,
  v as X,
  y as Z,
} from "./toplevel-deps.mUirbRft.mjs";
import { i as ne, n as re, r as ie, t as ae } from "./FpQe8aJpt.79InB7ng.mjs";
function Q() {
  if (le || h === void 0) return;
  le = !0;
  let e = 0,
    t = (t) => {
      ((ce.v = Math.max(-1, Math.min(1, t))),
        ce.listeners.forEach((e) => e(ce.v)),
        h.clearTimeout(e),
        (e = h.setTimeout(() => {
          ((ce.v = 0), ce.listeners.forEach((e) => e(0)));
        }, 110)));
    },
    n = null,
    r = 0;
  h.addEventListener(
    `pointermove`,
    (e) => {
      if (e.pointerType !== `mouse`) return;
      let i = performance.now();
      (n !== null && t((e.clientX - n) / Math.max(8, i - r) / 2.2), (n = e.clientX), (r = i));
    },
    { passive: !0 }
  );
  let i = h.scrollY,
    a = performance.now();
  h.addEventListener(
    `scroll`,
    () => {
      let e = performance.now();
      (t((h.scrollY - i) / Math.max(8, e - a) / 3), (i = h.scrollY), (a = e));
    },
    { passive: !0 }
  );
}
function oe(e) {
  return (t) => {
    let n = R(0),
      r = B(n, { stiffness: 70, damping: 5, mass: 1.1 });
    return (
      o(() => {
        if (h.matchMedia(`(prefers-reduced-motion: reduce)`).matches) return;
        Q();
        let e = 0.75 + Math.random() * 0.5;
        r.jump((Math.random() < 0.5 ? -1 : 1) * (3 + Math.random() * 3));
        let t = (t) => n.set(Math.max(-9, Math.min(9, t * 8 * e)));
        return (
          ce.listeners.add(t),
          () => {
            ce.listeners.delete(t);
          }
        );
      }, []),
      /*#__PURE__*/ u(e, { ...t, style: { ...t.style, rotate: r } })
    );
  };
}
function se(e) {
  let { length: t = 120, color: n = `rgba(252, 252, 252, 0.3)`, style: r } = e;
  return /*#__PURE__*/ u(`div`, {
    style: { ...r, width: 1, height: Math.max(0, t), background: n },
  });
}
var ce, le;
function ue() {
  return (ue = e(() => {
    (r(),
      s(),
      a(),
      U(),
      E(),
      (ce = { v: 0, listeners: /* @__PURE__ */ new Set() }),
      (le = !1),
      (se.displayName = `Hung Wire`),
      y(se, {
        length: {
          type: j.Number,
          title: `Length`,
          defaultValue: 120,
          min: 0,
          max: 2e3,
          step: 1,
          unit: `px`,
        },
        color: { type: j.Color, title: `Colour`, defaultValue: `rgba(252, 252, 252, 0.3)` },
      }));
  }))();
}
var de, fe, pe, me, he, ge, _e, ve, ye, be, xe, Se;
function Ce() {
  return (Ce = e(() => {
    (s(),
      E(),
      U(),
      a(),
      ue(),
      Y(),
      (de = b(se)),
      (fe = v(z.div, { nodeId: `Mnk16pPY6`, override: oe, scopeId: `gyO_9wKg9` })),
      (pe = `framer-fDprH`),
      (me = { lzQoz3Bvy: `framer-v-th4wxr` }),
      (he = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (ge = ({ value: e, children: t }) => {
        let n = c(V),
          r = e ?? n.transition,
          a = i(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ u(V.Provider, { value: a, children: t });
      }),
      (_e = z.create(n)),
      (ve = ({ height: e, id: t, width: n, wire: r, word: i, ...a }) => ({
        ...a,
        gfYeZktlH: r ?? a.gfYeZktlH ?? 120,
        nbJ2d9xaO: i ?? a.nbJ2d9xaO ?? `Word`,
      })),
      (ye = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (be = /*#__PURE__*/ l(function (e, t) {
        let r = m(null),
          i = t ?? r,
          a = p(),
          { activeLocale: o, setLocale: s } = k();
        P();
        let {
            style: c,
            className: l,
            layoutId: f,
            variant: h,
            nbJ2d9xaO: g,
            gfYeZktlH: v,
            ...y
          } = ve(e),
          {
            baseVariant: b,
            classNames: S,
            clearLoadingGesture: C,
            gestureHandlers: w,
            gestureVariant: T,
            isLoading: E,
            setGestureState: D,
            setVariant: O,
            variants: j,
          } = I({ defaultVariant: `lzQoz3Bvy`, ref: i, variant: h, variantClassNames: me }),
          M = ye(e, j),
          N = x(pe, te);
        return /*#__PURE__*/ u(H, {
          id: f ?? a,
          children: /*#__PURE__*/ u(_e, {
            animate: j,
            initial: !1,
            children: /*#__PURE__*/ u(ge, {
              value: he,
              children: /*#__PURE__*/ u(z.div, {
                ...y,
                ...w,
                className: x(N, `framer-th4wxr`, l, S),
                "data-framer-name": `Default`,
                layoutDependency: M,
                layoutId: `lzQoz3Bvy`,
                ref: i,
                style: { ...c },
                children: /*#__PURE__*/ d(fe, {
                  className: `framer-fa7r7a`,
                  "data-framer-name": `Swing`,
                  layoutDependency: M,
                  layoutId: `Mnk16pPY6`,
                  style: { originY: 0 },
                  children: [
                    /*#__PURE__*/ u(A, {
                      children: /*#__PURE__*/ u(F, {
                        className: `framer-1gwjj1x-container`,
                        "data-code-component-plugin-id": `api`,
                        isAuthoredByUser: !0,
                        layoutDependency: M,
                        layoutId: `Nbcg4RaEG-container`,
                        nodeId: `Nbcg4RaEG`,
                        rendersWithMotion: !0,
                        scopeId: `gyO_9wKg9`,
                        children: /*#__PURE__*/ u(se, {
                          color: `var(--token-1baed765-9a81-4889-b244-7d195e2226c1)`,
                          height: `100%`,
                          id: `Nbcg4RaEG`,
                          layoutId: `Nbcg4RaEG`,
                          length: v,
                          width: `100%`,
                        }),
                      }),
                    }),
                    /*#__PURE__*/ u(z.div, {
                      className: `framer-1i3hhvt`,
                      "data-framer-name": `Card`,
                      layoutDependency: M,
                      layoutId: `JyQfoxAiu`,
                      style: {
                        backgroundColor: `var(--token-3bd700ae-4477-4861-ab1f-37bef36135e0)`,
                        boxShadow: `0px 30px 40px -30px var(--token-c4a980cd-c48c-4958-9ee8-cffb83f77c58)`,
                      },
                      children: /*#__PURE__*/ u(_, {
                        __fromCanvasComponent: !0,
                        children: /*#__PURE__*/ u(n, {
                          children: /*#__PURE__*/ u(z.p, {
                            className: `framer-styles-preset-14ejy6b`,
                            "data-styles-preset": `J7b0_gC1G`,
                            dir: `auto`,
                            style: {
                              "--framer-text-alignment": `start`,
                              "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1c54820c-3b59-45d8-bc0a-d96f56d72dd2))`,
                            },
                            children: `Word`,
                          }),
                        }),
                        className: `framer-s5xsj9`,
                        fonts: [`Inter`],
                        layoutDependency: M,
                        layoutId: `JIINBVmbP`,
                        style: {
                          "--extracted-r6o4lv": `var(--token-1c54820c-3b59-45d8-bc0a-d96f56d72dd2)`,
                        },
                        text: g,
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                      }),
                    }),
                  ],
                }),
              }),
            }),
          }),
        });
      })),
      (xe = [
        `.framer-fDprH.framer-u2e87q, .framer-fDprH .framer-u2e87q { display: block; }`,
        `.framer-fDprH.framer-th4wxr { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: min-content; }`,
        `.framer-fDprH .framer-fa7r7a { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: min-content; }`,
        `.framer-fDprH .framer-1gwjj1x-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-fDprH .framer-1i3hhvt { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; padding: 8px 24px 0px 24px; position: relative; width: min-content; }`,
        `.framer-fDprH .framer-s5xsj9 { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        ...q,
      ]),
      (Se = C(be, xe, `framer-fDprH`)),
      (Se.displayName = `Hung Word`),
      (Se.defaultProps = { height: 200, width: 200 }),
      y(Se, {
        nbJ2d9xaO: { defaultValue: `Word`, title: `Word`, type: j.String },
        onnbJ2d9xaOChange: { changes: `nbJ2d9xaO`, type: j.ChangeHandler },
        gfYeZktlH: { defaultValue: 120, title: `Wire`, type: j.Number },
        ongfYeZktlHChange: { changes: `gfYeZktlH`, type: j.ChangeHandler },
      }),
      w(
        Se,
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
          ...de,
          ...S(J),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
function we({ direction: e = `vertical`, style: t, className: n }) {
  let r = ee(),
    i = W() ?? !1,
    a = m(null),
    s = m(null);
  return (
    o(() => {
      if (r) return;
      let t = a.current,
        n = t?.parentElement?.parentElement,
        o = n?.parentElement;
      if (!t || !n || !o) return;
      let c = e === `vertical` || e === `both`,
        l = e === `horizontal` || e === `both`,
        u = !1,
        d = !0,
        f = document.visibilityState === `visible`,
        p = !1,
        m = !1,
        h = ``,
        g = ``,
        _ = () => {
          (s.current != null && cancelAnimationFrame(s.current), (s.current = null));
        },
        v = () => {
          (l && (o.style.width = ``), c && (o.style.height = ``));
        },
        y = () => {
          if (p) return;
          let e = getComputedStyle(o).position;
          ((m = e === `absolute` || e === `fixed`), (p = !0));
        },
        b = (e, t) => {
          if (!m && n.isConnected && (e !== 0 || t !== 0 || n.offsetParent !== null)) {
            if (l) {
              let t = Te(e);
              t !== h && ((o.style.width = t), (h = t));
            }
            if (c) {
              let e = Te(t);
              e !== g && ((o.style.height = e), (g = e));
            }
          }
        },
        x = () => !u && d && f;
      if (i) {
        let e = () => {
            if (!x()) return;
            y();
            let e = n.getBoundingClientRect();
            b(e.width, e.height);
          },
          t = new ResizeObserver(() => e()),
          r = new IntersectionObserver((t) => {
            ((d = t.some((e) => e.isIntersecting)), x() && e());
          }),
          i = () => {
            ((f = document.visibilityState === `visible`), x() && e());
          };
        return (
          t.observe(n),
          r.observe(n),
          document.addEventListener(`visibilitychange`, i),
          e(),
          () => {
            ((u = !0),
              t.disconnect(),
              r.disconnect(),
              document.removeEventListener(`visibilitychange`, i),
              v());
          }
        );
      }
      let S = !1,
        C = 0,
        w = () => {
          if (((s.current = null), !x() || (y(), m))) {
            S = !1;
            return;
          }
          let e = n.getBoundingClientRect(),
            t = l ? Te(e.width) : h,
            r = c ? Te(e.height) : g;
          (t !== h || r !== g ? ((C = 0), b(e.width, e.height)) : (C += 1),
            C < 12 ? (s.current = requestAnimationFrame(w)) : (S = !1));
        },
        T = () => {
          x() && !S && ((S = !0), (C = 0), (s.current = requestAnimationFrame(w)));
        },
        E = new ResizeObserver(() => T()),
        D = new IntersectionObserver((e) => {
          ((d = e.some((e) => e.isIntersecting)), x() ? T() : ((S = !1), _()));
        }),
        O = () => {
          ((f = document.visibilityState === `visible`), x() ? T() : ((S = !1), _()));
        },
        k = (e) => {
          let t = e.target;
          t instanceof Node && n.contains(t) && T();
        };
      return (
        E.observe(n),
        D.observe(n),
        document.addEventListener(`visibilitychange`, O),
        document.addEventListener(`pointerdown`, k, !0),
        T(),
        () => {
          ((u = !0),
            (S = !1),
            _(),
            E.disconnect(),
            D.disconnect(),
            document.removeEventListener(`visibilitychange`, O),
            document.removeEventListener(`pointerdown`, k, !0),
            v());
        }
      );
    }, [e, r, i]),
    /*#__PURE__*/ u(`div`, {
      ref: a,
      "data-build": `layout-jump-preventer-prod-20260926-01`,
      className: n,
      "aria-hidden": `true`,
      "data-layout-jump-preventer": ``,
      style: { position: `relative`, pointerEvents: `none`, ...t },
    })
  );
}
function Te(e) {
  return `${Math.round(e * 100) / 100}px`;
}
function Ee() {
  return (Ee = e(() => {
    (s(),
      E(),
      U(),
      a(),
      (we.displayName = `Layout Jump Preventer`),
      y(we, {
        direction: {
          type: j.Enum,
          title: `Direction`,
          defaultValue: `vertical`,
          options: [`vertical`, `horizontal`, `both`],
          optionTitles: [`Vertical`, `Horizontal`, `Both`],
          displaySegmentedControl: !0,
          segmentedControlDirection: `vertical`,
          optionIcons: [`direction-vertical`, `direction-horizontal`, `direction-all`],
          description: `More components at [Framer University](https://frameruni.link/cc).`,
        },
      }));
  }))();
}
function De(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Oe, ke, Ae, je, Me, $, Ne, Pe, Fe, Ie, Le, Re, ze, Be, Ve, He, Ue, We, Ge, Ke, qe;
function Je() {
  return (Je = e(() => {
    (s(),
      E(),
      U(),
      a(),
      Ee(),
      ne(),
      K(),
      (Oe = b(we)),
      (ke = { jQV7UIRgI: { hover: !0 } }),
      (Ae = [`CM9ShXlkW`, `jQV7UIRgI`, `oiOBffXe_`, `qoCek7ePK`]),
      (je = `framer-gYcYk`),
      (Me = {
        CM9ShXlkW: `framer-v-lhwdez`,
        jQV7UIRgI: `framer-v-1dq571i`,
        oiOBffXe_: `framer-v-g83hoa`,
        qoCek7ePK: `framer-v-lua8x5`,
      }),
      ($ = { delay: 0, duration: 0.7, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (Ne = { delay: 0, duration: 0.35, ease: [0.4, 0, 0.6, 1], type: `tween` }),
      (Pe = { delay: 0, duration: 0.3, ease: [0.4, 0, 0.6, 1], type: `tween` }),
      (Fe = { delay: 0, duration: 0.6, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (Ie = { delay: 0.08, duration: 0.8, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (Le = { delay: 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (Re = ({ value: e, children: t }) => {
        let n = c(V),
          r = e ?? n.transition,
          a = i(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ u(V.Provider, { value: a, children: t });
      }),
      (ze = { delay: 0.15, duration: 0.4, ease: [0.4, 0, 0.6, 1], type: `tween` }),
      (Be = (e, t) => `translateY(-50%) ${t}`),
      (Ve = {
        "Stacked Closed": `qoCek7ePK`,
        "Stacked Open": `oiOBffXe_`,
        Closed: `jQV7UIRgI`,
        Open: `CM9ShXlkW`,
      }),
      (He = z.create(n)),
      (Ue = ({ answer: e, height: t, id: n, question: r, width: i, ...a }) => ({
        ...a,
        JWOdaWDuQ:
          e ??
          a.JWOdaWDuQ ??
          `An identity takes six to eight weeks from the first workshop to the final files. A website adds four to six.`,
        qFFiQkwk5: r ?? a.qFFiQkwk5 ?? `How long does a project take?`,
        variant: Ve[a.variant] ?? a.variant ?? `CM9ShXlkW`,
      })),
      (We = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Ge = /*#__PURE__*/ l(function (e, t) {
        let r = m(null),
          i = t ?? r,
          a = p(),
          { activeLocale: o, setLocale: s } = k();
        P();
        let {
            style: c,
            className: l,
            layoutId: f,
            variant: h,
            qFFiQkwk5: g,
            JWOdaWDuQ: v,
            ...y
          } = Ue(e),
          {
            baseVariant: b,
            classNames: S,
            clearLoadingGesture: C,
            gestureHandlers: w,
            gestureVariant: T,
            isLoading: E,
            setGestureState: D,
            setVariant: O,
            variants: j,
          } = I({
            cycleOrder: Ae,
            defaultVariant: `CM9ShXlkW`,
            enabledGestures: ke,
            ref: i,
            variant: h,
            variantClassNames: Me,
          }),
          N = We(e, j),
          ee = [ae, G],
          { activeVariantCallback: L, delay: R } = M(b),
          B = L(async (...e) => {
            (D({ isPressed: !1 }), O(`jQV7UIRgI`));
          }),
          V = x(je, ...ee),
          U = L(async (...e) => {
            (D({ isPressed: !1 }), O(`CM9ShXlkW`));
          }),
          W = L(async (...e) => {
            (D({ isPressed: !1 }), O(`qoCek7ePK`));
          }),
          K = L(async (...e) => {
            (D({ isPressed: !1 }), O(`oiOBffXe_`));
          });
        return /*#__PURE__*/ u(H, {
          id: f ?? a,
          children: /*#__PURE__*/ u(He, {
            animate: j,
            initial: !1,
            children: /*#__PURE__*/ u(Re, {
              value: $,
              ...De(
                {
                  "jQV7UIRgI-hover": { value: Pe },
                  jQV7UIRgI: { value: Ne },
                  qoCek7ePK: { value: Ne },
                },
                b,
                T
              ),
              children: /*#__PURE__*/ d(z.div, {
                ...y,
                ...w,
                className: x(V, `framer-lhwdez`, l, S),
                role: `button`,
                "aria-expanded": b === `CM9ShXlkW` || b === `oiOBffXe_`,
                "data-border": !0,
                "data-framer-name": `Open`,
                "data-highlight": !0,
                layoutDependency: N,
                layoutId: `CM9ShXlkW`,
                onTap: B,
                ref: i,
                style: {
                  "--border-bottom-width": `0px`,
                  "--border-color": `var(--token-ad177613-eb4b-4ea2-9fdf-acd896c930d3)`,
                  "--border-left-width": `0px`,
                  "--border-right-width": `0px`,
                  "--border-style": `solid`,
                  "--border-top-width": `1px`,
                  ...c,
                },
                ...De(
                  {
                    "jQV7UIRgI-hover": { "data-framer-name": void 0 },
                    jQV7UIRgI: { "data-framer-name": `Closed`, onTap: U },
                    oiOBffXe_: { "data-framer-name": `Stacked Open`, onTap: W },
                    qoCek7ePK: { "data-framer-name": `Stacked Closed`, onTap: K },
                  },
                  b,
                  T
                ),
                children: [
                  /*#__PURE__*/ u(z.div, {
                    className: `framer-13q4k9d`,
                    "data-framer-name": `Question Cell`,
                    layoutDependency: N,
                    layoutId: `inUyPptmA`,
                    children: /*#__PURE__*/ u(_, {
                      __fromCanvasComponent: !0,
                      children: /*#__PURE__*/ u(n, {
                        children: /*#__PURE__*/ u(z.h3, {
                          className: `framer-styles-preset-1tnw7uc`,
                          "data-styles-preset": `FpQe8aJpt`,
                          dir: `auto`,
                          style: {
                            "--framer-text-color": `var(--extracted-a0htzi, var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081))`,
                          },
                          children: `Question`,
                        }),
                      }),
                      className: `framer-1soxdaz`,
                      fonts: [`Inter`],
                      layoutDependency: N,
                      layoutId: `UR1CMJzVo`,
                      style: {
                        "--extracted-a0htzi": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                        opacity: 1,
                      },
                      text: g,
                      variants: {
                        "jQV7UIRgI-hover": { opacity: 1 },
                        jQV7UIRgI: { opacity: 0.6 },
                        oiOBffXe_: { opacity: 1 },
                        qoCek7ePK: { opacity: 0.6 },
                      },
                      verticalAlignment: `top`,
                      withExternalLayout: !0,
                      ...De(
                        {
                          jQV7UIRgI: {
                            children: /*#__PURE__*/ u(n, {
                              children: /*#__PURE__*/ u(z.h3, {
                                className: `framer-styles-preset-1tnw7uc`,
                                "data-styles-preset": `FpQe8aJpt`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-alignment": `start`,
                                  "--framer-text-color": `var(--extracted-a0htzi, var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081))`,
                                },
                                children: `How long does a project take?`,
                              }),
                            }),
                          },
                          qoCek7ePK: {
                            children: /*#__PURE__*/ u(n, {
                              children: /*#__PURE__*/ u(z.h3, {
                                className: `framer-styles-preset-1tnw7uc`,
                                "data-styles-preset": `FpQe8aJpt`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-alignment": `start`,
                                  "--framer-text-color": `var(--extracted-a0htzi, var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081))`,
                                },
                                children: `How long does a project take?`,
                              }),
                            }),
                          },
                        },
                        b,
                        T
                      ),
                    }),
                  }),
                  /*#__PURE__*/ u(Re, {
                    ...De({ oiOBffXe_: { value: Fe } }, b, T),
                    children: /*#__PURE__*/ d(z.div, {
                      className: `framer-1y35yu2`,
                      "data-border": !0,
                      "data-framer-name": `Answer Cell`,
                      layoutDependency: N,
                      layoutId: `MHomcduna`,
                      style: {
                        "--border-bottom-width": `0px`,
                        "--border-color": `var(--token-ad177613-eb4b-4ea2-9fdf-acd896c930d3)`,
                        "--border-left-width": `1px`,
                        "--border-right-width": `0px`,
                        "--border-style": `solid`,
                        "--border-top-width": `0px`,
                      },
                      variants: {
                        oiOBffXe_: { "--border-left-width": `0px` },
                        qoCek7ePK: { "--border-left-width": `0px` },
                      },
                      children: [
                        /*#__PURE__*/ u(Re, {
                          value: Ie,
                          ...De(
                            {
                              jQV7UIRgI: { value: Ne },
                              oiOBffXe_: { value: Le },
                              qoCek7ePK: { value: Ne },
                            },
                            b,
                            T
                          ),
                          children: /*#__PURE__*/ u(_, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ u(n, {
                              children: /*#__PURE__*/ u(z.p, {
                                className: `framer-styles-preset-16vyte9`,
                                "data-styles-preset": `Ux8syKjd1`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-alignment": `start`,
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081))`,
                                },
                                children: `An identity takes six to eight weeks from the first workshop to the final files. A website adds four to six.`,
                              }),
                            }),
                            className: `framer-q92ocr`,
                            fonts: [`Inter`],
                            layoutDependency: N,
                            layoutId: `swx24ngMZ`,
                            style: {
                              "--extracted-r6o4lv": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                              filter: `none`,
                              opacity: 0.7,
                              WebkitFilter: `none`,
                            },
                            text: v,
                            variants: {
                              jQV7UIRgI: {
                                filter: `blur(8px)`,
                                opacity: 0,
                                WebkitFilter: `blur(8px)`,
                              },
                              oiOBffXe_: { filter: `none`, WebkitFilter: `none` },
                              qoCek7ePK: {
                                filter: `blur(8px)`,
                                opacity: 0,
                                WebkitFilter: `blur(8px)`,
                              },
                            },
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                        }),
                        /*#__PURE__*/ u(Re, {
                          value: Pe,
                          ...De({ jQV7UIRgI: { value: ze } }, b, T),
                          children: /*#__PURE__*/ u(z.div, {
                            className: `framer-h2u1rx`,
                            "data-framer-name": `Dash`,
                            layoutDependency: N,
                            layoutId: `ongY3u7TY`,
                            style: {
                              backgroundColor: `var(--token-1baed765-9a81-4889-b244-7d195e2226c1)`,
                              opacity: 0,
                            },
                            variants: { jQV7UIRgI: { opacity: 1 } },
                          }),
                        }),
                      ],
                    }),
                  }),
                  /*#__PURE__*/ u(A, {
                    children: /*#__PURE__*/ u(F, {
                      className: `framer-o195ay-container`,
                      isAuthoredByUser: !0,
                      isModuleExternal: !0,
                      layoutDependency: N,
                      layoutId: `sPLzZVo78-container`,
                      nodeId: `sPLzZVo78`,
                      rendersWithMotion: !0,
                      scopeId: `HWefB3g7J`,
                      transformTemplate: Be,
                      children: /*#__PURE__*/ u(we, {
                        direction: `vertical`,
                        height: `100%`,
                        id: `sPLzZVo78`,
                        layoutId: `sPLzZVo78`,
                        width: `100%`,
                      }),
                    }),
                  }),
                ],
              }),
            }),
          }),
        });
      })),
      (Ke = [
        `.framer-gYcYk.framer-1b2p6wl, .framer-gYcYk .framer-1b2p6wl { display: block; }`,
        `.framer-gYcYk.framer-lhwdez { cursor: pointer; display: grid; gap: 0px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(2, minmax(50px, 1fr)); grid-template-rows: repeat(1, minmax(0, 1fr)); height: min-content; justify-content: start; padding: 0px; position: relative; width: 980px; }`,
        `.framer-gYcYk .framer-13q4k9d { align-content: flex-start; align-items: flex-start; align-self: start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 100%; justify-content: flex-start; justify-self: start; padding: 22px 24px 22px 0px; position: relative; width: 100%; }`,
        `.framer-gYcYk .framer-1soxdaz, .framer-gYcYk .framer-q92ocr { --framer-text-wrap-override: balance; -webkit-user-select: none; flex: none; height: auto; position: relative; user-select: none; width: 100%; }`,
        `.framer-gYcYk .framer-1y35yu2 { align-content: flex-start; align-items: flex-start; align-self: start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 100%; justify-content: flex-start; justify-self: start; overflow: var(--overflow-clip-fallback, clip); padding: 24px 0px 22px 24px; position: relative; width: 100%; }`,
        `.framer-gYcYk .framer-h2u1rx { flex: none; height: 1px; left: 24px; position: absolute; top: 31px; width: 18px; }`,
        `.framer-gYcYk .framer-o195ay-container { flex: none; height: auto; left: 0px; pointer-events: none; position: absolute; top: 50%; width: auto; z-index: 1; }`,
        `.framer-gYcYk.framer-v-g83hoa.framer-lhwdez, .framer-gYcYk.framer-v-lua8x5.framer-lhwdez { grid-auto-rows: min-content; grid-template-columns: repeat(1, minmax(50px, 1fr)); grid-template-rows: repeat(1, min-content); width: 390px; }`,
        `.framer-gYcYk.framer-v-g83hoa .framer-13q4k9d { height: min-content; padding: 18px 0px 10px 0px; }`,
        `.framer-gYcYk.framer-v-g83hoa .framer-1y35yu2 { height: min-content; padding: 0px 0px 22px 0px; }`,
        `.framer-gYcYk.framer-v-lua8x5 .framer-13q4k9d { height: min-content; padding: 18px 0px 18px 0px; }`,
        `.framer-gYcYk.framer-v-lua8x5 .framer-1y35yu2 { height: min-content; max-height: 0px; padding: 0px; }`,
        ...re,
        ...X,
        `.framer-gYcYk[data-border="true"]::after, .framer-gYcYk [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
      ]),
      (qe = C(Ge, Ke, `framer-gYcYk`)),
      (qe.displayName = `Question Row`),
      (qe.defaultProps = { height: 82, width: 980 }),
      y(qe, {
        variant: {
          options: [`CM9ShXlkW`, `jQV7UIRgI`, `oiOBffXe_`, `qoCek7ePK`],
          optionTitles: [`Open`, `Closed`, `Stacked Open`, `Stacked Closed`],
          title: `Variant`,
          type: j.Enum,
        },
        qFFiQkwk5: {
          defaultValue: `How long does a project take?`,
          displayTextArea: !0,
          title: `Question`,
          type: j.String,
        },
        onqFFiQkwk5Change: { changes: `qFFiQkwk5`, type: j.ChangeHandler },
        JWOdaWDuQ: {
          defaultValue: `An identity takes six to eight weeks from the first workshop to the final files. A website adds four to six.`,
          displayTextArea: !0,
          title: `Answer`,
          type: j.String,
        },
        onJWOdaWDuQChange: { changes: `JWOdaWDuQ`, type: j.ChangeHandler },
      }),
      w(
        qe,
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
          ...Oe,
          ...S(ie),
          ...S(Z),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
function Ye(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Xe, Ze, Qe, $e, et, tt, nt, rt, it, at, ot;
function st() {
  return (st = e(() => {
    (s(),
      E(),
      U(),
      a(),
      K(),
      (Xe = { hKxBvZKN8: { hover: !0 } }),
      (Ze = `framer-Ae2bc`),
      (Qe = { hKxBvZKN8: `framer-v-1a37hwp` }),
      ($e = { delay: 0, duration: 0.45, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (et = ({ value: e, children: t }) => {
        let n = c(V),
          r = e ?? n.transition,
          a = i(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ u(V.Provider, { value: a, children: t });
      }),
      (tt = z.create(n)),
      (nt = ({ height: e, id: t, label: n, link: r, width: i, ...a }) => ({
        ...a,
        fHdx0pp8e: r ?? a.fHdx0pp8e,
        FZwovvCn9: n ?? a.FZwovvCn9 ?? `Instagram`,
      })),
      (rt = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (it = /*#__PURE__*/ l(function (e, t) {
        let r = m(null),
          i = t ?? r,
          a = p(),
          { activeLocale: o, setLocale: s } = k();
        P();
        let {
            style: c,
            className: l,
            layoutId: f,
            variant: h,
            FZwovvCn9: g,
            fHdx0pp8e: v,
            ...y
          } = nt(e),
          {
            baseVariant: b,
            classNames: S,
            clearLoadingGesture: C,
            gestureHandlers: w,
            gestureVariant: T,
            isLoading: E,
            setGestureState: D,
            setVariant: A,
            variants: j,
          } = I({
            defaultVariant: `hKxBvZKN8`,
            enabledGestures: Xe,
            ref: i,
            variant: h,
            variantClassNames: Qe,
          }),
          M = rt(e, j),
          N = x(Ze, G);
        return /*#__PURE__*/ u(H, {
          id: f ?? a,
          children: /*#__PURE__*/ u(tt, {
            animate: j,
            initial: !1,
            children: /*#__PURE__*/ u(et, {
              value: $e,
              children: /*#__PURE__*/ u(O, {
                href: v,
                motionChild: !0,
                nodeId: `hKxBvZKN8`,
                openInNewTab: !0,
                scopeId: `TI6nWFaMM`,
                children: /*#__PURE__*/ d(z.a, {
                  ...y,
                  ...w,
                  className: `${x(N, `framer-1a37hwp`, l, S)} framer-drt0i8`,
                  "data-framer-name": `Default`,
                  layoutDependency: M,
                  layoutId: `hKxBvZKN8`,
                  ref: i,
                  style: { ...c },
                  ...Ye({ "hKxBvZKN8-hover": { "data-framer-name": void 0 } }, b, T),
                  children: [
                    /*#__PURE__*/ u(_, {
                      __fromCanvasComponent: !0,
                      children: /*#__PURE__*/ u(n, {
                        children: /*#__PURE__*/ u(z.p, {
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
                      className: `framer-6exqml`,
                      fonts: [`Inter`],
                      layoutDependency: M,
                      layoutId: `hRiJxWq5F`,
                      style: {
                        "--extracted-r6o4lv": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                        opacity: 0.85,
                      },
                      text: g,
                      variants: { "hKxBvZKN8-hover": { opacity: 0.99 } },
                      verticalAlignment: `top`,
                      withExternalLayout: !0,
                    }),
                    /*#__PURE__*/ u(z.div, {
                      className: `framer-twat3z`,
                      "data-framer-name": `Line`,
                      layoutDependency: M,
                      layoutId: `xzkrWFmiB`,
                      style: {
                        backgroundColor: `var(--token-0b7579e2-a5cf-41b6-81b9-e9ba380679a7)`,
                      },
                    }),
                  ],
                }),
              }),
            }),
          }),
        });
      })),
      (at = [
        `.framer-Ae2bc.framer-drt0i8, .framer-Ae2bc .framer-drt0i8 { display: block; }`,
        `.framer-Ae2bc.framer-1a37hwp { align-content: flex-start; align-items: flex-start; cursor: pointer; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 3px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; text-decoration: none; width: min-content; }`,
        `.framer-Ae2bc .framer-6exqml { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-Ae2bc .framer-twat3z { flex: none; height: 1px; position: relative; width: 0px; }`,
        `.framer-Ae2bc.framer-v-1a37hwp.hover .framer-twat3z { width: 100%; }`,
        ...X,
      ]),
      (ot = C(it, at, `framer-Ae2bc`)),
      (ot.displayName = `Social Link`),
      (ot.defaultProps = { height: 200, width: 200 }),
      y(ot, {
        FZwovvCn9: { defaultValue: `Instagram`, title: `Label`, type: j.String },
        onFZwovvCn9Change: { changes: `FZwovvCn9`, type: j.ChangeHandler },
        fHdx0pp8e: { title: `Link`, type: j.Link },
      }),
      w(
        ot,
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
          ...S(Z),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
function ct(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var lt, ut, dt, ft, pt, mt, ht, gt, _t, vt, yt, bt, xt, St, Ct, wt, Tt;
function Et() {
  return (Et = e(() => {
    (s(),
      E(),
      U(),
      a(),
      K(),
      st(),
      (lt = b(ot)),
      (ut = { bfWyc10kC: { hover: !0 } }),
      (dt = [`bfWyc10kC`, `ahC046CNF`]),
      (ft = `framer-iDIdJ`),
      (pt = { ahC046CNF: `framer-v-1wco4q0`, bfWyc10kC: `framer-v-1lia079` }),
      (mt = { delay: 0, duration: 0.5, ease: [0.2, 0.8, 0.2, 1], type: `tween` }),
      (ht = { delay: 0, duration: 0.15, ease: [0.3, 0, 0.2, 1], type: `tween` }),
      (gt = ({ value: e, children: t }) => {
        let n = c(V),
          r = e ?? n.transition,
          a = i(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ u(V.Provider, { value: a, children: t });
      }),
      (_t = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (vt = (e) => (Array.isArray(e) ? e.length > 0 : e != null && e !== ``)),
      (yt = { Dark: `bfWyc10kC`, Lit: `ahC046CNF` }),
      (bt = z.create(n)),
      (xt = ({
        behance: e,
        height: t,
        id: n,
        instagram: r,
        linkedIn: i,
        name1: a,
        photo: o,
        role: s,
        vimeo: c,
        width: l,
        x: u,
        ...d
      }) => ({
        ...d,
        iPzDIIimA: r ?? d.iPzDIIimA,
        qheyygO90: s ?? d.qheyygO90 ?? `Founder, creative direction`,
        RsjCIfCTN: e ?? d.RsjCIfCTN,
        rWgMMPzMf: u ?? d.rWgMMPzMf,
        Tr4d_CQMz: i ?? d.Tr4d_CQMz,
        TvEaUPKfQ: a ?? d.TvEaUPKfQ ?? `Tomás Reis`,
        variant: yt[d.variant] ?? d.variant ?? `bfWyc10kC`,
        VGvtuNiOw: o ??
          d.VGvtuNiOw ?? {
            pixelHeight: 733,
            pixelWidth: 1100,
            src: `https://framerusercontent.com/images/QWooOQKhuFfN1c0UhVPKiLdAPI.jpg?width=1100&height=733`,
            srcSet: `https://framerusercontent.com/images/QWooOQKhuFfN1c0UhVPKiLdAPI.jpg?scale-down-to=512&width=1100&height=733 512w,https://framerusercontent.com/images/QWooOQKhuFfN1c0UhVPKiLdAPI.jpg?scale-down-to=1024&width=1100&height=733 1024w,https://framerusercontent.com/images/QWooOQKhuFfN1c0UhVPKiLdAPI.jpg?width=1100&height=733 1100w`,
          },
        wbYpd2T9w: c ?? d.wbYpd2T9w,
      })),
      (St = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Ct = /*#__PURE__*/ l(function (e, t) {
        let r = m(null),
          i = t ?? r,
          a = p(),
          { activeLocale: o, setLocale: s } = k(),
          c = P(),
          {
            style: l,
            className: f,
            layoutId: h,
            variant: g,
            VGvtuNiOw: v,
            TvEaUPKfQ: y,
            qheyygO90: b,
            Tr4d_CQMz: S,
            iPzDIIimA: C,
            RsjCIfCTN: w,
            wbYpd2T9w: T,
            rWgMMPzMf: E,
            ...D
          } = xt(e),
          {
            baseVariant: O,
            classNames: j,
            clearLoadingGesture: M,
            gestureHandlers: ee,
            gestureVariant: L,
            isLoading: R,
            setGestureState: B,
            setVariant: V,
            variants: U,
          } = I({
            cycleOrder: dt,
            defaultVariant: `bfWyc10kC`,
            enabledGestures: ut,
            ref: i,
            variant: g,
            variantClassNames: pt,
          }),
          W = St(e, U),
          K = x(ft, G),
          q = vt(S),
          J = vt(C),
          te = vt(w),
          Y = vt(T),
          X = vt(E);
        return /*#__PURE__*/ u(H, {
          id: h ?? a,
          children: /*#__PURE__*/ u(bt, {
            animate: U,
            initial: !1,
            children: /*#__PURE__*/ u(gt, {
              value: mt,
              children: /*#__PURE__*/ d(z.div, {
                ...D,
                ...ee,
                className: x(K, `framer-1lia079`, f, j),
                "data-framer-name": `Dark`,
                layoutDependency: W,
                layoutId: `bfWyc10kC`,
                ref: i,
                style: { ...l },
                ...ct(
                  {
                    "bfWyc10kC-hover": { "data-framer-name": void 0 },
                    ahC046CNF: { "data-framer-name": `Lit` },
                  },
                  O,
                  L
                ),
                children: [
                  /*#__PURE__*/ d(z.div, {
                    className: `framer-48kfnf`,
                    "data-framer-name": `Lamp`,
                    layoutDependency: W,
                    layoutId: `L0WyQnm5R`,
                    children: [
                      /*#__PURE__*/ u(gt, {
                        value: ht,
                        children: /*#__PURE__*/ u(z.div, {
                          className: `framer-1o3ilxl`,
                          "data-framer-name": `Shade`,
                          layoutDependency: W,
                          layoutId: `OcAxqVAs9`,
                          style: {
                            backgroundColor: `var(--token-bd80d484-149b-4b00-b6b2-8643283a313a)`,
                            borderBottomLeftRadius: 3,
                            borderBottomRightRadius: 3,
                            borderTopLeftRadius: 3,
                            borderTopRightRadius: 3,
                            boxShadow: `none`,
                          },
                          variants: {
                            "bfWyc10kC-hover": {
                              backgroundColor: `var(--token-ed1b8e15-6263-49aa-88f3-f0ba841b4f8c)`,
                              boxShadow: `0px 4px 14px 0px var(--token-1baed765-9a81-4889-b244-7d195e2226c1)`,
                            },
                            ahC046CNF: {
                              backgroundColor: `var(--token-ed1b8e15-6263-49aa-88f3-f0ba841b4f8c)`,
                              boxShadow: `0px 4px 14px 0px var(--token-1baed765-9a81-4889-b244-7d195e2226c1)`,
                            },
                          },
                        }),
                      }),
                      /*#__PURE__*/ u(z.div, {
                        className: `framer-1rlyucu`,
                        "data-framer-name": `Arm`,
                        layoutDependency: W,
                        layoutId: `rOjCIEABP`,
                        style: {
                          backgroundColor: `var(--token-bd80d484-149b-4b00-b6b2-8643283a313a)`,
                        },
                      }),
                    ],
                  }),
                  /*#__PURE__*/ d(z.div, {
                    className: `framer-1181fqj`,
                    "data-framer-name": `Print`,
                    layoutDependency: W,
                    layoutId: `yKFHij31R`,
                    style: {
                      backgroundColor: `var(--token-3bd700ae-4477-4861-ab1f-37bef36135e0)`,
                      boxShadow: `0px 40px 60px -40px var(--token-c4a980cd-c48c-4958-9ee8-cffb83f77c58)`,
                      filter: `brightness(0.55)`,
                      WebkitFilter: `brightness(0.55)`,
                    },
                    variants: {
                      "bfWyc10kC-hover": {
                        filter: `brightness(1.01)`,
                        WebkitFilter: `brightness(1.01)`,
                      },
                      ahC046CNF: { filter: `brightness(1.01)`, WebkitFilter: `brightness(1.01)` },
                    },
                    children: [
                      /*#__PURE__*/ u(N, {
                        background: {
                          alt: ``,
                          fit: `fill`,
                          pixelHeight: 733,
                          pixelWidth: 1100,
                          sizes: `calc(${c?.width || `100vw`} - 16px)`,
                          ..._t(v),
                        },
                        className: `framer-mrert7`,
                        "data-framer-name": `Photo`,
                        layoutDependency: W,
                        layoutId: `Bo86N3Z1B`,
                        style: {
                          filter: `brightness(0.62) contrast(1.15) grayscale(1)`,
                          WebkitFilter: `brightness(0.62) contrast(1.15) grayscale(1)`,
                        },
                        variants: {
                          "bfWyc10kC-hover": {
                            filter: `brightness(1.02) contrast(1.2) grayscale(1)`,
                            WebkitFilter: `brightness(1.02) contrast(1.2) grayscale(1)`,
                          },
                          ahC046CNF: {
                            filter: `brightness(1.02) contrast(1.2) grayscale(1)`,
                            WebkitFilter: `brightness(1.02) contrast(1.2) grayscale(1)`,
                          },
                        },
                      }),
                      /*#__PURE__*/ u(z.div, {
                        className: `framer-1pw3thp`,
                        "data-framer-name": `Light Wrap`,
                        layoutDependency: W,
                        layoutId: `OhRzF70Ru`,
                        children: /*#__PURE__*/ u(z.div, {
                          className: `framer-1si79on`,
                          "data-framer-name": `Light`,
                          layoutDependency: W,
                          layoutId: `zPf_LK_Bi`,
                          style: {
                            backgroundColor: `var(--token-0b7579e2-a5cf-41b6-81b9-e9ba380679a7)`,
                            mask: `radial-gradient(50% 40% at 50% 40%, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.45) 45%, rgba(0, 0, 0, 0) 100%) add`,
                            opacity: 0,
                            WebkitMask: `radial-gradient(50% 40% at 50% 40%, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.45) 45%, rgba(0, 0, 0, 0) 100%) add`,
                          },
                          variants: {
                            "bfWyc10kC-hover": { opacity: 0.16 },
                            ahC046CNF: { opacity: 0.16 },
                          },
                        }),
                      }),
                    ],
                  }),
                  /*#__PURE__*/ d(z.div, {
                    className: `framer-bl5yk2`,
                    "data-framer-name": `Caption`,
                    layoutDependency: W,
                    layoutId: `bWjxD6LCf`,
                    children: [
                      /*#__PURE__*/ u(_, {
                        __fromCanvasComponent: !0,
                        children: /*#__PURE__*/ u(n, {
                          children: /*#__PURE__*/ u(z.p, {
                            className: `framer-styles-preset-16vyte9`,
                            "data-styles-preset": `Ux8syKjd1`,
                            dir: `auto`,
                            style: {
                              "--framer-text-alignment": `start`,
                              "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081))`,
                            },
                            children: `Name`,
                          }),
                        }),
                        className: `framer-298o5l`,
                        fonts: [`Inter`],
                        layoutDependency: W,
                        layoutId: `qp_rOgV6i`,
                        style: {
                          "--extracted-r6o4lv": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                        },
                        text: y,
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                      }),
                      /*#__PURE__*/ u(_, {
                        __fromCanvasComponent: !0,
                        children: /*#__PURE__*/ u(n, {
                          children: /*#__PURE__*/ u(z.p, {
                            className: `framer-styles-preset-16vyte9`,
                            "data-styles-preset": `Ux8syKjd1`,
                            dir: `auto`,
                            style: {
                              "--framer-text-alignment": `start`,
                              "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081))`,
                            },
                            children: `Role`,
                          }),
                        }),
                        className: `framer-1mgr5u9`,
                        fonts: [`Inter`],
                        layoutDependency: W,
                        layoutId: `utSpmpddP`,
                        style: {
                          "--extracted-r6o4lv": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                          opacity: 0.6,
                        },
                        text: b,
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                      }),
                      /*#__PURE__*/ d(z.div, {
                        className: `framer-e08k99`,
                        "data-framer-name": `Links`,
                        layoutDependency: W,
                        layoutId: `bzHpo0U4a`,
                        children: [
                          q !== !1 &&
                            /*#__PURE__*/ u(A, {
                              height: 200,
                              children: /*#__PURE__*/ u(F, {
                                className: `framer-1ijhkjw-container`,
                                layoutDependency: W,
                                layoutId: `xVQV62_IW-container`,
                                nodeId: `xVQV62_IW`,
                                rendersWithMotion: !0,
                                scopeId: `RzZDy1Gri`,
                                children: /*#__PURE__*/ u(ot, {
                                  fHdx0pp8e: S,
                                  FZwovvCn9: `LinkedIn`,
                                  height: `100%`,
                                  id: `xVQV62_IW`,
                                  layoutId: `xVQV62_IW`,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          J !== !1 &&
                            /*#__PURE__*/ u(A, {
                              height: 200,
                              children: /*#__PURE__*/ u(F, {
                                className: `framer-hanovy-container`,
                                layoutDependency: W,
                                layoutId: `PQiPgMpLq-container`,
                                nodeId: `PQiPgMpLq`,
                                rendersWithMotion: !0,
                                scopeId: `RzZDy1Gri`,
                                children: /*#__PURE__*/ u(ot, {
                                  fHdx0pp8e: C,
                                  FZwovvCn9: `Instagram`,
                                  height: `100%`,
                                  id: `PQiPgMpLq`,
                                  layoutId: `PQiPgMpLq`,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          te !== !1 &&
                            /*#__PURE__*/ u(A, {
                              height: 200,
                              children: /*#__PURE__*/ u(F, {
                                className: `framer-1vt5wzy-container`,
                                layoutDependency: W,
                                layoutId: `jka9IIIlE-container`,
                                nodeId: `jka9IIIlE`,
                                rendersWithMotion: !0,
                                scopeId: `RzZDy1Gri`,
                                children: /*#__PURE__*/ u(ot, {
                                  fHdx0pp8e: w,
                                  FZwovvCn9: `Behance`,
                                  height: `100%`,
                                  id: `jka9IIIlE`,
                                  layoutId: `jka9IIIlE`,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          Y !== !1 &&
                            /*#__PURE__*/ u(A, {
                              height: 200,
                              children: /*#__PURE__*/ u(F, {
                                className: `framer-g380yg-container`,
                                layoutDependency: W,
                                layoutId: `f7Xn8iuHR-container`,
                                nodeId: `f7Xn8iuHR`,
                                rendersWithMotion: !0,
                                scopeId: `RzZDy1Gri`,
                                children: /*#__PURE__*/ u(ot, {
                                  fHdx0pp8e: T,
                                  FZwovvCn9: `Vimeo`,
                                  height: `100%`,
                                  id: `f7Xn8iuHR`,
                                  layoutId: `f7Xn8iuHR`,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          X !== !1 &&
                            /*#__PURE__*/ u(A, {
                              height: 200,
                              children: /*#__PURE__*/ u(F, {
                                className: `framer-1f7r31y-container`,
                                layoutDependency: W,
                                layoutId: `YNzmdhVFR-container`,
                                nodeId: `YNzmdhVFR`,
                                rendersWithMotion: !0,
                                scopeId: `RzZDy1Gri`,
                                children: /*#__PURE__*/ u(ot, {
                                  fHdx0pp8e: E,
                                  FZwovvCn9: `X`,
                                  height: `100%`,
                                  id: `YNzmdhVFR`,
                                  layoutId: `YNzmdhVFR`,
                                  width: `100%`,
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
          }),
        });
      })),
      (wt = [
        `.framer-iDIdJ.framer-ryxlsn, .framer-iDIdJ .framer-ryxlsn { display: block; }`,
        `.framer-iDIdJ.framer-1lia079 { align-content: flex-start; align-items: flex-start; cursor: pointer; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 320px; }`,
        `.framer-iDIdJ .framer-48kfnf { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-iDIdJ .framer-1o3ilxl { flex: none; height: 6px; position: relative; width: 38%; }`,
        `.framer-iDIdJ .framer-1rlyucu { flex: none; height: 24px; position: relative; width: 2px; }`,
        `.framer-iDIdJ .framer-1181fqj { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 8px; position: relative; width: 100%; }`,
        `.framer-iDIdJ .framer-mrert7 { aspect-ratio: 0.8 / 1; flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-iDIdJ .framer-1pw3thp { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 125%; justify-content: center; left: 0px; padding: 0px; pointer-events: none; position: absolute; top: -34px; width: 100%; }`,
        `.framer-iDIdJ .framer-1si79on { flex: none; height: 100%; position: relative; width: 170%; }`,
        `.framer-iDIdJ .framer-bl5yk2 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 2px; height: min-content; justify-content: flex-start; padding: 16px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-iDIdJ .framer-298o5l, .framer-iDIdJ .framer-1mgr5u9 { --framer-text-wrap-override: balance; flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-iDIdJ .framer-e08k99 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: wrap; gap: 4px 14px; height: min-content; justify-content: flex-start; padding: 8px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-iDIdJ .framer-1ijhkjw-container, .framer-iDIdJ .framer-hanovy-container, .framer-iDIdJ .framer-1vt5wzy-container, .framer-iDIdJ .framer-g380yg-container, .framer-iDIdJ .framer-1f7r31y-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-iDIdJ.framer-v-1wco4q0.framer-1lia079 { cursor: unset; }`,
        ...X,
      ]),
      (Tt = C(Ct, wt, `framer-iDIdJ`)),
      (Tt.displayName = `Team Print`),
      (Tt.defaultProps = { height: 490, width: 320 }),
      y(Tt, {
        variant: {
          options: [`bfWyc10kC`, `ahC046CNF`],
          optionTitles: [`Dark`, `Lit`],
          title: `Variant`,
          type: j.Enum,
        },
        VGvtuNiOw: {
          __defaultAssetReference: `data:framer/asset-reference,QWooOQKhuFfN1c0UhVPKiLdAPI.jpg?originalFilename=pexels-photo-33523781.jpg&width=1100&height=733`,
          title: `Photo`,
          type: j.ResponsiveImage,
        },
        TvEaUPKfQ: { defaultValue: `Tomás Reis`, title: `Name`, type: j.String },
        onTvEaUPKfQChange: { changes: `TvEaUPKfQ`, type: j.ChangeHandler },
        qheyygO90: { defaultValue: `Founder, creative direction`, title: `Role`, type: j.String },
        onqheyygO90Change: { changes: `qheyygO90`, type: j.ChangeHandler },
        Tr4d_CQMz: { title: `LinkedIn`, type: j.Link },
        iPzDIIimA: { title: `Instagram`, type: j.Link },
        RsjCIfCTN: { title: `Behance`, type: j.Link },
        wbYpd2T9w: { title: `Vimeo`, type: j.Link },
        rWgMMPzMf: { title: `X`, type: j.Link },
      }),
      w(
        Tt,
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
          ...lt,
          ...S(Z),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (Tt.loader = { load: (e, t) => D([() => g(ot, {}, t)], t) }));
  }))();
}
function Dt(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Ot, kt, At, jt, Mt, Nt, Pt, Ft, It, Lt, Rt, zt, Bt, Vt;
function Ht() {
  return (Ht = e(() => {
    (s(),
      E(),
      U(),
      a(),
      ne(),
      K(),
      (Ot = { sJNNAuwPn: { hover: !0 } }),
      (kt = [`sJNNAuwPn`, `qXmR1rrow`]),
      (At = `framer-O1FHT`),
      (jt = { qXmR1rrow: `framer-v-up3ffw`, sJNNAuwPn: `framer-v-ziemqb` }),
      (Mt = { delay: 0, duration: 0.55, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (Nt = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (Pt = ({ value: e, children: t }) => {
        let n = c(V),
          r = e ?? n.transition,
          a = i(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ u(V.Provider, { value: a, children: t });
      }),
      (Ft = { Default: `sJNNAuwPn`, Phone: `qXmR1rrow` }),
      (It = z.create(n)),
      (Lt = ({
        award: e,
        height: t,
        id: n,
        link: r,
        picture: i,
        result: a,
        topPrize: o,
        width: s,
        year: c,
        ...l
      }) => ({
        ...l,
        EnLNETk9F: c ?? l.EnLNETk9F ?? `2024`,
        GaewdPPVF: r ?? l.GaewdPPVF,
        p7itlcxq6: a ?? l.p7itlcxq6 ?? `Gold`,
        pQMdyYeD1: o ?? l.pQMdyYeD1 ?? !0,
        SoEBN4Ask: e ?? l.SoEBN4Ask ?? `Pentawards`,
        sP69GQPpZ: i ??
          l.sP69GQPpZ ?? {
            pixelHeight: 1200,
            pixelWidth: 1600,
            src: `../../assets/images/3AL5wf1zCoZoGp1aSyLXxgEUE.jpg?width=1600&height=1200`,
            srcSet: `../../assets/images/3AL5wf1zCoZoGp1aSyLXxgEUE.jpg 512w,../../assets/images/3AL5wf1zCoZoGp1aSyLXxgEUE.jpg?scale-down-to=1024&width=1600&height=1200 1024w,../../assets/images/3AL5wf1zCoZoGp1aSyLXxgEUE.jpg?width=1600&height=1200 1600w`,
          },
        variant: Ft[l.variant] ?? l.variant ?? `sJNNAuwPn`,
      })),
      (Rt = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (zt = /*#__PURE__*/ l(function (e, t) {
        let r = m(null),
          i = t ?? r,
          a = p(),
          { activeLocale: o, setLocale: s } = k(),
          c = P(),
          {
            style: l,
            className: f,
            layoutId: h,
            variant: g,
            SoEBN4Ask: v,
            p7itlcxq6: y,
            EnLNETk9F: b,
            sP69GQPpZ: S,
            GaewdPPVF: C,
            pQMdyYeD1: w,
            ...T
          } = Lt(e),
          {
            baseVariant: E,
            classNames: D,
            clearLoadingGesture: A,
            gestureHandlers: j,
            gestureVariant: M,
            isLoading: ee,
            setGestureState: F,
            setVariant: R,
            variants: B,
          } = I({
            cycleOrder: kt,
            defaultVariant: `sJNNAuwPn`,
            enabledGestures: Ot,
            ref: i,
            variant: g,
            variantClassNames: jt,
          }),
          V = Rt(e, B),
          U = x(At, ae, G),
          W = () => E !== `qXmR1rrow`;
        return /*#__PURE__*/ u(H, {
          id: h ?? a,
          children: /*#__PURE__*/ u(It, {
            animate: B,
            initial: !1,
            children: /*#__PURE__*/ u(Pt, {
              value: Mt,
              children: /*#__PURE__*/ u(O, {
                href: C,
                motionChild: !0,
                nodeId: `sJNNAuwPn`,
                scopeId: `uChILtNAI`,
                children: /*#__PURE__*/ d(z.a, {
                  ...T,
                  ...j,
                  className: `${x(U, `framer-ziemqb`, f, D)} framer-1c6ez2c`,
                  "data-border": !0,
                  "data-framer-name": `Default`,
                  layoutDependency: V,
                  layoutId: `sJNNAuwPn`,
                  ref: i,
                  style: {
                    "--border-bottom-width": `1px`,
                    "--border-color": `var(--token-02d66031-c8b0-4178-a549-ddc382c6c676)`,
                    "--border-left-width": `0px`,
                    "--border-right-width": `0px`,
                    "--border-style": `solid`,
                    "--border-top-width": `0px`,
                    ...l,
                  },
                  ...Dt(
                    {
                      "sJNNAuwPn-hover": { "data-framer-name": void 0 },
                      qXmR1rrow: { "data-framer-name": `Phone` },
                    },
                    E,
                    M
                  ),
                  children: [
                    W() &&
                      /*#__PURE__*/ u(z.div, {
                        className: `framer-1u5xm8u`,
                        "data-framer-name": `Thumb`,
                        layoutDependency: V,
                        layoutId: `RWLQxJoUY`,
                        children: /*#__PURE__*/ u(N, {
                          background: {
                            alt: ``,
                            fit: `fill`,
                            loading: L((c?.y || 0) + (10 + ((c?.height || 200) - 18 - 72) / 2) + 0),
                            pixelHeight: 1200,
                            pixelWidth: 1600,
                            sizes: `96px`,
                            ...Nt(S),
                          },
                          className: `framer-3284d8`,
                          "data-framer-name": `Picture`,
                          fitImageDimension: `width`,
                          layoutDependency: V,
                          layoutId: `EOlDY9HWW`,
                          style: { opacity: 0 },
                          variants: { "sJNNAuwPn-hover": { opacity: 0.99 } },
                        }),
                      }),
                    /*#__PURE__*/ u(_, {
                      __fromCanvasComponent: !0,
                      children: /*#__PURE__*/ u(n, {
                        children: /*#__PURE__*/ u(z.h3, {
                          className: `framer-styles-preset-1tnw7uc`,
                          "data-styles-preset": `FpQe8aJpt`,
                          dir: `auto`,
                          style: {
                            "--framer-text-alignment": `start`,
                            "--framer-text-color": `var(--extracted-a0htzi, var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081))`,
                          },
                          children: `Pentawards`,
                        }),
                      }),
                      className: `framer-115c0n4`,
                      fonts: [`Inter`],
                      layoutDependency: V,
                      layoutId: `GXuaCLw8o`,
                      style: {
                        "--extracted-a0htzi": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                      },
                      text: v,
                      verticalAlignment: `top`,
                      withExternalLayout: !0,
                    }),
                    /*#__PURE__*/ d(z.div, {
                      className: `framer-1pq5d2p`,
                      "data-framer-name": `Meta`,
                      layoutDependency: V,
                      layoutId: `rPg18HQIK`,
                      children: [
                        /*#__PURE__*/ u(_, {
                          __fromCanvasComponent: !0,
                          children: /*#__PURE__*/ u(n, {
                            children: /*#__PURE__*/ u(z.p, {
                              className: `framer-styles-preset-16vyte9`,
                              "data-styles-preset": `Ux8syKjd1`,
                              dir: `auto`,
                              style: {
                                "--framer-text-alignment": `start`,
                                "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081))`,
                              },
                              children: `Result`,
                            }),
                          }),
                          className: `framer-pravq5`,
                          fonts: [`Inter`],
                          layoutDependency: V,
                          layoutId: `PHFXV3UCU`,
                          style: {
                            "--extracted-r6o4lv": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                            opacity: 0.6,
                          },
                          text: y,
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                        }),
                        w !== !1 &&
                          /*#__PURE__*/ u(z.div, {
                            className: `framer-1jz2lrj`,
                            "data-framer-name": `Dot`,
                            layoutDependency: V,
                            layoutId: `Ib_5SOC0E`,
                            style: {
                              backgroundColor: `var(--token-de8a898b-6e5c-428e-a93e-3e4f85ab4784)`,
                              borderBottomLeftRadius: 999,
                              borderBottomRightRadius: 999,
                              borderTopLeftRadius: 999,
                              borderTopRightRadius: 999,
                            },
                          }),
                        /*#__PURE__*/ u(_, {
                          __fromCanvasComponent: !0,
                          children: /*#__PURE__*/ u(n, {
                            children: /*#__PURE__*/ u(z.p, {
                              className: `framer-styles-preset-16vyte9`,
                              "data-styles-preset": `Ux8syKjd1`,
                              dir: `auto`,
                              style: {
                                "--framer-text-alignment": `start`,
                                "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081))`,
                              },
                              children: `Year`,
                            }),
                          }),
                          className: `framer-16vxvmn`,
                          fonts: [`Inter`],
                          layoutDependency: V,
                          layoutId: `hYHaC1Zfy`,
                          style: {
                            "--extracted-r6o4lv": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                            opacity: 0.6,
                          },
                          text: b,
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            }),
          }),
        });
      })),
      (Bt = [
        `.framer-O1FHT.framer-1c6ez2c, .framer-O1FHT .framer-1c6ez2c { display: block; }`,
        `.framer-O1FHT.framer-ziemqb { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 10px 0px 8px 0px; position: relative; text-decoration: none; width: 900px; }`,
        `.framer-O1FHT .framer-1u5xm8u { flex: none; height: 72px; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 1px; }`,
        `.framer-O1FHT .framer-3284d8 { flex: none; height: 72px; left: 0px; position: absolute; top: 0px; width: auto; }`,
        `.framer-O1FHT .framer-115c0n4 { --framer-text-wrap-override: balance; --text-truncation-display-inline-for-safari-16: inline; --text-truncation-display-none-for-safari-16: none; --text-truncation-line-break-for-safari-16: "\\A"; -webkit-box-orient: vertical; -webkit-line-clamp: 1; display: -webkit-box; flex: 1 0 0px; height: auto; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 1px; }`,
        `.framer-O1FHT .framer-1pq5d2p { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-end; padding: 0px 0px 0px 20px; position: relative; width: min-content; }`,
        `.framer-O1FHT .framer-pravq5, .framer-O1FHT .framer-16vxvmn { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-O1FHT .framer-1jz2lrj { flex: none; height: 7px; position: relative; width: 7px; }`,
        `.framer-O1FHT.framer-v-up3ffw.framer-ziemqb { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 6px; padding: 14px 0px 12px 0px; width: 360px; }`,
        `.framer-O1FHT.framer-v-up3ffw .framer-115c0n4 { -webkit-line-clamp: 2; flex: none; width: 100%; }`,
        `.framer-O1FHT.framer-v-up3ffw .framer-1pq5d2p { justify-content: flex-start; padding: 0px; }`,
        `.framer-O1FHT.framer-v-ziemqb.hover.framer-ziemqb { gap: 20px; }`,
        `.framer-O1FHT.framer-v-ziemqb.hover .framer-1u5xm8u { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; justify-content: center; padding: 0px; width: min-content; }`,
        `.framer-O1FHT.framer-v-ziemqb.hover .framer-3284d8 { left: unset; position: relative; top: unset; }`,
        ...re,
        ...X,
        `.framer-O1FHT[data-border="true"]::after, .framer-O1FHT [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
      ]),
      (Vt = C(zt, Bt, `framer-O1FHT`)),
      (Vt.displayName = `Award Line`),
      (Vt.defaultProps = { height: 90, width: 900 }),
      y(Vt, {
        variant: {
          options: [`sJNNAuwPn`, `qXmR1rrow`],
          optionTitles: [`Default`, `Phone`],
          title: `Variant`,
          type: j.Enum,
        },
        SoEBN4Ask: { defaultValue: `Pentawards`, title: `Award`, type: j.String },
        onSoEBN4AskChange: { changes: `SoEBN4Ask`, type: j.ChangeHandler },
        p7itlcxq6: { defaultValue: `Gold`, title: `Result`, type: j.String },
        onp7itlcxq6Change: { changes: `p7itlcxq6`, type: j.ChangeHandler },
        EnLNETk9F: { defaultValue: `2024`, title: `Year`, type: j.String },
        onEnLNETk9FChange: { changes: `EnLNETk9F`, type: j.ChangeHandler },
        sP69GQPpZ: {
          __defaultAssetReference: `data:framer/asset-reference,3AL5wf1zCoZoGp1aSyLXxgEUE.jpg?originalFilename=thumb-02-dont-press.jpg&width=1600&height=1200`,
          title: `Picture`,
          type: j.ResponsiveImage,
        },
        GaewdPPVF: { title: `Link`, type: j.Link },
        pQMdyYeD1: { defaultValue: !0, title: `Top Prize`, type: j.Boolean },
        onpQMdyYeD1Change: { changes: `pQMdyYeD1`, type: j.ChangeHandler },
      }),
      w(
        Vt,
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
          ...S(ie),
          ...S(Z),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
function Ut(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Wt, Gt, Kt, qt, Jt, Yt, Xt, Zt, Qt, $t, en, tn, nn, rn, an, on, sn, cn, ln, un, dn, fn, pn, mn;
function hn() {
  return (hn = e(() => {
    (s(),
      E(),
      U(),
      a(),
      ne(),
      K(),
      (Wt = T(z.div)),
      (Gt = T(_)),
      (Kt = [`UP2JoWA4X`, `u5Hi4jg_p`]),
      (qt = `framer-lsnvx`),
      (Jt = { u5Hi4jg_p: `framer-v-cvrfqg`, UP2JoWA4X: `framer-v-me1wmn` }),
      (Yt = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Xt = (e) => (Array.isArray(e) ? e.length > 0 : e != null && e !== ``)),
      (Zt = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 0.01,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 0,
      }),
      (Qt = { delay: 0.15, duration: 0.7, ease: [0.65, 0, 0.35, 1], type: `tween` }),
      ($t = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 0.01,
        skewX: 0,
        skewY: 0,
        transition: Qt,
        x: 0,
        y: 0,
      }),
      (en = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 18,
      }),
      (tn = { delay: 0.6, duration: 0.9, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (nn = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: tn,
        x: 0,
        y: 18,
      }),
      (rn = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 8,
      }),
      (an = { delay: 0.85, duration: 0.8, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (on = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: an,
        x: 0,
        y: 8,
      }),
      (sn = ({ value: e, children: t }) => {
        let n = c(V),
          r = e ?? n.transition,
          a = i(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ u(V.Provider, { value: a, children: t });
      }),
      (cn = { Default: `UP2JoWA4X`, Stacked: `u5Hi4jg_p` }),
      (ln = z.create(n)),
      (un = ({ habit: e, height: t, id: n, principle: r, reason: i, width: a, ...o }) => ({
        ...o,
        BzhC3IOOu: e ?? o.BzhC3IOOu ?? `Answers first`,
        Gp_tDIJ79: i ?? o.Gp_tDIJ79 ?? `We ask better questions before making anything.`,
        MXVUH0XnZ: r ?? o.MXVUH0XnZ ?? `Curiosity first`,
        variant: cn[o.variant] ?? o.variant ?? `UP2JoWA4X`,
      })),
      (dn = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (fn = /*#__PURE__*/ l(function (e, t) {
        let r = m(null),
          i = t ?? r,
          a = p(),
          { activeLocale: o, setLocale: s } = k();
        P();
        let {
            style: c,
            className: l,
            layoutId: f,
            variant: h,
            BzhC3IOOu: g,
            MXVUH0XnZ: v,
            Gp_tDIJ79: y,
            ...b
          } = un(e),
          {
            baseVariant: S,
            classNames: C,
            clearLoadingGesture: w,
            gestureHandlers: T,
            gestureVariant: E,
            isLoading: D,
            setGestureState: O,
            setVariant: A,
            variants: j,
          } = I({
            cycleOrder: Kt,
            defaultVariant: `UP2JoWA4X`,
            ref: i,
            variant: h,
            variantClassNames: Jt,
          }),
          M = dn(e, j),
          N = x(qt, ae, G),
          ee = Xt(g);
        return /*#__PURE__*/ u(H, {
          id: f ?? a,
          children: /*#__PURE__*/ u(ln, {
            animate: j,
            initial: !1,
            children: /*#__PURE__*/ u(sn, {
              value: Yt,
              children: /*#__PURE__*/ d(z.div, {
                ...b,
                ...T,
                className: x(N, `framer-me1wmn`, l, C),
                "data-border": !0,
                "data-framer-name": `Default`,
                layoutDependency: M,
                layoutId: `UP2JoWA4X`,
                ref: i,
                style: {
                  "--border-bottom-width": `1px`,
                  "--border-color": `var(--token-02d66031-c8b0-4178-a549-ddc382c6c676)`,
                  "--border-left-width": `0px`,
                  "--border-right-width": `0px`,
                  "--border-style": `solid`,
                  "--border-top-width": `0px`,
                  ...c,
                },
                ...Ut({ u5Hi4jg_p: { "data-framer-name": `Stacked` } }, S, E),
                children: [
                  /*#__PURE__*/ u(z.div, {
                    className: `framer-1qjnkjo`,
                    "data-framer-name": `Words`,
                    layoutDependency: M,
                    layoutId: `i3l4whWij`,
                    children:
                      ee !== !1 &&
                      /*#__PURE__*/ d(z.div, {
                        className: `framer-nboaqn`,
                        "data-framer-name": `Habit`,
                        layoutDependency: M,
                        layoutId: `sYKqAGQhB`,
                        children: [
                          /*#__PURE__*/ u(_, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ u(n, {
                              children: /*#__PURE__*/ u(z.p, {
                                className: `framer-styles-preset-1tnw7uc`,
                                "data-styles-preset": `FpQe8aJpt`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-alignment": `start`,
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081))`,
                                },
                                children: `Answers first`,
                              }),
                            }),
                            className: `framer-zgu9ol`,
                            fonts: [`Inter`],
                            layoutDependency: M,
                            layoutId: `nWPH3888D`,
                            style: {
                              "--extracted-r6o4lv": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                              opacity: 0.28,
                            },
                            text: g,
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                          /*#__PURE__*/ u(z.div, {
                            className: `framer-14q5d2g`,
                            "data-framer-name": `Strike`,
                            layoutDependency: M,
                            layoutId: `GUVD2r_ft`,
                            children: /*#__PURE__*/ u(Wt, {
                              __framer__animate: { transition: Qt },
                              __framer__animateOnce: !0,
                              __framer__enter: Zt,
                              __framer__exit: $t,
                              __framer__styleAppearEffectEnabled: !0,
                              __framer__threshold: 0.5,
                              __perspectiveFX: !1,
                              __smartComponentFX: !0,
                              __targetOpacity: 1,
                              className: `framer-hvlt0d`,
                              "data-framer-name": `Line`,
                              layoutDependency: M,
                              layoutId: `PvH6njH_u`,
                              style: {
                                backgroundColor: `var(--token-de8a898b-6e5c-428e-a93e-3e4f85ab4784)`,
                                originX: 0,
                              },
                            }),
                          }),
                        ],
                      }),
                  }),
                  /*#__PURE__*/ d(z.div, {
                    className: `framer-1siy53c`,
                    "data-framer-name": `Text Wrapper`,
                    layoutDependency: M,
                    layoutId: `IzX34K0gd`,
                    children: [
                      /*#__PURE__*/ u(Gt, {
                        __framer__animate: { transition: tn },
                        __framer__animateOnce: !0,
                        __framer__enter: en,
                        __framer__exit: nn,
                        __framer__styleAppearEffectEnabled: !0,
                        __framer__threshold: 0.5,
                        __fromCanvasComponent: !0,
                        __perspectiveFX: !1,
                        __smartComponentFX: !0,
                        __targetOpacity: 1,
                        children: /*#__PURE__*/ u(n, {
                          children: /*#__PURE__*/ u(z.h3, {
                            className: `framer-styles-preset-1tnw7uc`,
                            "data-styles-preset": `FpQe8aJpt`,
                            dir: `auto`,
                            style: {
                              "--framer-text-alignment": `start`,
                              "--framer-text-color": `var(--extracted-a0htzi, var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081))`,
                            },
                            children: `Curiosity first`,
                          }),
                        }),
                        className: `framer-1lw9w8o`,
                        fonts: [`Inter`],
                        layoutDependency: M,
                        layoutId: `ufwLTxdDB`,
                        style: {
                          "--extracted-a0htzi": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                        },
                        text: v,
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                      }),
                      /*#__PURE__*/ u(Gt, {
                        __framer__animate: { transition: an },
                        __framer__animateOnce: !0,
                        __framer__enter: rn,
                        __framer__exit: on,
                        __framer__styleAppearEffectEnabled: !0,
                        __framer__threshold: 0.5,
                        __fromCanvasComponent: !0,
                        __perspectiveFX: !1,
                        __smartComponentFX: !0,
                        __targetOpacity: 0.7,
                        children: /*#__PURE__*/ u(n, {
                          children: /*#__PURE__*/ u(z.p, {
                            className: `framer-styles-preset-16vyte9`,
                            "data-styles-preset": `Ux8syKjd1`,
                            dir: `auto`,
                            style: {
                              "--framer-text-alignment": `start`,
                              "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081))`,
                            },
                            children: `We ask better questions before making anything.`,
                          }),
                        }),
                        className: `framer-eniyc7`,
                        fonts: [`Inter`],
                        layoutDependency: M,
                        layoutId: `IQw5Ok6IB`,
                        style: {
                          "--extracted-r6o4lv": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                          opacity: 0.7,
                        },
                        text: y,
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                      }),
                    ],
                  }),
                ],
              }),
            }),
          }),
        });
      })),
      (pn = [
        `.framer-lsnvx.framer-t4kk71, .framer-lsnvx .framer-t4kk71 { display: block; }`,
        `.framer-lsnvx.framer-me1wmn { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 15px; height: min-content; justify-content: center; padding: 40px 0px 40px 0px; position: relative; width: 1200px; }`,
        `.framer-lsnvx .framer-1qjnkjo { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 15px; height: min-content; justify-content: flex-end; padding: 0px; position: relative; width: min-content; }`,
        `.framer-lsnvx .framer-nboaqn { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-end; padding: 0px; position: relative; width: min-content; }`,
        `.framer-lsnvx .framer-zgu9ol, .framer-lsnvx .framer-1lw9w8o { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-lsnvx .framer-14q5d2g { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 100%; justify-content: center; left: 0px; padding: 0px; position: absolute; top: 0px; width: 100%; }`,
        `.framer-lsnvx .framer-hvlt0d { flex: none; height: 3px; position: relative; width: 100%; }`,
        `.framer-lsnvx .framer-1siy53c { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: flex-start; max-width: 300px; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
        `.framer-lsnvx .framer-eniyc7 { --framer-text-wrap-override: balance; flex: none; height: auto; max-width: 250px; position: relative; width: 100%; }`,
        `.framer-lsnvx.framer-v-cvrfqg.framer-me1wmn { flex-direction: column; gap: 16px; padding: 28px 0px 28px 0px; width: 390px; }`,
        `.framer-lsnvx.framer-v-cvrfqg .framer-1qjnkjo { justify-content: flex-start; width: 100%; }`,
        `.framer-lsnvx.framer-v-cvrfqg .framer-1siy53c { flex: none; width: 100%; }`,
        ...re,
        ...X,
        `.framer-lsnvx[data-border="true"]::after, .framer-lsnvx [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
      ]),
      (mn = C(fn, pn, `framer-lsnvx`)),
      (mn.displayName = `Principle`),
      (mn.defaultProps = { height: 146, width: 1200 }),
      y(mn, {
        variant: {
          options: [`UP2JoWA4X`, `u5Hi4jg_p`],
          optionTitles: [`Default`, `Stacked`],
          title: `Variant`,
          type: j.Enum,
        },
        BzhC3IOOu: { defaultValue: `Answers first`, title: `Habit`, type: j.String },
        onBzhC3IOOuChange: { changes: `BzhC3IOOu`, type: j.ChangeHandler },
        MXVUH0XnZ: { defaultValue: `Curiosity first`, title: `Principle`, type: j.String },
        onMXVUH0XnZChange: { changes: `MXVUH0XnZ`, type: j.ChangeHandler },
        Gp_tDIJ79: {
          defaultValue: `We ask better questions before making anything.`,
          title: `Reason`,
          type: j.String,
        },
        onGp_tDIJ79Change: { changes: `Gp_tDIJ79`, type: j.ChangeHandler },
      }),
      w(
        mn,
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
          ...S(ie),
          ...S(Z),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
function gn(e, t, n, r, i, a, o) {
  let s = document.createElement(`canvas`);
  ((s.width = t), (s.height = n));
  let c = s.getContext(`2d`, { willReadFrequently: !0 }),
    l = Math.max(t / e.naturalWidth, n / e.naturalHeight),
    u = e.naturalWidth * l,
    d = e.naturalHeight * l;
  c.drawImage(e, (t - u) / 2, (n - d) / 2, u, d);
  let f = c.getImageData(0, 0, t, n),
    p = f.data,
    m = new Float32Array(t * n);
  for (let e = 0, t = 0; e < m.length; e++, t += 4)
    m[e] = (0.2126 * p[t] + 0.7152 * p[t + 1] + 0.0722 * p[t + 2]) / 255;
  let h = 1,
    g = 0;
  for (let e = 0; e < m.length; e += 5) (m[e] < h && (h = m[e]), m[e] > g && (g = m[e]));
  let _ = h + (g - h) * 0.04,
    v = Math.max(_ + 0.01, g - (g - h) * 0.04);
  for (let e = 0; e < m.length; e++) m[e] = bn((m[e] - _) / (v - _), 0, 1);
  let y = (e, t) => {
    let n = e * 4;
    ((p[n] = a[0] + (o[0] - a[0]) * t),
      (p[n + 1] = a[1] + (o[1] - a[1]) * t),
      (p[n + 2] = a[2] + (o[2] - a[2]) * t),
      (p[n + 3] = 255));
  };
  if (r === `engraved`) {
    let e = Math.max(3, i),
      r = Dn(m, t, n, 1),
      a = e * 0.18,
      o = (Math.PI * 2) / (26 * e),
      s = new Float32Array(t * n);
    for (let i = 0; i < t; i++)
      for (let c = 0; c < n + e; c += e) {
        let l = c + e / 2 + a * Math.sin(i * o + (c / e) * 0.18),
          u = r[bn(Math.round(l), 0, n - 1) * t + i] ** 1.15 * e * 0.92;
        if (u < 0.15) continue;
        let d = Math.max(0, Math.floor(l - u / 2 - 1)),
          f = Math.min(n - 1, Math.ceil(l + u / 2 + 1));
        for (let e = d; e <= f; e++) {
          let n = bn(u / 2 - Math.abs(e - l) + 0.5, 0, 1),
            r = e * t + i;
          n > s[r] && (s[r] = n);
        }
      }
    for (let e = 0; e < s.length; e++) y(e, s[e]);
  } else {
    let e = Math.max(1, Math.round(i)),
      r = Math.ceil(t / e),
      a = Math.ceil(n / e),
      o = new Float32Array(r * a);
    for (let i = 0; i < a; i++)
      for (let a = 0; a < r; a++)
        o[i * r + a] =
          m[Math.min(n - 1, i * e + (e >> 1)) * t + Math.min(t - 1, a * e + (e >> 1))] ** 1.1;
    let s = (e, t, n) => {
      e >= 0 && e < r && t < a && (o[t * r + e] += n);
    };
    for (let i = 0; i < a; i++)
      for (let a = 0; a < r; a++) {
        let c = o[i * r + a],
          l = +(c > 0.5),
          u = (c - l) / 8;
        for (let r = i * e; r < Math.min(n, i * e + e); r++)
          for (let n = a * e; n < Math.min(t, a * e + e); n++) y(r * t + n, l);
        (s(a + 1, i, u),
          s(a + 2, i, u),
          s(a - 1, i + 1, u),
          s(a, i + 1, u),
          s(a + 1, i + 1, u),
          s(a, i + 2, u));
      }
  }
  return (c.putImageData(f, 0, 0), s);
}
function _n(e) {
  let {
      clients: t = [],
      railPosition: n = `Left`,
      brandWidth: r = 210,
      brandHeight: i = 96,
      logoHeight: a = 26,
      logoColor: s = `White`,
      photoStyle: c = `Colour`,
      lineSpacing: l = 5,
      dotSize: p = 2,
      darkInk: g = `#070907`,
      lightInk: _ = `#F5F5F3`,
      quoteFont: v,
      quoteCaps: y = !0,
      smallFont: b,
      brandFont: x,
      color: S = `#F5F5F3`,
      line: C = `rgba(48, 58, 44, 0.55)`,
      panel: w = `#131713`,
      accent: T = `#A8EA18`,
      autoplay: E = 0,
      stackBelow: D = 760,
      style: O,
    } = e,
    k = ee(),
    A = t.length,
    j = m(null),
    M = m(null),
    N = m(null),
    P = m(null),
    F = m(null),
    I = m(null),
    L = m(null),
    [R, z] = f(0),
    [B, V] = f(!1),
    [Ye, Xe] = f({ w: 0, h: 0 }),
    H = xn(n),
    U = B ? (H === `top` ? `top` : `bottom`) : H,
    W = U === `top` || U === `bottom`,
    G = W ? r : i,
    K = JSON.stringify(t.map((e) => [e.brand, e.quote, e.picture?.src, e.logo?.src])),
    q = {
      margin: 0,
      fontSize: 30,
      lineHeight: `1.02em`,
      ...v,
      color: S,
      textTransform: y ? `uppercase` : void 0,
      textWrap: `balance`,
    },
    J = m({
      active: 0,
      horiz: W,
      along: G,
      n: A,
      off: 0,
      offV: 0,
      offT: 0,
      lightP: 0,
      lightV: 0,
      lightS: 0,
      lightSV: 0,
      sizes: [],
      offs: [],
      total: 0,
      dragging: !1,
      isGrid: !1,
      raf: 0,
      pos: U,
      reduce: !1,
    });
  ((J.current.horiz = W), (J.current.along = G), (J.current.n = A), (J.current.pos = U));
  let [te, Y] = f({}),
    X = m(te);
  X.current = te;
  let Z = (e) => {
      if (!e.logo || !e.logo.src) return !1;
      let t = yn(e.kind);
      if (t.startsWith(`p`)) return !0;
      if (t.startsWith(`l`)) return !1;
      let n = X.current[e.logo.src];
      return n === void 0 ? null : n <= 1.25;
    },
    ne = (e) => (t) => {
      let n = t.currentTarget;
      if (!n.naturalWidth || !n.naturalHeight) return;
      let r = n.naturalWidth / n.naturalHeight;
      Y((t) => (t[e] === r ? t : { ...t, [e]: r }));
    },
    re = {
      position: `absolute`,
      left: `50%`,
      top: `50%`,
      transform: `translate(-50%, -50%)`,
      maxWidth: `76%`,
      display: `flex`,
      alignItems: `center`,
      justifyContent: `center`,
      pointerEvents: `none`,
    },
    ie = (e, t) =>
      /*#__PURE__*/ u(`span`, {
        style: { ...x, color: S, whiteSpace: `nowrap`, ...t },
        children: e.brand,
      }),
    ae = W ? i : r,
    Ze = t.map((e) => (Z(e) ? ae : G)),
    et = Ze.reduce((e, t) => e + t, 0),
    tt = !k && W && Ye.w > 0 && A > 1 && Ye.w < A * 105,
    nt = tt ? (Ye.w >= 480 ? Math.min(3, A) : Math.min(2, A)) : A,
    rt = tt ? Math.ceil(A / nt) : 1,
    it = tt ? Math.min(i, 62) : i,
    at =
      !k && !tt
        ? !W && Ye.h > 0 && et > Ye.h
          ? Ye.h / et
          : W && Ye.w > 0 && et > Ye.w
            ? Ye.w / et
            : 1
        : 1,
    Q = Ze.map((e) => e * at),
    ot = tt ? Math.min(a, 22) : Math.min(a, Math.max(18, (W ? i : G * at) * 0.44)),
    oe = [],
    se = 0;
  for (let e of Q) (oe.push(se), (se += e));
  ((J.current.sizes = Q),
    (J.current.offs = oe),
    (J.current.total = se),
    (J.current.isGrid = tt));
  let ce = Q.join(`,`),
    le = (e) => {
      if (!e.logo || !e.logo.src)
        return /*#__PURE__*/ u(`span`, { className: `brr-logo`, style: re, children: ie(e) });
      let t = {
          src: e.logo.src,
          srcSet: e.logo.srcSet,
          alt: e.logo.alt || e.brand,
          draggable: !1,
          onLoad: ne(e.logo.src),
        },
        n = Z(e);
      return n
        ? /*#__PURE__*/ u(`img`, {
            ...t,
            "data-brr-photo": ``,
            className: `brr-logo`,
            sizes: `${Math.round(ae)}px`,
            style: {
              position: `absolute`,
              inset: 0,
              width: `100%`,
              height: `100%`,
              objectFit: `cover`,
              pointerEvents: `none`,
              filter: de,
            },
          })
        : /*#__PURE__*/ u(`span`, {
            className: `brr-logo`,
            style: re,
            children: /*#__PURE__*/ u(`img`, {
              ...t,
              style: {
                display: `block`,
                height: ot,
                maxWidth: `100%`,
                maxHeight: `68%`,
                objectFit: `contain`,
                filter: Sn(s),
                opacity: n === null ? 0 : 1,
              },
            }),
          });
    },
    ue = Cn(c),
    de = ue || yn(c).startsWith(`b`) ? `grayscale(1)` : void 0,
    fe = m({ dark: [8, 8, 8], light: [243, 239, 239] }),
    pe = (e) => {
      let t = e.nextElementSibling,
        n = t && t.hasAttribute(`data-brr-fx`) ? t : null;
      if (!ue || k) {
        (n && n.remove(), (e.style.visibility = ``), delete e.dataset.brrFx);
        return;
      }
      let r = e.clientWidth,
        i = e.clientHeight;
      if (!r || !i) return;
      let a = Math.min(2, h.devicePixelRatio || 1),
        o = Math.round(r * a),
        s = Math.round(i * a),
        c = (ue === `engraved` ? l : p) * a,
        { key: u, p: d } = kn(
          e.getAttribute(`src`) || ``,
          o,
          s,
          ue,
          c,
          fe.current.dark,
          fe.current.light
        );
      e.dataset.brrFx !== u &&
        ((e.dataset.brrFx = u),
        d
          .then((t) => {
            if (e.dataset.brrFx !== u || !e.isConnected) return;
            let r = n || document.createElement(`canvas`);
            (r.setAttribute(`data-brr-fx`, ``),
              (r.className = e.className),
              (r.width = o),
              (r.height = s),
              r.getContext(`2d`).drawImage(t, 0, 0),
              Object.assign(r.style, {
                position: `absolute`,
                inset: `0`,
                width: `100%`,
                height: `100%`,
                pointerEvents: `none`,
              }),
              n || e.after(r),
              (e.style.visibility = `hidden`));
          })
          .catch(() => {
            (delete e.dataset.brrFx, (e.style.visibility = ``));
          }));
    },
    me = { position: `absolute`, inset: 0, display: `grid`, placeItems: `center` },
    he = Math.round((parseFloat(String(x?.fontSize ?? 16)) || 16) * 2.2),
    ge = (e) =>
      e.picture && e.picture.src ? e.picture : e.logo && e.logo.src && Z(e) ? e.logo : null,
    _e = (e) => {
      let t = ge(e);
      if (t)
        return /*#__PURE__*/ u(`img`, {
          "data-brr-photo": ``,
          src: t.src,
          srcSet: t.srcSet,
          sizes: `(max-width: 760px) 100vw, 40vw`,
          alt: t.alt || (t === e.logo ? e.brand : ``),
          draggable: !1,
          style: {
            position: `absolute`,
            inset: 0,
            width: `100%`,
            height: `100%`,
            objectFit: `cover`,
            filter: de,
          },
        });
      if (e.logo && e.logo.src) {
        let t = Z(e);
        return /*#__PURE__*/ u(`span`, {
          style: me,
          children: /*#__PURE__*/ u(`img`, {
            src: e.logo.src,
            srcSet: e.logo.srcSet,
            alt: e.logo.alt || e.brand,
            draggable: !1,
            style: {
              width: `46%`,
              height: `28%`,
              objectFit: `contain`,
              filter: Sn(s),
              opacity: t === null ? 0 : 1,
            },
          }),
        });
      }
      return /*#__PURE__*/ u(`span`, { style: me, children: ie(e, { fontSize: he }) });
    },
    ve = (e, t) => {
      let n = document.createElement(`div`);
      (n.setAttribute(`data-brr-made`, ``),
        Object.assign(n.style, {
          position: `absolute`,
          inset: `0`,
          display: `grid`,
          placeItems: `center`,
          background: w,
          willChange: `transform`,
        }));
      let r = ge(e);
      if (r || (e.logo && e.logo.src)) {
        let i = r || e.logo,
          a = document.createElement(`img`);
        ((a.src = i.src),
          i.srcSet && (a.srcset = i.srcSet),
          (a.sizes = `${Math.round(r ? t : t * 0.46)}px`),
          (a.alt = i.alt || (r === e.picture ? `` : e.brand)),
          (a.draggable = !1),
          r && a.setAttribute(`data-brr-photo`, ``),
          Object.assign(
            a.style,
            r
              ? {
                  position: `absolute`,
                  inset: `0`,
                  width: `100%`,
                  height: `100%`,
                  objectFit: `cover`,
                  filter: de || ``,
                }
              : { width: `46%`, height: `28%`, objectFit: `contain`, filter: Sn(s) }
          ),
          n.appendChild(a));
      } else {
        let t = document.createElement(`span`);
        (Object.assign(t.style, x, { color: S, whiteSpace: `nowrap`, fontSize: he + `px` }),
          (t.textContent = e.brand),
          n.appendChild(t));
      }
      return n;
    },
    ye = m({ treat: pe, makePic: ve, fx: ue });
  ((ye.current = { treat: pe, makePic: ve, fx: ue }),
    o(() => {
      let e = j.current;
      if (!e) return;
      let t = document.createElement(`span`);
      ((t.style.color = g), e.appendChild(t));
      let n = wn(getComputedStyle(t).color);
      t.style.color = _;
      let r = Tn(getComputedStyle(t).color, n);
      (t.remove(),
        (fe.current = { dark: n, light: r }),
        e.querySelectorAll(`img[data-brr-photo]`).forEach((e) => pe(e)));
    }),
    o(() => {
      let e = I.current;
      if (!ue || k || !e) return;
      let n = Math.min(2, h.devicePixelRatio || 1),
        r = Math.round(e.clientWidth * n),
        i = Math.round(e.clientHeight * n);
      if (!r || !i) return;
      let a = (ue === `engraved` ? l : p) * n,
        o = t.map((e, t) =>
          h.setTimeout(
            () => {
              let t = ge(e);
              t && kn(t.src, r, i, ue, a, fe.current.dark, fe.current.light);
            },
            600 + t * 250
          )
        );
      return () => o.forEach((e) => h.clearTimeout(e));
    }, [ue, K, l, p, g, _, B, k]));
  let be = (e) => {
    let t = Z(e);
    return !e.logo || !e.logo.src || t
      ? ie(e)
      : /*#__PURE__*/ u(`img`, {
          src: e.logo.src,
          srcSet: e.logo.srcSet,
          alt: e.logo.alt || e.brand,
          draggable: !1,
          style: {
            display: `block`,
            height: a,
            maxWidth: `60%`,
            objectFit: `contain`,
            filter: Sn(s),
            opacity: t === null ? 0 : 1,
          },
        });
  };
  o(() => {
    let e = j.current,
      t = M.current;
    if (!e) return;
    let n = () => {
        V(e.clientWidth < D);
        t &&
          Xe((e) =>
            e.w === t.clientWidth && e.h === t.clientHeight
              ? e
              : { w: t.clientWidth, h: t.clientHeight }
          );
      },
      r = new ResizeObserver(n);
    return (r.observe(e), t && r.observe(t), n(), () => r.disconnect());
  }, [D]);
  let xe = () => {
      let e = J.current,
        t = N.current,
        n = P.current;
      if (!t || !n) return;
      ((t.style.transform = e.horiz
        ? `translate3d(${(-e.off).toFixed(1)}px,0,0)`
        : `translate3d(0,${(-e.off).toFixed(1)}px,0)`),
        (n.style.transform = e.horiz
          ? `translate3d(${e.lightP.toFixed(1)}px,0,0)`
          : `translate3d(0,${e.lightP.toFixed(1)}px,0)`));
      let r = e.lightS.toFixed(1) + `px`;
      e.horiz ? (n.style.width = r) : (n.style.height = r);
      let i = F.current;
      i && ((i.style.transform = n.style.transform), e.horiz && (i.style.width = r));
    },
    Se = () => {
      let e = M.current,
        t = J.current;
      return e ? Math.max(0, t.total - (t.horiz ? e.clientWidth : e.clientHeight)) : 0;
    },
    Ce = () => {
      let e = J.current;
      return { p: e.offs[e.active] ?? 0, s: e.sizes[e.active] ?? e.along };
    },
    we = () => {
      let e = J.current;
      if (e.raf || k) return;
      let t = performance.now(),
        n = (r) => {
          let i = Math.min(0.05, (r - t) / 1e3);
          t = r;
          let a = (t, n, r, a) => {
              if (e.reduce) return [r, 0];
              let o = 2 * Math.sqrt(a);
              return ((n += (-(t - r) * a - n * o) * i), [t + n * i, n]);
            },
            o = Ce();
          (e.dragging || ([e.off, e.offV] = a(e.off, e.offV, e.offT, 120)),
            ([e.lightP, e.lightV] = a(e.lightP, e.lightV, o.p, 90)),
            ([e.lightS, e.lightSV] = a(e.lightS, e.lightSV, o.s, 90)),
            xe(),
            !e.dragging &&
            Math.abs(e.off - e.offT) < 0.2 &&
            Math.abs(e.offV) < 0.5 &&
            Math.abs(e.lightP - o.p) < 0.2 &&
            Math.abs(e.lightV) < 0.5 &&
            Math.abs(e.lightS - o.s) < 0.2
              ? ((e.off = e.offT), (e.lightP = o.p), (e.lightS = o.s), xe(), (e.raf = 0))
              : (e.raf = requestAnimationFrame(n)));
        };
      e.raf = requestAnimationFrame(n);
    },
    Te = () => {
      let e = M.current,
        t = J.current;
      if (!e) return;
      let n = t.horiz ? e.clientWidth : e.clientHeight,
        { p: r, s: i } = Ce();
      (r - t.offT < i * 0.5 && (t.offT = r - i * 0.5),
        r + i - t.offT > n - i * 0.5 && (t.offT = r + i - n + i * 0.5),
        (t.offT = bn(t.offT, 0, Se())));
    },
    Ee = (e) => {
      let t = (e.textContent || ``).split(` `);
      e.innerHTML = ``;
      let n = t.map((n, r) => {
          let i = document.createElement(`span`);
          return ((i.textContent = n + (r < t.length - 1 ? ` ` : ``)), e.appendChild(i), i);
        }),
        r = [],
        i = null;
      (n.forEach((e) => {
        (e.offsetTop !== i && (r.push([]), (i = e.offsetTop)),
          r[r.length - 1].push(e.textContent || ``));
      }),
        (e.innerHTML = ``),
        r.forEach((t, n) => {
          let r = document.createElement(`span`);
          r.className = `brr-ln`;
          let i = document.createElement(`span`);
          ((i.className = `brr-li`),
            (i.style.transitionDelay = (0.08 + n * 0.06).toFixed(2) + `s`),
            (i.textContent = t.join(``)),
            r.appendChild(i),
            e.appendChild(r));
        }));
    },
    De = (e) => {
      let n = J.current;
      if (!A) return;
      let r = ((e % A) + A) % A;
      if (r === n.active) return;
      ((n.active = r), z(r));
      let i = t[r],
        o = I.current;
      if (o) {
        let e =
            n.pos === `left`
              ? `inset(0 100% 0 0)`
              : n.pos === `right`
                ? `inset(0 0 0 100%)`
                : n.pos === `top`
                  ? `inset(0 0 100% 0)`
                  : `inset(100% 0 0 0)`,
          t = Array.from(o.querySelectorAll(`[data-brr-made]`)),
          r = o.querySelector(`[data-brr-first]`),
          a = ye.current.makePic(i, o.clientWidth);
        (Object.assign(a.style, {
          clipPath: n.reduce ? `inset(0 0 0 0)` : e,
          transform: n.reduce ? `none` : `scale(1.16)`,
          transition: n.reduce
            ? `none`
            : `clip-path 1s cubic-bezier(0.65, 0, 0.35, 1), transform 1.9s cubic-bezier(0.3, 0.1, 0.2, 1)`,
        }),
          o.appendChild(a),
          a.querySelectorAll(`img[data-brr-photo]`).forEach((e) => {
            (ye.current.fx && (e.style.visibility = `hidden`), ye.current.treat(e));
          }),
          requestAnimationFrame(() =>
            requestAnimationFrame(() => {
              ((a.style.clipPath = `inset(0 0 0 0)`), (a.style.transform = `none`));
            })
          ),
          h.setTimeout(
            () => {
              (t.forEach((e) => e.remove()), r && (r.style.visibility = `hidden`));
            },
            n.reduce ? 0 : 1100
          ));
      }
      let c = L.current;
      if (c) {
        let e = c.querySelector(`.brr-cur`);
        e &&
          (e.classList.remove(`brr-in`, `brr-cur`),
          e.classList.add(`brr-out`),
          h.setTimeout(() => e.remove(), 650));
        let t = document.createElement(`div`);
        ((t.className = `brr-cur`), (t.style.gridArea = `1 / 1`));
        let n = document.createElement(`div`);
        if (((n.className = `brr-qlogo`), i.logo && i.logo.src && !Z(i))) {
          let e = document.createElement(`img`);
          ((e.src = i.logo.src),
            (e.alt = i.logo.alt || i.brand),
            Object.assign(e.style, {
              display: `block`,
              height: a + `px`,
              maxWidth: `60%`,
              objectFit: `contain`,
              filter: Sn(s),
            }),
            n.appendChild(e));
        } else {
          let e = document.createElement(`span`);
          (Object.assign(e.style, x, { color: S, whiteSpace: `nowrap` }),
            (e.textContent = i.brand),
            n.appendChild(e));
        }
        let r = document.createElement(`p`);
        (Object.assign(r.style, q),
          (r.textContent = `“${i.quote}”`),
          t.appendChild(n),
          t.appendChild(r),
          c.appendChild(t),
          Ee(r),
          requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add(`brr-in`))));
      }
      (Te(), we());
    },
    Oe = m(De);
  ((Oe.current = De),
    o(() => {
      let e = M.current,
        t = j.current;
      if (!e || !t || k) return;
      let n = J.current;
      n.reduce = h.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches ?? !1;
      let r = null,
        i = 0,
        a = 0,
        o = 0,
        s = 0,
        c = 0,
        l = !1,
        u = (e) => (n.horiz ? e.clientX : e.clientY),
        d = (e) => {
          e.button === 0 &&
            ((r = e.pointerId),
            (i = o = u(e)),
            (a = n.off),
            (s = performance.now()),
            (c = 0),
            (l = !1));
        },
        f = (t) => {
          if (t.pointerId !== r || n.isGrid) return;
          let d = u(t) - i;
          if (
            (!l &&
              Math.abs(d) > 6 &&
              ((l = !0),
              (n.dragging = !0),
              e.setPointerCapture(t.pointerId),
              (e.style.cursor = `grabbing`),
              we()),
            !l)
          )
            return;
          let f = performance.now();
          ((c = c * 0.6 + ((u(t) - o) / Math.max(1, f - s)) * 1e3 * 0.4), (o = u(t)), (s = f));
          let p = a - d,
            m = Se();
          (p < 0 ? (p *= 0.35) : p > m && (p = m + (p - m) * 0.35), (n.off = n.offT = p));
        },
        p = (t) => {
          if (t.pointerId === r) {
            if (((r = null), (e.style.cursor = n.isGrid ? `default` : `grab`), !l)) {
              let e = t.target.closest(`[data-brr-cell]`);
              e && Oe.current(Number(e.dataset.brrCell));
            } else
              ((n.dragging = !1),
                (n.offT = bn(n.off - (performance.now() - s > 80 ? 0 : c) * 0.25, 0, Se())),
                (n.offV = 0),
                we());
          }
        },
        m = (e) => {
          let t = Se();
          if (t <= 0) return;
          let r = n.horiz ? (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : 0) : e.deltaY;
          if (!r) return;
          let i = n.offT;
          ((n.offT = bn(n.offT + r, 0, t)), n.offT !== i && (e.preventDefault(), we()));
        },
        g = (e) => {
          e.target.closest(`[data-brr-keys]`) &&
            (e.key === `ArrowLeft` || e.key === `ArrowUp`
              ? (e.preventDefault(), Oe.current(n.active - 1))
              : (e.key === `ArrowRight` || e.key === `ArrowDown`) &&
                (e.preventDefault(), Oe.current(n.active + 1)));
        };
      return (
        e.addEventListener(`pointerdown`, d),
        e.addEventListener(`pointermove`, f),
        e.addEventListener(`pointerup`, p),
        e.addEventListener(`pointercancel`, p),
        e.addEventListener(`wheel`, m, { passive: !1 }),
        t.addEventListener(`keydown`, g),
        () => {
          (e.removeEventListener(`pointerdown`, d),
            e.removeEventListener(`pointermove`, f),
            e.removeEventListener(`pointerup`, p),
            e.removeEventListener(`pointercancel`, p),
            e.removeEventListener(`wheel`, m),
            t.removeEventListener(`keydown`, g),
            n.raf && cancelAnimationFrame(n.raf),
            (n.raf = 0));
        }
      );
    }, [k]),
    o(() => {
      let e = J.current;
      (e.active >= A && ((e.active = 0), z(0)),
        (e.off = e.offT = 0),
        (e.offV = 0),
        Te(),
        (e.off = e.offT));
      let t = Ce();
      ((e.lightP = t.p), (e.lightS = t.s), (e.lightV = e.lightSV = 0), xe());
    }, [U, G, A, K, tt]),
    o(() => {
      let e = J.current;
      ((e.offT = bn(e.offT, 0, Se())), (e.off = e.offT));
      let t = Ce();
      ((e.lightP = t.p), (e.lightS = t.s), xe());
    }, [ce]));
  let [ke, Ae] = f(!1);
  o(() => {
    if (!E || E <= 0 || k || ke || A < 2) return;
    let e = h.setTimeout(() => Oe.current(J.current.active + 1), E * 1e3);
    return () => h.clearTimeout(e);
  }, [E, R, ke, k, A]);
  let je = t[0],
    Me = t[R] || je,
    $ = `1px solid ${C}`,
    Ne = B
      ? U === `top`
        ? `"rail" "pic" "body"`
        : `"pic" "body" "rail"`
      : U === `left`
        ? `"rail pic body"`
        : U === `right`
          ? `"pic body rail"`
          : U === `top`
            ? `"rail rail" "pic body"`
            : `"pic body" "rail rail"`,
    Pe = B
      ? `minmax(0, 1fr)`
      : U === `left`
        ? `${r}px minmax(0, 0.9fr) minmax(0, 1.25fr)`
        : U === `right`
          ? `minmax(0, 0.9fr) minmax(0, 1.25fr) ${r}px`
          : `minmax(0, 0.9fr) minmax(0, 1.25fr)`,
    Fe = B
      ? tt
        ? `auto auto auto`
        : U === `top`
          ? `${i}px auto auto`
          : `auto auto ${i}px`
      : U === `top`
        ? `${i}px minmax(0, 1fr)`
        : U === `bottom`
          ? `minmax(0, 1fr) ${i}px`
          : `minmax(0, 1fr)`,
    Ie = B
      ? U === `top`
        ? { borderBottom: $ }
        : { borderTop: $ }
      : U === `left`
        ? { borderRight: $ }
        : U === `right`
          ? { borderLeft: $ }
          : U === `top`
            ? { borderBottom: $ }
            : { borderTop: $ };
  return A
    ? /*#__PURE__*/ d(`div`, {
        ref: j,
        onPointerEnter: () => Ae(!0),
        onPointerLeave: () => Ae(!1),
        onFocus: () => Ae(!0),
        onBlur: () => Ae(!1),
        style: {
          ...O,
          position: `relative`,
          width: `100%`,
          height: B ? `auto` : `100%`,
          minHeight: B ? void 0 : 420,
          display: `grid`,
          gridTemplateColumns: Pe,
          gridTemplateRows: Fe,
          gridTemplateAreas: Ne,
          border: $,
          color: S,
          overflow: `hidden`,
        },
        children: [
          /*#__PURE__*/ u(`style`, {
            children: `
.brr-ln{display:block;overflow:hidden;padding-bottom:.06em}
.brr-li{display:inline-block;transform:translateY(110%);transition:transform .9s ${vn}}
.brr-in .brr-li{transform:none}
.brr-out .brr-li{transform:translateY(-110%);transition:transform .5s cubic-bezier(.55,0,.45,1)}
.brr-out{opacity:0;transition:opacity .35s ease}
.brr-qlogo{margin-bottom:22px;opacity:0;transition:opacity .6s .15s}
.brr-in .brr-qlogo{opacity:1}
.brr-out .brr-qlogo{opacity:0;transition:opacity .25s}
.brr-cell .brr-logo{opacity:.38;transition:opacity .5s ${vn}}
.brr-cell:hover .brr-logo{opacity:.75}
.brr-cell[aria-pressed="true"] .brr-logo{opacity:1}
.brr-cell:focus-visible{outline:1px solid currentColor;outline-offset:-6px}
.brr-fill{position:absolute;inset:0;transform:scaleX(0);transition:transform .5s ${vn}}
.brr-next .brr-fill{transform-origin:0 50%}
.brr-prev .brr-fill{transform-origin:100% 50%}
.brr-tick{position:absolute;top:0;left:30%;right:30%;height:2px;transform:scaleX(0);transition:transform .45s ${vn} .08s}
.brr-ico{position:relative;z-index:1;display:block;width:18px;height:18px;overflow:hidden;opacity:.7;transition:opacity .3s,transform .2s ${vn}}
.brr-ico svg{position:absolute;left:0;top:0;transition:transform .5s ${vn}}
.brr-next .brr-a2{transform:translateX(-120%)}
.brr-prev .brr-a2{transform:translateX(120%)}
@media (hover:hover){
.brr-arrow:hover .brr-fill{transform:scaleX(1)}
.brr-arrow:hover .brr-tick{transform:scaleX(1)}
.brr-arrow:hover .brr-ico{opacity:1}
.brr-next:hover .brr-a1{transform:translateX(120%)}
.brr-prev:hover .brr-a1{transform:translateX(-120%)}
.brr-arrow:hover .brr-a2{transform:none}
}
.brr-arrow:focus-visible .brr-fill,.brr-arrow:focus-visible .brr-tick{transform:scaleX(1)}
.brr-arrow:focus-visible .brr-ico{opacity:1}
.brr-arrow:active .brr-ico{transform:scale(.88)}
.brr-arrow:focus-visible{outline:none}
@keyframes brr-fade{from{opacity:0}to{opacity:1}}
@media (prefers-reduced-motion: reduce){.brr-li,.brr-qlogo,.brr-fill,.brr-tick,.brr-ico svg{transition:none!important}}
`,
          }),
          /*#__PURE__*/ u(`div`, {
            ref: M,
            "data-brr-keys": ``,
            role: `group`,
            "aria-label": `Clients`,
            style: {
              gridArea: `rail`,
              position: `relative`,
              overflow: tt ? `visible` : `hidden`,
              touchAction: tt ? `pan-y` : W ? `pan-y` : `pan-x`,
              cursor: tt ? `default` : `grab`,
              userSelect: `none`,
              WebkitUserSelect: `none`,
              ...Ie,
            },
            children: /*#__PURE__*/ d(`div`, {
              ref: N,
              style: tt
                ? {
                    position: `relative`,
                    display: `grid`,
                    gridTemplateColumns: `repeat(${nt}, minmax(0, 1fr))`,
                    width: `100%`,
                    height: `auto`,
                  }
                : {
                    position: `absolute`,
                    left: 0,
                    top: 0,
                    display: W ? `flex` : `block`,
                    width: W ? `auto` : `100%`,
                    height: W ? `100%` : `auto`,
                    willChange: `transform`,
                  },
              children: [
                !tt &&
                  /*#__PURE__*/ u(`div`, {
                    ref: P,
                    "aria-hidden": `true`,
                    style: {
                      position: `absolute`,
                      left: 0,
                      top: 0,
                      width: W ? Q[R] : `100%`,
                      height: W ? `100%` : Q[R],
                      pointerEvents: `none`,
                      willChange: `transform`,
                      transform: W ? `translate3d(${oe[R]}px,0,0)` : `translate3d(0,${oe[R]}px,0)`,
                    },
                    children: /*#__PURE__*/ u(`div`, {
                      style: {
                        position: `absolute`,
                        inset: 0,
                        background: `radial-gradient(60% 90% at 50% 0%, color-mix(in srgb, #8BA76A 14%, transparent), color-mix(in srgb, #526B3E 4%, transparent) 70%, transparent), ${w}`,
                      },
                    }),
                  }),
                t.map((e, t) =>
                  /*#__PURE__*/ d(
                    `button`,
                    {
                      type: `button`,
                      className: `brr-cell`,
                      "data-brr-cell": t,
                      "aria-label": e.brand,
                      "aria-pressed": t === R,
                      onClick: () => tt && De(t),
                      onKeyDown: (e) => {
                        (e.key === `Enter` || e.key === ` `) && (e.preventDefault(), De(t));
                      },
                      style: {
                        position: `relative`,
                        display: `block`,
                        flex: `none`,
                        width: tt ? `100%` : W ? Q[t] : `100%`,
                        height: tt ? it : W ? i : Q[t],
                        padding: 0,
                        margin: 0,
                        background: `none`,
                        border: 0,
                        borderBottom: tt
                          ? Math.floor(t / nt) < rt - 1
                            ? $
                            : 0
                          : W
                            ? 0
                            : t < A - 1
                              ? $
                              : 0,
                        borderRight: tt ? ((t + 1) % nt !== 0 ? $ : 0) : W ? $ : 0,
                        color: S,
                        cursor: `pointer`,
                        overflow: `hidden`,
                      },
                      children: [
                        tt &&
                          t === R &&
                          /*#__PURE__*/ u(`span`, {
                            "aria-hidden": `true`,
                            style: {
                              position: `absolute`,
                              inset: 0,
                              pointerEvents: `none`,
                              background: `radial-gradient(60% 90% at 50% 0%, color-mix(in srgb, #8BA76A 14%, transparent), color-mix(in srgb, #526B3E 4%, transparent) 70%, transparent), ${w}`,
                            },
                          }),
                        tt &&
                          t === R &&
                          /*#__PURE__*/ u(`span`, {
                            "aria-hidden": `true`,
                            style: {
                              position: `absolute`,
                              left: `30%`,
                              right: `30%`,
                              top: 0,
                              height: 2,
                              zIndex: 2,
                              pointerEvents: `none`,
                              background: T,
                            },
                          }),
                        le(e),
                      ],
                    },
                    t
                  )
                ),
                !tt &&
                  /*#__PURE__*/ u(`div`, {
                    ref: F,
                    "aria-hidden": `true`,
                    style: {
                      position: `absolute`,
                      left: 0,
                      top: 0,
                      zIndex: 2,
                      width: W ? Q[R] : `100%`,
                      height: 2,
                      pointerEvents: `none`,
                      willChange: `transform`,
                      transform: W ? `translate3d(${oe[R]}px,0,0)` : `translate3d(0,${oe[R]}px,0)`,
                    },
                    children: /*#__PURE__*/ u(`div`, {
                      style: {
                        position: `absolute`,
                        left: `30%`,
                        right: `30%`,
                        top: 0,
                        height: 2,
                        background: T,
                      },
                    }),
                  }),
              ],
            }),
          }),
          /*#__PURE__*/ u(
            `div`,
            {
              ref: I,
              style: {
                gridArea: `pic`,
                position: `relative`,
                overflow: `hidden`,
                background: w,
                aspectRatio: B ? `4 / 3` : void 0,
                minHeight: B ? void 0 : 0,
              },
              children: /*#__PURE__*/ u(`span`, {
                "data-brr-first": ``,
                style: { position: `absolute`, inset: 0 },
                children: _e(je),
              }),
            },
            `pic` + K
          ),
          /*#__PURE__*/ d(`div`, {
            style: {
              gridArea: `body`,
              display: `grid`,
              gridTemplateRows: `minmax(0, 1fr) auto`,
              minWidth: 0,
              borderLeft: B ? 0 : $,
            },
            children: [
              /*#__PURE__*/ u(
                `div`,
                {
                  ref: L,
                  "aria-live": `polite`,
                  style: {
                    display: `grid`,
                    alignContent: `start`,
                    padding: B ? `26px 20px 24px` : `36px 38px 30px`,
                    minHeight: B ? 220 : 0,
                    overflow: `hidden`,
                  },
                  children: /*#__PURE__*/ d(`div`, {
                    className: `brr-cur brr-in`,
                    style: { gridArea: `1 / 1` },
                    children: [
                      /*#__PURE__*/ u(`div`, { className: `brr-qlogo`, children: be(je) }),
                      /*#__PURE__*/ u(`p`, { style: q, children: `“${je.quote}”` }),
                    ],
                  }),
                },
                `q` + K
              ),
              /*#__PURE__*/ d(`div`, {
                style: { display: `flex`, alignItems: `stretch`, borderTop: $, minHeight: 58 },
                children: [
                  /*#__PURE__*/ d(
                    `div`,
                    {
                      style: {
                        flex: 1,
                        minWidth: 0,
                        display: `flex`,
                        flexWrap: `wrap`,
                        alignItems: `center`,
                        gap: `2px 10px`,
                        padding: B ? `12px 20px` : `12px 38px`,
                        animation: k ? void 0 : `brr-fade .6s ease`,
                      },
                      children: [
                        /*#__PURE__*/ u(`span`, { style: { ...b, color: S }, children: Me.name }),
                        /*#__PURE__*/ u(`span`, {
                          style: { ...b, color: S, opacity: 0.6 },
                          children: [Me.role, Me.brand].filter(Boolean).join(`, `),
                        }),
                      ],
                    },
                    R
                  ),
                  /*#__PURE__*/ u(`div`, {
                    "data-brr-keys": ``,
                    style: { display: `flex` },
                    children: [`prev`, `next`].map((e) =>
                      /*#__PURE__*/ d(
                        `button`,
                        {
                          type: `button`,
                          className: `brr-arrow brr-${e}`,
                          "aria-label": e === `prev` ? `Previous client` : `Next client`,
                          onClick: () => De(J.current.active + (e === `prev` ? -1 : 1)),
                          style: {
                            position: `relative`,
                            overflow: `hidden`,
                            width: 58,
                            background: `none`,
                            border: 0,
                            borderLeft: $,
                            color: S,
                            cursor: `pointer`,
                            display: `grid`,
                            placeItems: `center`,
                            padding: 0,
                          },
                          children: [
                            /*#__PURE__*/ u(`span`, {
                              className: `brr-fill`,
                              "aria-hidden": `true`,
                              style: {
                                background: `radial-gradient(70% 100% at 50% 0%, color-mix(in srgb, #8BA76A 14%, transparent), transparent 75%), ${w}`,
                              },
                            }),
                            /*#__PURE__*/ u(`span`, {
                              className: `brr-tick`,
                              "aria-hidden": `true`,
                              style: { background: T },
                            }),
                            /*#__PURE__*/ u(`span`, {
                              className: `brr-ico`,
                              "aria-hidden": `true`,
                              children: [`brr-a1`, `brr-a2`].map((t) =>
                                /*#__PURE__*/ u(
                                  `svg`,
                                  {
                                    className: t,
                                    viewBox: `0 0 18 18`,
                                    width: `18`,
                                    height: `18`,
                                    style: {
                                      fill: `none`,
                                      stroke: `currentColor`,
                                      strokeWidth: 1.25,
                                    },
                                    children: /*#__PURE__*/ u(`path`, {
                                      d:
                                        e === `prev`
                                          ? `M16 9H2M7 4L2 9l5 5`
                                          : `M2 9h14M11 4l5 5-5 5`,
                                    }),
                                  },
                                  t
                                )
                              ),
                            }),
                          ],
                        },
                        e
                      )
                    ),
                  }),
                ],
              }),
            ],
          }),
        ],
      })
    : /*#__PURE__*/ u(`div`, {
        style: {
          ...O,
          display: `grid`,
          placeItems: `center`,
          border: $,
          color: S,
          opacity: 0.7,
          font: `14px/1.4 sans-serif`,
          padding: 24,
        },
        children: `Add clients in the Clients list.`,
      });
}
var vn, yn, bn, xn, Sn, Cn, wn, Tn, En, Dn, On, kn;
function An() {
  return (An = e(() => {
    (r(),
      s(),
      E(),
      a(),
      (vn = `cubic-bezier(0.22, 1, 0.36, 1)`),
      (yn = (e) => String(e ?? ``).toLowerCase()),
      (bn = (e, t, n) => Math.min(n, Math.max(t, e))),
      (xn = (e) => {
        let t = yn(e);
        return t.startsWith(`r`)
          ? `right`
          : t.startsWith(`t`)
            ? `top`
            : t.startsWith(`b`)
              ? `bottom`
              : `left`;
      }),
      (Sn = (e) => {
        let t = yn(e);
        return t.startsWith(`w`)
          ? `brightness(0) invert(1)`
          : t.startsWith(`b`)
            ? `brightness(0)`
            : `none`;
      }),
      (Cn = (e) => (yn(e).startsWith(`d`) ? `dither` : yn(e).startsWith(`e`) ? `engraved` : ``)),
      (wn = (e) => {
        let t = e.match(/[\d.]+/g);
        return t && t.length >= 3 ? [+t[0], +t[1], +t[2]] : [0, 0, 0];
      }),
      (Tn = (e, t) => {
        let n = wn(e),
          r = e.match(/[\d.]+/g),
          i = r && r.length >= 4 ? Math.min(1, Math.max(0, +r[3])) : 1;
        return i >= 1 ? n : [0, 1, 2].map((e) => Math.round(t[e] + (n[e] - t[e]) * i));
      }),
      (En = (e, t) => {
        if (!/framerusercontent\.com\/images\//.test(e)) return e;
        let n = t <= 512 ? 512 : t <= 1024 ? 1024 : 2048;
        return `${e.split(`?`)[0]}?scale-down-to=${n}`;
      }),
      (Dn = (e, t, n, r) => {
        let i = new Float32Array(e.length),
          a = new Float32Array(e.length);
        for (let i = 0; i < n; i++) {
          let n = 0;
          for (let a = -r; a <= r; a++) n += e[i * t + bn(a, 0, t - 1)];
          for (let o = 0; o < t; o++)
            ((a[i * t + o] = n / (2 * r + 1)),
              (n += e[i * t + Math.min(t - 1, o + r + 1)] - e[i * t + Math.max(0, o - r)]));
        }
        for (let e = 0; e < t; e++) {
          let o = 0;
          for (let i = -r; i <= r; i++) o += a[bn(i, 0, n - 1) * t + e];
          for (let s = 0; s < n; s++)
            ((i[s * t + e] = o / (2 * r + 1)),
              (o += a[Math.min(n - 1, s + r + 1) * t + e] - a[Math.max(0, s - r) * t + e]));
        }
        return i;
      }),
      (On = /* @__PURE__ */ new Map()),
      (kn = (e, t, n, r, i, a, o) => {
        let s = En(e, Math.max(t, n)),
          c = [s, t, n, r, i, a.join(`,`), o.join(`,`)].join(`|`),
          l = On.get(c);
        return (
          l ||
            ((l = new Promise((e, t) => {
              let n = new Image();
              ((n.crossOrigin = `anonymous`),
                (n.decoding = `async`),
                (n.onload = () => e(n)),
                (n.onerror = t),
                (n.src = s));
            }).then((e) => gn(e, t, n, r, i, a, o))),
            l.catch(() => On.delete(c)),
            On.set(c, l)),
          { key: c, p: l }
        );
      }),
      (_n.displayName = `Brand Rail`),
      y(_n, {
        clients: {
          type: j.Array,
          title: `Clients`,
          control: {
            type: j.Object,
            controls: {
              brand: { type: j.String, title: `Brand`, defaultValue: `Brand` },
              logo: { type: j.ResponsiveImage, title: `Logo or Portrait` },
              kind: {
                type: j.Enum,
                title: `Type`,
                options: [`Auto`, `Logo`, `Portrait`],
                defaultValue: `Auto`,
                displaySegmentedControl: !0,
                description: `Logo: fitted in its cell, coloured by Logo Colour. Portrait: square, full colour, in a square cell. Auto picks from the image's shape.`,
              },
              picture: { type: j.ResponsiveImage, title: `Picture` },
              quote: {
                type: j.String,
                title: `Quote`,
                displayTextArea: !0,
                defaultValue: `What the client said about working together.`,
              },
              name: { type: j.String, title: `Name`, defaultValue: `Name` },
              role: { type: j.String, title: `Role`, defaultValue: `Role` },
            },
          },
          defaultValue: [
            {
              brand: `Maison Arden`,
              quote: `They drew our name mark on paper before anyone opened a laptop, and it shows. The labels, the box and the site feel like one hand made them.`,
              name: `Camille Arden`,
              role: `Founder`,
            },
            {
              brand: `Quay Rooms`,
              quote: `Guests photograph the room keys. We never thought a key could be the thing people remember about a stay, and now it is.`,
              name: `Rui Tavares`,
              role: `General manager`,
            },
            {
              brand: `Corvo Tonic`,
              quote: `Lacquer argued us out of three bad ideas and into one good one. The can sold itself from the first crate.`,
              name: `Tiago Corvo`,
              role: `Co-founder`,
            },
          ],
        },
        railPosition: {
          type: j.Enum,
          title: `Rail Position`,
          options: [`Left`, `Right`, `Top`, `Bottom`],
          optionTitles: [`Left`, `Right`, `Top`, `Bottom`],
          defaultValue: `Left`,
          displaySegmentedControl: !0,
        },
        brandWidth: {
          type: j.Number,
          title: `Brand Width`,
          defaultValue: 210,
          min: 80,
          max: 600,
          step: 1,
          unit: `px`,
          description: `Each brand's cell; on the left or right this is the rail's width.`,
        },
        brandHeight: {
          type: j.Number,
          title: `Brand Height`,
          defaultValue: 96,
          min: 40,
          max: 300,
          step: 1,
          unit: `px`,
          description: `Each brand's cell; on the top or bottom this is the rail's height.`,
        },
        logoHeight: {
          type: j.Number,
          title: `Logo Height`,
          defaultValue: 26,
          min: 8,
          max: 120,
          step: 1,
          unit: `px`,
        },
        logoColor: {
          type: j.Enum,
          title: `Logo Colour`,
          options: [`Original`, `White`, `Black`],
          defaultValue: `White`,
          description: `White or Black turns every logo one colour, so dark logo files show on a dark rail.`,
        },
        photoStyle: {
          type: j.Enum,
          title: `Photo Style`,
          options: [`Colour`, `Black and White`, `Dither`, `Engraved`],
          defaultValue: `Colour`,
          description: `How pictures and portraits show. Dither and Engraved redraw each photo in the two inks. Logos follow Logo Colour.`,
        },
        lineSpacing: {
          type: j.Number,
          title: `Line Spacing`,
          defaultValue: 5,
          min: 3,
          max: 16,
          step: 0.5,
          unit: `px`,
          hidden: (e) => Cn(e.photoStyle ?? ``) !== `engraved`,
        },
        dotSize: {
          type: j.Number,
          title: `Dot Size`,
          defaultValue: 2,
          min: 1,
          max: 8,
          step: 0.5,
          unit: `px`,
          hidden: (e) => Cn(e.photoStyle ?? ``) !== `dither`,
        },
        darkInk: {
          type: j.Color,
          title: `Dark Ink`,
          defaultValue: `#070907`,
          hidden: (e) => !Cn(e.photoStyle ?? ``),
        },
        lightInk: {
          type: j.Color,
          title: `Light Ink`,
          defaultValue: `#F5F5F3`,
          hidden: (e) => !Cn(e.photoStyle ?? ``),
        },
        quoteFont: {
          type: j.Font,
          title: `Quote`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: { fontSize: 30, lineHeight: `1.02em` },
        },
        quoteCaps: { type: j.Boolean, title: `Quote Caps`, defaultValue: !0 },
        smallFont: {
          type: j.Font,
          title: `Name`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: { fontSize: 14, lineHeight: `1.4em` },
        },
        brandFont: {
          type: j.Font,
          title: `Brand`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: { fontSize: 18, lineHeight: `1em` },
          description: `For brands without a logo.`,
        },
        color: { type: j.Color, title: `Text`, defaultValue: `#F5F5F3` },
        line: { type: j.Color, title: `Lines`, defaultValue: `rgba(48, 58, 44, 0.55)` },
        panel: {
          type: j.Color,
          title: `Panel`,
          defaultValue: `#131713`,
          description: `The lit cell and the picture's background.`,
        },
        accent: { type: j.Color, title: `Accent`, defaultValue: `#A8EA18` },
        autoplay: {
          type: j.Number,
          title: `Autoplay`,
          defaultValue: 0,
          min: 0,
          max: 30,
          step: 0.5,
          unit: `s`,
          description: `Seconds per client; 0 is off.`,
        },
        stackBelow: {
          type: j.Number,
          title: `Stack Below`,
          defaultValue: 760,
          min: 0,
          max: 2e3,
          step: 10,
          unit: `px`,
          description: `Narrower than this, the picture goes on top and the rail below (or above when Top).`,
        },
      }));
  }))();
}
function jn(e, t, n, r, i, a, o, s) {
  let c = Array.from({ length: e }, (e, n) => (n === t ? i : r)),
    l = n - c.reduce((e, t) => e + t, 0) - a * Math.max(0, e - 1);
  if (l < 0) {
    let minC = 22,
      avail = Math.max(e * minC, n - a * Math.max(0, e - 1));
    if (t >= 0) {
      let openW = Math.min(i, Math.max(130, Math.floor(avail * 0.48))),
        otherW = e > 1 ? (avail - openW) / (e - 1) : avail;
      return Array.from({ length: e }, (e, n) => (n === t ? openW : otherW));
    }
    let eqW = avail / e;
    return Array.from({ length: e }, () => eqW);
  }
  if (!s || l <= 0) return c;
  let u = c.map((e, t) => t).filter((e) => e !== t);
  for (; u.length && l > 0.5; ) {
    let e = u.reduce((e, t) => e + Ln(t), 0),
      t = u.filter((t) => c[t] + (l * Ln(t)) / e > Math.max(r, o * Ln(t)));
    if (!t.length) {
      u.forEach((t) => (c[t] += (l * Ln(t)) / e));
      break;
    }
    (t.forEach((e) => {
      let t = Math.max(r, o * Ln(e));
      ((l -= t - c[e]), (c[e] = t));
    }),
      (u = u.filter((e) => !t.includes(e))));
  }
  return c;
}
function Mn(e) {
  let {
      brands: n = [],
      shelfHeight: r = 460,
      spineWidth: i = 64,
      openWidth: a = 300,
      gap: s = 6,
      fill: c = !0,
      maxSpine: l = 140,
      align: p = `Left`,
      firstOpen: g = !0,
      spineFont: _,
      labelFont: v,
      yearFont: y,
      linen: b = `#E4E7E2`,
      charcoal: x = `#131713`,
      smoke: S = `#1C221A`,
      graphite: C = `#263322`,
      iron: w = `#303A2C`,
      darkText: T = `#070907`,
      lightText: E = `#F5F5F3`,
      line: D = `rgba(245, 245, 243, 0.14)`,
      style: O,
    } = e,
    k = ee(),
    A = n.length,
    j = g && A ? 0 : -1,
    [M, N] = f(j),
    [P, F] = f(!1),
    I = m(null),
    L = m([]),
    [R, z] = f(0),
    B = m(0),
    V = m({ x: [], v: [], goal: [], closed: [], open: -1, raf: 0, last: 0 });
  (o(() => F(h.matchMedia?.(`(hover: hover)`).matches ?? !1), []),
    o(() => N(j), [j, A]),
    o(() => {
      let e = I.current;
      if (!e || typeof ResizeObserver > `u`) return;
      let t = new ResizeObserver(() => z(e.clientWidth));
      return (t.observe(e), z(e.clientWidth), () => t.disconnect());
    }, [A]),
    o(
      () => () => {
        (h.clearTimeout(B.current), cancelAnimationFrame(V.current.raf));
      },
      []
    ));
  let H = R > 0 && !k,
    U = R ? jn(A, M, R, i, a, s, l, c) : null,
    bO = U && M >= 0 ? U[M] : a,
    bC = U ? Math.min(i, ...U.filter((e, t) => t !== M)) : i,
    W = () => {
      let e = V.current;
      for (let t = 0; t < A; t++) {
        let n = L.current[t];
        if (!n) continue;
        let r = e.x[t] ?? bC,
          o = e.closed[t] ?? bC,
          s = bO > o ? Pn((r - o) / (bO - o)) : +(t === e.open);
        n.style.width = `${r}px`;
        let c = `${(Math.min(r, o) / 2).toFixed(2)}px`,
          l = n.querySelector(`[data-bsh-name]`),
          u = n.querySelector(`[data-bsh-year]`),
          d = n.querySelector(`[data-bsh-cover]`),
          f = 1 - Pn(s / 0.35);
        (l && Object.assign(l.style, { left: c, opacity: String(f) }),
          u && Object.assign(u.style, { left: c, opacity: String(0.6 * f) }),
          d && (d.style.opacity = String(Pn((s - 0.4) / 0.6))));
      }
    };
  t(() => {
    if (!H || !U) return;
    let e = V.current;
    for (let t = 0; t < A; t++) e.closed[t] = t === M ? bC : U[t];
    ((e.goal = U), (e.open = M));
    let t = e.x.length !== A,
      n = k || h.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches;
    if (t || n) {
      ((e.x = U.slice()), (e.v = U.map(() => 0)), W());
      return;
    }
    if (e.raf) return;
    e.last = 0;
    let r = (t) => {
      let n = e.last ? Math.min(1 / 30, (t - e.last) / 1e3) : 1 / 60;
      e.last = t;
      let a = !1;
      for (let t = 0; t < A; t++) {
        let r = e.goal[t] ?? i,
          o = e.x[t] ?? r,
          s = e.v[t] ?? 0;
        ((s += (Rn * Rn * (r - o) - 2 * zn * Rn * s) * n),
          (o += s * n),
          Math.abs(r - o) < 0.2 && Math.abs(s) < 0.4 ? ((o = r), (s = 0)) : (a = !0),
          (e.x[t] = o),
          (e.v[t] = s));
      }
      (W(), (e.raf = a ? requestAnimationFrame(r) : 0));
    };
    e.raf = requestAnimationFrame(r);
  });
  let G = (e) => {
      let t = Nn(e);
      return t.startsWith(`l`)
        ? { bg: b, fg: T }
        : t.startsWith(`c`)
          ? { bg: x, fg: E }
          : t.startsWith(`g`)
            ? { bg: C, fg: E }
            : t.startsWith(`i`)
              ? { bg: w, fg: E }
              : { bg: S, fg: E };
    },
    K = (e) => {
      (h.clearTimeout(B.current), (B.current = h.setTimeout(() => N(e), e === j ? 0 : 90)));
    };
  if (
    (o(() => {
      let e = I.current;
      if (!e || M < 0 || k) return;
      let t = L.current[M];
      if (!t) return;
      let n = h.setTimeout(() => {
        let n = t.offsetLeft,
          r = n + t.offsetWidth;
        n < e.scrollLeft
          ? e.scrollTo({ left: n - 8, behavior: `smooth` })
          : r > e.scrollLeft + e.clientWidth &&
            e.scrollTo({ left: r - e.clientWidth + 8, behavior: `smooth` });
      }, 450);
      return () => h.clearTimeout(n);
    }, [M, k]),
    !A)
  )
    return /*#__PURE__*/ u(`div`, {
      style: {
        ...O,
        display: `grid`,
        placeItems: `center`,
        border: `1px solid ${D}`,
        color: E,
        opacity: 0.7,
        font: `14px/1.4 sans-serif`,
      },
      children: `Add brands in the Brands list.`,
    });
  let q = Nn(p),
    J = q.startsWith(`c`) || q.startsWith(`r`) ? `auto` : 0,
    te = q.startsWith(`c`) ? `auto` : 0;
  return /*#__PURE__*/ d(`div`, {
    style: {
      ...O,
      position: `relative`,
      width: `100%`,
      height: `100%`,
      minHeight: r + 1,
      display: `flex`,
      alignItems: `flex-end`,
    },
    children: [
      /*#__PURE__*/ u(`style`, {
        children: `
.bsh-shelf{scrollbar-width:none}
.bsh-shelf::-webkit-scrollbar{display:none}
.bsh-sp:focus-visible{outline:1px solid currentColor;outline-offset:3px}
`,
      }),
      /*#__PURE__*/ u(`div`, {
        ref: I,
        className: `bsh-shelf`,
        role: `list`,
        onPointerLeave: P && !k ? () => K(j) : void 0,
        style: {
          display: `flex`,
          alignItems: `flex-end`,
          gap: s,
          width: `100%`,
          height: r,
          borderBottom: `1px solid ${D}`,
          overflowX: `auto`,
          overflowY: `hidden`,
        },
        children: n.map((e, t) => {
          let n = G(e.tone),
            o =
              e.height && e.height > 0 ? Math.min(e.height, r) : Math.round(r * Fn[t % Fn.length]),
            s = t === M,
            f = H
              ? { flex: `none` }
              : {
                  flex: s ? `0 0 ${bO}px` : `${c ? Ln(t) : 0} 0 ${bC}px`,
                  maxWidth: s ? bO : c ? Math.max(bC, l * Ln(t)) : bC,
                },
            p = s ? bC / 2 : `50%`,
            spFont =
              bC < 42
                ? {
                    ..._,
                    fontSize: Math.min(
                      parseFloat(String(_?.fontSize ?? 24)) || 24,
                      Math.max(15, Math.round(bC * 0.62))
                    ),
                  }
                : _;
          return /*#__PURE__*/ d(
            `button`,
            {
              ref: (e) => {
                L.current[t] = e;
              },
              type: `button`,
              role: `listitem`,
              className: `bsh-sp`,
              "aria-label": [e.name, e.year, e.sector].filter(Boolean).join(`, `),
              "aria-expanded": s,
              onPointerEnter: P && !k ? () => K(t) : void 0,
              onFocus: (e) => {
                e.currentTarget.matches?.(`:focus-visible`) && N(t);
              },
              onClick: () => {
                (h.clearTimeout(B.current), N(P ? t : s ? j : t));
              },
              style: {
                position: `relative`,
                ...f,
                margin: 0,
                marginLeft: t === 0 ? J : 0,
                marginRight: t === A - 1 ? te : 0,
                height: o,
                padding: 0,
                border: 0,
                cursor: `pointer`,
                overflow: `hidden`,
                background: n.bg,
                color: n.fg,
                textAlign: `left`,
                boxShadow: `inset -1px 0 0 rgba(0,0,0,0.25), inset 1px 0 0 rgba(255,255,255,0.05)`,
                WebkitTapHighlightColor: `transparent`,
              },
              children: [
                /*#__PURE__*/ u(`span`, {
                  "data-bsh-year": ``,
                  style: {
                    position: `absolute`,
                    top: 16,
                    transform: `translateX(-50%)`,
                    whiteSpace: `nowrap`,
                    ...y,
                    textAlign: `center`,
                    color: n.fg,
                    ...(H ? {} : { left: p, opacity: s ? 0 : 0.6 }),
                  },
                  children: e.year,
                }),
                /*#__PURE__*/ u(`span`, {
                  "data-bsh-name": ``,
                  style: {
                    position: `absolute`,
                    bottom: 22,
                    transform: `translateX(-50%) rotate(180deg)`,
                    writingMode: `vertical-rl`,
                    whiteSpace: `nowrap`,
                    ...spFont,
                    color: n.fg,
                    ...(H ? {} : { left: p, opacity: +!s }),
                  },
                  children: e.name,
                }),
                /*#__PURE__*/ d(`span`, {
                  "data-bsh-cover": ``,
                  "aria-hidden": !s,
                  style: {
                    position: `absolute`,
                    inset: 0,
                    width: bO,
                    display: `grid`,
                    gridTemplateRows: `minmax(0, 1fr) auto`,
                    pointerEvents: `none`,
                    ...(H ? {} : { opacity: +!!s }),
                  },
                  children: [
                    e.picture && e.picture.src
                      ? /*#__PURE__*/ u(`img`, {
                          src: e.picture.src,
                          srcSet: e.picture.srcSet,
                          sizes: `${bO}px`,
                          alt: e.picture.alt || ``,
                          loading: `lazy`,
                          decoding: `async`,
                          draggable: !1,
                          style: {
                            width: `100%`,
                            height: `100%`,
                            objectFit: `cover`,
                            display: `block`,
                            minHeight: 0,
                          },
                        })
                      : /*#__PURE__*/ u(`span`, { style: { background: n.bg } }),
                    /*#__PURE__*/ d(`span`, {
                      style: {
                        display: `grid`,
                        gap: 3,
                        padding: `14px 16px 16px`,
                        background: n.bg,
                      },
                      children: [
                        /*#__PURE__*/ u(`span`, {
                          style: {
                            ..._,
                            color: n.fg,
                            whiteSpace: `nowrap`,
                            overflow: `hidden`,
                            textOverflow: `ellipsis`,
                          },
                          children: e.name,
                        }),
                        /*#__PURE__*/ u(`span`, {
                          style: { ...v, color: n.fg, opacity: 0.7, textWrap: `balance` },
                          children: [e.sector, e.made].filter(Boolean).join(`, `),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            },
            t
          );
        }),
      }),
    ],
  });
}
var Nn, Pn, Fn, In, Ln, Rn, zn;
function Bn() {
  return (Bn = e(() => {
    (r(),
      s(),
      E(),
      a(),
      (Nn = (e) => String(e ?? ``).toLowerCase()),
      (Pn = (e) => (e < 0 ? 0 : e > 1 ? 1 : e)),
      (Fn = [0.91, 0.83, 0.96, 0.78, 0.89, 0.85, 0.94, 0.8, 0.88, 0.82]),
      (In = [1, 0.82, 1.18, 0.9, 1.06, 0.86, 1.12, 0.95, 1.02, 0.88]),
      (Ln = (e) => In[e % In.length]),
      (Rn = 10.5),
      (zn = 0.88),
      (Mn.displayName = `Brand Shelf`),
      y(Mn, {
        brands: {
          type: j.Array,
          title: `Brands`,
          control: {
            type: j.Object,
            controls: {
              name: { type: j.String, title: `Name`, defaultValue: `Brand` },
              year: { type: j.String, title: `Year`, defaultValue: `2024` },
              sector: { type: j.String, title: `Sector`, defaultValue: `Sector` },
              made: { type: j.String, title: `What we made`, defaultValue: `Identity, website` },
              picture: { type: j.ResponsiveImage, title: `Picture` },
              tone: {
                type: j.Enum,
                title: `Tone`,
                options: [`Linen`, `Charcoal`, `Smoke`, `Graphite`, `Iron`],
                defaultValue: `Smoke`,
              },
              height: {
                type: j.Number,
                title: `Height`,
                defaultValue: 0,
                min: 0,
                max: 1e3,
                step: 1,
                unit: `px`,
                description: `0 gives a natural, uneven height.`,
              },
            },
          },
          defaultValue: [
            {
              name: `Maison Arden`,
              year: `2024`,
              sector: `Perfume`,
              made: `Identity, labels, website`,
              tone: `Linen`,
              height: 0,
            },
            {
              name: `Quay Rooms`,
              year: `2023`,
              sector: `Hotel`,
              made: `Monogram, room keys, website`,
              tone: `Smoke`,
              height: 0,
            },
            {
              name: `Corvo Tonic`,
              year: `2025`,
              sector: `Drinks`,
              made: `Name, can, launch film`,
              tone: `Graphite`,
              height: 0,
            },
          ],
        },
        shelfHeight: {
          type: j.Number,
          title: `Shelf Height`,
          defaultValue: 460,
          min: 120,
          max: 1200,
          step: 1,
          unit: `px`,
        },
        spineWidth: {
          type: j.Number,
          title: `Spine Width`,
          defaultValue: 64,
          min: 30,
          max: 200,
          step: 1,
          unit: `px`,
        },
        openWidth: {
          type: j.Number,
          title: `Open Width`,
          defaultValue: 300,
          min: 120,
          max: 800,
          step: 1,
          unit: `px`,
        },
        gap: {
          type: j.Number,
          title: `Gap`,
          defaultValue: 6,
          min: 0,
          max: 60,
          step: 1,
          unit: `px`,
        },
        align: {
          type: j.Enum,
          title: `Align`,
          options: [`Left`, `Center`, `Right`],
          defaultValue: `Left`,
          displaySegmentedControl: !0,
          description: `Where the spines stand when they don't fill the shelf.`,
        },
        fill: {
          type: j.Boolean,
          title: `Fill Shelf`,
          defaultValue: !0,
          description: `Spines widen, each a little differently, to fill the shelf.`,
        },
        maxSpine: {
          type: j.Number,
          title: `Max Spine`,
          defaultValue: 140,
          min: 30,
          max: 400,
          step: 1,
          unit: `px`,
          hidden: (e) => e.fill === !1,
        },
        firstOpen: {
          type: j.Boolean,
          title: `First Open`,
          defaultValue: !0,
          description: `The first brand rests open; the shelf goes back to it when the pointer leaves.`,
        },
        spineFont: {
          type: j.Font,
          title: `Spine`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: { fontSize: 26, lineHeight: `1em` },
        },
        labelFont: {
          type: j.Font,
          title: `Label`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: { fontSize: 13, lineHeight: `1.35em` },
        },
        yearFont: {
          type: j.Font,
          title: `Year`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: { fontSize: 11, lineHeight: `1.2em` },
        },
        linen: { type: j.Color, title: `Linen`, defaultValue: `#E4E7E2` },
        charcoal: { type: j.Color, title: `Charcoal`, defaultValue: `#131713` },
        smoke: { type: j.Color, title: `Smoke`, defaultValue: `#1C221A` },
        graphite: { type: j.Color, title: `Graphite`, defaultValue: `#263322` },
        iron: { type: j.Color, title: `Iron`, defaultValue: `#303A2C` },
        darkText: {
          type: j.Color,
          title: `Dark Text`,
          defaultValue: `#070907`,
          description: `On Linen spines.`,
        },
        lightText: { type: j.Color, title: `Light Text`, defaultValue: `#F5F5F3` },
        line: { type: j.Color, title: `Shelf Line`, defaultValue: `rgba(252, 252, 252, 0.14)` },
      }));
  }))();
}
function Vn(e) {
  let {
      items: t = [],
      wordFont: n,
      numberFont: r,
      noteFont: i,
      smallFont: a,
      color: s = `#FCFCFC`,
      showNumber: c = !0,
      wordNumbers: l = !0,
      columnsGap: p = 40,
      rowsGap: g = 14,
      noteGap: _ = 16,
      noteWidth: v = 440,
      stackBelow: y = 900,
      wordSpacing: b = 2.6,
      turn: x = 30,
      rest: S = 36,
      rolledOpacity: C = 0.22,
      smoothing: w = 0.09,
      lines: T = !0,
      lineFill: E = `#FCFCFC`,
      track: D = `rgba(252,252,252,0.12)`,
      lineThickness: O = 2,
      linesGap: k = 6,
      linesSpace: A = 24,
      style: j,
    } = e,
    M = ee(),
    N = m(null),
    P = m(null),
    F = m(null),
    I = m(null),
    L = m(null),
    R = m(null),
    z = m(() => {}),
    B = m(() => {}),
    V = m(-1),
    [H, U] = f(0),
    [W, G] = f(!1),
    [K, q] = f(1),
    [J, te] = f(0),
    [rm, setRm] = f(() =>
      typeof h < `u` && typeof h.matchMedia == `function`
        ? h.matchMedia(`(prefers-reduced-motion: reduce)`).matches
        : !1
    ),
    Y = t.length,
    X = parseFloat(String(n?.fontSize ?? 96)) || 96,
    Z = X * K,
    ne = Math.sin((Math.min(80, 2 * x) * Math.PI) / 180),
    re = (e) => Math.round(2 * (e * ne + Z * 0.7)),
    ie = Z * b;
  J > 0 && re(ie) > J * 0.55 && (ie = Math.max(Z, (J * 0.275 - Z * 0.7) / ne));
  let ae = re(ie);
  (o(() => {
    if (typeof h > `u` || typeof h.matchMedia != `function`) return;
    let mq = h.matchMedia(`(prefers-reduced-motion: reduce)`),
      onChange = () => setRm(mq.matches);
    return (
      onChange(),
      mq.addEventListener
        ? (mq.addEventListener(`change`, onChange), () => mq.removeEventListener(`change`, onChange))
        : (mq.addListener?.(onChange), () => mq.removeListener?.(onChange))
    );
  }, []),
  o(() => {
    let e = N.current,
      t = P.current,
      n = F.current;
    if (!e || !t || !n || rm) return;
    let r = 1,
      i = () => {
        (G(e.clientWidth < y), te((t) => (Math.abs(t - e.clientHeight) > 1 ? e.clientHeight : t)));
        let i = Array.from(n.querySelectorAll(`[data-word]`)),
          a = t.clientWidth - 4;
        if (!i.length || a <= 0) return;
        let o = Math.min(
          1,
          ...i.map((e) => {
            let t = e.querySelector(`[data-name]`),
              n = e.offsetWidth - t.offsetWidth;
            return Math.max(0.1, (a - n) / (t.offsetWidth / r));
          })
        );
        Math.abs(o - r) > 0.005 && ((r = o), q(o));
      },
      a = new ResizeObserver(i);
    (a.observe(e), a.observe(t), i(), document.fonts?.ready.then(i));
    let o = h.setTimeout(i, 800);
    return () => {
      (a.disconnect(), h.clearTimeout(o));
    };
  }, [Y, X, y, l, rm, t.map((e) => e.name).join(`|`)]),
    o(() => {
      let e = N.current,
        t = P.current,
        n = F.current,
        r = L.current;
      if (!e || !t || !n || !r || !Y || rm) return;
      let i = Array.from(n.children),
        a = R.current ? Array.from(R.current.querySelectorAll(`[data-fill]`)) : [],
        o = I.current,
        s = Un(S / 200, 0, 0.45),
        c = Un(C, 0.01, 0.99),
        l = null,
        u = () => {
          let t = e.parentElement;
          for (; t && t !== document.body; ) {
            if (t.offsetHeight > h.innerHeight * 1.35) return t;
            t = t.parentElement;
          }
          return e.closest(`[data-framer-name^="Section"]`);
        },
        d = 0,
        f = 0,
        p = -1,
        m = 0,
        g = 0,
        _ = () => {
          let e = W ? ie : Math.min(t.clientHeight * 0.48, Math.max(60, Z * b));
          (i.forEach((t, n) => {
            let r = Math.abs(n - d),
              i = (n - d) * x,
              sc = Math.max(0.84, 1 - r * 0.065),
              a = `perspective(${Hn}px) translateZ(${(-e).toFixed(1)}px) rotateX(${(-i).toFixed(2)}deg) translateZ(${e.toFixed(1)}px) scale(${sc.toFixed(3)})`;
            t.style.transform !== a && (t.style.transform = a);
            let o = Math.abs(i) >= 88 ? 0 : c ** +r;
            n === V.current && r > 0.4 && (o = Math.min(1, o + 0.34));
            let s = o < 0.004 ? `0` : o.toFixed(3);
            t.style.opacity !== s && (t.style.opacity = s);
            let l = o > 0.03 ? `auto` : `none`;
            t.style.pointerEvents !== l && (t.style.pointerEvents = l);
            let u = r > 0.4 ? `pointer` : `default`;
            t.style.cursor !== u && (t.style.cursor = u);
          }),
            o && (o.style.transform = `translateY(${(-d).toFixed(4)}em)`));
          let n = Math.max(0, Math.min(Y - 1, Math.round(d))),
            s = d - n;
          ((r.style.opacity = (1 - Wn(0.04, 0.38, Math.abs(s))).toFixed(3)),
            (r.style.transform = `translateY(${(-s * 24).toFixed(2)}px)`),
            a.forEach((e, t) => {
              e.style.transform = `scaleX(${Un(d - t + 1).toFixed(4)})`;
            }),
            n !== p && ((p = n), U(n)));
        };
      if (((B.current = _), M)) {
        _();
        return;
      }
      let v = h.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,
        y = () => {
          if (((l && l.isConnected) || (l = u()), !l || Y < 2)) return 0;
          let e = l.getBoundingClientRect(),
            t = l.offsetHeight - h.innerHeight,
            n = (t > 0 ? Un(-e.top / t) : 0) * (Y - 1),
            r = Math.min(Math.floor(n), Y - 2);
          return r + Wn(s, 1 - s, n - r);
        },
        T = (e) => {
          m = 0;
          let t = g ? Math.min(0.05, (e - g) / 1e3) : 0.016;
          ((g = e),
            (f = y()),
            (d = v || w <= 0 ? f : d + (f - d) * (1 - Math.exp(-t / w))),
            Math.abs(f - d) < 5e-4 && (d = f),
            _(),
            d === f ? (g = 0) : (m = requestAnimationFrame(T)));
        },
        E = () => {
          m ||= requestAnimationFrame(T);
        };
      ((d = f = y()), _());
      let D = 0,
        O = () => {
          (D && cancelAnimationFrame(D), (D = 0));
        };
      ((z.current = (e) => {
        if (((l ||= u()), !l || Y < 2)) return;
        let t = l.offsetHeight - h.innerHeight;
        if (t <= 0) return;
        let n = l.getBoundingClientRect().top + h.scrollY + t * (e / (Y - 1)),
          r = h.scrollY;
        if ((O(), v)) return h.scrollTo({ top: n, behavior: `instant` });
        let i = Math.min(1200, 500 + 180 * Math.abs(e - d)),
          a = performance.now(),
          o = (e) => {
            let t = Un((e - a) / i),
              s = t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
            (h.scrollTo({ top: r + (n - r) * s, behavior: `instant` }), (D = t < 1 ? requestAnimationFrame(o) : 0));
          };
        D = requestAnimationFrame(o);
      }),
        h.addEventListener(`scroll`, E, { passive: !0 }),
        h.addEventListener(`resize`, E),
        h.addEventListener(`wheel`, O, { passive: !0 }),
        h.addEventListener(`touchstart`, O, { passive: !0 }),
        h.addEventListener(`keydown`, O));
      let k = h.setTimeout(E, 600);
      return () => {
        (h.removeEventListener(`scroll`, E),
          h.removeEventListener(`resize`, E),
          h.removeEventListener(`wheel`, O),
          h.removeEventListener(`touchstart`, O),
          h.removeEventListener(`keydown`, O),
          h.clearTimeout(k),
          O(),
          m && cancelAnimationFrame(m));
      };
    }, [Y, M, W, K, X, b, x, S, C, w, T, c, ie, rm]));
  let Q = (e) => String(e + 1).padStart(2, `0`);
  if (rm)
    return /*#__PURE__*/ u(`div`, {
      ref: N,
      className: `masshaw-drum-reduced`,
      "data-active-index": H,
      style: { ...j, width: `100%`, display: `grid`, gap: 0 },
      children: t.map((item, idx) =>
        /*#__PURE__*/ d(
          `article`,
          {
            style: {
              display: `grid`,
              gridTemplateColumns: `minmax(0, 1.05fr) minmax(0, 0.95fr)`,
              gap: `16px clamp(24px, 4vw, 64px)`,
              padding: `28px 0`,
              borderTop: `1px solid ${D}`,
              alignItems: `start`,
            },
            children: [
              /*#__PURE__*/ u(`h3`, {
                style: { margin: 0, ...n, fontSize: `clamp(26px, 2.8vw, 40px)`, letterSpacing: `-0.02em`, color: s },
                children: item.name,
              }),
              /*#__PURE__*/ d(`div`, {
                style: { display: `grid`, gap: 10 },
                children: [
                  /*#__PURE__*/ u(`p`, {
                    style: { margin: 0, ...i, color: s, opacity: 0.9, maxWidth: v },
                    children: item.note,
                  }),
                  item.includes
                    ? /*#__PURE__*/ u(`p`, {
                        style: { margin: 0, ...a, color: `#999995`, maxWidth: v },
                        children: item.includes,
                      })
                    : null,
                ],
              }),
            ],
          },
          idx
        )
      ),
    });
  let onWordKeyDown = (ev, idx) => {
    let nextIdx = null;
    if (ev.key === `ArrowDown` || ev.key === `ArrowRight`) nextIdx = Math.min(Y - 1, idx + 1);
    else if (ev.key === `ArrowUp` || ev.key === `ArrowLeft`) nextIdx = Math.max(0, idx - 1);
    else if (ev.key === `Home`) nextIdx = 0;
    else if (ev.key === `End`) nextIdx = Y - 1;
    if (nextIdx !== null && nextIdx !== idx) {
      ev.preventDefault();
      z.current(nextIdx);
      let btn = F.current?.children?.[nextIdx];
      btn?.focus?.({ preventScroll: !0 });
    }
  };
  return /*#__PURE__*/ d(`div`, {
    ref: N,
    className: `masshaw-drum-root`,
    "data-active-index": H,
    style: {
      ...j,
      position: `relative`,
      width: `100%`,
      height: `100%`,
      display: `grid`,
      gridTemplateColumns: W ? `1fr` : `minmax(0, 1.32fr) minmax(0, 1fr)`,
      gridTemplateRows: W ? `${ae}px auto${T ? ` auto` : ``}` : `minmax(0, 1fr)${T ? ` auto` : ``}`,
      alignContent: W ? `safe center` : void 0,
      columnGap: p,
      rowGap: 0,
      alignItems: `center`,
    },
    children: [
      /*#__PURE__*/ u(`div`, {
        ref: P,
        style: { position: `relative`, height: W ? ae : `100%`, minHeight: W ? 0 : 160 },
        children: /*#__PURE__*/ u(`div`, {
          ref: F,
          role: `group`,
          "aria-label": `Event expertise services`,
          style: { position: `absolute`, inset: 0 },
          children: t.map((e, t) =>
            /*#__PURE__*/ u(
              `button`,
              {
                type: `button`,
                className: `masshaw-drum-item`,
                "aria-pressed": t === H,
                "aria-current": t === H ? `true` : void 0,
                tabIndex: 0,
                onClick: () => z.current(t),
                onKeyDown: (ev) => onWordKeyDown(ev, t),
                onPointerEnter: () => {
                  ((V.current = t), B.current());
                },
                onPointerLeave: () => {
                  (V.current === t && (V.current = -1), B.current());
                },
                style: {
                  position: `absolute`,
                  left: 0,
                  width: `max-content`,
                  top: `50%`,
                  padding: 0,
                  margin: 0,
                  border: 0,
                  background: `transparent`,
                  textAlign: `left`,
                  transformOrigin: `0% 50%`,
                  translate: `0 -50%`,
                  backfaceVisibility: `hidden`,
                  WebkitBackfaceVisibility: `hidden`,
                  whiteSpace: `nowrap`,
                  userSelect: `none`,
                  willChange: `transform, opacity`,
                  ...n,
                  fontSize: X * K,
                  color: s,
                },
                children: /*#__PURE__*/ d(`span`, {
                  "data-word": ``,
                  style: { display: `inline-block` },
                  children: [/*#__PURE__*/ u(`span`, { "data-name": ``, children: e.name })],
                }),
              },
              t
            )
          ),
        }),
      }),
      /*#__PURE__*/ d(`div`, {
        style: {
          display: `grid`,
          gap: _,
          alignContent: `center`,
          minWidth: 0,
          paddingTop: W ? g : 0,
        },
        children: [
          c
            ? /*#__PURE__*/ u(`div`, {
                "aria-hidden": !0,
                style: {
                  ...r,
                  color: `#B2D96B`,
                  opacity: 0.9,
                  lineHeight: `1em`,
                  height: `1em`,
                  overflow: `hidden`,
                },
                children: /*#__PURE__*/ u(`div`, {
                  ref: I,
                  style: { willChange: `transform` },
                  children: t.map((e, t) =>
                    /*#__PURE__*/ u(`div`, { style: { height: `1em` }, children: Q(t) }, t)
                  ),
                }),
              })
            : null,
          /*#__PURE__*/ u(`div`, {
            ref: L,
            "aria-live": `polite`,
            style: { display: `grid` },
            children: t.map((e, t) =>
              /*#__PURE__*/ d(
                `div`,
                {
                  "aria-hidden": t !== H,
                  style: {
                    gridArea: `1 / 1`,
                    display: `grid`,
                    gap: _,
                    alignContent: `start`,
                    visibility: t === H ? `visible` : `hidden`,
                  },
                  children: [
                    /*#__PURE__*/ u(`p`, {
                      style: { margin: 0, ...i, color: s, maxWidth: v, textWrap: `balance` },
                      children: e.note,
                    }),
                    e.includes
                      ? /*#__PURE__*/ u(`p`, {
                          style: {
                            margin: 0,
                            ...a,
                            color: s,
                            opacity: 0.5,
                            maxWidth: v,
                            whiteSpace: `pre-line`,
                            textWrap: `balance`,
                          },
                          children: e.includes,
                        })
                      : null,
                  ],
                },
                t
              )
            ),
          }),
        ],
      }),
      T
        ? /*#__PURE__*/ u(`nav`, {
            ref: R,
            "aria-label": `Expertise progress`,
            style: {
              gridColumn: `1 / -1`,
              display: `flex`,
              gap: k,
              alignSelf: `end`,
              paddingTop: A,
            },
            children: t.map((e, t) =>
              /*#__PURE__*/ u(
                `button`,
                {
                  type: `button`,
                  className: `masshaw-drum-seg`,
                  "aria-label": `View ${Q(t)} ${e.name}`,
                  "aria-current": t === H ? `step` : void 0,
                  onClick: () => z.current(t),
                  style: {
                    position: `relative`,
                    flex: 1,
                    height: Math.max(20, O + 18),
                    padding: 0,
                    border: 0,
                    background: `transparent`,
                    cursor: `pointer`,
                    display: `flex`,
                    alignItems: `center`,
                  },
                  children: /*#__PURE__*/ u(`i`, {
                    style: {
                      position: `relative`,
                      display: `block`,
                      width: `100%`,
                      height: O,
                      background: D,
                      overflow: `hidden`,
                    },
                    children: /*#__PURE__*/ u(`i`, {
                      "data-fill": ``,
                      style: {
                        position: `absolute`,
                        inset: 0,
                        background: E,
                        transformOrigin: `0% 50%`,
                        transform: t === 0 ? `scaleX(1)` : `scaleX(0)`,
                      },
                    }),
                  }),
                },
                t
              )
            ),
          })
        : null,
    ],
  });
}
var Hn, Un, Wn;
function Gn() {
  return (Gn = e(() => {
    (r(),
      s(),
      E(),
      a(),
      (Hn = 1600),
      (Un = (e, t = 0, n = 1) => Math.min(n, Math.max(t, e))),
      (Wn = (e, t, n) => {
        let r = Un((n - e) / (t - e || 1));
        return r * r * (3 - 2 * r);
      }),
      (Vn.displayName = `Expertise Drum`),
      y(Vn, {
        items: {
          type: j.Array,
          title: `Capabilities`,
          control: {
            type: j.Object,
            controls: {
              name: { type: j.String, title: `Name`, defaultValue: `Brand Identity` },
              note: {
                type: j.String,
                title: `Note`,
                displayTextArea: !0,
                defaultValue: `The mark, the type, the colours and the rules, drawn by hand first and then built to last.`,
              },
              includes: {
                type: j.String,
                title: `Includes`,
                displayTextArea: !0,
                defaultValue: `Logo and mark, type and colour, guidelines, stationery`,
              },
            },
          },
          defaultValue: [
            {
              name: `Strategy & Positioning`,
              note: `Who the brand is for, what it stands for and what to call it, agreed on one page before anything is drawn.`,
              includes: `Research, positioning, naming, tone of voice`,
            },
            {
              name: `Brand Identity`,
              note: `The mark, the type, the colours and the rules, drawn by hand first and then built to last.`,
              includes: `Logo and mark, type and colour, guidelines, stationery`,
            },
            {
              name: `Art Direction & Campaigns`,
              note: `Photography, film and launches that look like the brand on the first day it goes out.`,
              includes: `Shoots, launch films, campaigns, social kits`,
            },
            {
              name: `Digital Experiences`,
              note: `Websites and shops we design and build ourselves, with a CMS your team can run.`,
              includes: `Websites, e-commerce, CMS and training, motion`,
            },
            {
              name: `Packaging & Print`,
              note: `Boxes, labels and printed matter, proofed on press until the colour is right.`,
              includes: `Structure, labels, print production, signage`,
            },
          ],
        },
        wordFont: {
          type: j.Font,
          title: `Words`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: { fontSize: 96, lineHeight: `1em` },
        },
        numberFont: {
          type: j.Font,
          title: `Number`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: { fontSize: 120, lineHeight: `1em` },
        },
        noteFont: {
          type: j.Font,
          title: `Note`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: { fontSize: 19, lineHeight: `1.5em` },
        },
        smallFont: {
          type: j.Font,
          title: `Small`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: { fontSize: 14, lineHeight: `1.4em` },
        },
        color: { type: j.Color, title: `Text`, defaultValue: `#FCFCFC` },
        showNumber: {
          type: j.Boolean,
          title: `Big Number`,
          defaultValue: !0,
          description: `The front capability's number above its note.`,
        },
        wordNumbers: {
          type: j.Boolean,
          title: `Word Numbers`,
          defaultValue: !0,
          description: `The small number in front of each word.`,
        },
        columnsGap: {
          type: j.Number,
          title: `Columns Gap`,
          defaultValue: 40,
          min: 0,
          max: 400,
          step: 1,
          unit: `px`,
          displayStepper: !0,
          description: `Between the drum and the note, side by side.`,
        },
        rowsGap: {
          type: j.Number,
          title: `Rows Gap`,
          defaultValue: 14,
          min: 0,
          max: 200,
          step: 1,
          unit: `px`,
          displayStepper: !0,
          description: `Between the drum and the note when stacked.`,
        },
        noteGap: {
          type: j.Number,
          title: `Note Gap`,
          defaultValue: 16,
          min: 0,
          max: 120,
          step: 1,
          unit: `px`,
          displayStepper: !0,
          description: `Between the number, the note and what it includes.`,
        },
        noteWidth: {
          type: j.Number,
          title: `Note Width`,
          defaultValue: 440,
          min: 160,
          max: 1200,
          step: 10,
          unit: `px`,
          description: `The note's widest line.`,
        },
        stackBelow: {
          type: j.Number,
          title: `Stack Below`,
          defaultValue: 900,
          min: 0,
          max: 2e3,
          step: 10,
          unit: `px`,
          description: `Narrower than this, the note goes under the drum.`,
        },
        wordSpacing: {
          type: j.Number,
          title: `Word Spacing`,
          defaultValue: 2.6,
          min: 1.2,
          max: 6,
          step: 0.1,
          description: `How far apart the words sit on the drum, in word heights.`,
        },
        turn: {
          type: j.Number,
          title: `Turn per Word`,
          defaultValue: 30,
          min: 10,
          max: 60,
          step: 1,
          unit: `°`,
        },
        rest: {
          type: j.Number,
          title: `Rest on Each`,
          defaultValue: 36,
          min: 0,
          max: 80,
          step: 1,
          unit: `%`,
          description: `Share of the scroll where the drum rests on a capability before rolling on.`,
        },
        rolledOpacity: {
          type: j.Number,
          title: `Rolled Opacity`,
          defaultValue: 0.22,
          min: 0.02,
          max: 0.9,
          step: 0.01,
          description: `Opacity of the words next to the front one; further words fade more.`,
        },
        smoothing: {
          type: j.Number,
          title: `Smoothing`,
          defaultValue: 0.09,
          min: 0,
          max: 0.5,
          step: 0.01,
          unit: `s`,
          description: `How softly the drum follows the scroll.`,
        },
        lines: {
          type: j.Boolean,
          title: `Lines`,
          defaultValue: !0,
          description: `A line per capability that loads as the drum turns.`,
        },
        lineFill: {
          type: j.Color,
          title: `Line Loaded`,
          defaultValue: `#FCFCFC`,
          hidden: (e) => !e.lines,
        },
        track: {
          type: j.Color,
          title: `Line Track`,
          defaultValue: `rgba(252, 252, 252, 0.12)`,
          hidden: (e) => !e.lines,
        },
        lineThickness: {
          type: j.Number,
          title: `Line Thickness`,
          defaultValue: 2,
          min: 1,
          max: 12,
          step: 1,
          unit: `px`,
          displayStepper: !0,
          hidden: (e) => !e.lines,
        },
        linesGap: {
          type: j.Number,
          title: `Lines Gap`,
          defaultValue: 6,
          min: 0,
          max: 80,
          step: 1,
          unit: `px`,
          displayStepper: !0,
          hidden: (e) => !e.lines,
        },
        linesSpace: {
          type: j.Number,
          title: `Space Above Lines`,
          defaultValue: 24,
          min: 0,
          max: 200,
          step: 1,
          unit: `px`,
          displayStepper: !0,
          hidden: (e) => !e.lines,
        },
      }));
  }))();
}
function Kn(e) {
  let {
      entries: n = [],
      growthPeriod,
      startAt: r = `First`,
      yearSpacing: i = 140,
      quarterTicks: a = !0,
      gap: s = 44,
      stackBelow: c = 760,
      textWidth: l = 300,
      buttons: p = !0,
      earlier: g = `Earlier`,
      later: _ = `Later`,
      toWord: v = `to`,
      nowWord: y = `now`,
      yearFont: b,
      titleFont: x,
      titleCaps: S = !0,
      metaFont: C,
      textFont: w,
      smallFont: T,
      color: E = `#F5F5F3`,
      line: D = `rgba(245, 245, 243, 0.28)`,
      spanColor: O = `#E4E7E2`,
      needle: k = `#A8EA18`,
      style: A,
    } = e,
    j = ee(),
    M = n.length,
    // Must match the year already written in about.html on first render; syncYear then moves it on.
    [N, setCurrentYear] = f(2026),
    P = Jn(r).startsWith(`l`) ? Math.max(0, M - 1) : 0,
    [F, I] = f(P),
    [L, R] = f(!1),
    z = m(null),
    B = m(null),
    V = m(null),
    growthLine = m(null),
    [growthVisible, setGrowthVisible] = f(false),
    H = Math.max(40, i),
    entryYear = (e) => (e.isPresent ? N : Number(e.year) || 0),
    U = n.map(entryYear),
    W = (e) => (e.isPresent || e.ongoing ? N : Number(e.to) > Number(e.year) ? Number(e.to) : Number(e.year)),
    G = M ? Math.min(...U) : N,
    K = M ? Math.max(N, ...n.map(W)) : N,
    // Fit the decade inside either half of the dial without changing the
    // spacing of the milestones before and after it.
    growthYears = growthPeriod ? growthPeriod.to - growthPeriod.from : 0,
    growthShare = (year) => growthPeriod
      ? Math.min(1, Math.max(0, (year - growthPeriod.from) / growthYears))
      : 0,
    axisDistance = (from, to, measuredGrowthWidth) => {
      const share = growthShare(to) - growthShare(from);
      const base = (to - from - share * growthYears) * H;
      if (!share) return base;
      return measuredGrowthWidth === undefined
        ? `calc(${base}px + ${share} * var(--journey-growth-width))`
        : base + share * measuredGrowthWidth;
    },
    yearAtOffset = (offset, measuredGrowthWidth) => {
      if (!growthPeriod || !measuredGrowthWidth) return G + offset / H;
      const start = (growthPeriod.from - G) * H;
      const end = start + measuredGrowthWidth;
      if (offset <= start) return G + offset / H;
      if (offset >= end) return growthPeriod.to + (offset - end) / H;
      return growthPeriod.from + ((offset - start) / measuredGrowthWidth) * growthYears;
    },
    q = m({
      pos: U[P] ?? N,
      vel: 0,
      target: U[P] ?? N,
      raf: 0,
      active: P,
      targetIndex: P,
      moved: !1,
      drag: null,
      y0: G,
      years: U,
    });
  ((q.current.y0 = G), (q.current.years = U));
  let J = (e) => {
      let t = q.current.years,
        n = 0,
        r = 1 / 0;
      return (
        t.forEach((t, i) => {
          let a = Math.abs(t - e);
          a < r && ((r = a), (n = i));
        }),
        n
      );
    },
    te = (year) => {
      const offset = axisDistance(year, G);
      return `translate3d(${typeof offset === "number" ? `${offset}px` : offset},0,0)`;
    },
    Y = () => {
      let e = q.current;
      V.current && (V.current.style.transform = te(e.pos));
      let t = J(e.pos);
      t !== e.active && ((e.active = t), I(t));
    },
    X = () => {
      let e = q.current;
      if (e.raf || j) return;
      let t = 0,
        n = (r) => {
          let i = t ? Math.min(0.033, (r - t) / 1e3) : 1 / 60;
          if (((t = r), !e.drag)) {
            let t = 2 * Math.sqrt(120) * 0.95;
            if (
              ((e.vel += (120 * (e.target - e.pos) - t * e.vel) * i),
              (e.pos += e.vel * i),
              Math.abs(e.target - e.pos) < 5e-4 && Math.abs(e.vel) < 0.001)
            ) {
              ((e.pos = e.target), (e.vel = 0), Y(), (e.raf = 0));
              return;
            }
          }
          (Y(), (e.raf = requestAnimationFrame(n)));
        };
      e.raf = requestAnimationFrame(n);
    },
    Z = (e) => {
      let t = q.current;
      if (!t.years.length) return;
      let n = Math.max(0, Math.min(t.years.length - 1, e));
      ((t.targetIndex = n),
        (t.target = t.years[n]),
        h.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches
          ? ((t.pos = t.target), (t.vel = 0), Y())
          : X());
    },
    ne = m(null);
  ne.current = { go: Z, run: X, nearest: J, axisDistance, yearAtOffset };
  let re = JSON.stringify([U, P]);
  o(() => {
    if (j || typeof document === "undefined") return;
    const syncYear = () => {
      const yNow = /* @__PURE__ */ new Date().getFullYear();
      setCurrentYear((prev) => (prev === yNow ? prev : yNow));
    };
    syncYear();
    const onVis = () => {
      if (document.visibilityState === "visible") syncYear();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [j]);
  o(() => {
    if (j || !growthLine.current || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      setGrowthVisible(entry.intersectionRatio >= 0.9);
    }, { threshold: 0.9 });
    observer.observe(growthLine.current);
    return () => observer.disconnect();
  }, [j, growthPeriod]);
  if (
    (t(() => {
      let e = q.current;
      ((e.pos = e.target = U[P] ?? N),
        (e.vel = 0),
        (e.active = P),
        (e.targetIndex = P),
        I(P),
        V.current && (V.current.style.transform = te(e.pos)));
    }, [re]),
    t(() => {
      V.current && (V.current.style.transform = te(q.current.pos));
    }, [H, G, growthPeriod]),
    o(() => {
      let e = z.current;
      if (!e || typeof ResizeObserver > `u`) return;
      let t = new ResizeObserver(() => R(e.clientWidth < c));
      return (t.observe(e), R(e.clientWidth < c), () => t.disconnect());
    }, [c]),
    o(() => {
      let e = B.current;
      if (!e || j) return;
      let t = q.current,
        n = (n) => {
          if (n.button !== 0) return;
          const width = growthLine.current?.getBoundingClientRect().width;
          t.drag = {
            x: n.clientX,
            offset: ne.current.axisDistance(t.y0, t.pos, width),
            width,
            t: performance.now(),
            v: 0,
          };
          t.moved = false;
          e.style.cursor = "grabbing";
          ne.current.run();
        },
        r = (e) => {
          let n = t.drag;
          if (!n) return;
          let r = e.clientX - n.x;
          Math.abs(r) > 4 && (t.moved = !0);
          let i = performance.now();
          const pos = ne.current.yearAtOffset(n.offset - r, n.width);
          ((n.v = (pos - t.pos) / Math.max(0.001, (i - n.t) / 1e3)),
            (n.t = i),
            (t.pos = pos));
        },
        i = () => {
          let n = t.drag;
          if (!n) return;
          let r = performance.now() - n.t < 90 ? t.pos + n.v * 0.25 : t.pos,
            ni = ne.current.nearest(r);
          ((t.drag = null),
            (e.style.cursor = `grab`),
            (t.targetIndex = ni),
            (t.target = t.years[ni] ?? t.pos),
            (t.vel = 0),
            ne.current.run(),
            h.setTimeout(() => (t.moved = !1), 0));
        },
        a = 0,
        o = 0,
        s = (e) => {
          Math.abs(e.deltaX) <= Math.abs(e.deltaY) ||
            (e.preventDefault(),
            (a += e.deltaX),
            h.clearTimeout(o),
            Math.abs(a) > 40 && (ne.current.go(t.targetIndex + Math.sign(a)), (a = -Math.sign(a) * 400)),
            (o = h.setTimeout(() => (a = 0), 180)));
        };
      return (
        e.addEventListener(`pointerdown`, n),
        h.addEventListener(`pointermove`, r),
        h.addEventListener(`pointerup`, i),
        h.addEventListener(`pointercancel`, i),
        e.addEventListener(`wheel`, s, { passive: !1 }),
        () => {
          (e.removeEventListener(`pointerdown`, n),
            h.removeEventListener(`pointermove`, r),
            h.removeEventListener(`pointerup`, i),
            h.removeEventListener(`pointercancel`, i),
            e.removeEventListener(`wheel`, s),
            cancelAnimationFrame(t.raf),
            (t.raf = 0));
        }
      );
    }, [j]),
    !M)
  )
    return /*#__PURE__*/ u(`div`, {
      style: {
        ...A,
        display: `grid`,
        placeItems: `center`,
        minHeight: 200,
        border: `1px solid ${D}`,
        color: E,
        opacity: 0.7,
        font: `14px/1.4 sans-serif`,
      },
      children: `Add entries in the Entries list.`,
    });
  let ie = n[Math.min(F, M - 1)],
    presentLabel = y ? `${y.charAt(0).toUpperCase()}${y.slice(1)}` : `Present`,
    ae = (e) => {
      let ey = entryYear(e);
      return e.isPresent
        ? `${ey}`
        : e.ongoing
          ? `${ey} ${v} ${y}`
          : Number(e.to) > ey
            ? `${ey} ${v} ${e.to}`
            : `${ey}`;
    },
    Q = ie?.isPresent ? presentLabel : String(ie ? entryYear(ie) : ``),
    isPresentActive = Boolean(ie?.isPresent),
    oe = { fontSize: 12, lineHeight: `1.25em`, ...T, color: E },
    se = [],
    activeYear = ie ? entryYear(ie) : NaN;
  for (let e = G; e <= K; e++) {
    let t = axisDistance(G, e),
      isCur = e === activeYear,
      growthTick = growthPeriod && e > growthPeriod.from && e < growthPeriod.to;
    if (
      (se.push(
        /*#__PURE__*/ u(
          `span`,
          {
            style: {
              position: `absolute`,
              left: t,
              top: Xn,
              width: 1,
              height: isCur ? 22 : growthTick ? 11 : 18,
              transform: `translateX(-50%)`,
              background: isCur ? k : growthTick ? "rgba(178, 217, 107, .24)" : D,
              opacity: 1,
              transition: `background .3s ease, height .3s ease`,
            },
          },
          `t` + e
        )
      ),
      se.push(
        /*#__PURE__*/ u(
          `span`,
          {
            className: growthTick ? "masshaw-growth-year" : undefined,
            style: {
              ...oe,
              position: `absolute`,
              left: t,
              top: 124,
              transform: `translateX(-50%)`,
              whiteSpace: `nowrap`,
              color: E,
              opacity: isCur ? 1 : 0.48,
              fontWeight: isCur ? 600 : 500,
              fontVariantNumeric: `tabular-nums`,
              transition: `opacity .3s ease`,
            },
            children: e,
          },
          `l` + e
        )
      ),
      a && e < K && !(growthPeriod && e >= growthPeriod.from && e < growthPeriod.to))
    )
      for (let n = 1; n < 4; n++)
        se.push(
          /*#__PURE__*/ u(
            `span`,
            {
              style: {
                position: `absolute`,
                left: axisDistance(G, e + n / 4),
                top: Xn,
                width: 1,
                height: 7,
                background: D,
                opacity: 0.6,
              },
            },
            `q${e}-${n}`
          )
        );
  }
  let ce = j ? `none` : `transform .8s ${qn}`;
  return /*#__PURE__*/ d(`div`, {
    ref: z,
    className: `masshaw-journey-dial`,
    style: {
      ...A,
      position: `relative`,
      width: `100%`,
      color: E,
      display: `flex`,
      flexDirection: `column`,
      gap: s,
    },
    children: [
      /*#__PURE__*/ d(`div`, {
        className: `masshaw-journey-summary`,
        style: {
          display: `grid`,
          gridTemplateColumns: L ? `minmax(0, 1fr)` : `minmax(max-content, 30%) minmax(0, 480px)`,
          gap: L ? 14 : `clamp(24px, 3vw, 48px)`,
          alignItems: `end`,
          justifyContent: `start`,
          textAlign: `left`,
          width: `100%`,
        },
        children: [
          /*#__PURE__*/ u(`div`, {
            className: `masshaw-journey-year`,
            "data-present": isPresentActive ? `true` : void 0,
            "aria-hidden": `true`,
            style: {
              display: `flex`,
              height: `1em`,
              overflow: `hidden`,
              fontSize: isPresentActive ? (L ? `clamp(48px, 15vw, 72px)` : `clamp(72px, 9.2vw, 138px)`) : 160,
              ...b,
              ...(isPresentActive ? { fontSize: L ? `clamp(48px, 15vw, 72px)` : `clamp(72px, 9.2vw, 138px)` } : null),
              lineHeight: 1,
              fontVariantNumeric: `tabular-nums`,
              color: E,
            },
            children: isPresentActive
              ? /*#__PURE__*/ u(`span`, { style: { height: `1em`, whiteSpace: `nowrap` }, children: Q }, `present`)
              : Q.split(``).map((e, t) =>
                  /\d/.test(e)
                    ? /*#__PURE__*/ u(
                        `span`,
                        {
                          style: {
                            display: `flex`,
                            flexDirection: `column`,
                            transform: `translateY(${-Number(e)}em)`,
                            transition: ce,
                          },
                          children: Array.from({ length: 10 }, (e, t) =>
                            /*#__PURE__*/ u(
                              `span`,
                              { style: { height: `1em`, textAlign: `center` }, children: t },
                              t
                            )
                          ),
                        },
                        t + `-` + Q.length
                      )
                    : /*#__PURE__*/ u(`span`, { children: e }, t)
                ),
          }),
          /*#__PURE__*/ u(`div`, {
            "aria-live": `polite`,
            style: { display: `grid`, paddingBottom: L ? 0 : 10, minWidth: 0 },
            children: n.map((e, t) => {
              let n = t === F;
              return /*#__PURE__*/ d(
                `div`,
                {
                  "aria-hidden": !n,
                  style: {
                    gridArea: `1 / 1`,
                    display: `grid`,
                    gap: 6,
                    alignContent: L ? `start` : `end`,
                    maxWidth: 560,
                    opacity: +!!n,
                    transform: n ? `none` : `translateY(8px)`,
                    transition: j ? `none` : `opacity .45s ease, transform .6s ${qn}`,
                    pointerEvents: n ? `auto` : `none`,
                  },
                  children: [
                    /*#__PURE__*/ u(`h3`, {
                      style: {
                        margin: 0,
                        fontSize: 24,
                        lineHeight: `1.05em`,
                        ...x,
                        color: E,
                        textTransform: S ? `uppercase` : void 0,
                        textWrap: `balance`,
                      },
                      children: e.title,
                    }),
                    /*#__PURE__*/ u(`p`, {
                      style: {
                        margin: 0,
                        fontSize: 14,
                        ...C,
                        color: E,
                        opacity: 0.6,
                        textWrap: `balance`,
                      },
                      children: [ae(e), e.place].filter(Boolean).join(`, `),
                    }),
                    e.text
                      ? /*#__PURE__*/ u(`p`, {
                          style: {
                            margin: 0,
                            fontSize: 16,
                            lineHeight: `1.5em`,
                            ...w,
                            color: E,
                            opacity: 0.85,
                            maxWidth: l,
                            textWrap: `balance`,
                          },
                          children: e.text,
                        })
                      : null,
                  ],
                },
                t
              );
            }),
          }),
        ],
      }),
      /*#__PURE__*/ d(`div`, {
        ref: B,
        tabIndex: 0,
        role: `group`,
        "aria-label": `Timeline: use the left and right arrow keys`,
        onKeyDown: (e) => {
          e.key === `ArrowRight`
            ? (e.preventDefault(), Z(q.current.targetIndex + 1))
            : e.key === `ArrowLeft`
              ? (e.preventDefault(), Z(q.current.targetIndex - 1))
              : e.key === `Home`
                ? (e.preventDefault(), Z(0))
                : e.key === `End` && (e.preventDefault(), Z(M - 1));
        },
        style: {
          position: `relative`,
          height: Yn,
          containerType: growthPeriod ? "inline-size" : undefined,
          overflow: `hidden`,
          cursor: `grab`,
          touchAction: `pan-y`,
          userSelect: `none`,
          WebkitUserSelect: `none`,
          WebkitTapHighlightColor: `transparent`,
          outline: `none`,
          maskImage: `linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)`,
          WebkitMaskImage: `linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)`,
        },
        children: [
          /*#__PURE__*/ d(`div`, {
            ref: V,
            style: {
              position: `absolute`,
              left: `50%`,
              top: 0,
              height: `100%`,
              width: axisDistance(G, K),
              "--journey-growth-width": growthPeriod ? `min(${growthYears * H}px, 38cqw)` : undefined,
              transform: te(q.current.pos),
              willChange: `transform`,
            },
            children: [
              /*#__PURE__*/ u(`span`, {
                style: {
                  position: `absolute`,
                  left: 0,
                  right: 0,
                  top: Xn,
                  height: 1,
                  background: D,
                },
              }),
              se,
              growthPeriod && /*#__PURE__*/ d("span", {
                ref: growthLine,
                className: "masshaw-growth-period",
                role: "img",
                "aria-label": `${growthPeriod.from}–${growthPeriod.to}: ${growthPeriod.label}`,
                style: { left: axisDistance(G, growthPeriod.from), top: Xn },
                children: [
                  /*#__PURE__*/ u("span", {
                    className: "masshaw-growth-label",
                    children: growthPeriod.label,
                  }),
                  /*#__PURE__*/ u("span", {
                    className: "masshaw-growth-light",
                    "data-visible": growthVisible || undefined,
                  }, activeYear),
                ],
              }),
              n.map((e, t) => {
                let ey = entryYear(e),
                  n = axisDistance(G, ey),
                  r = W(e),
                  i = t === F,
                  markerLabel = e.isPresent ? presentLabel : e.title;
                return /*#__PURE__*/ d(
                  `span`,
                  {
                    children: [
                      r > ey
                        ? /*#__PURE__*/ u(`span`, {
                            style: {
                              position: `absolute`,
                              left: n,
                              top: 94,
                              height: 4,
                              width: axisDistance(ey, r),
                              background: O,
                              opacity: i ? 0.9 : 0.18,
                              transition: `opacity .5s ease`,
                            },
                          })
                        : null,
                      /*#__PURE__*/ u(`span`, {
                        style: {
                          position: `absolute`,
                          left: n,
                          bottom: 54,
                          width: 1,
                          transform: `translateX(-50%)`,
                          height: t % 2 ? 58 : 32,
                          background: i ? k : D,
                          transition: `background .3s ease`,
                        },
                      }),
                      /*#__PURE__*/ u(`button`, {
                        type: `button`,
                        "aria-label": e.isPresent ? `${presentLabel} (${ey}): ${e.title}` : void 0,
                        onClick: () => {
                          q.current.moved || Z(t);
                        },
                        style: {
                          ...oe,
                          position: `absolute`,
                          left: typeof n === "number" ? n + 10 : `calc(${n} + 10px)`,
                          bottom: 54 + (t % 2 ? 34 : 8),
                          padding: 0,
                          margin: 0,
                          border: 0,
                          background: `none`,
                          cursor: `pointer`,
                          whiteSpace: `nowrap`,
                          textAlign: `left`,
                          opacity: i ? 1 : 0.5,
                          transition: `opacity .4s ease`,
                        },
                        children: markerLabel,
                      }),
                    ],
                  },
                  `m` + t
                );
              }),
            ],
          }),
          /*#__PURE__*/ u(`span`, {
            "aria-hidden": `true`,
            style: {
              position: `absolute`,
              left: `50%`,
              transform: `translateX(-50%)`,
              top: 18,
              bottom: 32,
              width: 1,
              background: k,
              pointerEvents: `none`,
            },
            children: /*#__PURE__*/ u(`span`, {
              style: {
                position: `absolute`,
                left: `50%`,
                transform: `translateX(-50%)`,
                top: 75,
                width: 7,
                height: 7,
                borderRadius: `50%`,
                background: k,
              },
            }),
          }),
        ],
      }),
      p
        ? /*#__PURE__*/ d(`div`, {
            style: { display: `flex`, justifyContent: `space-between`, width: `100%`, gap: 10, marginTop: -s + 24 },
            children: [
              [
                [g, -1],
                [_, 1],
              ].map(([e, t]) =>
                /*#__PURE__*/ u(
                  `button`,
                  {
                    type: `button`,
                    className: `tld-btn`,
                    onClick: () => Z(q.current.targetIndex + Number(t)),
                    disabled: Number(t) < 0 ? F <= 0 : F >= M - 1,
                    style: {
                      ...oe,
                      padding: `9px 14px`,
                      margin: 0,
                      border: `1px solid ${D}`,
                      borderRadius: 8,
                      background: `none`,
                      cursor: `pointer`,
                    },
                    children: e,
                  },
                  String(t)
                )
              ),
              /*#__PURE__*/ u(`style`, {
                children: `.tld-btn{transition:opacity .3s,border-color .3s}.tld-btn:disabled{opacity:.35;cursor:default}@media (hover:hover){.tld-btn:not(:disabled):hover{border-color:currentColor}}`,
              }),
            ],
          })
        : null,
    ],
  });
}
var qn, Jn, Yn, Xn;
function Zn() {
  return (Zn = e(() => {
    (r(),
      s(),
      E(),
      a(),
      (qn = `cubic-bezier(0.22, 1, 0.36, 1)`),
      (Jn = (e) => String(e ?? ``).toLowerCase()),
      (Yn = 150),
      (Xn = 96),
      (Kn.displayName = `Timeline Dial`),
      y(Kn, {
        entries: {
          type: j.Array,
          title: `Entries`,
          control: {
            type: j.Object,
            controls: {
              year: {
                type: j.Number,
                title: `Year`,
                defaultValue: 2014,
                min: 1e3,
                max: 3e3,
                step: 1,
                displayStepper: !0,
              },
              to: {
                type: j.Number,
                title: `To`,
                defaultValue: 0,
                min: 0,
                max: 3e3,
                step: 1,
                displayStepper: !0,
                description: `0 for a single year.`,
              },
              ongoing: { type: j.Boolean, title: `Still Going`, defaultValue: !1 },
              title: { type: j.String, title: `Title`, defaultValue: `Title` },
              place: { type: j.String, title: `Place`, defaultValue: `` },
              text: { type: j.String, title: `Text`, defaultValue: ``, displayTextArea: !0 },
            },
          },
          defaultValue: [
            {
              year: 2014,
              to: 0,
              ongoing: !1,
              title: `Studio opens`,
              place: `Antwerp`,
              text: `Two designers, one room and one client.`,
            },
            {
              year: 2018,
              to: 0,
              ongoing: !1,
              title: `Packaging joins`,
              place: `Antwerp`,
              text: `A print room downstairs and the first perfume box.`,
            },
            {
              year: 2023,
              to: 0,
              ongoing: !0,
              title: `Nine at the bench`,
              place: `Antwerp`,
              text: `Names, identities and websites for fashion and hospitality brands.`,
            },
          ],
        },
        startAt: {
          type: j.Enum,
          title: `Start At`,
          options: [`First`, `Last`],
          defaultValue: `First`,
          displaySegmentedControl: !0,
          description: `First for a history, Last for a career that leads to now.`,
        },
        yearSpacing: {
          type: j.Number,
          title: `Year Spacing`,
          defaultValue: 140,
          min: 40,
          max: 400,
          step: 1,
          unit: `px`,
        },
        quarterTicks: { type: j.Boolean, title: `Quarter Ticks`, defaultValue: !0 },
        gap: {
          type: j.Number,
          title: `Gap`,
          defaultValue: 44,
          min: 0,
          max: 200,
          step: 1,
          unit: `px`,
          description: `Between the reading and the ruler.`,
        },
        stackBelow: {
          type: j.Number,
          title: `Stack Below`,
          defaultValue: 760,
          min: 0,
          max: 2e3,
          step: 10,
          unit: `px`,
          description: `Narrower than this, the year goes above the text.`,
        },
        textWidth: {
          type: j.Number,
          title: `Text Width`,
          defaultValue: 300,
          min: 160,
          max: 900,
          step: 10,
          unit: `px`,
          description: `The widest an entry's text runs before it wraps.`,
        },
        buttons: { type: j.Boolean, title: `Buttons`, defaultValue: !0 },
        earlier: {
          type: j.String,
          title: `Earlier Label`,
          defaultValue: `Earlier`,
          hidden: (e) => e.buttons === !1,
        },
        later: {
          type: j.String,
          title: `Later Label`,
          defaultValue: `Later`,
          hidden: (e) => e.buttons === !1,
        },
        toWord: {
          type: j.String,
          title: `To Word`,
          defaultValue: `to`,
          description: `Between two years: 2014 to 2017.`,
        },
        nowWord: { type: j.String, title: `Now Word`, defaultValue: `now` },
        yearFont: {
          type: j.Font,
          title: `Year`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: { fontSize: 160, lineHeight: `1em` },
        },
        titleFont: {
          type: j.Font,
          title: `Title`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: { fontSize: 24, lineHeight: `1.05em` },
        },
        titleCaps: { type: j.Boolean, title: `Title Caps`, defaultValue: !0 },
        metaFont: {
          type: j.Font,
          title: `Meta`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: { fontSize: 14, lineHeight: `1.4em` },
        },
        textFont: {
          type: j.Font,
          title: `Text`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: { fontSize: 16, lineHeight: `1.5em` },
        },
        smallFont: {
          type: j.Font,
          title: `Small`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: { fontSize: 12, lineHeight: `1.25em` },
          description: `Ruler years, marks and buttons.`,
        },
        color: { type: j.Color, title: `Text Colour`, defaultValue: `#F5F5F3` },
        line: { type: j.Color, title: `Line`, defaultValue: `rgba(245, 245, 243, 0.28)` },
        spanColor: { type: j.Color, title: `Span`, defaultValue: `#E4E7E2` },
        needle: { type: j.Color, title: `Needle`, defaultValue: `#A8EA18` },
      }));
  }))();
}
export {
  qe as _,
  Mn as a,
  Ce as b,
  An as c,
  Vt as d,
  Ht as f,
  st as g,
  ot as h,
  Gn as i,
  mn as l,
  Et as m,
  Zn as n,
  Bn as o,
  Tt as p,
  Vn as r,
  _n as s,
  Kn as t,
  hn as u,
  Je as v,
  Se as y,
};
//# sourceMappingURL=TimelineDial.Bv358O3v.mjs.map
