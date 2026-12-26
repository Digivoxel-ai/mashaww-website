import { t as e } from "./rolldown-runtime.CsN_8e7u.mjs";
import {
  F as t,
  L as n,
  M as r,
  T as i,
  b as a,
  c as o,
  j as s,
  l as c,
  m as l,
  s as u,
  u as d,
  v as f,
  w as p,
  x as m,
  z as h,
} from "./react.CH8lQWY-.mjs";
import {
  At as g,
  C as _,
  E as v,
  L as y,
  O as b,
  R as x,
  St as S,
  T as C,
  W as w,
  h as ee,
  ht as te,
  i as ne,
  o as T,
  p as re,
  pt as E,
  st as ie,
  w as ae,
  xt as oe,
  z as se,
} from "./framer.qSYtVn4T.mjs";
import { S as D, a as O, r as ce, t as le } from "./motion.BX11JWkk.mjs";
import { i as k, n as ue, r as de, t as fe } from "./FpQe8aJpt.79InB7ng.mjs";
import { i as pe, n as A, r as j, t as me } from "./nUN1LaSGc.B0nsfjl5.mjs";
function M(e) {
  let { video: t = ``, style: n } = e,
    r = E() || g.current() === g.canvas,
    i = m(null),
    [o, s] = f(!1),
    [c, l] = f(!1),
    [d, p] = f(!1),
    _ = m(!1);
  return (
    a(() => {
      let e = i.current;
      o &&
        e &&
        _.current &&
        !h.matchMedia(`(prefers-reduced-motion: reduce)`).matches &&
        e.play().catch(() => {});
    }, [o]),
    a(() => {
      let e = i.current;
      if (!e || r || !t) return;
      let n = h.matchMedia(`(prefers-reduced-motion: reduce)`).matches,
        a = (t) => {
          ((_.current = t), n || (t ? e.play().catch(() => {}) : e.pause()));
        },
        o = new IntersectionObserver((e) => e.forEach((e) => e.isIntersecting && s(!0)), {
          rootMargin: `100% 0px`,
        });
      o.observe(e);
      let c = [() => o.disconnect()];
      if (h.matchMedia(`(hover: hover) and (pointer: fine)`).matches) {
        let t = e.closest(`a, article`) || e.parentElement;
        if (t) {
          let e = () => {
              (s(!0), a(!0));
            },
            n = () => a(!1);
          (t.addEventListener(`pointerenter`, e),
            t.addEventListener(`pointerleave`, n),
            c.push(() => {
              (t.removeEventListener(`pointerenter`, e), t.removeEventListener(`pointerleave`, n));
            }));
        }
      } else {
        let t = new IntersectionObserver(
          (e) => e.forEach((e) => a(e.isIntersecting && e.intersectionRatio >= 0.33)),
          { threshold: [0, 0.33] }
        );
        (t.observe(e), c.push(() => t.disconnect()));
      }
      return () => c.forEach((e) => e());
    }, [t, r]),
    !t || r || d
      ? /*#__PURE__*/ u(`div`, { style: { ...n, width: `100%`, height: `100%` } })
      : /*#__PURE__*/ u(`video`, {
          ref: i,
          src: o ? t : void 0,
          muted: !0,
          loop: !0,
          playsInline: !0,
          preload: `none`,
          "aria-hidden": `true`,
          onPlaying: () => l(!0),
          onPause: () => l(!1),
          onError: () => o && p(!0),
          style: {
            ...n,
            display: `block`,
            width: `100%`,
            height: `100%`,
            objectFit: `cover`,
            opacity: +!!c,
            transition: `opacity .45s ease`,
          },
        })
  );
}
function N() {
  return (N = e(() => {
    (n(),
      o(),
      w(),
      i(),
      v(M, { video: { type: T.File, title: `Video`, allowedFileTypes: [`mp4`, `webm`, `mov`] } }));
  }))();
}
function he(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var P, F, I, L, R, ge, _e, ve, ye, be, xe, Se, Ce, we, z;
function Te() {
  return (Te = e(() => {
    (o(),
      w(),
      le(),
      i(),
      N(),
      k(),
      pe(),
      (P = y(M)),
      (F = {
        Bvnta9IWJ: { hover: !0 },
        g5PuTLrJf: { hover: !0 },
        MOxdvYLZr: { hover: !0 },
        OBrqORI6z: { hover: !0 },
        oEC4yzQfx: { hover: !0 },
        oNzZFp1Yk: { hover: !0 },
        P8RGchMCl: { hover: !0 },
      }),
      (I = [
        `OBrqORI6z`,
        `ogRVGeb33`,
        `Bvnta9IWJ`,
        `oNzZFp1Yk`,
        `MOxdvYLZr`,
        `oEC4yzQfx`,
        `P8RGchMCl`,
        `g5PuTLrJf`,
      ]),
      (L = `framer-UDpcx`),
      (R = {
        Bvnta9IWJ: `framer-v-yk2y87`,
        g5PuTLrJf: `framer-v-uvg23k`,
        MOxdvYLZr: `framer-v-108posb`,
        OBrqORI6z: `framer-v-2c7nt4`,
        oEC4yzQfx: `framer-v-chy8p9`,
        ogRVGeb33: `framer-v-wbdzj6`,
        oNzZFp1Yk: `framer-v-1csr4cw`,
        P8RGchMCl: `framer-v-119xd6r`,
      }),
      (ge = { delay: 0, duration: 0.7, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (_e = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (ve = ({ value: e, children: t }) => {
        let n = s(O),
          i = e ?? n.transition,
          a = r(() => ({ ...n, transition: i }), [JSON.stringify(i)]);
        return /*#__PURE__*/ u(O.Provider, { value: a, children: t });
      }),
      (ye = {
        "Portrait 4:5": `oEC4yzQfx`,
        "Reel 9:16": `g5PuTLrJf`,
        "Square 1:1": `MOxdvYLZr`,
        "Traditional 3:4": `P8RGchMCl`,
        "Ultrawide 21:9": `Bvnta9IWJ`,
        "Widescreen 16:9": `oNzZFp1Yk`,
        Default: `OBrqORI6z`,
        Stacked: `ogRVGeb33`,
      }),
      (be = D.create(t)),
      (xe = ({
        height: e,
        id: t,
        image: n,
        link: r,
        subline: i,
        title: a,
        video: o,
        width: s,
        ...c
      }) => ({
        ...c,
        eOqXFpNfO: r ?? c.eOqXFpNfO,
        mnUflp1id: a ?? c.mnUflp1id ?? `Studio Sunday`,
        TQ6XR1Ive: o ?? c.TQ6XR1Ive,
        ubCR4_glA: i ?? c.ubCR4_glA ?? `Identity, packaging, website`,
        variant: ye[c.variant] ?? c.variant ?? `OBrqORI6z`,
        XhS_zXhNt: n ??
          c.XhS_zXhNt ?? {
            pixelHeight: 1200,
            pixelWidth: 1600,
            src: `../../assets/images/uON86JJkjx6vTsWw3ks12SnZDPc.jpg?width=1600&height=1200`,
            srcSet: `../../assets/images/uON86JJkjx6vTsWw3ks12SnZDPc.jpg 512w,../../assets/images/uON86JJkjx6vTsWw3ks12SnZDPc.jpg?scale-down-to=1024&width=1600&height=1200 1024w,../../assets/images/uON86JJkjx6vTsWw3ks12SnZDPc.jpg?width=1600&height=1200 1600w`,
          },
      })),
      (Se = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Ce = /*#__PURE__*/ l(function (e, n) {
        let r = m(null),
          i = n ?? r,
          a = p(),
          { activeLocale: o, setLocale: s } = te(),
          c = ie(),
          {
            style: l,
            className: f,
            layoutId: h,
            variant: g,
            XhS_zXhNt: v,
            mnUflp1id: y,
            ubCR4_glA: x,
            eOqXFpNfO: S,
            TQ6XR1Ive: C,
            ...w
          } = xe(e),
          {
            baseVariant: T,
            classNames: E,
            clearLoadingGesture: O,
            gestureHandlers: le,
            gestureVariant: k,
            isLoading: ue,
            setGestureState: de,
            setVariant: pe,
            variants: A,
          } = oe({
            cycleOrder: I,
            defaultVariant: `OBrqORI6z`,
            enabledGestures: F,
            ref: i,
            variant: g,
            variantClassNames: R,
          }),
          j = Se(e, A),
          N = b(L, fe, me),
          P = () =>
            !![
              `OBrqORI6z-hover`,
              `Bvnta9IWJ-hover`,
              `oNzZFp1Yk-hover`,
              `MOxdvYLZr-hover`,
              `oEC4yzQfx-hover`,
              `P8RGchMCl-hover`,
              `g5PuTLrJf-hover`,
            ].includes(k);
        return /*#__PURE__*/ u(ce, {
          id: h ?? a,
          children: /*#__PURE__*/ u(be, {
            animate: A,
            initial: !1,
            children: /*#__PURE__*/ u(ve, {
              value: ge,
              children: /*#__PURE__*/ d(D.article, {
                ...w,
                ...le,
                className: `${b(N, `framer-2c7nt4`, f, E)} framer-lr8z1g`,
                "data-framer-name": `Default`,
                layoutDependency: j,
                layoutId: `OBrqORI6z`,
                ref: i,
                style: { ...l },
                ...he(
                  {
                    "Bvnta9IWJ-hover": { "data-framer-name": void 0 },
                    "g5PuTLrJf-hover": { "data-framer-name": void 0 },
                    "MOxdvYLZr-hover": { "data-framer-name": void 0 },
                    "OBrqORI6z-hover": { "data-framer-name": void 0 },
                    "oEC4yzQfx-hover": { "data-framer-name": void 0 },
                    "oNzZFp1Yk-hover": { "data-framer-name": void 0 },
                    "P8RGchMCl-hover": { "data-framer-name": void 0 },
                    Bvnta9IWJ: { "data-framer-name": `Ultrawide 21:9` },
                    g5PuTLrJf: { "data-framer-name": `Reel 9:16` },
                    MOxdvYLZr: { "data-framer-name": `Square 1:1` },
                    oEC4yzQfx: { "data-framer-name": `Portrait 4:5` },
                    ogRVGeb33: { "data-framer-name": `Stacked` },
                    oNzZFp1Yk: { "data-framer-name": `Widescreen 16:9` },
                    P8RGchMCl: { "data-framer-name": `Traditional 3:4` },
                  },
                  T,
                  k
                ),
                children: [
                    /*#__PURE__*/ u(D.div, {
                      className: `framer-1nw4xuh`,
                      "data-framer-name": `Media`,
                      layoutDependency: j,
                      layoutId: `VC3Rc0Xbx`,
                      style: {
                        backgroundColor: `var(--token-ad177613-eb4b-4ea2-9fdf-acd896c930d3)`,
                        borderBottomLeftRadius: 4,
                        borderBottomRightRadius: 4,
                        borderTopLeftRadius: 4,
                        borderTopRightRadius: 4,
                      },
                      children: /*#__PURE__*/ u(re, {
                        background: {
                          alt: ``,
                          fit: `fill`,
                          loading: se((c?.y || 0) + 0 + 0 + 0),
                          pixelHeight: 1200,
                          pixelWidth: 1600,
                          sizes: c?.width || `100vw`,
                          ..._e(v),
                        },
                        className: `framer-1iedqmi`,
                        "data-framer-name": `Plate`,
                        layoutDependency: j,
                        layoutId: `ClDeDvlgY`,
                        style: { scale: 1 },
                        variants: {
                          "Bvnta9IWJ-hover": { scale: 1.03 },
                          "g5PuTLrJf-hover": { scale: 1.03 },
                          "MOxdvYLZr-hover": { scale: 1.03 },
                          "OBrqORI6z-hover": { scale: 1.03 },
                          "oEC4yzQfx-hover": { scale: 1.03 },
                          "oNzZFp1Yk-hover": { scale: 1.03 },
                          "P8RGchMCl-hover": { scale: 1.03 },
                        },
                        children: /*#__PURE__*/ u(ne, {
                          children: /*#__PURE__*/ u(ae, {
                            className: `framer-10hapdb-container`,
                            "data-code-component-plugin-id": `api`,
                            "data-framer-name": `Film`,
                            isAuthoredByUser: !0,
                            layoutDependency: j,
                            layoutId: `dUUocA5ey-container`,
                            name: `Film`,
                            nodeId: `dUUocA5ey`,
                            rendersWithMotion: !0,
                            scopeId: `XwvGHqh5l`,
                            children: /*#__PURE__*/ u(M, {
                              height: `100%`,
                              id: `dUUocA5ey`,
                              layoutId: `dUUocA5ey`,
                              name: `Film`,
                              style: { height: `100%`, width: `100%` },
                              video: C,
                              width: `100%`,
                            }),
                          }),
                        }),
                      }),
                    }),
                    /*#__PURE__*/ d(D.div, {
                      className: `framer-gajy3c`,
                      "data-framer-name": `Caption`,
                      layoutDependency: j,
                      layoutId: `Az_Xrwxvu`,
                      children: [
                        /*#__PURE__*/ d(D.div, {
                          className: `framer-iyx50g`,
                          "data-framer-name": `Name`,
                          layoutDependency: j,
                          layoutId: `kAAjZYfnp`,
                          children: [
                            P() &&
                              /*#__PURE__*/ u(D.div, {
                                className: `framer-1t8l9ik`,
                                "data-framer-name": `Dot`,
                                layoutDependency: j,
                                layoutId: `k3ZsqexHA`,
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
                              children: /*#__PURE__*/ u(t, {
                                children: /*#__PURE__*/ u(D.h2, {
                                  className: `framer-styles-preset-1tnw7uc`,
                                  "data-styles-preset": `FpQe8aJpt`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-alignment": `start`,
                                    "--framer-text-color": `var(--extracted-1of0zx5, var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081))`,
                                  },
                                  children: `Studio Sunday`,
                                }),
                              }),
                              className: `framer-285tr6`,
                              fonts: [`Inter`],
                              layoutDependency: j,
                              layoutId: `RcIaISPqr`,
                              style: {
                                "--extracted-1of0zx5": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                              },
                              text: y,
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          ],
                        }),
                        /*#__PURE__*/ u(_, {
                          __fromCanvasComponent: !0,
                          children: /*#__PURE__*/ u(t, {
                            children: /*#__PURE__*/ u(D.p, {
                              className: `framer-styles-preset-dbi0mr`,
                              "data-styles-preset": `nUN1LaSGc`,
                              dir: `auto`,
                              style: {
                                "--framer-text-alignment": `left`,
                                "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081))`,
                              },
                              children: `Identity, packaging, website`,
                            }),
                          }),
                          className: `framer-1xakf67`,
                          fonts: [`Inter`],
                          layoutDependency: j,
                          layoutId: `Vb_P088_D`,
                          style: {
                            "--extracted-r6o4lv": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                            opacity: 0.5,
                          },
                          text: x,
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
      (we = [
        `.framer-UDpcx.framer-lr8z1g, .framer-UDpcx .framer-lr8z1g { display: block; }`,
        `.framer-UDpcx.framer-2c7nt4 { align-content: flex-start; align-items: flex-start; cursor: default; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; text-decoration: none; width: 688px; }`,
        `.framer-UDpcx .framer-1nw4xuh { aspect-ratio: 1.3333 / 1; flex: none; height: auto; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 100%; }`,
        `.framer-UDpcx .framer-1iedqmi, .framer-UDpcx .framer-10hapdb-container { flex: none; height: 100%; left: 0px; position: absolute; top: 0px; width: 100%; }`,
        `.framer-UDpcx .framer-gajy3c { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 2px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-UDpcx .framer-iyx50g { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-UDpcx .framer-1t8l9ik { flex: none; height: 6px; position: relative; width: 6px; }`,
        `.framer-UDpcx .framer-285tr6 { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-UDpcx .framer-1xakf67 { --framer-text-wrap-override: balance; flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-UDpcx.framer-v-wbdzj6 .framer-gajy3c { gap: 0px; }`,
        `.framer-UDpcx.framer-v-yk2y87 .framer-1nw4xuh { aspect-ratio: 2.3333 / 1; }`,
        `.framer-UDpcx.framer-v-1csr4cw .framer-1nw4xuh { aspect-ratio: 1.7778 / 1; }`,
        `.framer-UDpcx.framer-v-108posb .framer-1nw4xuh { aspect-ratio: 1 / 1; }`,
        `.framer-UDpcx.framer-v-chy8p9 .framer-1nw4xuh { aspect-ratio: 0.8 / 1; }`,
        `.framer-UDpcx.framer-v-119xd6r .framer-1nw4xuh { aspect-ratio: 0.75 / 1; }`,
        `.framer-UDpcx.framer-v-uvg23k .framer-1nw4xuh { aspect-ratio: 0.5625 / 1; }`,
        ...ue,
        ...A,
      ]),
      (z = S(Ce, we, `framer-UDpcx`)),
      (z.displayName = `Work Card`),
      (z.defaultProps = { height: 566, width: 688 }),
      v(z, {
        variant: {
          options: [
            `OBrqORI6z`,
            `ogRVGeb33`,
            `Bvnta9IWJ`,
            `oNzZFp1Yk`,
            `MOxdvYLZr`,
            `oEC4yzQfx`,
            `P8RGchMCl`,
            `g5PuTLrJf`,
          ],
          optionTitles: [
            `Default`,
            `Stacked`,
            `Ultrawide 21:9`,
            `Widescreen 16:9`,
            `Square 1:1`,
            `Portrait 4:5`,
            `Traditional 3:4`,
            `Reel 9:16`,
          ],
          title: `Variant`,
          type: T.Enum,
        },
        XhS_zXhNt: {
          __defaultAssetReference: `data:framer/asset-reference,uON86JJkjx6vTsWw3ks12SnZDPc.jpg?originalFilename=thumb-01-cover.jpg&width=1600&height=1200`,
          title: `Image`,
          type: T.ResponsiveImage,
        },
        mnUflp1id: { defaultValue: `Studio Sunday`, title: `Title`, type: T.String },
        onmnUflp1idChange: { changes: `mnUflp1id`, type: T.ChangeHandler },
        ubCR4_glA: {
          defaultValue: `Identity, packaging, website`,
          title: `Subline`,
          type: T.String,
        },
        onubCR4_glAChange: { changes: `ubCR4_glA`, type: T.ChangeHandler },
        eOqXFpNfO: { title: `Link`, type: T.Link },
        TQ6XR1Ive: { allowedFileTypes: [], title: `Video`, type: T.File },
      }),
      C(
        z,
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
          ...P,
          ...x(de),
          ...x(j),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
function Ee() {
  let [e, t] = f(``);
  return (
    a(() => {
      let e = () => t(W());
      return (
        e(),
        U.add(e),
        () => {
          U.delete(e);
        }
      );
    }, []),
    e
  );
}
function De() {
  let e = /* @__PURE__ */ new Map();
  return (
    G.forEach((t) => {
      t.key && !e.has(t.key) && e.set(t.key, t.cats);
    }),
    e
  );
}
function Oe() {
  let [, e] = f(0);
  a(() => {
    let t = () => e(q);
    return (
      K.add(t),
      t(),
      () => {
        K.delete(t);
      }
    );
  }, []);
  let t = De(),
    n = /* @__PURE__ */ new Map();
  return (
    t.forEach((e) => e.forEach((e) => n.set(e, (n.get(e) || 0) + 1))),
    {
      total: t.size,
      list: [...n.entries()].sort((e, t) => t[1] - e[1] || e[0].localeCompare(t[0])),
    }
  );
}
function ke(e, t) {
  let n = !e.taken,
    r = !Fe() && (t || !n);
  (n && r && (Ae(e, !1, !0), e.grid.offsetHeight), Ae(e, r, !1));
}
function Ae(e, t, n) {
  let r = e.grid;
  if (!r.isConnected || r.offsetWidth === 0) return;
  let i = [...r.children].filter((e) => getComputedStyle(e).display !== `none`);
  if (!i.length) return;
  let a = [...G].filter((e) => e.el.isConnected && r.contains(e.el)),
    o = /* @__PURE__ */ new Map();
  for (let e of a) {
    let t = Ie(e.el, r);
    t && o.set(t, e);
  }
  let s = i.map((e) => [...e.children].filter((e) => o.has(e))),
    c = [];
  for (let e = 0; e < Math.max(0, ...s.map((e) => e.length)); e++)
    for (let t of s) t[e] && c.push(t[e]);
  let l = n ? `` : Y(),
    u = parseFloat(getComputedStyle(i[0]).rowGap) || 0,
    d = h.innerWidth < 810 ? Math.min(i[0].offsetWidth || r.clientWidth, r.clientWidth || h.innerWidth - 32) : i[0].offsetWidth,
    f = i.map((e) => e.offsetLeft),
    p = t;
  (e.taken || ((e.taken = !0), (r.style.height = r.offsetHeight + `px`)),
    (r.style.transition = p ? `height .7s ${Z}` : `none`));
  let m = Array(i.length).fill(0),
    g = 0;
  for (let e of c) {
    let t = o.get(e),
      n = Pe(t, l);
    if (
      (Object.assign(e.style, {
        position: `absolute`,
        left: `0px`,
        top: `0px`,
        width: d + `px`,
        margin: `0px`,
      }),
      (e.style.transition = p ? `transform .75s ${Z}, opacity .45s ease` : `none`),
      n)
    ) {
      let t = g++ % i.length;
      ((e.style.transform = `translate(${f[t].toFixed(1)}px, ${m[t].toFixed(1)}px)`),
        (m[t] += e.offsetHeight + u),
        (e.style.visibility = ``),
        (e.style.opacity = ``),
        (e.style.pointerEvents = ``),
        e.removeAttribute(`data-work-out`));
    } else
      e.hasAttribute(`data-work-out`) ||
        (e.setAttribute(`data-work-out`, ``),
        (e.style.opacity = `0`),
        (e.style.pointerEvents = `none`),
        h.setTimeout(
          () => {
            e.hasAttribute(`data-work-out`) && (e.style.visibility = `hidden`);
          },
          p ? 460 : 0
        ));
  }
  r.style.height = Math.max(0, Math.max(...m) - u) + `px`;
  for (let e of a)
    e.el.querySelectorAll(`[data-framer-name="Category"]`).forEach((e) => {
      let t = e.querySelector(`[data-framer-component-type="RichTextContainer"]`);
      if (!t) return;
      let n = !!l && V((e.textContent || ``).replace(/[,\s]+$/, ``)) === l;
      ((t.style.opacity = n ? `1` : ``), (t.style.transition = `opacity .3s ease`));
    });
}
function B(e, t) {
  if (!e) return;
  let n = X.get(e);
  n || ((n = { grid: e, taken: !1, ro: null, raf: 0, width: 0 }), X.set(e, n));
  let r = n;
  (!r.ro &&
    typeof ResizeObserver < `u` &&
    ((r.width = e.offsetWidth),
    (r.ro = new ResizeObserver(() => {
      e.offsetWidth !== r.width && ((r.width = e.offsetWidth), B(e, !0));
    })),
    r.ro.observe(e)),
  (r.taken || Y()) &&
    (cancelAnimationFrame(r.raf),
    (r.raf = requestAnimationFrame(() => ke(r, t)))));
}
function je(e) {
  return function (t) {
    let n = m(null);
    return (
      a(() => {
        let e = !1,
          t = null,
          r = 0,
          i = 0,
          a = null,
          o = () => {
            if (e) return;
            let s = n.current?.previousElementSibling;
            if (!s) {
              r++ < 40 && (i = h.setTimeout(o, 250));
              return;
            }
            let c = [...s.querySelectorAll(`[data-framer-name="Category"]`)]
                .map((e) => (e.textContent || ``).replace(/[,\s]+$/, ``).trim())
                .filter(Boolean),
              l =
                s.getAttribute(`data-work-key`) ||
                s.querySelector(`[data-work-key]`)?.getAttribute(`data-work-key`) ||
                s.querySelector(`h2`)?.textContent?.trim() ||
                ``;
            if (
              (t && G.delete(t),
              (t = { el: s, cats: c, key: l }),
              G.add(t),
              J(),
              B(Q(s), !1),
              !a && typeof ResizeObserver < `u`)
            ) {
              let e = s.offsetHeight;
              ((a = new ResizeObserver(() => {
                s.offsetHeight !== e && ((e = s.offsetHeight), B(Q(s), !0));
              })),
                a.observe(s));
            }
            !c.length && r++ < 12 && (i = h.setTimeout(o, 300));
          };
        return (
          o(),
          () => {
            ((e = !0), h.clearTimeout(i), a && a.disconnect(), t && (G.delete(t), J()));
          }
        );
      }, []),
      /*#__PURE__*/ d(c, {
        children: [
          /*#__PURE__*/ u(e, { ...t }),
          /*#__PURE__*/ u(`span`, {
            ref: n,
            "data-work-item": ``,
            "aria-hidden": `true`,
            style: { display: `none` },
          }),
        ],
      })
    );
  };
}
function Me(e) {
  let {
      allLabel: t = `All`,
      font: n = {},
      text: r = `#F5F5F3`,
      dot: i = `#A8EA18`,
      gap: a = 24,
      align: o = `end`,
      wrap: s = !0,
      counts: c = !0,
      dim: l = 0.42,
      style: f,
    } = e,
    p = E(),
    m = Ee(),
    { total: h, list: g } = Oe(),
    _ = p || !g.length,
    v = _ ? Le : g,
    y = _ ? 13 : h,
    b = !m || v.some(([e]) => V(e) === m),
    x = { fontSize: 14, lineHeight: 1.3, letterSpacing: `-0.01em`, ...n },
    S = (e, t, n) => {
      let a = n ? b && m === n : !m || !b;
      return /*#__PURE__*/ d(
        `button`,
        {
          type: `button`,
          "aria-pressed": a,
          onClick: () => Ne(a && n ? `` : n),
          onMouseEnter: (e) => (e.currentTarget.style.opacity = a ? `1` : `0.8`),
          onMouseLeave: (e) => (e.currentTarget.style.opacity = a ? `1` : String(l)),
          style: {
            ...x,
            position: `relative`,
            flex: `none`,
            padding: 0,
            margin: 0,
            border: 0,
            background: `none`,
            color: r,
            cursor: `pointer`,
            whiteSpace: `nowrap`,
            opacity: a ? 1 : l,
            transition: `opacity .3s ease`,
          },
          children: [
            /*#__PURE__*/ u(`i`, {
              "aria-hidden": `true`,
              style: {
                position: `absolute`,
                left: -12,
                top: `50%`,
                width: 6,
                height: 6,
                marginTop: -3,
                borderRadius: 3,
                background: i,
                transform: a ? `none` : `scale(0)`,
                transition: `transform .35s cubic-bezier(.2,1.4,.4,1)`,
              },
            }),
            e,
            c &&
              /*#__PURE__*/ u(`span`, {
                style: {
                  position: `relative`,
                  top: `-0.55em`,
                  marginLeft: 3,
                  fontSize: `0.7em`,
                  lineHeight: 0,
                  opacity: 0.55,
                },
                children: t,
              }),
          ],
        },
        e
      );
    },
    C = /*#__PURE__*/ d(`nav`, {
      "aria-label": `Categories`,
      style: {
        ...(p ? { width: `100%` } : f),
        display: `flex`,
        flexWrap: s ? `wrap` : `nowrap`,
        justifyContent: o === `end` ? `flex-end` : `flex-start`,
        alignItems: `baseline`,
        columnGap: a,
        rowGap: s ? 10 : 6,
        paddingLeft: 12,
        overflowX: s ? `visible` : `auto`,
        scrollbarWidth: `none`,
      },
      children: [S(t, y, ``), v.map(([e, t]) => S(e, t, V(e)))],
    });
  return p
    ? /*#__PURE__*/ d(`div`, {
        style: {
          ...f,
          display: `flex`,
          flexDirection: `column`,
          alignItems: o === `end` ? `flex-end` : `flex-start`,
          gap: 10,
        },
        children: [
          C,
          /*#__PURE__*/ u(`p`, {
            style: {
              margin: 0,
              paddingLeft: 12,
              fontFamily: x.fontFamily,
              fontWeight: x.fontWeight,
              fontSize: 11,
              lineHeight: 1.35,
              letterSpacing: `-0.005em`,
              color: r,
              opacity: 0.5,
              maxWidth: 380,
              textAlign: o === `end` ? `right` : `left`,
              textWrap: `balance`,
            },
            children: `Sample categories. The real ones, their counts and the filtering show on the live site (and in Preview), built from the works on the page.`,
          }),
        ],
      })
    : C;
}
var V, H, U, W, Ne, G, K, q, J, Y, Pe, X, Fe, Z, Q, Ie, Le;
function $() {
  return ($ = e(() => {
    (n(),
      o(),
      w(),
      i(),
      (V = (e) =>
        e
          .toLowerCase()
          .normalize(`NFKD`)
          .replace(/[̀-ͯ]/g, ``)
          .replace(/[^a-z0-9]+/g, `-`)
          .replace(/^-+|-+$/g, ``)),
      (H = null),
      (U = /* @__PURE__ */ new Set()),
      (W = () => (
        H === null &&
          (H = h === void 0 ? `` : V(new URLSearchParams(h.location.search).get(`category`) || ``)),
        H
      )),
      (Ne = (e) => {
        ((H = e), U.forEach((e) => e()));
        try {
          let t = new URL(h.location.href);
          (e ? t.searchParams.set(`category`, e) : t.searchParams.delete(`category`),
            h.history.replaceState(h.history.state, ``, t.pathname + t.search + t.hash));
        } catch {}
      }),
      (G = /* @__PURE__ */ new Set()),
      (K = /* @__PURE__ */ new Set()),
      (q = 0),
      (J = () => {
        (q++, K.forEach((e) => e()));
      }),
      (Y = () => {
        let e = W();
        if (!e) return ``;
        for (let t of G) if (t.cats.some((t) => V(t) === e)) return e;
        return ``;
      }),
      (Pe = (e, t) => !t || e.cats.some((e) => V(e) === t)),
      (X = /* @__PURE__ */ new Map()),
      (Fe = () => h !== void 0 && h.matchMedia(`(prefers-reduced-motion: reduce)`).matches),
      (Z = `cubic-bezier(.2,.8,.2,1)`),
      (Q = (e) => e.closest(`[data-framer-name="Grid"]`)),
      (Ie = (e, t) => {
        let n = e;
        for (; n && n.parentElement && n.parentElement.parentElement !== t; ) n = n.parentElement;
        return n && n.parentElement && n.parentElement.parentElement === t ? n : null;
      }),
      U.add(() => {
        let e = /* @__PURE__ */ new Set();
        G.forEach((t) => {
          let n = t.el.isConnected ? Q(t.el) : null;
          n && !e.has(n) && (e.add(n), B(n, !0));
        });
      }),
      (Le = [
        [`Commercial`, 5],
        [`Brand film`, 4],
        [`Product`, 3],
        [`Identity`, 2],
        [`Reel`, 2],
        [`Short film`, 2],
      ]),
      v(Me, {
        allLabel: {
          type: T.String,
          title: `All Label`,
          defaultValue: `All`,
          description: `The editor shows sample categories. The real ones, their counts and the filtering show on the live site and in Preview, built from the works on the page.`,
        },
        font: {
          type: T.Font,
          title: `Font`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: { fontSize: `14px`, lineHeight: `1.3em`, letterSpacing: `-0.01em` },
        },
        text: { type: T.Color, title: `Text`, defaultValue: `#F5F5F3` },
        dot: { type: T.Color, title: `Dot`, defaultValue: `#A8EA18` },
        gap: { type: T.Number, title: `Gap`, min: 0, max: 60, defaultValue: 24, unit: `px` },
        align: {
          type: T.Enum,
          title: `Align`,
          options: [`start`, `end`],
          optionTitles: [`Left`, `Right`],
          defaultValue: `end`,
          displaySegmentedControl: !0,
        },
        wrap: {
          type: T.Boolean,
          title: `Wrap`,
          defaultValue: !0,
          description: `Off: the words stay on one line and scroll sideways (phones).`,
        },
        counts: { type: T.Boolean, title: `Counts`, defaultValue: !0 },
        dim: {
          type: T.Number,
          title: `Unchosen`,
          min: 0.1,
          max: 1,
          step: 0.01,
          defaultValue: 0.42,
        },
      }));
  }))();
}
export { Te as a, z as i, $ as n, je as r, Me as t };
//# sourceMappingURL=WorkCategories.ghcNWL8_.mjs.map
