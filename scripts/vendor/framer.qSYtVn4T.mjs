import { t as e } from "./rolldown-runtime.CsN_8e7u.mjs";
import {
  C as t,
  D as n,
  E as r,
  F as i,
  I as a,
  L as o,
  M as s,
  N as c,
  O as l,
  P as u,
  R as d,
  S as f,
  T as p,
  a as m,
  b as h,
  c as g,
  d as _,
  f as v,
  g as y,
  h as b,
  i as x,
  j as S,
  k as C,
  l as w,
  m as T,
  o as E,
  p as D,
  s as O,
  u as ee,
  v as k,
  w as te,
  x as A,
  y as ne,
  z as j,
} from "./react.CH8lQWY-.mjs";
import {
  A as M,
  B as re,
  C as N,
  D as ie,
  E as ae,
  F as oe,
  G as se,
  H as ce,
  I as le,
  L as ue,
  M as de,
  N as fe,
  O as pe,
  R as me,
  S as P,
  T as he,
  U as ge,
  V as F,
  W as _e,
  _ as ve,
  a as ye,
  b as be,
  c as xe,
  d as I,
  f as Se,
  g as L,
  h as Ce,
  i as we,
  j as Te,
  k as Ee,
  l as De,
  m as Oe,
  n as ke,
  o as Ae,
  p as je,
  r as Me,
  s as Ne,
  u as Pe,
  v as Fe,
  w as Ie,
  x as Le,
  y as Re,
} from "./motion.BX11JWkk.mjs";
function ze(e) {
  return `data:image/svg+xml,${e.replaceAll(`#`, `%23`).replaceAll(`'`, `%27`).replaceAll(`"`, `%22`)}`;
}
function Be(e) {
  return typeof e == `function`;
}
function Ve(e) {
  return typeof e == `boolean`;
}
function R(e) {
  return typeof e == `string`;
}
function He(e) {
  return Number.isFinite(e);
}
function Ue(e) {
  return Array.isArray(e);
}
function z(e) {
  return typeof e == `object` && !!e && !Ue(e);
}
function We(e) {
  for (let t in e) return !1;
  return !0;
}
function Ge(e) {
  return e === void 0;
}
function Ke(e) {
  return e === null;
}
function qe(e) {
  return e == null;
}
function Je(e) {
  return e instanceof Date && !Number.isNaN(e.getTime());
}
function Ye(e) {
  return z(e) && Be(e.return);
}
function Xe(e) {
  return z(e) && Be(e.then);
}
function Ze(e) {
  return e instanceof Promise;
}
function Qe(e) {
  return `url('${ze(e)}')`;
}
function $e(e, t) {
  let n = t instanceof Error ? (t.stack ?? t.message) : t;
  return `${
    e
      ? `${e}
`
      : ``
  }In case the issue persists, report this to the Framer team via https://www.framer.com/contact/${
    n
      ? `:
${n}`
      : `.`
  }`;
}
function B(e, t) {
  if (e) return;
  if (typeof t == `function`)
    try {
      t = t();
    } catch {
      t = `(assert message threw)`;
    }
  typeof t == `string` && t.length > 2048 && (t = t.slice(0, 2048) + `…`);
  let n = Error(t ? `Assertion Error: ` + t : `Assertion Error`);
  if (n.stack)
    try {
      let e = n.stack.split(`
`);
      e[1]?.includes(`assert`)
        ? (e.splice(1, 1),
          (n.stack = e.join(`
`)))
        : e[0]?.includes(`assert`) &&
          (e.splice(0, 1),
          (n.stack = e.join(`
`)));
    } catch {}
  throw n;
}
function V(e, t) {
  throw t instanceof Error
    ? t
    : Error(
        t === void 0
          ? e
            ? `Unexpected value: ${e}`
            : `Application entered invalid state`
          : String(t)
      );
}
//! Credit to Astro | MIT License
function et(e, t) {
  if (!e) return;
  if (document.ariaNotify) {
    document.ariaNotify(e, { priority: t });
    return;
  }
  let n = Dt[t];
  n?.isConnected ||
    ((n = document.createElement(`div`)),
    n.setAttribute(`aria-live`, t === `high` ? `assertive` : `polite`),
    n.setAttribute(`aria-atomic`, `true`),
    Object.assign(n.style, { position: `absolute`, transform: `scale(0)` }),
    document.body.append(n),
    (Dt[t] = n));
  let r = n;
  ((r.textContent = ``),
    setTimeout(() => {
      let t = Ot.get(r) === e ? `${e} ` : e;
      ((r.textContent = t), Ot.set(r, t));
    }, 60));
}
function tt() {
  return H.location.origin === `https://screenshot.framer.invalid`;
}
function nt(e, t, n = At) {
  if (e && !n.has(e) && typeof document < `u`) {
    if ((n.add(e), !t)) {
      if (!jt) {
        let e = document.createElement(`style`);
        if (
          (e.setAttribute(`type`, `text/css`),
          e.setAttribute(`data-framer-css`, `true`),
          !document.head)
        ) {
          console.warn(`not injecting CSS: the document is missing a <head> element`);
          return;
        }
        if ((document.head.appendChild(e), e.sheet)) jt = e.sheet;
        else {
          console.warn(`not injecting CSS: injected <style> element does not have a sheet`, e);
          return;
        }
      }
      t = jt;
    }
    try {
      t.insertRule(e, t.cssRules.length);
    } catch {}
  }
}
function rt(e) {
  return /^\p{White_Space}*$/u.test(e);
}
function it(e) {
  let t = /* @__PURE__ */ new Set();
  for (let n of e.elements)
    at(n) && !n.disabled && n.name && (n.name.startsWith(`__framer`) || t.add(n.name));
  return Array.from(t);
}
function at(e) {
  return (
    e instanceof HTMLSelectElement ||
    e instanceof HTMLTextAreaElement ||
    (e instanceof HTMLInputElement &&
      ![`file`, `submit`, `reset`, `button`, `image`].includes(e.type))
  );
}
function ot(e, t) {
  let n = Array.from(t.keys()).filter((t) => !e.includes(t));
  return [...e, ...n].map(encodeURIComponent).join(`,`);
}
function st(e, t) {
  try {
    let n = t.cookie.match(`(^|;) ?framerFormsUTMTags=([^;]*)(;|$)`);
    if (n !== null && n[2]) {
      let t = JSON.parse(decodeURIComponent(n[2]));
      if (!t || typeof t != `object`) return;
      [`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `gclid`].forEach(
        (n) => {
          typeof t[n] == `string` && e.append(n, t[n]);
        }
      );
    }
  } catch {}
}
function ct(e) {
  return typeof e == `number` ? e : e.startsWith(`--`) ? G.variable(e) : e === `` ? `""` : e;
}
function lt(e) {
  return e !== Ut && e !== Wt;
}
function ut(e) {
  for (let t in e) if (lt(t) && e?.[t] === !0) return !0;
  return !1;
}
function dt(e) {
  return (
    e.required &&
    e.willValidate &&
    e.type !== `checkbox` &&
    e.type !== `radio` &&
    e.value !== `` &&
    rt(e.value)
  );
}
function ft(e) {
  let t = e.ownerDocument.createElement(e.tagName === `SELECT` ? `select` : `input`);
  return ((t.required = !0), t.validationMessage);
}
function pt({ controlRef: e, onValid: t, onInvalid: n, onChange: r, onBlur: i, onFocus: a }) {
  let o = f.useRef(!1),
    s = f.useRef(),
    c = f.useRef(),
    l = f.useId(),
    u = f.useRef(),
    d = f.useCallback((e, t) => {
      let n = u.current;
      if (t) {
        let t = e.getAttribute(`aria-invalid`);
        ((n?.element !== e || t !== `true`) && (u.current = { element: e, value: t }),
          t !== `true` && e.setAttribute(`aria-invalid`, `true`));
      } else
        n &&
          (n.element === e &&
            e.getAttribute(`aria-invalid`) === `true` &&
            (n.value === null
              ? e.removeAttribute(`aria-invalid`)
              : n.value !== `true` && e.setAttribute(`aria-invalid`, n.value)),
          (u.current = void 0));
    }, []),
    p = f.useCallback(
      (e, t) => {
        let n = c.current,
          r = (e.getAttribute(`aria-describedby`) ?? ``).split(/\s+/u).filter((e) => e && e !== l);
        t
          ? (n ||
              ((n = e.ownerDocument.createElement(`div`)),
              (n.id = l),
              (n.hidden = !0),
              e.ownerDocument.body.append(n),
              (c.current = n)),
            n.textContent !== e.validationMessage && (n.textContent = e.validationMessage),
            r.push(l))
          : (n?.remove(), (c.current = void 0));
        let i = r.join(` `);
        i && e.getAttribute(`aria-describedby`) !== i
          ? e.setAttribute(`aria-describedby`, i)
          : !i && e.hasAttribute(`aria-describedby`) && e.removeAttribute(`aria-describedby`);
      },
      [l]
    ),
    m = f.useCallback(
      (e, t = !1) => {
        if (!e.willValidate) return !1;
        let n = s.current,
          r = e.validity.customError && (n?.element !== e || n.message !== e.validationMessage),
          i = o.current,
          a = dt(e);
        if (r) s.current = void 0;
        else {
          let t = a ? ft(e) : ``;
          ((t || e.validity.customError) && e.setCustomValidity(t),
            (s.current = t ? { element: e, message: t } : void 0));
        }
        return (
          (o.current = t || (i && !e.validity.valid)),
          d(e, o.current),
          (i || o.current) && p(e, o.current),
          i && !o.current
        );
      },
      [d, p]
    );
  (f.useEffect(function () {
    return () => {
      (c.current?.remove(), (c.current = void 0));
    };
  }, []),
    f.useEffect(function () {
      let n = e.current;
      n ? m(n) && t?.() : (c.current?.remove(), (c.current = void 0));
    }));
  let h = f.useCallback(
      (e) => {
        let t = e.currentTarget,
          r = t.form ?? t,
          i = e.type === `invalid` && !Gt.has(r);
        if (i) {
          Gt.add(r);
          let e = (e) => {
              let t = e.target;
              (t instanceof HTMLInputElement ||
                t instanceof HTMLSelectElement ||
                t instanceof HTMLTextAreaElement) &&
                (t.form ?? t) === r &&
                e.preventDefault();
            },
            i = t.ownerDocument;
          (n && (r.addEventListener(`invalid`, e, !0), i.addEventListener(`invalid`, e, !0)),
            setTimeout(() => {
              (Gt.delete(r),
                r.removeEventListener(`invalid`, e, !0),
                i.removeEventListener(`invalid`, e, !0));
            }, 0));
        }
        if (!n) return;
        e.preventDefault();
        let a = o.current;
        (m(t, !0),
          i && (t.ownerDocument.activeElement === t && et(t.validationMessage, `high`), t.focus()),
          a || n(e));
      },
      [n, m]
    ),
    g = f.useCallback(
      (e) => {
        let n = m(e.currentTarget);
        (r?.(e), n && (e.target.reportValidity(), t?.()));
      },
      [t, r, m]
    ),
    _ = f.useCallback(
      (e) => {
        n
          ? o.current || (ut(e.currentTarget.validity) || dt(e.currentTarget) ? h(e) : i?.(e))
          : i?.(e);
      },
      [h, i, n]
    );
  return f.useMemo(() => ({ onInvalid: h, onChange: g, onBlur: _, onFocus: a }), [h, g, _, a]);
}
function mt(e, t, n) {
  let r = e + Math.max(t, 1) - 1;
  switch (n) {
    case `decimal`:
      return ht(r);
    case `lower-alpha`:
    case `upper-alpha`:
    case `lower-latin`:
    case `upper-latin`:
      return gt(r);
    case `lower-roman`:
    case `upper-roman`:
      return vt(r);
    default:
      return ht(r);
  }
}
function ht(e) {
  return String(e).length;
}
function gt(e) {
  let t = 1;
  for (; _t(t) < e; ) t++;
  return t;
}
function _t(e) {
  let t = 0;
  for (let n = 0; n < e; n++) t += 26 ** (n + 1);
  return t;
}
function vt(e) {
  let t = 0;
  for (let n of Xt) {
    if (e < n) return t;
    t++;
  }
  let n = Math.floor((e - 888) / 1e3);
  return n >= 1 ? Math.max(t, n + 12) : t;
}
var yt,
  bt,
  xt,
  St,
  Ct,
  wt,
  Tt,
  Et,
  H,
  Dt,
  Ot,
  kt,
  U,
  At,
  jt,
  Mt,
  Nt,
  W,
  Pt,
  Ft,
  It,
  Lt,
  Rt,
  G,
  zt,
  Bt,
  Vt,
  Ht,
  Ut,
  Wt,
  Gt,
  Kt,
  qt,
  Jt,
  Yt,
  Xt;
function Zt() {
  return (Zt = e(() => {
    (o(),
      p(),
      (yt = () => {}),
      (bt = j !== void 0),
      (xt =
        bt &&
        (d.webdriver || /bot|-google|google-|yandex|ia_archiver|crawl|spider/iu.test(d.userAgent))),
      (St = bt && typeof j.requestIdleCallback == `function`),
      (Ct = St ? j.requestIdleCallback : setTimeout),
      (wt = () => yt),
      (Tt = () => !0),
      (Et = () => !1),
      (H = bt
        ? j
        : {
            addEventListener: () => {},
            removeEventListener: () => {},
            dispatchEvent: () => !1,
            ResizeObserver: void 0,
            onpointerdown: !1,
            onpointermove: !1,
            onpointerup: !1,
            ontouchstart: !1,
            ontouchmove: !1,
            ontouchend: !1,
            onmousedown: !1,
            onmousemove: !1,
            onmouseup: !1,
            devicePixelRatio: 1,
            scrollX: 0,
            scrollY: 0,
            location: { hash: ``, hostname: ``, href: ``, origin: ``, pathname: ``, search: `` },
            document: { baseURI: ``, cookie: ``, referrer: null },
            setTimeout: () => 0,
            clearTimeout: () => {},
            setInterval: () => 0,
            clearInterval: () => {},
            requestAnimationFrame: () => 0,
            cancelAnimationFrame: () => {},
            requestIdleCallback: () => 0,
            getSelection: () => null,
            matchMedia: (e) => ({
              matches: !1,
              media: e,
              onchange: () => {},
              addEventListener: () => {},
              removeEventListener: () => {},
              addListener: () => {},
              removeListener: () => {},
              dispatchEvent: () => !1,
            }),
            innerHeight: 0,
            innerWidth: 0,
            SVGSVGElement: {},
            open: function (e, t, n) {},
            __framer_events: [],
          }),
      (Dt = {}),
      (Ot = /* @__PURE__ */ new WeakMap()),
      (kt = { target: tt() ? `EXPORT` : `PREVIEW`, zoom: 1 }),
      (U = {
        canvas: `CANVAS`,
        export: `EXPORT`,
        thumbnail: `THUMBNAIL`,
        preview: `PREVIEW`,
        current: () => kt.target,
        hasRestrictions: () => {
          let e = kt.target;
          return e === `CANVAS` || e === `EXPORT`;
        },
      }),
      (At = /* @__PURE__ */ new Set()),
      (Mt = `__framer`),
      (Nt = /* @__PURE__ */ (function (e) {
        return (
          (e.Padding = `--framer-input-padding`),
          (e.BorderRadiusTopLeft = `--framer-input-border-radius-top-left`),
          (e.BorderRadiusTopRight = `--framer-input-border-radius-top-right`),
          (e.BorderRadiusBottomRight = `--framer-input-border-radius-bottom-right`),
          (e.BorderRadiusBottomLeft = `--framer-input-border-radius-bottom-left`),
          (e.CornerShape = `--framer-input-corner-shape`),
          (e.BorderColor = `--framer-input-border-color`),
          (e.BorderTopWidth = `--framer-input-border-top-width`),
          (e.BorderRightWidth = `--framer-input-border-right-width`),
          (e.BorderBottomWidth = `--framer-input-border-bottom-width`),
          (e.BorderLeftWidth = `--framer-input-border-left-width`),
          (e.BorderStyle = `--framer-input-border-style`),
          (e.Background = `--framer-input-background`),
          (e.FontFamily = `--framer-input-font-family`),
          (e.FontWeight = `--framer-input-font-weight`),
          (e.FontSize = `--framer-input-font-size`),
          (e.FontColor = `--framer-input-font-color`),
          (e.FontStyle = `--framer-input-font-style`),
          (e.FontLetterSpacing = `--framer-input-font-letter-spacing`),
          (e.FontTextAlignment = `--framer-input-font-text-alignment`),
          (e.FontLineHeight = `--framer-input-font-line-height`),
          (e.FontOpenType = `--framer-input-font-open-type-features`),
          (e.FontVariationAxes = `--framer-input-font-variation-axes`),
          (e.PlaceholderColor = `--framer-input-placeholder-color`),
          (e.BoxShadow = `--framer-input-box-shadow`),
          (e.FocusedBorderColor = `--framer-input-focused-border-color`),
          (e.FocusedBorderWidth = `--framer-input-focused-border-width`),
          (e.FocusedBorderStyle = `--framer-input-focused-border-style`),
          (e.FocusedBackground = `--framer-input-focused-background`),
          (e.FocusedBoxShadow = `--framer-input-focused-box-shadow`),
          (e.FocusedTransition = `--framer-input-focused-transition`),
          (e.BooleanCheckedBackground = `--framer-input-boolean-checked-background`),
          (e.BooleanCheckedBorderColor = `--framer-input-boolean-checked-border-color`),
          (e.BooleanCheckedBorderWidth = `--framer-input-boolean-checked-border-width`),
          (e.BooleanCheckedBorderStyle = `--framer-input-boolean-checked-border-style`),
          (e.BooleanCheckedBoxShadow = `--framer-input-boolean-checked-box-shadow`),
          (e.BooleanCheckedTransition = `--framer-input-boolean-checked-transition`),
          (e.InvalidTextColor = `--framer-input-invalid-text-color`),
          (e.IconBackgroundImage = `--framer-input-icon-image`),
          (e.IconMaskImage = `--framer-input-icon-mask-image`),
          (e.IconColor = `--framer-input-icon-color`),
          (e.IconContent = `--framer-input-icon-content`),
          (e.WrapperHeight = `--framer-input-wrapper-height`),
          e
        );
      })({})),
      (W = Nt),
      (Pt = `framer-form-input`),
      (Ft = `framer-form-input-wrapper`),
      (It = `framer-form-input-empty`),
      (Lt = `framer-form-input-forced-focus`),
      (Rt = `framer-form-input-forced-checked`),
      (G = /* @__PURE__ */ (() => {
        function e(e, t) {
          let n = ` `;
          for (let e in t) {
            let r = t[e];
            (B(r !== void 0, "Encountered `undefined` in CSSDeclaration"),
              (n += `${e.replace(/([A-Z])/gu, `-$1`).toLowerCase()}: ${ct(r)}; `));
          }
          return e + ` {` + n + `}`;
        }
        return (
          (e.variable = (...e) => {
            let t = e[e.length - 1];
            B(t !== void 0, "Zero variables passed to `css.variable`");
            let n = t.startsWith(`--`) ? `var(${t})` : t;
            for (let t = e.length - 2; t >= 0; t--) n = `var(${e[t]}, ${n})`;
            return n;
          }),
          e
        );
      })()),
      (zt = [
        G(`.${Pt}`, {
          padding: G.variable(W.Padding),
          background: `transparent`,
          fontFamily: G.variable(W.FontFamily),
          fontWeight: G.variable(W.FontWeight),
          fontSize: G.variable(W.FontSize),
          fontStyle: G.variable(W.FontStyle),
          color: G.variable(W.FontColor),
          fontFeatureSettings: G.variable(W.FontOpenType),
          fontVariationSettings: G.variable(W.FontVariationAxes),
          border: `none`,
          textOverflow: `ellipsis`,
          whiteSpace: `nowrap`,
          overflow: `hidden`,
          width: `100%`,
          height: G.variable(W.WrapperHeight, `100%`),
          letterSpacing: G.variable(W.FontLetterSpacing),
          textAlign: G.variable(W.FontTextAlignment),
          lineHeight: G.variable(W.FontLineHeight),
        }),
        G(`.${Pt}:focus-visible`, { outline: `none` }),
      ]),
      (Bt = [G(`.${Ft}`, { overflow: `hidden` })]),
      (Vt = `var(${W.BorderTopWidth}) var(${W.BorderRightWidth}) var(${W.BorderBottomWidth}) var(${W.BorderLeftWidth})`),
      (Ht = [
        `.${Ft}:after {
        content: "";
        pointer-events: none;
        box-sizing: border-box;
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        border-top-left-radius: var(${W.BorderRadiusTopLeft});
        border-top-right-radius: var(${W.BorderRadiusTopRight});
        border-bottom-right-radius: var(${W.BorderRadiusBottomRight});
        border-bottom-left-radius: var(${W.BorderRadiusBottomLeft});
        corner-shape: var(${W.CornerShape});
        border-color: var(${W.BorderColor});
        border-top-width: var(${W.BorderTopWidth});
        border-right-width: var(${W.BorderRightWidth});
        border-bottom-width: var(${W.BorderBottomWidth});
        border-left-width: var(${W.BorderLeftWidth});
        border-style: var(${W.BorderStyle});
        transition: var(${W.FocusedTransition});
        transition-property: border-color, border-width, border-style, border-top-left-radius, border-top-right-radius, border-bottom-right-radius, border-bottom-left-radius, corner-shape;
    }`,
      ]),
      (Ut = `customError`),
      (Wt = `valid`),
      (Gt = /* @__PURE__ */ new WeakSet()),
      (Kt = {
        backgroundRepeat: `no-repeat`,
        backgroundSize: `16px`,
        maskRepeat: `no-repeat`,
        maskSize: `16px`,
        backgroundColor: G.variable(W.IconColor),
      }),
      (qt = {
        content: ``,
        display: `block`,
        position: `absolute`,
        right: 0,
        top: 0,
        bottom: 0,
        width: `16px`,
        boxSizing: `content-box`,
        padding: G.variable(W.Padding),
        border: `none`,
        pointerEvents: `none`,
        ...Kt,
      }),
      (Jt = { display: `flex`, flexDirection: `column`, justifyContent: `flex-start` }),
      (Yt = `--max-list-digits`),
      (Xt = [1, 2, 3, 8, 18, 28, 38, 88, 188, 288, 388, 888]));
  }))();
}
function Qt(e, t, n) {
  if (a_.has(e)) return;
  let r = Promise.resolve()
    .then(t)
    .then((t) => (a_.set(e, t), t))
    .catch((t) => {
      throw (a_.delete(e), console.warn(`Failed to preload lazy module from ${n}`, t), t);
    });
  (r.catch(yt), a_.set(e, r));
}
function $t(e, t) {
  bt && (o_.set(e, t), s_.has(e) && Qt(e, t, `registered loader ${e}`));
}
function en() {
  if (!bt) return;
  let e = document.querySelectorAll(`[rel="modulepreload"][data-framer-lazy]`);
  for (let t of e) {
    let e = t.getAttribute(`data-framer-lazy`),
      n = t.getAttribute(`href`);
    if (!e || !n) continue;
    let r = e.startsWith(c_),
      i = r ? e.slice(1) : e;
    if (!i) continue;
    s_.add(i);
    let a = o_.get(i);
    a
      ? Qt(i, a, `registered loader ${i}`)
      : r &&
        Qt(
          i,
          () =>
            import(
              /* @vite-ignore */
              n
            ),
          n
        );
  }
}
function tn(e) {
  return typeof e == `object` && !!e && !b(e) && u_ in e;
}
function nn(e, t) {
  if (t in e) return e[t];
  throw Error(`Module does not contain export '${t}'`);
}
function rn(e, t = `default`, n) {
  n && $t(n, e);
  let r,
    i,
    a,
    o = () => {
      if (i || !n || !a_.has(n)) return;
      let e = a_.get(n);
      Ze(e) ? s(() => e) : (i = nn(e, t));
    },
    s = (e) =>
      i
        ? Promise.resolve(i)
        : (r ||= e()
            .then((e) => {
              let n = nn(e, t);
              return ((i = n), n);
            })
            .catch((e) => {
              a = e;
            })),
    c = !1,
    l = T(function (t, r) {
      if (
        (h(() => {
          c = !0;
        }, []),
        a)
      )
        throw a;
      if ((o(), n !== void 0 && l_ !== void 0 && l_.add(n), !i)) throw s(e);
      return /* @__PURE__ */ O(i, { ref: r, ...t });
    });
  return (
    (l.preload = () => (o(), s(e))),
    (l.getStatus = () => ({ hasLoaded: i !== void 0, hasRendered: c })),
    l
  );
}
function an(e, t) {
  return Object.prototype.hasOwnProperty.call(e, t);
}
function on(e) {
  return e === null || !(f_ in e) ? !1 : typeof e.equals == `function`;
}
function sn(e, t) {
  return e === t || (e !== e && t !== t);
}
function cn(e, t) {
  let n = e.length;
  if (n !== t.length) return !1;
  for (let r = n; r-- !== 0; ) if (!sn(e[r], t[r])) return !1;
  return !0;
}
function ln(e, t) {
  let n = e.length;
  if (n !== t.length) return !1;
  for (let r = n; r-- !== 0; ) if (!hn(e[r], t[r], !0)) return !1;
  return !0;
}
function un(e, t) {
  if (e.size !== t.size) return !1;
  for (let [n, r] of e.entries()) if (!sn(r, t.get(n))) return !1;
  return !0;
}
function dn(e, t) {
  if (e.size !== t.size) return !1;
  for (let [n, r] of e.entries()) if (!hn(r, t.get(n), !0)) return !1;
  return !0;
}
function fn(e, t) {
  if (e.size !== t.size) return !1;
  for (let n of e.keys()) if (!t.has(n)) return !1;
  return !0;
}
function pn(e, t) {
  let n = d_(e);
  if (n.length !== d_(t).length) return !1;
  for (let r of n)
    if (!an(t, r) || (!(r === `_owner` && an(e, `$$typeof`) && e.$$typeof) && !sn(e[r], t[r])))
      return !1;
  return !0;
}
function mn(e, t) {
  let n = d_(e);
  if (n.length !== d_(t).length) return !1;
  for (let r of n)
    if (!an(t, r) || (!(r === `_owner` && an(e, `$$typeof`) && e.$$typeof) && !hn(e[r], t[r], !0)))
      return !1;
  return !0;
}
function hn(e, t, n) {
  if (e === t) return !0;
  if (!e || !t) return e !== e && t !== t;
  let r = typeof e;
  if (r !== typeof t || r !== `object`) return !1;
  let i = Array.isArray(e),
    a = Array.isArray(t);
  if (i && a) return n ? ln(e, t) : cn(e, t);
  if (i !== a) return !1;
  let o = e instanceof Map,
    s = t instanceof Map;
  if (o && s) return n ? dn(e, t) : un(e, t);
  if (o !== s) return !1;
  let c = e instanceof Set,
    l = t instanceof Set;
  if (c && l) return fn(e, t);
  if (c !== l) return !1;
  let u = e instanceof Date,
    d = t instanceof Date;
  if (u && d) return e.getTime() === t.getTime();
  if (u !== d) return !1;
  let f = e instanceof RegExp,
    p = t instanceof RegExp;
  return f && p
    ? e.toString() === t.toString()
    : f === p
      ? on(e) && on(t)
        ? e.equals(t)
        : n
          ? mn(e, t)
          : pn(e, t)
      : !1;
}
function gn(e, t, n = !0) {
  try {
    return hn(e, t, n);
  } catch (e) {
    if (e instanceof Error && /stack|recursion/iu.exec(e.message))
      return (
        console.warn(`Warning: isEqual does not handle circular references.`, e.name, e.message),
        !1
      );
    throw e;
  }
}
function _n(e) {
  return f.useCallback((t) => e[t], [e]);
}
function vn({ api: e, children: t }) {
  return /* @__PURE__ */ O(p_.Provider, { value: e, children: t });
}
function yn() {
  return f.useContext(p_);
}
function bn({ routes: e, children: t }) {
  let n = _n(e),
    r = s(() => ({ getRoute: n }), [n]);
  return /* @__PURE__ */ O(p_.Provider, { value: r, children: t });
}
function xn() {
  let e = yn(),
    t = S(h_),
    n = t?.routeId ?? e.currentRouteId,
    r = t?.routeId ? t.pathVariables : e.currentPathVariables,
    i = t?.routeId ? void 0 : e.currentCanonicalPathVariables,
    a = n ? e.getRoute?.(n) : void 0;
  return s(() => {
    if (n && a) return { ...a, id: n, pathVariables: r, canonicalPathVariables: i };
  }, [i, n, r, a]);
}
function Sn() {
  let e = xn();
  if (e) return `${e.id}-${JSON.stringify(e.pathVariables)}`;
}
function Cn(e) {
  let t = xn(),
    n = f.useRef(t);
  !gn(n.current, t) && t && ((n.current = t), e(t));
}
function wn(e, t) {
  if (t && e) return e.elements && t in e.elements ? e.elements[t] : t;
}
function Tn(e) {
  let t = [`pointerdown`, `pointerup`, `keydown`, `keyup`],
    n = (e) => {
      let n = e.type;
      t.includes(n) && performance.mark(`framer-navigation-input`, { detail: { type: n } });
    };
  for (let r = 0; r < t.length; r++) document.addEventListener(t[r], n, { signal: e });
  return () => {
    for (let e = 0; e < t.length; e++) document.removeEventListener(t[e], n);
  };
}
function En(e) {
  return !(!Number.isInteger(e) || e < 0 || e > x_);
}
function Dn(e) {
  return !(!Number.isInteger(e) || e < 0 || e > b_);
}
function On(e) {
  return Uint8Array.fromBase64(e).buffer;
}
function kn(e) {
  return Uint8Array.from(Buffer.from(e, `base64`)).buffer;
}
function An(e) {
  let t = atob(e),
    n = t.length,
    r = new Uint8Array(n);
  for (let e = 0; e < n; e++) r[e] = t.charCodeAt(e);
  return r.buffer;
}
function jn(e, t) {
  if (!t) return e;
  let n = {};
  for (let r of Object.keys(e)) n[r] = t[r] ?? e[r];
  return n;
}
function Mn(e, t, n) {
  return Nn(JSON.parse(e), t, n);
}
function Nn(e, t, n) {
  let r = jn(D_, n?.operations);
  if (typeof e == `number`) return s(e, !0);
  if (!Array.isArray(e) || e.length === 0) throw Error(`Invalid input`);
  let i = e,
    a = Array(i.length),
    o = null;
  function s(e, n = !1) {
    if (e === -1) return r.fromPrimitive(void 0);
    if (e === -3) return r.fromPrimitive(NaN);
    if (e === -4) return r.fromPrimitive(1 / 0);
    if (e === -5) return r.fromPrimitive(-1 / 0);
    if (e === -6) return r.fromPrimitive(-0);
    if (n || typeof e != `number`) throw Error(`Invalid input`);
    if (e in a) return a[e];
    if (e >= i.length) throw Error(`Invalid input`);
    let c = i[e];
    if (!c || typeof c != `object`) a[e] = r.fromPrimitive(c);
    else if (Array.isArray(c)) {
      if (typeof c[0] == `string`) {
        let n = c[0],
          l = t && Object.hasOwn(t, n) ? t[n] : void 0;
        if (l) {
          let t = c[1];
          if ((typeof t != `number` && (t = i.push(c[1]) - 1), Object.hasOwn(a, t)))
            return (a[e] = l(a[t]));
          if (((o ??= /* @__PURE__ */ new Set()), o.has(t)))
            throw Error(`Invalid circular reference`);
          return (o.add(t), (a[e] = l(s(t))), o.delete(t), a[e]);
        }
        switch (n) {
          case `Date`:
            a[e] = r.fromISOString(c[1]);
            break;
          case `Set`:
            let t = r.createSet();
            a[e] = t;
            for (let e = 1; e < c.length; e += 1) r.addValue(t, s(c[e]));
            break;
          case `Map`:
            let o = r.createMap();
            a[e] = o;
            for (let e = 1; e < c.length; e += 2) r.addEntry(o, s(c[e]), s(c[e + 1]));
            break;
          case `RegExp`:
            a[e] = r.fromRegExpInfo(c[1], c[2]);
            break;
          case `Object`: {
            let t = c[1];
            if (typeof i[t] == `object` && i[t][0] !== `BigInt`) throw Error(`Invalid input`);
            a[e] = r.box(s(t));
            break;
          }
          case `BigInt`:
            a[e] = r.fromPrimitive(BigInt(c[1]));
            break;
          case `null`:
            let l = r.createNullPrototypeObject();
            a[e] = l;
            for (let e = 1; e < c.length; e += 2) {
              let t = c[e];
              if (typeof t != `string`) throw Error(`Cannot parse an object with a non-string key`);
              if (t === `__proto__`)
                throw Error("Cannot parse an object with a `__proto__` property");
              r.set(l, t, s(c[e + 1]));
            }
            break;
          case `Int8Array`:
          case `Uint8Array`:
          case `Uint8ClampedArray`:
          case `Int16Array`:
          case `Uint16Array`:
          case `Float16Array`:
          case `Int32Array`:
          case `Uint32Array`:
          case `Float32Array`:
          case `Float64Array`:
          case `BigInt64Array`:
          case `BigUint64Array`:
          case `DataView`: {
            if (i[c[1]][0] !== `ArrayBuffer`) throw Error(`Invalid data`);
            let t = s(c[1]);
            a[e] = r.fromViewInfo(n, t, c[2], c[3]);
            break;
          }
          case `ArrayBuffer`: {
            let t = c[1];
            if (typeof t != `string`) throw Error(`Invalid ArrayBuffer encoding`);
            a[e] = r.fromArrayBuffer(w_(t));
            break;
          }
          case `URL`:
          case `URLSearchParams`:
          case `Temporal.Duration`:
          case `Temporal.Instant`:
          case `Temporal.PlainDate`:
          case `Temporal.PlainTime`:
          case `Temporal.PlainDateTime`:
          case `Temporal.PlainMonthDay`:
          case `Temporal.PlainYearMonth`:
          case `Temporal.ZonedDateTime`:
            a[e] = r.fromStringValue(n, c[1]);
            break;
          default:
            throw Error(`Unknown type ${n}`);
        }
      } else if (c[0] === -7) {
        let t = c[1];
        if (!Dn(t)) throw Error(`Invalid input`);
        let n = r.createSparseArray(t);
        a[e] = n;
        for (let e = 2; e < c.length; e += 2) {
          let i = c[e];
          if (!En(i) || i >= t) throw Error(`Invalid input`);
          r.set(n, i, s(c[e + 1]));
        }
      } else {
        let t = r.createArray(c.length);
        a[e] = t;
        for (let e = 0; e < c.length; e += 1) {
          let n = c[e];
          n !== -2 && r.set(t, e, s(n));
        }
      }
    } else {
      let t = r.createObject();
      a[e] = t;
      for (let e of Object.keys(c)) {
        if (e === `__proto__`) throw Error("Cannot parse an object with a `__proto__` property");
        r.set(t, e, s(c[e]));
      }
    }
    return a[e];
  }
  return s(0);
}
function Pn(e, t, n = `lazy`) {
  switch ((H.__framer_events?.push([e, Fn(t), n]), e)) {
    case `published_site_click`: {
      let e = t,
        { trackingId: n, href: r } = e;
      n &&
        document.dispatchEvent(
          new CustomEvent(`framer:click`, { detail: { trackingId: n, href: r, ...In(e) } })
        );
      break;
    }
    case `published_site_form_submit`: {
      let e = t,
        { trackingId: n } = e;
      n &&
        document.dispatchEvent(
          new CustomEvent(`framer:formsubmit`, { detail: { trackingId: n, ...In(e) } })
        );
      break;
    }
    case `published_site_pageview`: {
      let e = t;
      document.dispatchEvent(
        new CustomEvent(`framer:pageview`, { detail: { framerLocale: e.framerLocale, ...In(e) } })
      );
      break;
    }
    case `published_site_trigger_invoke`: {
      let e = t,
        { trackingId: n } = e;
      n &&
        document.dispatchEvent(
          new CustomEvent(`framer:triggerinvoke`, { detail: { trackingId: n, ...In(e) } })
        );
      break;
    }
  }
}
function Fn(e) {
  if (!(`controlWebPageId` in e) && !(`abTestingVariantName` in e)) return e;
  let { controlWebPageId: t, abTestingVariantName: n, ...r } = e;
  return r;
}
function In({ abTestId: e, webPageId: t, controlWebPageId: n, abTestingVariantName: r }) {
  return {
    abTestId: e,
    abTestingVariantId: n === void 0 ? void 0 : (t ?? void 0),
    abTestingVariantName: n === void 0 ? void 0 : r,
    webPageId: n ?? t,
  };
}
function Ln(e) {
  return R(e) && (e === `` || O_.test(e));
}
function Rn() {
  return {
    [k_.QueryCache]: /* @__PURE__ */ new Map(),
    [k_.CollectionUtilsCache]: /* @__PURE__ */ new Map(),
    [k_.ServerDatabaseClient]: /* @__PURE__ */ new Map(),
  };
}
function zn() {
  if (!bt) return;
  if (A_ !== void 0) return A_;
  let e = document.getElementById(`__framer__handoverData`);
  if (e) {
    try {
      A_ = Mn(e.text) ?? Rn();
    } catch (e) {
      ((A_ = Rn()), console.warn(`Failed to parse handover data. Falling back to network.`, e));
    }
    return (
      Ct(() => {
        (e?.remove(), (e = null));
      }),
      A_
    );
  }
}
function Bn(e, t) {
  if (
    (console.warn(
      $e(
        `Failed to resolve raw query result from DOM during hydration for: ${t}. This might make the page load slightly slower.`
      )
    ),
    Math.random() < 0.01)
  ) {
    let t = e instanceof Error && typeof e.stack == `string` ? e.stack : null;
    Pn(`published_site_load_error`, { message: String(e), stack: t });
  }
}
function Vn(e, t) {
  let n = zn();
  return n ? n[e].has(t) : !1;
}
function Hn(e, t) {
  let n = zn();
  if (!n) return;
  let r = n[e];
  if (!r.has(t)) return;
  let i = r.get(t);
  return (r.delete(t), i);
}
function Un(e) {
  return e?.id ?? `default`;
}
function Wn(e, t, n, r) {
  return `${e}|${t}|${n}|${r}`;
}
function Gn(e) {
  return (t) => {
    if (!e) return;
    let n = e[t];
    if (!n) return;
    if (P_.has(n)) return P_.get(n);
    let r = new I_(n, t);
    return (P_.set(n, r), r);
  };
}
function Kn({ children: e, collectionUtils: t }) {
  let n = s(() => ({ get: Gn(t) }), [t]);
  return /* @__PURE__ */ O(F_.Provider, { value: n, children: e });
}
function qn() {
  return S(F_);
}
function Jn({ client: e, children: t }) {
  return /* @__PURE__ */ O(L_.Provider, { value: e, children: t });
}
function Yn() {
  return S(L_);
}
function Xn(e) {
  return new Promise((t) => {
    setTimeout(t, e);
  });
}
function Zn() {
  return d === void 0 ? void 0 : d;
}
function Qn() {
  let e = Zn();
  return e ? z_.test(e.platform) : !1;
}
function $n() {
  let e = Zn();
  return e
    ? B_.test(e.platform)
      ? !0
      : V_.test(e.platform) && e.maxTouchPoints != null && e.maxTouchPoints > 2
    : !1;
}
function er() {
  return Qn() || $n();
}
function tr() {
  let e = Zn();
  return e ? H_.test(e.userAgent) : !1;
}
function nr() {
  let e = Zn();
  return e ? U_.test(e.userAgent) && W_.test(e.vendor) && !tr() : !1;
}
function rr() {
  let e = Zn();
  return e ? G_.test(e.userAgent) && K_.test(e.vendor) : !1;
}
function ir() {
  let e = Zn();
  return e ? q_.test(e.userAgent) : !1;
}
function ar() {
  return typeof document == `object`;
}
function or() {
  let e = Zn();
  if (!e) return -1;
  let t = J_.exec(e.userAgent);
  return t?.[1] ? parseFloat(t[1]) : -1;
}
function sr() {
  let e = Zn();
  return e ? Y_.test(e.userAgent) : !1;
}
function cr() {
  return !1;
}
function lr(e) {
  return er() ? e.metaKey : e.ctrlKey;
}
function ur() {}
async function dr() {}
function fr(e) {
  return typeof e == `function` ? e() : e;
}
function pr(e, t) {
  return $_[e] > $_[t];
}
function mr() {
  if (typeof scheduler < `u`) return scheduler;
}
function hr(e, t) {
  let n = e?.priority,
    r = mr();
  return n === `background`
    ? (t?.() ?? Xn(1))
    : r?.yield
      ? r.yield(e).catch(ur)
      : r?.postTask
        ? r.postTask(ur, e).catch(ur)
        : t
          ? t()
          : n === `user-blocking`
            ? e1
            : Xn(0);
}
function gr(e, t, n) {
  let r = -1 / 0,
    i,
    a = /* @__PURE__ */ new Set();
  function o() {
    for (let e of a) e();
    a.clear();
  }
  function s() {
    return document.hidden ? (o(), !0) : !1;
  }
  function c() {
    ar() && (document.addEventListener(`visibilitychange`, s), j.addEventListener(`pagehide`, o));
  }
  function l(n) {
    return new Promise((r) => {
      (setTimeout(r, t1),
        e(() => {
          hr(n, t).then(r);
        }));
    });
  }
  function u(e) {
    return ar()
      ? new Promise((t) => {
          let n = !0,
            r = () => {
              n && ((n = !1), a.delete(r), t());
            };
          (a.add(r), s() || c(), e.then(r, r));
        })
      : e;
  }
  function d(e, n) {
    let { continueAfter: r, ensureContinueBeforeUnload: i, ...a } = e,
      o = (n ?? r === `paint`) ? l(a) : hr(a, t);
    return i ? u(o) : o;
  }
  function f(e, t, n) {
    n && e.pendingPaintYieldCount++;
    let a = d(t, n),
      o = t.signal,
      s = !0,
      c = (t) => {
        s &&
          ((s = !1),
          o?.removeEventListener(`abort`, l),
          t && (r = performance.now()),
          n && e.pendingPaintYieldCount--,
          i === e && e.pendingPaintYieldCount === 0 && (i = void 0));
      },
      l = () => c(!1);
    return (
      o?.aborted ? l() : o?.addEventListener(`abort`, l, { once: !0 }),
      a.then(
        () => c(!0),
        () => c(!0)
      ),
      a
    );
  }
  function p(e, t) {
    let a = i;
    if (!a) {
      let n = performance.now(),
        o = t ?? (e.priority === `user-blocking` ? X_ : Z_),
        s = ar() && document.hidden ? Q_ : o;
      if (n - r < s) return;
      ((a = { pendingPaintYieldCount: 0 }), (i = a));
    }
    let o = e.continueAfter === `paint` && (a.pendingPaintYieldCount > 0 || n?.() !== !1);
    return f(a, e, o);
  }
  function m(e) {
    let { batch: n, batchDuration: r, ...i } = e ?? {};
    return !ar() && !t ? (n ? void 0 : e1) : n ? p(i, r) : d(i);
  }
  return m;
}
function _r(e, t = !1) {
  let n = ``;
  if (j !== void 0) {
    if (t) n = j.location.search;
    else {
      let e = j.history?.state?.queryParamBackAnchorSearch;
      n = e === void 0 ? j.location.search : e === `` ? `` : `?${e}`;
    }
  }
  return n ? vr(n, e) : e;
}
function vr(e, t) {
  let n = t.indexOf(`#`),
    r = n === -1 ? t : t.substring(0, n),
    i = n === -1 ? `` : t.substring(n),
    a = r.indexOf(`?`),
    o = a === -1 ? r : r.substring(0, a),
    s = a === -1 ? `` : r.substring(a),
    c = new URLSearchParams(s),
    l = new URLSearchParams(e);
  for (let [e, t] of l) c.has(e) || (e !== i1 && c.append(e, t));
  let u = c.toString();
  return u === `` ? r + i : o + `?` + u + i;
}
async function yr(e, t, n, r, i, a, o) {
  let s = e,
    c = !1,
    l = { ...a },
    u = Array.from(s.matchAll(a1)),
    d = await Promise.all(
      u.map(async (e) => {
        let s = e?.[0],
          u = e?.[1];
        if (!s || !u) throw Error(`Failed to replace path variables: unexpected regex match group`);
        let d = a[u];
        if (!d || !R(d)) throw Error(`No slug found for path variable ${u}`);
        let f = o?.get(i);
        if (!f || !t) return d;
        let p = f.getRecordIdBySlug(d, t),
          m = Ze(p) ? await p : p;
        if (!m) return d;
        let h = f.getSlugByRecordId(m, n),
          g = Ze(h) ? await h : h;
        if (!g) {
          c = !0;
          let e = f.getSlugByRecordId(m, r),
            t = Ze(e) ? await e : e;
          return (t && (l[u] = t), t ?? d);
        }
        return ((l[u] = g), g);
      })
    ),
    f = 0,
    p = ``,
    m = !1;
  for (let e = 0; e < u.length; e++) {
    let t = u[e],
      n = d[e];
    t &&
      n &&
      ((p += s.substring(f, t.index)),
      (f = (t.index ?? 0) + (t[0]?.length ?? 0)),
      (p += d[e]),
      (m = !0));
  }
  return (
    m && ((p += s.substring(f)), (s = p)),
    { path: s, pathVariables: l, isMissingInLocale: c }
  );
}
function br(e, t) {
  return t ? `/${t}${e}` : e;
}
async function xr({
  currentLocale: e,
  nextLocale: t,
  defaultLocale: n,
  route: r,
  pathVariables: i,
  collectionUtils: a,
  preserveQueryParams: o,
}) {
  let { path: s, pathLocalized: c } = r,
    l = c?.[t.id] ?? s,
    u = { path: l, pathVariables: i, isMissingInLocale: !1 };
  if (!l) return u;
  if (i && r.collectionId)
    try {
      u = await yr(l, e, t, n, r.collectionId, i, a);
    } catch {}
  return (
    u.path !== void 0 && (u.path = br(u.path, t.slug)),
    o && u.path && (u.path = _r(u.path, !0)),
    u
  );
}
async function Sr({ activeLocale: e, collectionUtils: t, currentRoute: n, pathVariables: r }) {
  let i = n?.collectionId;
  if (!i) return;
  let a = t?.get(i);
  if (!a || !r || !n?.path) return;
  let o = Array.from(n.path.matchAll(a1)).at(-1)?.[1];
  if (!o) return;
  let s = r[o];
  if (R(s)) return a.getRecordIdBySlug(s, e ?? void 0);
}
async function Cr({ activeLocale: e, collectionUtils: t, currentRoute: n, pathVariables: r }) {
  if (!e || e.id === "default") return;
  let i = n?.collectionId;
  if (!i) return;
  let a = t?.get(i);
  if (!a?.getContentLocaleIdByRecordId) return;
  let o = await Sr({ activeLocale: e, collectionUtils: t, currentRoute: n, pathVariables: r });
  if (o) return a.getContentLocaleIdByRecordId(o, e);
}
async function wr({
  activeLocale: e,
  defaultLocale: t,
  collectionUtilsCache: n,
  locales: r,
  pathVariables: i,
  route: a,
  routeId: o,
}) {
  if (!e || !a) return {};
  let s =
      (await Cr({ activeLocale: e, collectionUtils: n, currentRoute: a, pathVariables: i })) ??
      a.canonicalLocaleIdByLocaleId?.[e.id],
    c = s ? r.find(({ id: e }) => e === s) : void 0;
  if (!c || c.id === e.id) return { contentLocaleId: s };
  let { pathVariables: l } = await xr({
    currentLocale: e,
    nextLocale: c,
    defaultLocale: t,
    route: a,
    routeId: o,
    pathVariables: i,
    collectionUtils: n,
    preserveQueryParams: !1,
  });
  return gn(l ?? {}, i ?? {}, !1)
    ? { contentLocaleId: s }
    : { contentLocaleId: s, canonicalPathVariables: l };
}
function Tr() {
  return f.useContext(c1);
}
function Er() {
  return Tr().activeLocale?.code ?? `en-US`;
}
function Dr() {
  let e = qn(),
    t = Yn(),
    { getRoute: n } = yn(),
    { activeLocale: r, locales: i } = Tr();
  return C(
    (a, o, s) => {
      if (!a || !n) return;
      let c = n(a),
        { pathVariables: l } = o;
      return kr(
        c,
        {
          routeId: a,
          pathVariables: l,
          locale: o.locale ?? r ?? void 0,
          locales: i,
          collectionUtils: e,
          serverDatabaseClient: t,
        },
        s
      );
    },
    [n, e, t, r, i]
  );
}
function Or(e, t = !0) {
  let n = Dr();
  h(() => {
    if (t && u1) for (let t of e) n(t, {});
  }, [e, t, n]);
}
async function kr(e, t, n = {}) {
  if (!u1 || !e) return;
  let { priority: r = `background`, yieldBeforePreload: i = !0, shouldLoadRouteData: a = !0 } = n,
    o = e.page;
  if (!o || !tn(o)) return;
  let s = a && !!t;
  if (!o.getStatus().hasLoaded || s) {
    i && (await r1({ priority: r }));
    try {
      let n = await o.preload();
      s && t && n && (await Ar(n, e, t, r));
    } catch {}
  }
}
async function Ar(e, t, n, r) {
  let i = e.loader;
  if (!i?.load) return;
  let { canonicalPathVariables: a } = await wr({
      activeLocale: n.locale ?? null,
      defaultLocale: n.locales?.find((e) => e.id === __),
      collectionUtilsCache: n.collectionUtils,
      locales: n.locales ?? [],
      pathVariables: n.pathVariables,
      route: t,
      routeId: n.routeId,
    }),
    o = {
      signal: n.signal ?? new AbortController().signal,
      pathVariables: n.pathVariables ?? {},
      canonicalPathVariables: a,
      routeId: n.routeId,
      locale: n.locale,
      priority: r,
      collectionUtils: n.collectionUtils,
      serverDatabaseClient: n.serverDatabaseClient,
    };
  try {
    await i.load({}, o);
  } catch {}
}
function jr() {
  if (d1) return;
  d1 = !0;
  let e = !1,
    t = () => {
      e = !0;
    };
  (j.addEventListener(`popstate`, t, { once: !0 }),
    queueMicrotask(() => {
      if ((j.removeEventListener(`popstate`, t), e)) {
        let e = `Popstate called synchronously during pushState(). Please report this to the Framer team.`;
        (console.error(e), Pn(`published_site_load_recoverable_error`, { message: e }));
      }
    }));
}
function Mr({ children: e, value: t }) {
  return /* @__PURE__ */ O(f1.Provider, { value: t, children: e });
}
function Nr() {
  return f.useContext(f1);
}
function Pr(e, t, { global: n, routes: r }) {
  return r[e]?.[t] || n;
}
function Fr(e) {
  let t = p1,
    n = e.next(0),
    r = [n.value];
  for (; !n.done && t < m1; ) ((n = e.next(t)), r.push(n.value), (t += p1));
  return (
    r.length === 1 && r.push(n.value),
    { easing: `linear(${r.join(`,`)})`, duration: t - p1 }
  );
}
function Ir(e) {
  return [parseFloat(e), e.endsWith(`px`) ? `px` : `%`];
}
function Lr(e) {
  let { innerWidth: t, innerHeight: n } = j,
    [r, i] = Ir(e.x),
    [a, o] = Ir(e.y);
  return { x: i === `px` ? r : (r / 100) * t, y: o === `px` ? a : (a / 100) * n };
}
function Rr(e) {
  let [t, n] = Ir(e);
  return n === `px` ? `calc(100% - ${t}px)` : `${100 - t}%`;
}
function zr(e) {
  let { x: t, y: n } = Lr(e);
  return Math.hypot(Math.max(t, j.innerWidth - t), Math.max(n, j.innerHeight - n));
}
function Br(e, t, n, r) {
  let i = `
      opacity: ${e.opacity};
      transform: translate(${e.x}, ${e.y}) scale(${e.scale}) rotateX(${e.rotateX}deg) rotateY(${e.rotateY}deg) rotateZ(${e.rotate}deg);
    `;
  return (e.mask && (i += r?.makeKeyframe?.(e.mask, t, n) || ``), i);
}
function Vr(e) {
  return e ? g1[e] : void 0;
}
function Hr(e, { transition: t, ...n }) {
  let r = `view-transition-` + e,
    i = { duration: `0s`, easing: `linear` };
  if (t.type === `tween`)
    ((i.duration = t.duration + `s`), (i.easing = `cubic-bezier(${t.ease.join(`,`)})`));
  else if (Ur(t)) {
    let { easing: e, duration: n } = Fr(
      ie({ keyframes: [0, 1], ...Wr(t), restDelta: 0.001, restSpeed: 1e-4 })
    );
    ((i.duration = n + `ms`), (i.easing = e));
  }
  let a = Vr(n?.mask?.type),
    o = Br(n, `start`, e, a),
    s = Br({ ..._1, mask: n.mask }, `end`, e, a);
  return (
    e === `exit` && ([o, s] = [s, o]),
    `
        ${n.mask && a?.makePropertyRules ? a.makePropertyRules(n.mask) : ``}

        @keyframes ${r} {
            0% {
                ${o}
            }

            100% {
                ${s}
            }
        }

        ::view-transition-${e === `enter` ? `new` : `old`}(root) {
            animation-name: ${r};
            animation-duration: ${i.duration};
            animation-delay: ${t.delay}s;
            animation-timing-function: ${i.easing};
            animation-fill-mode: both;
            ${n.mask && a?.makeStyles ? a.makeStyles(n.mask, e) : ``}
        }
    `
  );
}
function Ur(e) {
  return e.type === `spring`;
}
function Wr(e) {
  return e.durationBasedSpring
    ? { duration: e.duration * 1e3, bounce: e.bounce }
    : { stiffness: e.stiffness, damping: e.damping, mass: e.mass };
}
function Gr({ exit: e = y1, enter: t }) {
  let n = document.createElement(`style`);
  n.id = v1;
  let r = `
        @media (prefers-reduced-motion) {
            ::view-transition-group(*),
            ::view-transition-old(*),
            ::view-transition-new(*) {
                animation: none !important;
            }
        }
    `;
  ((e.mask || t.mask || e.opacity || t.opacity || e.transition.delay || t.transition.delay) &&
    (r += `
            ::view-transition-old(*),
            ::view-transition-new(*) {
                mix-blend-mode: normal;
            }
        `),
    (r += `
        ::view-transition-old(*),
        ::view-transition-new(*) {
            backface-visibility: hidden;
        }
    `),
    (r += Hr(`exit`, e)),
    (r += Hr(`enter`, t)),
    (n.textContent = r),
    document.head.appendChild(n));
}
function Kr() {
  Ct(() => {
    L.render(() => {
      performance.mark(`framer-vt-remove`);
      let e = document.getElementById(v1);
      e && document.head.removeChild(e);
    });
  });
}
function qr() {
  return !!document.startViewTransition;
}
function Jr(e) {
  return new Promise((t) => {
    L.render(() => {
      (performance.mark(`framer-vt-style`), Gr(e), t());
    });
  });
}
async function Yr(e, t, n) {
  if (!qr()) {
    e();
    return;
  }
  if ((await Jr(t), n?.aborted)) return;
  performance.mark(`framer-vt`);
  let r = document.startViewTransition(async () => {
    (performance.mark(`framer-vt-freeze`),
      n?.aborted || (n?.addEventListener(`abort`, () => r.skipTransition()), await e()));
  });
  return (
    r.updateCallbackDone
      .then(() => {
        performance.mark(`framer-vt-unfreeze`);
      })
      .catch(b1),
    Promise.all([r.ready, r.finished])
      .then(() => {
        (performance.mark(`framer-vt-finished`), Kr());
      })
      .catch(b1),
    r
  );
}
function Xr() {
  let e = Nr(),
    t = A(void 0);
  return (
    h(() => {
      t.current &&= (t.current(), void 0);
    }),
    C(
      (n, r, i, a) => {
        let o = Pr(n, r, e);
        if (o) {
          let e = new Promise((e) => {
            t.current = e;
          });
          return Yr(
            async () => {
              (i(), await e);
            },
            o,
            a
          );
        }
        i();
      },
      [e]
    )
  );
}
function Zr(e, t) {
  Ct(() => {
    let n = new URL(e, t);
    n.search = ``;
    let r = document.querySelector(S1);
    if (r) {
      r.setAttribute(`href`, n.toString());
      return;
    }
    let i = document.querySelector(x1),
      a = i?.getAttribute(`href`);
    if (!i || !a) return;
    let o = new URL(a, document.baseURI);
    ((o.hash = n.hash), i.setAttribute(`href`, o.toString()));
  });
}
function Qr(e, t) {
  Ct(() => {
    let n = document.querySelector(x1);
    if (!e || document.querySelector(S1)) {
      n?.remove();
      return;
    }
    let r = new URL(e, t ?? document.baseURI);
    ((r.search = ``), (r.hash = j.location.hash));
    let i = n ?? document.createElement(`link`);
    (i.setAttribute(`rel`, `canonical`),
      i.setAttribute(`data-framer-generated-canonical`, ``),
      i.setAttribute(`href`, r.toString()),
      document.head.append(i));
  });
}
function $r(e) {
  Ct(() => {
    let t = Array.from(
      document.querySelectorAll(`link[rel='alternate'][hreflang][data-framer-generated-hreflang]`)
    );
    if (document.querySelector(S1)) {
      for (let e of t) e.remove();
      return;
    }
    let n = /* @__PURE__ */ new Map();
    for (let e of t) {
      let t = e.getAttribute(`hreflang`);
      t && n.set(t, e);
    }
    let r = /* @__PURE__ */ new Set();
    for (let { href: t, hrefLang: i } of e) {
      r.add(i);
      let e = n.get(i) ?? document.createElement(`link`);
      (e.setAttribute(`rel`, `alternate`),
        e.setAttribute(`data-framer-generated-hreflang`, ``),
        e.setAttribute(`href`, t),
        e.setAttribute(`hreflang`, i),
        document.head.append(e));
    }
    for (let e of t) {
      let t = e.getAttribute(`hreflang`);
      (t && r.has(t)) || e.remove();
    }
  });
}
function ei(e, t, r, i = n) {
  i(() => {
    let t = async (e) => (await r1({ ...r, continueAfter: `paint` }), e()),
      n = t(e);
    return () => {
      (async () => {
        let e = await n;
        e && t(e);
      })();
    };
  }, t);
}
function ti(e) {
  let t = A(/* @__PURE__ */ new Set());
  return (
    ei(
      () => {
        for (let e of t.current) e();
        t.current.clear();
      },
      void 0,
      { priority: `user-blocking` }
    ),
    C(
      (n) => {
        let r,
          i = new Promise((e) => {
            ((r = e), t.current.add(e));
          });
        if (!e) return { promise: i, measureDetail: n, ignore: null };
        let a = `${e}-start`,
          o = `${e}-end`,
          s = !1;
        return (
          performance.mark(a),
          i
            .finally(() => {
              s || (performance.mark(o), performance.measure(e, { start: a, end: o, detail: n }));
            })
            .catch((e) => {
              console.error(e);
            }),
          {
            promise: i,
            measureDetail: n,
            ignore: () => {
              ((s = !0), r && (t.current.delete(r), r()));
            },
          }
        );
      },
      [e]
    )
  );
}
function ni(e) {
  return z(e) && `routeId` in e;
}
function ri(e = j.history.state) {
  return ni(e) ? e : void 0;
}
function ii(e) {
  return e?.entryId;
}
function ai(e) {
  w1 = e;
}
function oi() {
  return w1;
}
function si() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}
function ci(e, t) {
  return li(e, ii(e) ?? ii(t));
}
function li(e, t = si()) {
  return { ...e, entryId: t };
}
function ui(e, t) {
  (performance.mark(`framer-history-replace`), ai(ci(e, ri())), t && Zr(t, j.location.href));
  let n =
    !t || t === j.location.href
      ? j.History.prototype.replaceState.bind(j.history)
      : j.history.replaceState.bind(j.history);
  try {
    n(w1, ``, t);
  } catch {}
}
function di(e) {
  (performance.mark(`framer-history-replace`),
    ai(li(e)),
    History.prototype.replaceState.call(j.history, w1, ``, void 0));
}
function fi(e, t) {
  (performance.mark(`framer-history-push`), ai(li(e)), Zr(t, j.location.href), jr());
  try {
    j.history.pushState(w1, ``, t);
  } catch {}
}
function pi({
  disabled: e,
  routes: t,
  routeId: r,
  initialPathVariables: i,
  initialLocaleId: a,
  initialContentLocaleId: o,
  initialCanonicalPathVariables: s,
}) {
  let c = A(!1),
    l = A();
  return (
    n(() => {
      if (e || c.current) return;
      c.current = !0;
      let n = ri();
      if (n && t[n.routeId]?.page) {
        let e = performance.getEntriesByType?.(`navigation`)[0];
        if (e?.type === `back_forward` && new URL(e.name).pathname !== j.location.pathname) {
          l.current = n;
          return;
        }
      }
      performance.mark(`framer-history-set-initial-state`);
      let u = j.location.hash ? j.location.hash.slice(1) : void 0;
      ui({
        ...n,
        routeId: r,
        hash: u,
        pathVariables: i,
        localeId: a,
        contentLocaleId: o,
        canonicalPathVariables: s,
      });
    }, []),
    l
  );
}
function mi(e, t, r, i) {
  let a = Xr(),
    o = ti(`framer-route-change`),
    { onHistoryTraversal: s, usesCustomScrollRestoration: c } = e,
    l = c ? `manual` : `after-transition`,
    u = A(void 0),
    d = C(() => {
      (u.current?.resolve(), (u.current = void 0));
    }, []),
    f = C(
      async ({ state: e }) => {
        if (!ni(e)) return;
        let n = o({ popstate: !0 }),
          i = Tn();
        (n.promise.finally(i), ii(oi()) !== (ii(e) ?? ii(ri())) && s(), ai(e));
        let {
            routeId: c,
            hash: u,
            pathVariables: f,
            localeId: p,
            contentLocaleId: m,
            canonicalPathVariables: h,
          } = e,
          g = R(u) ? u : j.location.hash ? j.location.hash.slice(1) : void 0,
          _ = !1,
          v = () => {
            _ ||=
              (r(
                c,
                R(p) ? p : void 0,
                g,
                j.location.pathname + j.location.search + j.location.hash,
                z(f) ? f : void 0,
                m,
                h,
                !0,
                n,
                !1
              ),
              !0);
          },
          y = l === `after-transition`;
        (await Promise.resolve(a(t.current, c, v))
          .then((e) => e?.updateCallbackDone)
          .catch(v)
          .finally(() => {
            y || d();
          }),
          await n.promise,
          y && d(),
          await j.navigation?.transition?.finished.catch(yt),
          C1(),
          Zr(j.location.href));
      },
      [t, o, s, d, r, a, l]
    ),
    p = C(
      (e) => {
        e.navigationType === `traverse` &&
          e.canIntercept &&
          ni(e.destination?.getState()) &&
          e.intercept({
            async handler() {
              (await new Promise((e, t) => {
                u.current = { resolve: e, reject: t };
              }),
                (u.current = void 0));
            },
            scroll: l,
          });
      },
      [l]
    );
  n(() => {
    if (
      (j.addEventListener(`popstate`, f),
      T1 && j.navigation.addEventListener(`navigate`, p),
      i?.current)
    ) {
      let e = i.current;
      ((i.current = void 0), f({ state: e }));
    }
    return () => {
      (j.removeEventListener(`popstate`, f), T1 && j.navigation.removeEventListener(`navigate`, p));
    };
  }, [f, i, p]);
}
async function hi(e) {
  return (
    (await fetch(e, { method: `HEAD`, redirect: `manual` })).type === `opaqueredirect` &&
    ((j.location.href = j.location.origin + e), !0)
  );
}
function gi() {
  let e = qn();
  return C((t) => _i({ ...t, collectionUtils: e }), [e]);
}
async function _i({ sitePrefix: e, ...t }) {
  let n = await xr(t);
  if (n) {
    try {
      localStorage.preferredLocale = t.nextLocale.code;
    } catch {}
    try {
      if (!R(n.path)) throw Error(`Expected result.path to be a string`);
      if (
        (n.isMissingInLocale ||
          (t.route.includedLocales && !t.route.includedLocales.includes(t.nextLocale.id))) &&
        (await hi(e + n.path))
      )
        return;
    } catch {}
    return n;
  }
}
function vi(e) {
  let t = A(Promise.resolve()),
    n = A(),
    r = C(
      (r) => {
        if (r.navigationType === `traverse` || !r.canIntercept) return;
        let i = n.current;
        (i?.signal.addEventListener(`abort`, () => {
          i.abort(`user aborted`);
        }),
          r.intercept({ handler: () => t.current, scroll: e ? `manual` : `after-transition` }));
      },
      [e]
    );
  return C(
    (e, i, a) => {
      T1
        ? ((t.current = e),
          (n.current = i),
          j.navigation.addEventListener(`navigate`, r),
          a?.(),
          e.finally(() => {
            t.current === e &&
              ((n.current = void 0), j.navigation.removeEventListener(`navigate`, r));
          }))
        : a?.();
    },
    [r]
  );
}
function yi(e) {
  let t = 0,
    n = e.length;
  for (; t < n && e[t] === `-`; ) t++;
  for (; n > t && e[n - 1] === `-`; ) n--;
  return e.slice(t, n);
}
function bi(e) {
  return yi(e.trim().toLowerCase().replace(E1, `-`));
}
function xi({ children: e, value: t }) {
  return /* @__PURE__ */ O(O1.Provider, { value: t, children: e });
}
function Si() {
  return S(O1);
}
function Ci(e, t) {
  let n = k(() => ({ inputs: t, result: e() }))[0],
    r = A(!0),
    i = A(n),
    a =
      r.current || (t && i.current.inputs && gn(t, i.current.inputs, !1))
        ? i.current
        : { inputs: t, result: e() };
  return (
    h(() => {
      ((r.current = !1), (i.current = a));
    }, [a]),
    a.result
  );
}
function wi(e, t) {
  return Ci(() => e, t);
}
function Ti() {
  return j.location.search;
}
function Ei() {
  return ``;
}
function Di(e) {
  return (
    A1.add(e),
    j.addEventListener(`popstate`, e),
    () => {
      (A1.delete(e), j.removeEventListener(`popstate`, e));
    }
  );
}
function Oi() {
  for (let e of A1) e();
}
function ki({ children: e, routerRenderKey: t, currentRouteId: n, isNavigationCommitPending: r }) {
  let i = Si() === `preview`,
    [a, o] = k({ routeId: n, search: `` });
  i && a.routeId !== n && o({ routeId: n, search: `` });
  let s = a.search,
    c = A(t);
  k1(() => {
    c.current = t;
  }, [t]);
  let d = l(Di, Ti, Ei),
    f = ne(d),
    p = t !== ne(t),
    m = i ? s : p ? d : f,
    h = C(
      async (e) => {
        if (i) {
          u(() => {
            o((t) =>
              t.routeId === n
                ? { routeId: n, search: e(new URLSearchParams(t.search)).toString() }
                : t
            );
          });
          return;
        }
        let a = r(),
          s = t;
        if ((await r1({ continueAfter: `paint` }), a || r() || c.current !== s)) return;
        let l = ri();
        if (!l) return;
        let d = new URL(j.location.href),
          f = e(d.searchParams).toString();
        d.search = f;
        let p = l.queryParamBackAnchorSearch,
          m = j.location.search.slice(1),
          h = p === void 0 && f !== m,
          g = p !== void 0 && f === p,
          _ = { ...l, queryParamBackAnchorSearch: g ? void 0 : (p ?? (h ? m : void 0)) },
          v = d.toString();
        (h || g ? fi(_, v) : ui(_, v), Oi());
      },
      [n, r, i, t]
    ),
    g = Ci(() => ({ urlSearchParams: new URLSearchParams(m), replaceSearchParams: h }), [m, h]);
  return /* @__PURE__ */ O(j1.Provider, { value: g, children: e });
}
function Ai(e, t) {
  if (!e.startsWith(`/`) || !t.startsWith(`/`))
    throw Error(`from/to paths are expected to be absolute`);
  let [n] = ji(e),
    [r, i] = ji(t),
    a = Mi(n, r);
  return (
    a === `` && (a = `.`),
    !a.startsWith(`.`) && !a.startsWith(`/`) && (a = `./` + a),
    a + `/` + i
  );
}
function ji(e) {
  let t = e.lastIndexOf(`/`);
  return [e.substring(0, t + 1), e.substring(t + 1)];
}
function Mi(e, t) {
  if (e === t || ((e = `/` + Ni(e)), (t = `/` + Ni(t)), e === t)) return ``;
  let n = e.length,
    r = n - 1,
    i = t.length - 1,
    a = r < i ? r : i,
    o = -1,
    s = 0;
  for (; s < a; s++) {
    let n = P1(e, 1 + s);
    if (n !== P1(t, 1 + s)) break;
    n === N1 && (o = s);
  }
  if (s === a) {
    if (i > a) {
      if (P1(t, 1 + s) === N1) return I1(t, 1 + s + 1);
      if (s === 0) return I1(t, 1 + s);
    } else r > a && (P1(e, 1 + s) === N1 ? (o = s) : s === 0 && (o = 0));
  }
  let c = ``;
  for (s = 1 + o + 1; s <= n; ++s)
    (s === n || P1(e, s) === N1) && (c += c.length === 0 ? `..` : `/..`);
  return `${c}${I1(t, 1 + o)}`;
}
function Ni(e) {
  let t = ``,
    n = 0,
    r = -1,
    i = 0,
    a = 0;
  for (let o = 0; o <= e.length; ++o) {
    if (o < e.length) a = P1(e, o);
    else if (R1(a)) break;
    else a = N1;
    if (R1(a)) {
      if (r !== o - 1 && i !== 1) {
        if (i === 2) {
          if (t.length < 2 || n !== 2 || P1(t, t.length - 1) !== M1 || P1(t, t.length - 2) !== M1) {
            if (t.length > 2) {
              let e = F1(t, L1);
              (e === -1 ? ((t = ``), (n = 0)) : ((t = I1(t, 0, e)), (n = t.length - 1 - F1(t, L1))),
                (r = o),
                (i = 0));
              continue;
            }
            if (t.length !== 0) {
              ((t = ``), (n = 0), (r = o), (i = 0));
              continue;
            }
          }
        } else
          (t.length > 0 ? (t += `${L1}${I1(e, r + 1, o)}`) : (t = I1(e, r + 1, o)),
            (n = o - r - 1));
      }
      ((r = o), (i = 0));
    } else a === M1 && i !== -1 ? ++i : (i = -1);
  }
  return t;
}
function Pi(e) {
  if (!e) return ``;
  let t;
  try {
    t = new URL(e);
  } catch {
    return ``;
  }
  return t.pathname === `/` || j.location.origin !== t.origin
    ? ``
    : t.pathname.endsWith(`/`)
      ? t.pathname.slice(0, -1)
      : t.pathname;
}
function Fi(e, t) {
  let n = e.replace(a1, (e, n) => t[n] ?? e);
  if (!n.includes(`:`)) return n;
}
function Ii(e, t, n) {
  let r = Object.assign({}, t.elements, n);
  if (e.startsWith(`:`)) {
    let n = e.slice(1),
      i = t.elementPatterns?.[n];
    if (i) return Fi(i, r);
  }
  if (e.includes(`:`)) return Fi(e, r);
  let i = t.elements?.[e];
  return i ? Fi(i, r) : e;
}
function Li(
  e,
  {
    currentRoutePath: t,
    currentRoutePathLocalized: n,
    currentPathVariables: r,
    hash: i,
    pathVariables: a,
    hashVariables: o,
    relative: s = !0,
    preserveQueryParams: c,
    onlyHash: l = !1,
    siteCanonicalURL: u,
    localeId: d,
    localeSlug: f,
  }
) {
  let p;
  if ((i && e && (p = Ii(i, e, o)), l)) return p ?? ``;
  let m = t ?? `/`;
  (n && d && (m = n[d] ?? m), r && (m = m.replace(a1, (e, t) => String(r[t] || e))));
  let h = (d ? e?.pathLocalized?.[d] : void 0) ?? e?.path ?? `/`;
  a && (h = h.replace(a1, (e, t) => String(a[t] || e)));
  let g = !!(m === h && p),
    _ = !g && a !== void 0 && t !== void 0 && e?.path !== void 0 && t === e.path && m !== h;
  if (s) {
    if (g) return `#${p}`;
    if (z1.has(m) && j !== void 0) {
      let e = Pi(u);
      h = Ai(j.location.pathname, e + h);
    } else h = Ai(m, h);
  } else h = br(h, f);
  let v = g || _;
  return ((c || v) && (h = _r(h, v)), p && (h = `${h}#${p}`), h);
}
function Ri(e, t) {
  let n = document.currentScript?.parentElement;
  n &&
    n.addEventListener(`submit`, (r) => {
      n.hasAttribute(e) || (r.preventDefault(), n.setAttribute(t, ``));
    });
}
function zi() {
  return `(${Ri.toString()})("${H1}","${U1}")`;
}
function Bi(e, t) {
  h(() => {
    let n = e.current;
    if (!n || (n.setAttribute(H1, ``), !n.hasAttribute(U1))) return;
    n.removeAttribute(U1);
    let r = !1;
    return (
      queueMicrotask(() => {
        r || (n.reportValidity() && t(n));
      }),
      () => {
        r = !0;
      }
    );
  }, []);
}
function Vi() {
  let e = new Event(`change`, { bubbles: !0 });
  return ((e[B1] = 1), e);
}
function Hi() {
  let e = new MouseEvent(`click`, { bubbles: !0 });
  return ((e[B1] = 1), e);
}
function Ui(e) {
  return e instanceof HTMLInputElement && (e.type === `checkbox` || e.type === `radio`)
    ? `checked`
    : `value`;
}
function Wi(e) {
  return B1 in e && e[B1] === 1;
}
function Gi(e) {
  return V1 in e.nativeEvent && e.nativeEvent[V1] === 1;
}
function Ki(e) {
  let t = A(!1),
    n = A(null),
    r = l(wt, Et, W1);
  return (
    h(() => {
      if (!r) return;
      let i = n.current;
      if (t.current || !i) return;
      t.current = !0;
      let a = Ui(i),
        o = i[a];
      if (o === (a === `checked` ? !!e : e)) return;
      if (i.type === `radio` && o === !0) {
        ((i.checked = !1), i.dispatchEvent(Hi()));
        return;
      }
      if (a === `checked`) {
        let e = Hi();
        ((e[V1] = 1), i.dispatchEvent(e), i.dispatchEvent(Hi()));
        return;
      }
      if (i.nodeName === `SELECT`) {
        i.dispatchEvent(Vi());
        return;
      }
      let s = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(i), a)?.set;
      if (!s) return;
      s.call(i, ``);
      let c = Vi();
      ((c[V1] = 1),
        i.dispatchEvent(c),
        queueMicrotask(() => {
          (s.call(i, o), i.dispatchEvent(Vi()));
        }));
    }, [r]),
    n
  );
}
function qi() {
  if (!G1) return;
  ((q1 = !0), performance.mark(`framer-react-event-handling-start`));
  let e = { capture: !0 },
    t = document.body;
  G1.forEach((n) => t.addEventListener(n, K1, e));
}
function Ji() {
  return (
    h(() => {
      if (!q1 || !G1) return;
      let e = { capture: !0 },
        t = document.body;
      (G1.forEach((n) => t.removeEventListener(n, K1, e)),
        (G1 = void 0),
        performance.mark(`framer-react-event-handling-end`));
    }, []),
    null
  );
}
function Yi(e) {
  let t = !1;
  return function (...n) {
    if (!t) return ((t = !0), e.apply(this, n));
  };
}
function Xi(e, t, n) {
  try {
    performance.measure(e, t, n);
  } catch (t) {
    console.warn(`Could not measure ${e}`, t);
  }
}
function Zi() {
  ((Y1 = new J1()), Y1.render.markStart());
}
function Qi() {
  (c(() => {
    Y1?.useInsertionEffects.markRouterStart();
  }, []),
    n(() => {
      Y1?.useLayoutEffects.markRouterStart();
    }, []),
    h(() => {
      Y1?.useEffects.markRouterStart();
    }, []));
}
function $i() {
  (c(() => {
    (Y1?.render.markEnd(), Y1?.useInsertionEffects.markStart());
  }, []),
    n(() => {
      (Y1?.useLayoutEffects.markStart(),
        document.visibilityState === `visible`
          ? L.read(() => {
              (Y1?.browserRendering.requestAnimationFrame.markStart(),
                Y1?.unattributedHydrationOverhead.measure());
            })
          : (X1 = !0));
    }, []),
    h(() => {
      (Y1?.useEffects.markStart(),
        Y1?.browserRendering.hasStarted ||
          (Y1?.mutationEffects.measure(), Y1?.useEffects.markAreSynchronous()));
    }, []));
}
function ea() {
  (c(() => {
    Y1?.useInsertionEffects.markEnd();
  }, []),
    n(() => {
      (Y1?.useLayoutEffects.markEnd(),
        X1 ||
          document.visibilityState !== `visible` ||
          L.read(() => {
            (Y1?.browserRendering.requestAnimationFrame.markEnd(),
              r1().then(() => {
                Y1?.browserRendering.layoutStylePaint.markEnd();
              }));
          }));
    }, []),
    h(() => {
      Y1?.useEffects.markEnd();
    }, []));
}
function ta() {
  return ($i(), null);
}
function na() {
  return (ea(), null);
}
function ra(e, t) {
  let n = { style: t, "data-framer-root": `` };
  return f.isValidElement(e) ? f.cloneElement(e, n) : /* @__PURE__ */ O(e, { ...n });
}
function ia() {
  return e0;
}
function aa(e) {
  if (t0?.lastRoutes !== e) {
    let t = {},
      n = {},
      r = [],
      i = {},
      a = e;
    for (let r in e) {
      let i = e[r];
      B(i, `route must be defined`);
      let { path: a, pathLocalized: o } = i;
      if (a && ((t[a] = { path: a, depth: ca(a), routeId: r }), o))
        for (let e in o) {
          let t = o[e];
          B(t, `localizedPath must be defined`);
          let i = ca(t),
            a = (n[e] ||= {});
          a[t] = { path: t, depth: i, routeId: r };
        }
    }
    ((r = Object.values(t)), r.sort(({ depth: e }, { depth: t }) => t - e));
    for (let e in n) {
      let t = n[e];
      if (!t) continue;
      let r = Object.values(t);
      (r.sort(({ depth: e }, { depth: t }) => t - e), (i[e] = r));
    }
    t0 = { pathRoutes: t, pathRoutesLocalized: n, paths: r, pathsLocalized: i, lastRoutes: a };
  }
  return {
    pathRoutes: t0.pathRoutes,
    paths: t0.paths,
    pathRoutesLocalized: t0.pathRoutesLocalized,
    pathsLocalized: t0.pathsLocalized,
  };
}
function oa(e, t, n = !0, r = ia()) {
  return sa(e, t, r, n);
}
function sa(e, t, n, r = !0) {
  let { pathRoutes: i, paths: a, pathRoutesLocalized: o, pathsLocalized: s } = aa(e),
    c,
    l,
    u = !1;
  if (n.length > 0) {
    let e = t.split(`/`).find(Boolean);
    if (
      (e &&
        ((c = n.find(({ slug: t }) => t === e)),
        c && ((l = c.id), (t = t.substring(c.slug.length + 1)), (u = !0))),
      !l)
    ) {
      let e = n.find(({ slug: e }) => e === ``);
      e && (l = e.id);
    }
  }
  if (l && u) {
    let e = o[l],
      n = e ? e[t] : void 0;
    if (n) {
      let e = la(t, n.path);
      if (e.isMatch) return { routeId: n.routeId, localeId: l, pathVariables: e.pathVariables };
    }
  }
  let d = i[t];
  if (d) {
    let e = la(t, d.path);
    if (e.isMatch) return { routeId: d.routeId, localeId: l, pathVariables: e.pathVariables };
  }
  if (l && u) {
    let e = s[l];
    if (e)
      for (let { path: n, routeId: r } of e) {
        let e = la(t, n);
        if (e.isMatch) return { routeId: r, localeId: l, pathVariables: e.pathVariables };
      }
  }
  for (let { path: e, routeId: n } of a) {
    let r = la(t, e);
    if (r.isMatch) return { routeId: n, localeId: l, pathVariables: r.pathVariables };
  }
  if (!r) throw Error(`No exact match found for path`);
  let f = i[`/`];
  if (f) return { routeId: f.routeId, localeId: l };
  let p = Object.keys(e)[0];
  if (!p) throw Error(`Router should not have undefined routes`);
  return { routeId: p, localeId: l };
}
function ca(e) {
  let t = e.replace(/^\/|\/$/gu, ``);
  return t === `` ? 0 : t.split(`/`).length;
}
function la(e, t) {
  let n = [],
    r = ua(t).replace(a1, (e, t) => (n.push(t), `([^/]+)`)),
    i = RegExp(r + `$`),
    a = e.match(i);
  if (!a) return { isMatch: !1 };
  if (a.length === 1) return { isMatch: !0 };
  let o = {},
    s = a.slice(1);
  for (let e = 0; e < n.length; ++e) {
    let t = n[e];
    if (t === void 0) continue;
    let r = s[e],
      i = o[t];
    if (i) {
      if (i !== r) return { isMatch: !1 };
    } else {
      if (r === void 0) throw Error(`Path variable values cannot be undefined`);
      o[t] = r;
    }
  }
  return { isMatch: !0, pathVariables: o };
}
function ua(e) {
  return e.replace(/[|\\{}()[\]^$+*?.]/gu, `\\$&`).replace(/-/gu, `\\x2d`);
}
async function da({
  routes: e,
  routeId: t,
  pathVariables: n,
  localeId: r,
  locales: i,
  collectionUtils: a,
}) {
  let o = e[t],
    s = i ?? [],
    c = { get: Gn(a) },
    l = s.find(({ id: e }) => e === __),
    u = s.find(({ id: e }) => e === (r ?? `default`)) ?? null,
    d = (
      o?.collectionId
        ? Sr({ activeLocale: u, collectionUtils: c, currentRoute: o, pathVariables: n })
        : Promise.resolve(void 0)
    )
      .then((e) => e ?? null)
      .catch(
        (e) => (console.error($e(`Failed to resolve the initial collection item id.`, e)), null)
      );
  return {
    ...(await wr({
      activeLocale: u,
      defaultLocale: l,
      collectionUtilsCache: c,
      locales: s,
      pathVariables: n,
      route: o,
      routeId: t,
    })),
    collectionItemId: d,
  };
}
function fa(e) {
  return e.startsWith(`"`) && e.endsWith(`"`) ? e.slice(1, -1) : e;
}
function pa(e) {
  let t = /* @__PURE__ */ new Map();
  if (!e) return t;
  for (let n of e.split(`,`)) {
    let [e, ...r] = n.split(`;`),
      i = e?.trim().toLowerCase();
    if (!i) continue;
    let a = ``;
    for (let e of r) {
      let t = e.indexOf(`=`);
      t !== -1 && e.slice(0, t).trim().toLowerCase() === `desc` && (a = fa(e.slice(t + 1).trim()));
    }
    t.set(i, a);
  }
  return t;
}
function ma(e, t) {
  let n = e.toLowerCase(),
    r = pa(t).get(n);
  if (r !== void 0) return { name: n, description: r };
}
function ha(e) {
  if (j === void 0 || typeof performance > `u` || !(`PerformanceServerTiming` in j)) return;
  let t = performance.getEntriesByType(`navigation`)[0]?.serverTiming;
  if (!t || t.length === 0) return;
  let n = t.find((t) => t.name === e);
  if (n) return { name: n.name, description: n.description };
}
function ga() {
  let e = ha(`abtests`);
  return new URLSearchParams(e?.description);
}
function _a(e, t, n) {
  let r = e[n];
  if (!r) return;
  let i = r.abTestingParentId ?? n,
    a = e[i];
  if (!a) return;
  let { abTestingParentId: o, ...s } = r,
    c = a.elements || r.elements ? { ...a.elements, ...r.elements } : void 0,
    l =
      a.elementPatterns || r.elementPatterns
        ? { ...a.elementPatterns, ...r.elementPatterns }
        : void 0;
  e[i] = {
    ...s,
    includedLocales: a.includedLocales,
    elements: c,
    elementPatterns: l,
    abTestingVariantId: n,
    abTestingVariantName: i === n ? `control` : r.abTestingVariantName,
    abTestId: t,
  };
}
function va(e, t) {
  for (let [n, r] of t) _a(e, n, r);
}
function ya(e) {
  for (let t in e) e[t]?.abTestingParentId && delete e[t];
}
function ba(e) {
  let t = /* @__PURE__ */ new Map();
  for (let n in e) {
    let r = e[n]?.abTestingVariantId;
    r && !e[r] && t.set(r, n);
  }
  return (e) => t.get(e) ?? e;
}
function xa(e, t) {
  if (!e[t] || !e[t].abTestingParentId) return;
  let n = e[t].abTestingParentId,
    r = e[n],
    { abTestingParentId: i, ...a } = e[t],
    o = r?.elements || a.elements ? { ...r?.elements, ...a.elements } : void 0,
    s =
      r?.elementPatterns || a.elementPatterns
        ? { ...r?.elementPatterns, ...a.elementPatterns }
        : void 0;
  e[n] = {
    ...a,
    includedLocales: r?.includedLocales,
    elements: o,
    elementPatterns: s,
    abTestingVariantId: t,
  };
}
function Sa(e, t) {
  if ((t && xa(e, t), j === void 0)) return t;
  let n = t;
  if (t) {
    let r = e[t]?.abTestingParentId;
    r && (n = r);
  }
  return (va(e, ga()), ya(e), n);
}
function Ca(e) {
  (h(() => {
    if (e.robots) {
      let t = document.querySelector(`meta[name="robots"]`);
      t
        ? t.setAttribute(`content`, e.robots)
        : ((t = document.createElement(`meta`)),
          t.setAttribute(`name`, `robots`),
          t.setAttribute(`content`, e.robots),
          document.head.appendChild(t));
    }
  }, [e.robots]),
    c(() => {
      ((document.title = e.title || ``),
        e.viewport &&
          document.querySelector(`meta[name="viewport"]`)?.setAttribute(`content`, e.viewport));
    }, [e.title, e.viewport]));
}
function wa(e, ...t) {
  n0.has(e) || (n0.add(e), console.warn(e, ...t));
}
function Ta(e, t, n) {
  wa(`Deprecation warning: ${e} will be removed in version ${t}${n ? `, use ${n} instead` : ``}.`);
}
function Ea(e) {
  return (
    typeof e == `object` &&
    !!e &&
    a0 in e &&
    e[a0] instanceof Function &&
    o0 in e &&
    e[o0] instanceof Function
  );
}
function Da(e, t) {
  return {
    interpolate(e, n) {
      let r = e.get(),
        i = n.get(),
        a = i0(r);
      return (e) => {
        let n = t.interpolate(r, i)(e);
        return (a.set(n), a);
      };
    },
    difference(e, n) {
      let r = e.get();
      return t.difference(r, n.get());
    },
  };
}
function Oa(e, t) {
  let n = 10 ** Math.round(Math.abs(t));
  return Math.round(e * n) / n;
}
function ka(e, t) {
  return t === 0 ? Math.round(e) : ((t -= t | 0), t < 0 && (t = 1 - t), Math.round(e - t) + t);
}
function Aa(e) {
  return Math.round(e * 2) / 2;
}
function ja(e, t) {
  return { x: e, y: t };
}
function Ma(e, t, n, r = !1) {
  let [i, a] = t,
    [o, s] = n,
    c = a - i;
  if (c === 0) return (s + o) / 2;
  let l = s - o;
  if (l === 0) return o;
  let u = o + ((e - i) / c) * l;
  if (r === !0) {
    if (o < s) {
      if (u < o) return o;
      if (u > s) return s;
    } else {
      if (u > o) return o;
      if (u < s) return s;
    }
  }
  return u;
}
function Na(e) {
  return !Number.isNaN(e) && Number.isFinite(e);
}
function Pa(e) {
  let t = Fa(e);
  return t === void 0 ? 0 : e.includes(`%`) ? t / 100 : t;
}
function Fa(e) {
  let t = /\d?\.?\d+/u.exec(e);
  if (t) return Number(t[0]);
}
function Ia(e, t, n) {
  return (
    (u0.rgb_r = e / 255),
    (u0.rgb_g = t / 255),
    (u0.rgb_b = n / 255),
    u0.rgbToHsluv(),
    { h: u0.hsluv_h, s: u0.hsluv_s, l: u0.hsluv_l }
  );
}
function La(e, t, n, r = 1) {
  return (
    (u0.hsluv_h = e),
    (u0.hsluv_s = t),
    (u0.hsluv_l = n),
    u0.hsluvToRgb(),
    { r: u0.rgb_r * 255, g: u0.rgb_g * 255, b: u0.rgb_b * 255, a: r }
  );
}
function Ra(e, t, n, r) {
  let i = Math.round(e),
    a = Math.round(t * 100),
    o = Math.round(n * 100);
  return r === void 0 || r === 1
    ? `hsv(` + i + `, ` + a + `%, ` + o + `%)`
    : `hsva(` + i + `, ` + a + `%, ` + o + `%, ` + r + `)`;
}
function za(e, t, n) {
  return {
    r: Na(e) ? Ka(e, 255) * 255 : 0,
    g: Na(t) ? Ka(t, 255) * 255 : 0,
    b: Na(n) ? Ka(n, 255) * 255 : 0,
  };
}
function Ba(e, t, n, r) {
  let i = [
    Ya(Math.round(e).toString(16)),
    Ya(Math.round(t).toString(16)),
    Ya(Math.round(n).toString(16)),
  ];
  return r &&
    i[0].charAt(0) === i[0].charAt(1) &&
    i[1].charAt(0) === i[1].charAt(1) &&
    i[2].charAt(0) === i[2].charAt(1)
    ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0)
    : i.join(``);
}
function Va(e, t, n) {
  let r,
    i,
    a = Ka(e, 255),
    o = Ka(t, 255),
    s = Ka(n, 255),
    c = Math.max(a, o, s),
    l = Math.min(a, o, s),
    u = (i = r = (c + l) / 2);
  if (c === l) u = i = 0;
  else {
    let e = c - l;
    switch (((i = r > 0.5 ? e / (2 - c - l) : e / (c + l)), c)) {
      case a:
        u = (o - s) / e + (o < s ? 6 : 0);
        break;
      case o:
        u = (s - a) / e + 2;
        break;
      case s:
        u = (a - o) / e + 4;
    }
    u /= 6;
  }
  return { h: u * 360, s: i, l: r };
}
function Ha(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && --n,
    n < 1 / 6 ? e + (t - e) * 6 * n : n < 0.5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
  );
}
function Ua(e, t, n) {
  let r, i, a;
  if (((e = Ka(e, 360)), (t = Ka(t * 100, 100)), (n = Ka(n * 100, 100)), t === 0)) r = i = a = n;
  else {
    let o = n < 0.5 ? n * (1 + t) : n + t - n * t,
      s = 2 * n - o;
    ((r = Ha(s, o, e + 1 / 3)), (i = Ha(s, o, e)), (a = Ha(s, o, e - 1 / 3)));
  }
  return { r: r * 255, g: i * 255, b: a * 255 };
}
function Wa(e, t, n) {
  ((e = Ka(e, 255)), (t = Ka(t, 255)), (n = Ka(n, 255)));
  let r = Math.max(e, t, n),
    i = Math.min(e, t, n),
    a = r - i,
    o = 0,
    s = r === 0 ? 0 : a / r,
    c = r;
  if (r === i) o = 0;
  else {
    switch (r) {
      case e:
        o = (t - n) / a + (t < n ? 6 : 0);
        break;
      case t:
        o = (n - e) / a + 2;
        break;
      case n:
        o = (e - t) / a + 4;
    }
    o /= 6;
  }
  return { h: o, s, v: c };
}
function Ga(e, t, n) {
  ((e = Ka(e, 360) * 6), (t = Ka(t * 100, 100)), (n = Ka(n * 100, 100)));
  let r = Math.floor(e),
    i = e - r,
    a = n * (1 - t),
    o = n * (1 - i * t),
    s = n * (1 - (1 - i) * t),
    c = r % 6,
    l = [n, o, a, a, s, n][c],
    u = [s, n, n, o, a, a][c],
    d = [a, a, s, n, n, o][c];
  return { r: l * 255, g: u * 255, b: d * 255 };
}
function Ka(e, t) {
  let n, r;
  if (((n = typeof t == `string` ? parseFloat(t) : t), typeof e == `string`)) {
    qa(e) && (e = `100%`);
    let t = Ja(e);
    ((r = Math.min(n, Math.max(0, parseFloat(e)))), t && (r = Math.floor(r * n) / 100));
  } else r = e;
  return Math.abs(r - n) < 1e-6 ? 1 : (r % n) / n;
}
function qa(e) {
  return typeof e == `string` && e.includes(`.`) && parseFloat(e) === 1;
}
function Ja(e) {
  return typeof e == `string` && e.includes(`%`);
}
function Ya(e) {
  return e.length === 1 ? `0` + e : `` + e;
}
function Xa(e) {
  if (e.includes(`gradient(`) || e.includes(`var(`)) return !1;
  let t = e
      .replace(/^[\s,#]+/u, ``)
      .trimEnd()
      .toLowerCase(),
    n = c0[t];
  if ((n && (t = n), t === `transparent`)) return { r: 0, g: 0, b: 0, a: 0, format: `name` };
  let r;
  return (r = d0.rgb.exec(t))
    ? {
        r: parseInt(r[1] ?? ``),
        g: parseInt(r[2] ?? ``),
        b: parseInt(r[3] ?? ``),
        a: 1,
        format: `rgb`,
      }
    : (r = d0.rgba.exec(t))
      ? {
          r: parseInt(r[1] ?? ``),
          g: parseInt(r[2] ?? ``),
          b: parseInt(r[3] ?? ``),
          a: parseFloat(r[4] ?? ``),
          format: `rgb`,
        }
      : (r = d0.hsl.exec(t))
        ? { h: parseInt(r[1] ?? ``), s: Pa(r[2] ?? ``), l: Pa(r[3] ?? ``), a: 1, format: `hsl` }
        : (r = d0.hsla.exec(t))
          ? {
              h: parseInt(r[1] ?? ``),
              s: Pa(r[2] ?? ``),
              l: Pa(r[3] ?? ``),
              a: parseFloat(r[4] ?? ``),
              format: `hsl`,
            }
          : (r = d0.hsv.exec(t))
            ? { h: parseInt(r[1] ?? ``), s: Pa(r[2] ?? ``), v: Pa(r[3] ?? ``), a: 1, format: `hsv` }
            : (r = d0.hsva.exec(t))
              ? {
                  h: parseInt(r[1] ?? ``),
                  s: Pa(r[2] ?? ``),
                  v: Pa(r[3] ?? ``),
                  a: parseFloat(r[4] ?? ``),
                  format: `hsv`,
                }
              : (r = d0.hex8.exec(t))
                ? {
                    r: Za(r[1] ?? ``),
                    g: Za(r[2] ?? ``),
                    b: Za(r[3] ?? ``),
                    a: Qa(r[4] ?? ``),
                    format: n ? `name` : `hex`,
                  }
                : (r = d0.hex6.exec(t))
                  ? {
                      r: Za(r[1] ?? ``),
                      g: Za(r[2] ?? ``),
                      b: Za(r[3] ?? ``),
                      a: 1,
                      format: n ? `name` : `hex`,
                    }
                  : (r = d0.hex4.exec(t))
                    ? {
                        r: Za(`${r[1]}${r[1]}`),
                        g: Za(`${r[2]}${r[2]}`),
                        b: Za(`${r[3]}${r[3]}`),
                        a: Qa(r[4] + `` + r[4]),
                        format: n ? `name` : `hex`,
                      }
                    : (r = d0.hex3.exec(t))
                      ? {
                          r: Za(`${r[1]}${r[1]}`),
                          g: Za(`${r[2]}${r[2]}`),
                          b: Za(`${r[3]}${r[3]}`),
                          a: 1,
                          format: n ? `name` : `hex`,
                        }
                      : !1;
}
function Za(e) {
  return parseInt(e, 16);
}
function Qa(e) {
  return Za(e) / 255;
}
function $a(e) {
  let t = f0.exec(e);
  if (!t) return null;
  let { r: n = `0`, g: r = `0`, b: i = `0`, a } = t.groups ?? {};
  return { r: parseFloat(n), g: parseFloat(r), b: parseFloat(i), a: a ? parseFloat(a) : 1 };
}
function eo(e = 0) {
  let t = Math.abs(e);
  return t <= 0.04045 ? e / 12.92 : (Math.sign(e) || 1) * ((t + 0.055) / 1.055) ** 2.4;
}
function to({ r: e, g: t, b: n, a: r }) {
  return { r: eo(e), g: eo(t), b: eo(n), a: r };
}
function no(e = 0) {
  let t = Math.abs(e);
  return t > 0.0031308 ? (Math.sign(e) || 1) * (1.055 * t ** (1 / 2.4) - 0.055) : e * 12.92;
}
function ro({ r: e, g: t, b: n, a: r }) {
  return { r: no(e), g: no(t), b: no(n), a: r };
}
function io({ r: e, g: t, b: n, a: r }) {
  let i = Math.max(e, t, n),
    a = Math.min(e, t, n),
    o = { h: 0, s: i === 0 ? 0 : 1 - a / i, v: i, a: r };
  return (
    i - a !== 0 &&
      (o.h =
        (i === e
          ? (t - n) / (i - a) + (t < n ? 6 : 0)
          : i === t
            ? (n - e) / (i - a) + 2
            : (e - t) / (i - a) + 4) * 60),
    o
  );
}
function ao(e) {
  return (e %= 360) < 0 ? e + 360 : e;
}
function oo({ h: e = 0, s: t = 0, v: n = 0, a: r = 1 }) {
  let i = ao(e),
    a = Math.abs(((i / 60) % 2) - 1);
  switch (Math.floor(i / 60)) {
    case 0:
      return { r: n, g: n * (1 - t * a), b: n * (1 - t), a: r };
    case 1:
      return { r: n * (1 - t * a), g: n, b: n * (1 - t), a: r };
    case 2:
      return { r: n * (1 - t), g: n, b: n * (1 - t * a), a: r };
    case 3:
      return { r: n * (1 - t), g: n * (1 - t * a), b: n, a: r };
    case 4:
      return { r: n * (1 - t * a), g: n * (1 - t), b: n, a: r };
    case 5:
      return { r: n, g: n * (1 - t), b: n * (1 - t * a), a: r };
    default:
      return { r: n * (1 - t), g: n * (1 - t), b: n * (1 - t), a: r };
  }
}
function so(e) {
  return g0(h0(e));
}
function co(e) {
  return m0(p0(e));
}
function lo(e, t, n, r = 1) {
  let i;
  return (
    typeof e == `number` &&
    !Number.isNaN(e) &&
    typeof t == `number` &&
    !Number.isNaN(t) &&
    typeof n == `number` &&
    !Number.isNaN(n)
      ? (i = po({ r: e, g: t, b: n, a: r }))
      : typeof e == `string`
        ? (i = uo(e))
        : typeof e == `object` &&
          (i =
            e.hasOwnProperty(`r`) && e.hasOwnProperty(`g`) && e.hasOwnProperty(`b`)
              ? po(e)
              : mo(e)),
    i
  );
}
function uo(e) {
  let t = Xa(e);
  if (t) return t.format === `hsl` ? mo(t) : t.format === `hsv` ? fo(t) : po(t);
}
function fo(e) {
  let t = Ga(e.h, e.s, e.v);
  return { ...Va(t.r, t.g, t.b), ...t, format: `rgb`, a: e.a === void 0 ? 1 : ho(e.a) };
}
function po(e) {
  let t = za(e.r, e.g, e.b);
  return { ...Va(t.r, t.g, t.b), ...t, format: `rgb`, a: e.a === void 0 ? 1 : ho(e.a) };
}
function mo(e) {
  let t,
    n,
    r,
    i = { r: 0, g: 0, b: 0 },
    a = { h: 0, s: 0, l: 0 };
  return (
    (t = Na(e.h) ? e.h : 0),
    (t = (t + 360) % 360),
    (n = Na(e.s) ? e.s : 1),
    typeof e.s == `string` && (n = Fa(e.s)),
    (r = Na(e.l) ? e.l : 0.5),
    typeof e.l == `string` && (r = Fa(e.l)),
    (i = Ua(t, n, r)),
    (a = { h: t, s: n, l: r }),
    { ...i, ...a, a: e.a === void 0 ? 1 : e.a, format: `hsl` }
  );
}
function ho(e) {
  return ((e = parseFloat(e)), e < 0 && (e = 0), (Number.isNaN(e) || e > 1) && (e = 1), e);
}
function go({ children: e }) {
  if (S(A0).top) return e;
  let t = A({
      byId: {},
      byName: {},
      byLastId: {},
      byPossibleId: {},
      byLastName: {},
      byLayoutId: {},
      count: { byId: {}, byName: {} },
    }),
    n = A({ byId: {}, byName: {}, byLastId: {}, byPossibleId: {}, byLastName: {}, byLayoutId: {} }),
    r = A(/* @__PURE__ */ new Set()),
    i = C(({ id: e, name: i, duplicatedFrom: a }) => {
      if (!e) return null;
      let o = r.current,
        s = i ? `byName` : `byId`,
        c = t.current[s][e];
      if (c) return c;
      let l = i || e;
      if (!a && !o.has(l) && (!t.current.byLayoutId[l] || t.current.byLayoutId[l] === l))
        return (
          t.current.count[s][l] === void 0 &&
            ((t.current.count[s][l] = 0), (t.current.byLayoutId[l] = l), (n.current[s][e] = l)),
          o.add(l),
          l
        );
      let u;
      if (a?.length)
        for (let r = a.length - 1; r >= 0; r--) {
          let c = a[r];
          B(!!c, `duplicatedId must be defined`);
          let l = t.current[s][c],
            d = t.current.byLastId[c];
          if (d && !u) {
            let e = t.current.byLayoutId[d],
              n = !e || e === i;
            d && !o.has(d) && (!i || n) && (u = [d, c]);
          }
          let f = l ? t.current.byLayoutId[l] : void 0,
            p = !f || f === i;
          if (l && !o.has(l) && (!i || p))
            return ((n.current[s][e] = l), (n.current.byLastId[c] = l), o.add(l), l);
        }
      let d = t.current.byLastId[e];
      if (d && !o.has(d)) return (o.add(d), (n.current.byId[e] = d), d);
      if (u) {
        let [t, r] = u;
        return ((n.current[s][e] = t), (n.current.byLastId[r] = t), o.add(t), t);
      }
      let f = t.current.byPossibleId[e];
      if (f && !o.has(f)) return (o.add(f), (n.current.byId[e] = f), f);
      let p = a?.[0],
        m = i || p || e,
        { layoutId: h, value: g } = _o(m, (t.current.count[s][m] ?? -1) + 1, o);
      if (((t.current.count[s][m] = g), (n.current[s][e] = h), a?.length && !i)) {
        let e = a[a.length - 1];
        if ((e && (n.current.byLastId[e] = h), a.length > 1))
          for (let e = 0; e < a.length - 1; e++) {
            let t = a[e];
            t !== void 0 && (n.current.byPossibleId[t] || (n.current.byPossibleId[t] = h));
          }
      }
      return ((n.current.byLayoutId[h] = l), o.add(h), h);
    }, []),
    a = C(() => {
      ((t.current = {
        byId: { ...t.current.byId, ...n.current.byId },
        byLastId: { ...t.current.byLastId, ...n.current.byLastId },
        byPossibleId: { ...t.current.byPossibleId, ...n.current.byPossibleId },
        byName: { ...t.current.byName, ...n.current.byName },
        byLastName: { ...t.current.byLastName, ...n.current.byLastName },
        byLayoutId: { ...t.current.byLayoutId, ...n.current.byLayoutId },
        count: { ...t.current.count, byName: {} },
      }),
        (n.current = {
          byId: {},
          byName: {},
          byLastId: {},
          byPossibleId: {},
          byLastName: {},
          byLayoutId: {},
        }),
        r.current.clear());
    }, []),
    o = A({ getLayoutId: i, persistLayoutIdCache: a, top: !0, enabled: !0 }).current;
  return /* @__PURE__ */ O(A0.Provider, { value: o, children: e });
}
function _o(e, t, n) {
  let r = t,
    i = r ? `${e}-${r}` : e;
  for (; n.has(i); ) (r++, (i = `${e}-${r}`));
  return { layoutId: i, value: r };
}
function vo({ enabled: e = !0, ...t }) {
  let n = S(A0),
    r = s(() => ({ ...n, enabled: e }), [e]);
  return /* @__PURE__ */ O(A0.Provider, { ...t, value: r });
}
function yo(e) {
  let t = A(null);
  return (t.current === null && (t.current = e()), t.current);
}
function bo(e) {
  let { error: t, file: n } = e,
    r = n ? `Error in ${xo(n)}` : `Error`,
    i = t instanceof Error ? t.message : `` + t;
  return /* @__PURE__ */ ee(`div`, {
    style: M0,
    children: [
      /* @__PURE__ */ O(`div`, { className: `text`, style: P0, children: r }),
      i && /* @__PURE__ */ O(`div`, { className: `text`, style: F0, children: i }),
    ],
  });
}
function xo(e) {
  return e.startsWith(`./`) ? e.replace(`./`, ``) : e;
}
function So() {
  let e = U.current();
  return e === U.canvas || e === U.export;
}
function Co() {
  let [e] = k(() => So());
  return e;
}
/**
 * @license Emotion v11.0.0
 * MIT License
 *
 * Copyright (c) Emotion team and other contributors
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
function wo(e) {
  let t = Object.create(Object.prototype);
  return (n) => (t[n] === void 0 && (t[n] = e(n)), t[n]);
}
function To() {
  return {
    backgroundRepeat: `repeat`,
    backgroundPosition: `left top`,
    backgroundSize: `64px auto`,
    backgroundImage: Qe(U0.imagePlaceholderSvg),
  };
}
function Eo(e) {
  switch (e) {
    case `fit`:
      return `contain`;
    case `stretch`:
      return `fill`;
    default:
      return `cover`;
  }
}
function Do(e, t) {
  let n = e ?? `center`,
    r = t ?? `center`;
  return n === `center` && r === `center` ? `center` : n + ` ` + r;
}
function Oo(e) {
  return {
    display: `block`,
    width: `100%`,
    height: `100%`,
    ...G0,
    objectPosition: Do(e.positionX, e.positionY),
    objectFit: Eo(e.fit),
  };
}
function ko(e) {
  let t = f.useRef(e ? `auto` : `async`),
    n = C((e) => {
      ((t.current = `auto`), (e.decoding = `auto`));
    }, []),
    r = C(
      (e) => {
        n(e.currentTarget);
      },
      [n]
    ),
    i = C(
      (e) => {
        e?.complete && n(e);
      },
      [n]
    );
  return { decoding: t.current, onImageLoad: r, onImageMount: i };
}
function Ao({
  image: e,
  containerSize: t,
  nodeId: n,
  alt: r,
  draggable: i,
  avoidAsyncDecoding: a,
}) {
  let o = U0.useImageSource(e, t, n),
    s = Oo(e),
    { decoding: c, onImageLoad: l, onImageMount: u } = ko(a);
  return /* @__PURE__ */ O(`img`, {
    suppressHydrationWarning: !0,
    ref: u,
    decoding: c,
    fetchpriority: e.fetchPriority,
    loading: e.loading,
    width: e.pixelWidth,
    height: e.pixelHeight,
    sizes: e.srcSet ? e.sizes : void 0,
    srcSet: e.srcSet,
    src: o,
    onLoad: l,
    alt: r ?? e.alt ?? ``,
    style: s,
    draggable: i,
  });
}
function jo({ image: e, containerSize: t, nodeId: n }) {
  let r = f.useRef(null),
    i = U0.useImageElement(e, t, n),
    a = Oo(e);
  return (
    f.useLayoutEffect(() => {
      let e = r.current;
      if (e !== null)
        return (
          e.appendChild(i),
          () => {
            e.removeChild(i);
          }
        );
    }, [i]),
    Object.assign(i.style, a),
    /* @__PURE__ */ O(`div`, { ref: r, style: { display: `contents`, ...G0 } })
  );
}
function Mo({ nodeId: e, image: t, containerSize: n }) {
  let r = f.useRef(null),
    i = U0.useImageSource(t, n, e);
  return (
    f.useLayoutEffect(() => {
      let n = r.current;
      if (n === null) return;
      let a = Oo(t);
      U0.renderOptimizedCanvasImage(n, i, a, e);
    }, [e, t, i]),
    /* @__PURE__ */ O(`div`, { ref: r, style: { display: `contents`, ...G0 } })
  );
}
function No({ layoutId: e, image: t, ...n }) {
  e && (e += `-background`);
  let r = null,
    i = !!e,
    a = null;
  if (R(t.src)) {
    if (t.fit === `tile` && t.pixelWidth && t.pixelHeight) {
      let e = He(t.backgroundSize) ? t.backgroundSize : 1,
        n = { width: Math.round(e * t.pixelWidth), height: Math.round(e * t.pixelHeight) },
        o = Aa(e * (t.pixelWidth / 2)),
        s = U0.useImageSource(t, n);
      ((r = {
        ...K0,
        backgroundImage: `url(${s})`,
        backgroundRepeat: `repeat`,
        backgroundPosition: Do(t.positionX, t.positionY),
        opacity: void 0,
        border: 0,
        backgroundSize: `${o}px auto`,
      }),
        (a = null),
        (i = !0));
    } else
      a =
        U.current() === U.canvas
          ? U0.canRenderOptimizedCanvasImage(U0.useImageSource(t))
            ? /* @__PURE__ */ O(Mo, { image: t, ...n })
            : /* @__PURE__ */ O(jo, { image: t, ...n })
          : /* @__PURE__ */ O(Ao, { image: t, avoidAsyncDecoding: U.current() === U.export, ...n });
  }
  let o = a ? K0 : (r ?? { ...K0, ...To() });
  return i
    ? /* @__PURE__ */ O(P.div, {
        layoutId: e,
        style: o,
        "data-framer-background-image-wrapper": !0,
        children: a,
      })
    : /* @__PURE__ */ O(`div`, {
        style: o,
        "data-framer-background-image-wrapper": !0,
        children: a,
      });
}
function Po(e, t, n = !0) {
  let { borderWidth: r, borderStyle: i, borderColor: a } = e;
  if (!r) return;
  let o, s, c, l;
  (typeof r == `number`
    ? (o = s = c = l = r)
    : ((o = r.top || 0), (s = r.bottom || 0), (c = r.left || 0), (l = r.right || 0)),
    (o !== 0 || s !== 0 || c !== 0 || l !== 0) &&
      (n && o === s && o === c && o === l
        ? (t.border = `${o}px ${i} ${a}`)
        : ((t.borderStyle = e.borderStyle),
          (t.borderColor = e.borderColor),
          (t.borderTopWidth = `${o}px`),
          (t.borderBottomWidth = `${s}px`),
          (t.borderLeftWidth = `${c}px`),
          (t.borderRightWidth = `${l}px`))));
}
function Fo(e) {
  let t = e.layoutId ? `${e.layoutId}-border` : void 0;
  if (!e.borderWidth) return null;
  let n = {
    position: `absolute`,
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    ...G0,
    pointerEvents: `none`,
  };
  return e.border
    ? ((n.border = e.border), /* @__PURE__ */ O(P.div, { style: n }))
    : (Po(e, n, !1), /* @__PURE__ */ O(P.div, { "data-frame-border": !0, style: n, layoutId: t }));
}
function Io(e, t) {
  let { _forwardedOverrideId: n, _forwardedOverrides: r, id: i } = t,
    a = n ?? i,
    o = r && a ? r[a] : void 0;
  return (o && typeof o == `string` && (e = { ...e, src: o }), e);
}
function Lo(e) {
  let { background: t, image: n } = e;
  if (n !== void 0 && t && !J0.isImageObject(t)) return;
  let r = null;
  if (((r = R(n) ? { alt: ``, src: n } : i0.get(t, null)), J0.isImageObject(r))) return Io(r, e);
}
function Ro(e) {
  return !e || (!Object.keys(e).length && e.constructor === Object);
}
function zo(e) {
  return typeof e != `string` && typeof e != `number`;
}
function Bo(e) {
  return e != null && typeof e != `boolean` && !Ro(e);
}
function K(e) {
  return Number.isFinite(e);
}
function Vo(e) {
  return (Math.PI / 180) * e;
}
function Ho(e) {
  return Ge(e) ? !1 : e === 2 || e === 5;
}
function Uo(e) {
  if (typeof e == `string`) {
    let t = e.trim();
    if (t === `auto`) return 2;
    if (t.endsWith(`fr`)) return 3;
    if (t.endsWith(`%`)) return 1;
    if (t.endsWith(`vw`) || t.endsWith(`vh`)) return 4;
  }
  return 0;
}
function Wo(e, t, n, r) {
  if (typeof t == `string`) {
    if (t.endsWith(`%`) && n)
      switch (e) {
        case `maxWidth`:
        case `minWidth`:
          return (parseFloat(t) / 100) * n.width;
        case `maxHeight`:
        case `minHeight`:
          return (parseFloat(t) / 100) * n.height;
      }
    if (t.endsWith(`vh`)) {
      if (!r) return Go(e);
      switch (e) {
        case `maxWidth`:
        case `minWidth`:
          return (parseFloat(t) / 100) * r.width;
        case `maxHeight`:
        case `minHeight`:
          return (parseFloat(t) / 100) * r.height;
      }
    }
    return parseFloat(t);
  }
  return t;
}
function Go(e) {
  switch (e) {
    case `minWidth`:
    case `minHeight`:
      return -1 / 0;
    case `maxWidth`:
    case `maxHeight`:
      return 1 / 0;
    default:
      V(e, `unknown constraint key`);
  }
}
function Ko(e, t, n, r) {
  return (
    t.minHeight && (e = Math.max(Wo(`minHeight`, t.minHeight, n, r), e)),
    t.maxHeight && (e = Math.min(Wo(`maxHeight`, t.maxHeight, n, r), e)),
    e
  );
}
function qo(e, t, n, r) {
  return (
    t.minWidth && (e = Math.max(Wo(`minWidth`, t.minWidth, n, r), e)),
    t.maxWidth && (e = Math.min(Wo(`maxWidth`, t.maxWidth, n, r), e)),
    e
  );
}
function Jo(e, t, n, r, i) {
  let a = qo(K(e) ? e : $0, n, r, i),
    o = Ko(K(t) ? t : ev, n, r, i);
  return (
    K(n.aspectRatio) &&
      n.aspectRatio > 0 &&
      (K(n.left) && K(n.right)
        ? (o = a / n.aspectRatio)
        : (K(n.top) && K(n.bottom)) || n.widthType === 0
          ? (a = o * n.aspectRatio)
          : (o = a / n.aspectRatio)),
    { width: a, height: o }
  );
}
function Yo(e, t) {
  return !K(e) || !K(t) ? null : e + t;
}
function Xo(e) {
  return (
    typeof e.right == `string` ||
    typeof e.bottom == `string` ||
    (typeof e.left == `string` && (!e.center || e.center === `y`)) ||
    (typeof e.top == `string` && (!e.center || e.center === `x`))
  );
}
function Zo(e) {
  return !e._constraints || Xo(e) ? !1 : e._constraints.enabled;
}
function Qo(e) {
  let { size: t } = e,
    { width: n, height: r } = e;
  return (
    K(t) && (n === void 0 && (n = t), r === void 0 && (r = t)),
    K(n) && K(r) ? { width: n, height: r } : null
  );
}
function $o(e) {
  let t = Qo(e);
  if (t === null) return null;
  let { left: n, top: r } = e;
  return K(n) && K(r) ? { x: n, y: r, ...t } : null;
}
function es(e, t, n = !0) {
  if (e.positionFixed || e.positionAbsolute) return null;
  let r = t === 1 || t === 2;
  if (!Zo(e) || r) return $o(e);
  let i = ts(e),
    a = ns(t),
    o = a ? { sizing: a, positioning: a, viewport: null } : null;
  return Q0.toRect(i, o, null, n, null);
}
function ts(e) {
  let { left: t, right: n, top: r, bottom: i, center: a, _constraints: o, size: s } = e,
    { width: c, height: l } = e;
  (c === void 0 && (c = s), l === void 0 && (l = s));
  let { aspectRatio: u, autoSize: d } = o,
    f = Z0.quickfix({
      left: K(t),
      right: K(n),
      top: K(r),
      bottom: K(i),
      widthType: Uo(c),
      heightType: Uo(l),
      aspectRatio: u || null,
      fixedSize: d === !0,
    }),
    p = null,
    m = null,
    h = 0,
    g = 0;
  if (f.widthType !== 0 && typeof c == `string`) {
    let e = parseFloat(c);
    c.endsWith(`fr`) ? ((h = 3), (p = e)) : c === `auto` ? (h = 2) : ((h = 1), (p = e / 100));
  } else c !== void 0 && typeof c != `string` && (p = c);
  if (f.heightType !== 0 && typeof l == `string`) {
    let e = parseFloat(l);
    l.endsWith(`fr`)
      ? ((g = 3), (m = e))
      : l === `auto`
        ? (g = 2)
        : ((g = 1), (m = parseFloat(l) / 100));
  } else l !== void 0 && typeof l != `string` && (m = l);
  let _ = 0.5,
    v = 0.5;
  return (
    (a === !0 || a === `x`) && ((f.left = !1), typeof t == `string` && (_ = parseFloat(t) / 100)),
    (a === !0 || a === `y`) && ((f.top = !1), typeof r == `string` && (v = parseFloat(r) / 100)),
    {
      left: f.left ? t : null,
      right: f.right ? n : null,
      top: f.top ? r : null,
      bottom: f.bottom ? i : null,
      widthType: h,
      heightType: g,
      width: p,
      height: m,
      aspectRatio: f.aspectRatio || null,
      centerAnchorX: _,
      centerAnchorY: v,
      minHeight: e.minHeight,
      maxHeight: e.maxHeight,
      minWidth: e.minWidth,
      maxWidth: e.maxWidth,
    }
  );
}
function ns(e) {
  return e === 0 || e === 1 || e === 2 ? null : e;
}
function rs() {
  return f.useContext(tv).parentSize;
}
function is(e) {
  return typeof e == `object`;
}
function as(e) {
  return is(e) ? e.width : e;
}
function os(e) {
  return is(e) ? e.height : e;
}
function ss(e, t) {
  return /* @__PURE__ */ O(nv, { parentSize: t, children: e });
}
function cs(e) {
  return es(e, rs(), !0);
}
function ls({ width: e, height: t }) {
  return e === `auto` || e === `min-content` || t === `auto` || t === `min-content`;
}
function us(e) {
  if (e) {
    if (e.pixelHeight && e.pixelWidth) return { width: e.pixelWidth, height: e.pixelHeight };
    if (e.src === void 0) return { width: 1, height: 1 };
  }
}
function ds(e) {
  return e && e !== `search` && e !== `slot` && e !== `template` ? P[e] : P.div;
}
function fs() {
  return !1;
}
function ps() {
  return tt() ? U.preview : U.current();
}
function ms() {
  return (uv ??= import(`./chunk.hquyOiBY.lv_KXS2w.mjs`).then((e) => {
    if (((dv = e.getCombinedCSSRules), ar())) for (let e of dv()) nt(e, void 0);
    return e;
  }));
}
function hs() {
  return dv ? dv() : (ar() && ms(), []);
}
function gs(e) {
  return sv(e, hs, `framer-lib-combinedCSSRules`);
}
function _s(e, t, n) {
  ((e[`data-framer-layout-hint-center-x`] = t === !0 || t === `x` || void 0),
    (e[`data-framer-layout-hint-center-y`] = t === !0 || t === `y` || void 0),
    (e[`data-framer-layout-hint-x`] = n?.x),
    (e[`data-framer-layout-hint-y`] = n?.y));
}
function vs(e, t) {
  let n = {};
  return (
    U.current() === U.canvas &&
      _s(n, fv ? e : void 0, {
        x: typeof t?.x == `number` ? t.x : void 0,
        y: typeof t?.y == `number` ? t.y : void 0,
      }),
    n
  );
}
function ys(e) {
  return e.replace(/^id_/u, ``).replace(/\\/gu, ``);
}
function bs(e, t) {
  if (!t && ((t = e.children), !t)) return { props: e, children: t };
  let { _forwardedOverrides: n } = e;
  return (
    n &&
      (t = f.Children.map(t, (e) =>
        f.isValidElement(e) ? f.cloneElement(e, { _forwardedOverrides: n }) : e
      )),
    { props: e, children: t }
  );
}
function xs(e) {
  return (t, n) =>
    e === !0
      ? `translate(-50%, -50%) ${n}`
      : e === `x`
        ? `translateX(-50%) ${n}`
        : e === `y`
          ? `translateY(-50%) ${n}`
          : n || `none`;
}
function Ss(e, { specificLayoutId: t, postfix: n } = {}) {
  let { name: r, layoutIdKey: i, duplicatedFrom: a, __fromCodeComponentNode: o = !1, drag: c } = e,
    { getLayoutId: l, enabled: u } = S(A0);
  return s(() => {
    if (!u) return e.layoutId;
    let s = t || e.layoutId;
    if (!s && (c || !i || o)) return;
    let d = s || l({ id: i, name: r, duplicatedFrom: a });
    if (d) return n ? `${d}-${n}` : d;
  }, [u]);
}
function Cs() {
  let [e, t] = f.useState(0);
  return f.useCallback(() => t((e) => e + 1), []);
}
function ws(e) {
  let t = Cs();
  h(() => {
    let n = e?.current;
    if (n)
      return (
        hv?.observeElementWithCallback(e.current, t),
        () => {
          hv?.unobserve(n);
        }
      );
  }, [e, t]);
}
function Ts(e) {
  return [
    ...(e.firstElementChild &&
    e.firstElementChild.hasAttribute(`data-framer-size-compatibility-wrapper`)
      ? e.firstElementChild.children
      : e.children),
  ]
    .filter(Es)
    .map(Ds);
}
function Es(e) {
  return e instanceof HTMLBaseElement ||
    e instanceof HTMLHeadElement ||
    e instanceof HTMLLinkElement ||
    e instanceof HTMLMetaElement ||
    e instanceof HTMLScriptElement ||
    e instanceof HTMLStyleElement ||
    e instanceof HTMLTitleElement
    ? !1
    : e instanceof HTMLElement || e instanceof SVGElement;
}
function Ds(e) {
  if (!(e instanceof HTMLElement) || e.children.length === 0 || e.style.display !== `contents`)
    return e;
  let t = [...e.children].find(Es);
  return t ? Ds(t) : e;
}
function Os(e, t, n = () => [], r = {}) {
  let { id: i, visible: a, _needsMeasure: o } = e,
    { skipHook: s = !1 } = r,
    c = S(pv),
    l = U.current() === U.canvas;
  k1(() => {
    !l ||
      c ||
      s ||
      (t.current && i && a && o && U0.queueMeasureRequest(ys(i), t.current, n(t.current)));
  });
}
function ks(e) {
  let t = e.closest(`[data-framer-component-container]`);
  t && U0.queueMeasureRequest(ys(t.id), t, Ts(t));
}
function As(e) {
  e.willChange = `transform`;
  let t = U.current() === U.canvas;
  vv && t && (e.translateZ = gv);
}
function js(e) {
  ((e.willChange = `transform`), Ms(e, !0));
}
function Ms(e, t) {
  let n = U.current() === U.canvas;
  if (!vv || !n) return;
  let r = (R(e.transform) && e.transform) || ``;
  t ? r.includes(_v) || (e.transform = r + _v) : (e.transform = r.replace(_v, ``));
}
function Ns(e, t, n, r = !0) {
  if (!e) return;
  let i = I0(e.style),
    a = n || i[t],
    o = () => {
      Ps(a) && (i[t] = a);
    };
  ((i[t] = null), r ? Promise.resolve().then(o) : setTimeout(o, 0));
}
function Ps(e) {
  return R(e) || He(e) || Ke(e);
}
function Fs(e, t) {
  if (e.size < t) return;
  let n = Math.round(Math.random());
  for (let t of e.keys()) (++n & 1) != 1 && e.delete(t);
}
function Is(e, t, n, r) {
  let i = t.get(n);
  if (i) return i;
  Fs(t, e);
  let a = r(n);
  return (t.set(n, a), a);
}
function Ls(e, t) {
  let n = [e, t];
  return Sv.test(e) ? e : Is(1e3, Cv, n, () => xv.multiplyAlpha(e, t));
}
function Rs(e, t = 1) {
  let n;
  return (
    (n =
      `stops` in e
        ? e.stops
        : [
            { value: e.start, position: 0 },
            { value: e.end, position: 1 },
          ]),
    t === 1 ? n : n.map((e) => ({ ...e, value: Ls(e.value, t) }))
  );
}
function zs(e, t) {
  let n = 0;
  return (
    Rs(e, t).forEach((e) => {
      n ^= bv(e.value) ^ e.position;
    }),
    n
  );
}
function Bs(e) {
  return wv.every((t) => t in e);
}
function Vs(e) {
  return Tv.every((t) => t in e);
}
function Hs({ background: e, backgroundColor: t }, n) {
  t
    ? typeof t == `string` || y0(t)
      ? (n.backgroundColor = t)
      : Y.isColorObject(e) && (n.backgroundColor = e.initialValue || Y.toRgbString(e))
    : e &&
      ((e = i0.get(e, null)),
      typeof e == `string` || y0(e)
        ? (n.background = e)
        : Dv.isLinearGradient(e)
          ? (n.background = Dv.toCSS(e))
          : kv.isRadialGradient(e)
            ? (n.background = kv.toCSS(e))
            : Y.isColorObject(e) && (n.backgroundColor = e.initialValue || Y.toRgbString(e)));
}
function q(e, t, n, r) {
  (r === void 0 && (r = t), e[t] !== void 0 && (n[r] = e[t]));
}
function Us(e) {
  return e ? e.left !== void 0 && e.right !== void 0 : !1;
}
function Ws(e) {
  return e ? e.top !== void 0 && e.bottom !== void 0 : !1;
}
function Gs(e) {
  if (!e) return {};
  let t = {};
  (e.preserve3d === !0
    ? (t.transformStyle = `preserve-3d`)
    : e.preserve3d === !1 && (t.transformStyle = `flat`),
    e.backfaceVisible === !0
      ? (t.backfaceVisibility = `visible`)
      : e.backfaceVisible === !1 && (t.backfaceVisibility = `hidden`),
    t.backfaceVisibility && (t.WebkitBackfaceVisibility = t.backfaceVisibility),
    e.perspective !== void 0 && (t.perspective = t.WebkitPerspective = e.perspective),
    e.__fromCanvasComponent ||
      (e.center === !0
        ? ((t.left = `50%`), (t.top = `50%`))
        : e.center === `x`
          ? (t.left = `50%`)
          : e.center === `y` && (t.top = `50%`)));
  let { cornerShape: n } = e;
  return (
    be(n)
      ? (t.cornerShape = M(() => `superellipse(${n.get()})`))
      : n !== void 0 && (t.cornerShape = `superellipse(${n})`),
    q(e, `size`, t),
    q(e, `width`, t),
    q(e, `height`, t),
    q(e, `minWidth`, t),
    q(e, `minHeight`, t),
    q(e, `top`, t),
    q(e, `right`, t),
    q(e, `bottom`, t),
    q(e, `left`, t),
    q(e, `position`, t),
    q(e, `overflow`, t),
    q(e, `opacity`, t),
    e._border?.borderWidth || q(e, `border`, t),
    q(e, `borderRadius`, t),
    q(e, `radius`, t, `borderRadius`),
    q(e, `color`, t),
    q(e, `shadow`, t, `boxShadow`),
    q(e, `x`, t),
    q(e, `y`, t),
    q(e, `z`, t),
    q(e, `rotate`, t),
    q(e, `rotateX`, t),
    q(e, `rotateY`, t),
    q(e, `rotateZ`, t),
    q(e, `scale`, t),
    q(e, `scaleX`, t),
    q(e, `scaleY`, t),
    q(e, `skew`, t),
    q(e, `skewX`, t),
    q(e, `skewY`, t),
    q(e, `originX`, t),
    q(e, `originY`, t),
    q(e, `originZ`, t),
    Hs(e, t),
    t
  );
}
function Ks(e) {
  for (let t in e)
    if (
      t === `drag` ||
      t.startsWith(`while`) ||
      (typeof I0(e)[t] == `function` && t.startsWith(`on`) && !t.includes(`Animation`))
    )
      return !0;
  return !1;
}
function qs(e) {
  if (e.drag) return `grab`;
  for (let t in e) if (jv.has(t)) return `pointer`;
}
function Js(e) {
  return Ys(e) ? !0 : e.style ? !!Ys(e.style) : !1;
}
function Ys(e) {
  return Mv in e && (e[Mv] === `scroll` || e[Mv] === `auto`);
}
function Xs(e) {
  let {
      left: t,
      top: n,
      bottom: r,
      right: i,
      width: a,
      height: o,
      center: s,
      _constraints: c,
      size: l,
      widthType: u,
      heightType: d,
      positionFixed: f,
      positionAbsolute: p,
    } = e,
    m = he(e.minWidth),
    h = he(e.minHeight),
    g = he(e.maxWidth),
    _ = he(e.maxHeight);
  return {
    top: he(n),
    left: he(t),
    bottom: he(r),
    right: he(i),
    width: he(a),
    height: he(o),
    size: he(l),
    center: s,
    _constraints: c,
    widthType: u,
    heightType: d,
    positionFixed: f,
    positionAbsolute: p,
    minWidth: m,
    minHeight: h,
    maxWidth: g,
    maxHeight: _,
  };
}
function Zs(e) {
  let t = S(pv),
    { style: n, _initialStyle: r, __fromCanvasComponent: i, size: a } = e,
    o = Xs(e),
    s = cs(o),
    c = {
      display: `block`,
      flex: n?.flex ?? `0 0 auto`,
      userSelect: U.current() === U.preview ? void 0 : `none`,
    };
  e.__fromCanvasComponent ||
    (c.backgroundColor = e.background === void 0 ? `rgba(0, 170, 255, 0.3)` : void 0);
  let l = !Ks(e) && !e.__fromCanvasComponent && !Js(e),
    u = !e.style || !(`pointerEvents` in e.style);
  l && u && (c.pointerEvents = `none`);
  let d = f.Children.count(e.children) > 0 &&
      f.Children.toArray(e.children).every((e) => typeof e == `string` || typeof e == `number`) && {
        display: `flex`,
        alignItems: `center`,
        justifyContent: `center`,
        textAlign: `center`,
      },
    p = Gs(e);
  (a === void 0 && !i && (Us(p) || (c.width = Nv.width), Ws(p) || (c.height = Nv.height)),
    o.minWidth !== void 0 && (c.minWidth = o.minWidth),
    o.minHeight !== void 0 && (c.minHeight = o.minHeight));
  let m = {};
  (Zo(o) &&
    s &&
    !ls(e) &&
    (m = { left: s.x, top: s.y, width: s.width, height: s.height, right: void 0, bottom: void 0 }),
    Object.assign(c, d, r, p, m, n),
    Object.assign(c, {
      overflowX: c.overflowX ?? c.overflow,
      overflowY: c.overflowY ?? c.overflow,
      overflow: void 0,
    }),
    yv.applyWillChange(e, c, !0));
  let h = c;
  c.transform || (h = { x: 0, y: 0, ...c });
  let g = So();
  return (
    e.positionSticky
      ? (!g || U0.isOnPageCanvas || t) &&
        ((h.position = `sticky`),
        (h.willChange = `transform`),
        (h.top = e.positionStickyTop),
        (h.right = e.positionStickyRight),
        (h.bottom = e.positionStickyBottom),
        (h.left = e.positionStickyLeft))
      : g &&
        (e.positionFixed
          ? (h.position = U0.isOnPageCanvas ? `fixed` : `absolute`)
          : e.positionAbsolute && (h.position = `absolute`)),
    `rotate` in h && h.rotate === void 0 && delete h.rotate,
    [h, s]
  );
}
function Qs(e) {
  let t = {};
  for (let n in e)
    (Le(n) || R0(n)) && !Pv.has(n)
      ? (t[n] = I0(e)[n])
      : (n === `positionTransition` || n === `layoutTransition`) &&
        ((t.layout = !0),
        typeof I0(e)[n] != `boolean` && !e.transition && (t.transition = I0(e)[n]));
  return t;
}
function $s(e) {
  return `data-framer-name` in e;
}
function ec(e, t, n, r) {
  if (r) return n ? { width: n.width, height: n.height } : 1;
  let { _usesDOMRect: i } = e,
    { widthType: a = 0, heightType: o = 0, width: s, height: c } = t;
  return n && !i
    ? n
    : a === 0 && o === 0 && typeof s == `number` && typeof c == `number`
      ? { width: s, height: c }
      : i || e.positionFixed || e.positionAbsolute
        ? 2
        : 0;
}
function tc(e) {
  return /* @__PURE__ */ O(P.div, { layoutId: Lv, style: Bv, children: e.children });
}
function nc(e, t) {
  Be(e) ? e(t) : rc(e) && (e.current = t);
}
function rc(e) {
  return z(e) && `current` in e;
}
function ic() {
  let e = yo(() => /* @__PURE__ */ new Set()),
    t = yo(() => /* @__PURE__ */ new Map());
  return yo(() => (n, r) => ({
    get current() {
      return n.current;
    },
    set current(i) {
      i !== n.current &&
        ((n.current = i),
        r && r(i),
        t.forEach((e, t) => {
          e ? e() : t(null);
        }),
        i === null
          ? (t.clear(), e.clear())
          : e.forEach((e) => {
              let n = e(i);
              t.set(e, n);
            }));
    },
    observe(r) {
      e.add(r);
      let i = n.current;
      if (i) {
        let e = r(i);
        t.set(r, e);
      }
    },
    unobserve(n) {
      if (!n || (e.delete(n), !t.has(n))) return;
      let r = t.get(n);
      (r ? r() : n(null), t.delete(n));
    },
  }));
}
function ac(e) {
  let t = A(null),
    n = ic();
  return yo(() => (rc(e) ? n(e) : Be(e) ? n(t, e) : n(t)));
}
function oc(e, t, n) {
  let r = A(),
    i = A();
  (Ci(
    () => {
      i.current !== void 0 && (i.current = !0);
    },
    n ?? [{}]
  ),
    e &&
      i.current !== !1 &&
      ((i.current = !1), e.unobserve(r.current), e.observe(t), (r.current = t)));
}
function sc(e, t, n, r, i, a, o) {
  let s = e.get(t);
  return (
    (s && s.root === r?.current) ||
      ((s = new Vv({ root: r?.current, rootMargin: a, threshold: o })), e.set(t, s)),
    s.observeElementWithCallback(n, i),
    () => {
      s.unobserve(n);
    }
  );
}
function cc(e, t, n) {
  let r = yo(() => `${n.rootMargin}`),
    i = S(Hv),
    { enabled: a, root: o, rootMargin: s, threshold: c } = n;
  oc(
    e,
    (e) => {
      if (a && e !== null) return sc(i, r, e, o, t, s, c);
    },
    [a, t, o, s, c]
  );
}
function lc(e, t, n) {
  let r = f.useRef({ isInView: !1, hasAnimatedOnce: !1 }),
    { enabled: i, animateOnce: a, threshold: o, rootMargin: s = `0px 0px 0px 0px` } = n,
    c = f.useCallback(
      (e) => {
        let { isInView: n, hasAnimatedOnce: i } = r.current,
          s = dc(e, o?.y ?? 0);
        if (s && !n) {
          if (a && i) return;
          ((r.current.hasAnimatedOnce = !0), (r.current.isInView = !0), t(!0));
        } else if (!s && n) {
          if (((r.current.isInView = !1), a)) return;
          t(!1);
        }
      },
      [a, o?.y, t]
    );
  Uv(e, c, { threshold: Wv, rootMargin: s, enabled: i ?? !0 });
}
function uc(e, t) {
  return t.height === 0 ? 0 : e.height / Math.min(t.height, H.innerHeight);
}
function dc({ boundingClientRect: e, intersectionRect: t, isIntersecting: n }, r) {
  return e.height === 0 ? n : n && uc(t, e) >= r;
}
function fc() {
  return S(Jv);
}
function pc() {
  return /* @__PURE__ */ new Map();
}
function mc() {
  return yo(pc);
}
function hc(e, t = []) {
  let { register: n, deregister: r } = S(Yv);
  h(() => {
    if (e) return (n(e), () => r(e));
  }, [n, r, ...t]);
}
function gc(e, t) {
  return !(
    t.isCurrent === void 0 ||
    e.isCurrent !== t.isCurrent ||
    e.isPrevious !== t.isPrevious ||
    (t.isCurrent && e.isOverlayed !== t.isOverlayed)
  );
}
function _c(e, t, n) {
  let r = { ...e };
  return (
    t &&
      (K(t.originX) && (r.originX = t.originX),
      K(t.originY) && (r.originY = t.originY),
      K(t.originZ) && (r.originZ = t.originZ)),
    n &&
      (K(n.originX) && (r.originX = n.originX),
      K(n.originY) && (r.originY = n.originY),
      K(n.originZ) && (r.originZ = n.originZ)),
    r
  );
}
function vc(e) {
  if (!e || !(`rotateX` in e || `rotateY` in e || `z` in e)) return !1;
  let t = e.rotateX !== 0 || e.rotateY !== 0 || e.z !== 0,
    n =
      e?.transition?.rotateX.from !== 0 ||
      e?.transition?.rotateY.from !== 0 ||
      e?.transition?.z.from !== 0;
  return t || n;
}
function yc(e) {
  switch (e?.appearsFrom ? e.appearsFrom : `right`) {
    case `right`:
      return ty.PushLeft;
    case `left`:
      return ty.PushRight;
    case `bottom`:
      return ty.PushUp;
    case `top`:
      return ty.PushDown;
  }
}
function bc(e) {
  switch (e?.appearsFrom ? e.appearsFrom : `bottom`) {
    case `right`:
      return ty.OverlayLeft;
    case `left`:
      return ty.OverlayRight;
    case `bottom`:
      return ty.OverlayUp;
    case `top`:
      return ty.OverlayDown;
  }
}
function xc(e) {
  switch (e?.appearsFrom ? e.appearsFrom : `bottom`) {
    case `right`:
      return ty.FlipLeft;
    case `left`:
      return ty.FlipRight;
    case `bottom`:
      return ty.FlipUp;
    case `top`:
      return ty.FlipDown;
  }
}
function Sc(e, t) {
  switch (t.type) {
    case `addOverlay`:
      return wc(e, t.transition, t.component);
    case `removeOverlay`:
      return Tc(e);
    case `add`:
      return Ec(e, t.key, t.transition, t.component);
    case `remove`:
      return kc(e);
    case `update`:
      return Cc(e, t.key, t.component);
    case `back`:
      return Dc(e);
    case `forward`:
      return Oc(e);
    default:
      return;
  }
}
function Cc(e, t, n) {
  return { ...e, containers: { ...e.containers, [t]: n } };
}
function wc(e, t, n) {
  let r = e.overlayStack[e.currentOverlay];
  if (r && r.component === n) return;
  let i = e.overlayItemId + 1,
    a = [...e.overlayStack, { key: `stack-${i}`, component: n, transition: t }];
  return {
    ...e,
    overlayStack: a,
    overlayItemId: i,
    currentOverlay: Math.max(0, Math.min(e.currentOverlay + 1, a.length - 1)),
    previousOverlay: e.currentOverlay,
  };
}
function Tc(e) {
  return { ...e, overlayStack: [], currentOverlay: -1, previousOverlay: e.currentOverlay };
}
function Ec(e, t, n, r) {
  (e.containers[t] || (e.containers[t] = r),
    (e.history = e.history.slice(0, e.current + 1)),
    (e.visualIndex = Math.max(e.history.length, 0)));
  let i = e.history[e.history.length - 1],
    a = i?.key === t;
  if (((e.overlayStack = []), a && e.currentOverlay > -1))
    return { ...e, currentOverlay: -1, previousOverlay: e.currentOverlay };
  if (a) return;
  let o = e.containerVisualIndex[t],
    s = e.containerIsRemoved[t],
    c = i?.key && n.withMagicMotion ? Pc(t, o, s, e.history) : !0;
  e.history.push({
    key: t,
    transition: n,
    visualIndex: c ? Math.max(e.visualIndex, 0) : e.containerVisualIndex[t],
  });
  let l = e.current + 1,
    u = e.current;
  for (let t in e.containerIndex)
    e.containerIndex[t] === l && (e.containerIndex[t] = Mc(t, e.history));
  e.containerIndex[t] = l;
  let { containerVisualIndex: d, containerIsRemoved: f } = Ac(e, t, c),
    p = Nc(l, u, e.history, e.containerIndex, e.transitionForContainer);
  return {
    ...e,
    current: l,
    previous: u,
    containerVisualIndex: d,
    containerIsRemoved: f,
    transitionForContainer: p,
    previousTransition: null,
    currentOverlay: -1,
    historyItemId: e.historyItemId + 1,
    previousOverlay: e.currentOverlay,
  };
}
function Dc(e) {
  let t = { ...e.containers },
    n = kc(e);
  if (n) return ((n.containers = t), n);
}
function Oc(e) {
  let t = e.history[e.current + 1];
  if (!t) return;
  let { key: n, transition: r, component: i } = t,
    a = [...e.history],
    o = Ec(e, n, r, i);
  if (o) return ((o.history = a), o);
}
function kc(e) {
  let t = e.history.slice(0, e.current + 1);
  if (t.length === 1) return;
  let n = t.pop();
  if (!n) return;
  let r = t[t.length - 1];
  (B(r, `The navigation history must have at least one component`),
    (e.containerIndex[r.key] = t.length - 1),
    t.every((e) => e.key !== n.key) && delete e.containers[n.key]);
  let i = e.current - 1,
    a = e.current,
    {
      containerIsRemoved: o,
      containerVisualIndex: s,
      previousTransition: c,
      visualIndex: l,
    } = jc(e, r, n),
    u = Nc(i, a, e.history, e.containerIndex, e.transitionForContainer);
  return {
    ...e,
    current: i,
    previous: a,
    containerIsRemoved: o,
    containerVisualIndex: s,
    previousTransition: c,
    visualIndex: l,
    transitionForContainer: u,
  };
}
function Ac(e, t, n) {
  let r = {
    containerVisualIndex: { ...e.containerVisualIndex },
    containerIsRemoved: { ...e.containerIsRemoved },
  };
  if (n) ((r.containerVisualIndex[t] = e.history.length - 1), (r.containerIsRemoved[t] = !1));
  else {
    let n = e.containerVisualIndex[t];
    for (let [t, i] of Object.entries(e.containerVisualIndex))
      n !== void 0 && i > n && (r.containerIsRemoved[t] = !0);
  }
  return r;
}
function jc(e, t, n) {
  let r = [t.key, n.key],
    i = e.history[e.history.length - 2],
    a = e.previousTransition === null ? null : { ...e.previousTransition },
    o = {
      containerIsRemoved: { ...e.containerIsRemoved },
      containerVisualIndex: { ...e.containerVisualIndex },
      previousTransition: a,
      visualIndex: e.visualIndex,
    };
  i && r.push(i.key);
  let s = e.containerVisualIndex[t.key],
    c = e.containerVisualIndex[n.key],
    l =
      (s !== void 0 && c !== void 0 && s <= c) ||
      (t.visualIndex !== void 0 && t.visualIndex < e.history.length - 1),
    u = t.visualIndex;
  return (
    l
      ? ((o.containerIsRemoved[n.key] = !0),
        (o.containerVisualIndex[t.key] = u === void 0 ? e.history.length - 1 : u))
      : ((o.visualIndex = e.visualIndex + 1), (o.containerVisualIndex[t.key] = e.visualIndex + 1)),
    n.transition.withMagicMotion && (o.previousTransition = n.transition || null),
    (e.containerIsRemoved[t.key] = !1),
    o
  );
}
function Mc(e, t) {
  for (let n = t.length; n > t.length; n--) if (t[n]?.key === e) return n;
  return -1;
}
function Nc(e, t, n, r, i) {
  let a = { ...i };
  for (let [i, o] of Object.entries(r)) {
    let r = Fc(o, { current: e, previous: t, history: n });
    r && (a[i] = r);
  }
  return a;
}
function Pc(e, t, n, r) {
  return n || t === void 0
    ? !0
    : t === 0
      ? !1
      : r.slice(t, r.length).some((t) => t.key === e)
        ? !0
        : !r.slice(0, t - 1).some((t) => t.key === e);
}
function Fc(e, t) {
  let { current: n, previous: r, history: i } = t;
  if (e === n || e === r) {
    if (e === n && n > r) {
      let t = i[e];
      return Ic(`enter`, t?.transition.enter, t?.transition.animation);
    }
    if (e === r && n > r) {
      let t = i[e + 1];
      return Ic(`exit`, t?.transition.exit, t?.transition.animation);
    }
    if (e === n && n < r) {
      let t = i[e + 1];
      return Ic(`enter`, t?.transition.exit, t?.transition.animation);
    }
    if (e === r && n < r) {
      let t = i[e];
      return Ic(`exit`, t?.transition.enter, t?.transition.animation);
    }
  }
}
function Ic(e, t, n) {
  let r = {},
    i = {};
  return (
    ry.forEach((e) => {
      ((r[e] = Qv[e]), (i[e] = { ...n, from: Qv[e] }));
    }),
    t &&
      d_(t).forEach((a) => {
        if (t[a] === void 0) return;
        let o = t[a],
          s = typeof t[a] == `string` ? `${Qv[a]}%` : Qv[a];
        ((r[a] = e === `enter` ? s : o),
          (i[a] = { ...n, from: e === `enter` ? o : s, velocity: 0 }));
      }),
    { ...r, transition: { ...i } }
  );
}
function Lc(e) {
  let t, n;
  return (
    e.current === -1 ? (n = e.history[e.previous]) : (t = e.history[e.current]),
    { currentOverlayItem: t, previousOverlayItem: n }
  );
}
function Rc({ currentOverlayItem: e }) {
  return e?.transition?.exit;
}
function zc({ currentOverlayItem: e, previousOverlayItem: t }) {
  return e?.transition?.animation
    ? e.transition.animation
    : t?.transition?.animation
      ? t.transition.animation
      : sy;
}
function Bc({ currentOverlayItem: e, previousOverlayItem: t }) {
  return e ? e.transition.backfaceVisible : t?.transition?.backfaceVisible;
}
function Vc(e) {
  if (e.backdropColor) return e.backdropColor;
  if (e.overCurrentContext) return `rgba(4,4,15,.4)`;
}
function Hc(e, t) {
  let { current: n, history: r } = t;
  if (e === n) {
    let t = r[e];
    return !t?.transition || t.transition.backfaceVisible;
  }
  if (e < n) {
    let t = r[e + 1];
    return !t?.transition || t.transition.backfaceVisible;
  }
  {
    let t = r[e];
    return !t?.transition || t.transition.backfaceVisible;
  }
}
function Uc(e, t) {
  let n = t.history[e];
  if (n) return n.transition.enter;
}
function Wc(e, t) {
  let { current: n, previous: r, history: i } = t;
  return (e === r && n > r) || (e === n && n < r)
    ? i[e + 1]?.transition?.backfaceVisible
    : i[e]?.transition?.backfaceVisible;
}
function Gc(e, t) {
  let { current: n, history: r } = t;
  if (e !== n) {
    if (e < n) {
      let t = r[e + 1];
      if (t?.transition) return t.transition.exit;
    } else {
      let t = r[e];
      if (t?.transition) return t.transition.enter;
    }
  }
}
function Kc(e, t) {
  let { current: n, previous: r, history: i } = t,
    a = r > n ? r : n;
  if (e < a) {
    let t = i[e + 1];
    if (t?.transition?.animation) return t.transition.animation;
  } else if (e !== a) {
    let t = i[e];
    if (t?.transition?.animation) return t.transition.animation;
  } else {
    let t = i[e];
    if (t?.transition.animation) return t.transition.animation;
  }
  return sy;
}
function qc(e, t, n) {
  let { current: r, previous: i, history: a } = t;
  return !!((n && a.length > 1) || (e !== i && e !== r) || r === i);
}
function Jc(e, t) {
  let { current: n, previous: r } = t;
  return e > n && e > r ? !1 : e === n;
}
function Yc(e) {
  return f.Children.map(e.component, (t) => {
    if (!Bo(t) || !zo(t) || !t.props) return t;
    let n = { style: t.props.style ?? {} },
      r = e?.transition?.position,
      i = !r || (r.left !== void 0 && r.right !== void 0),
      a = !r || (r.top !== void 0 && r.bottom !== void 0),
      o = `style` in t.props ? z(t.props.style) : !0;
    return (
      i && (`width` in t.props && (n.width = `100%`), o && (n.style.width = `100%`)),
      a && (`height` in t.props && (n.height = `100%`), o && (n.style.height = `100%`)),
      f.cloneElement(t, n)
    );
  });
}
function Xc(e, t) {
  if (e.goBackOnTapOutside !== !1) return t;
}
function Zc(e, t) {
  let n = F(),
    r = oe();
  return /* @__PURE__ */ O(oy, {
    ref: (e) => {
      t && (typeof t == `function` ? t(e) : (t.current = e));
    },
    ...e,
    resetProjection: n,
    skipLayoutAnimation: r,
    children: e.children,
  });
}
/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
function Qc(e) {
  return z(e) && uy in e;
}
function $c(e) {
  return z(e) || Be(e);
}
function el(e) {
  return !!e && dy in e && e[dy] === !0;
}
function tl(e) {
  try {
    switch (e.type) {
      case `string`:
      case `collectionreference`:
      case `color`:
      case `date`:
      case `link`:
      case `boxshadow`:
      case `padding`:
      case `borderradius`:
      case `gap`:
      case `dimension`:
        return R(e.defaultValue) ? e.defaultValue : void 0;
      case `sharedtype`: {
        if (!(`definition` in e) || !Qc(e.definition)) return;
        let { definition: t } = e;
        if (t.kind === `enum`)
          return R(e.defaultValue) && t.options.includes(e.defaultValue) ? e.defaultValue : void 0;
        t.kind;
        return;
      }
      case `boolean`:
        return Ve(e.defaultValue) ? e.defaultValue : void 0;
      case `enum`:
        return Ge(e.defaultValue)
          ? void 0
          : e.options.includes(e.defaultValue)
            ? e.defaultValue
            : void 0;
      case `fusednumber`:
      case `number`:
        return He(e.defaultValue) ? e.defaultValue : void 0;
      case `transition`:
      case `border`:
      case `font`:
      case `location`:
        return z(e.defaultValue) ? e.defaultValue : void 0;
      case `linkrelvalues`:
      case `multicollectionreference`:
        return Ue(e.defaultValue) ? e.defaultValue : void 0;
      case `object`: {
        let t = z(e.defaultValue) ? e.defaultValue : {};
        return (z(e.controls) && nl(t, e.controls), t);
      }
      case `array`:
        return Ue(e.defaultValue) ? e.defaultValue : void 0;
      default:
        return;
    }
  } catch {
    return;
  }
}
function nl(e, t) {
  for (let n in t) {
    let r = t[n];
    if (!r || !Ge(e[n]) || el(r)) continue;
    let i = tl(r);
    Ge(i) || (e[n] = i);
  }
}
function rl(e) {
  if (z(e.defaultProps)) return e.defaultProps;
  let t = {};
  return ((e.defaultProps = t), t);
}
function il(e, t) {
  $c(e) && nl(rl(e), t);
}
function al(e, t) {
  Object.assign(e, { [fy]: t });
}
function ol(e, t, n) {
  (Object.assign(e, { propertyControls: t }), sl(t), il(e, t), n !== void 0 && al(e, n));
}
function sl(e) {
  for (let t of Object.values(e))
    t?.type === `sharedtype` &&
      `definition` in t &&
      Qc(t.definition) &&
      Object.isExtensible(t) &&
      Object.defineProperty(t, "options", { value: t.definition.options, configurable: !0 });
}
function cl(e) {
  return e.propertyControls;
}
function ll(e) {
  let t = [];
  if (e && e.length) {
    let n = e.map((e) => `drop-shadow(${e.x}px ${e.y}px ${e.blur}px ${e.color})`);
    t.push(...n);
  }
  return t;
}
function ul(e) {
  return e.map((e) => `${e.x}px ${e.y}px ${e.blur}px ${e.color}`).join(`, `);
}
function dl(e, t) {
  e.shadows && e.shadows.length !== 0 && (t.textShadow = ul(e.shadows));
}
function fl(e, t) {
  let n = [];
  (K(e.brightness) && n.push(`brightness(${e.brightness / 100})`),
    K(e.contrast) && n.push(`contrast(${e.contrast / 100})`),
    K(e.grayscale) && n.push(`grayscale(${e.grayscale / 100})`),
    K(e.hueRotate) && n.push(`hue-rotate(${e.hueRotate}deg)`),
    K(e.invert) && n.push(`invert(${e.invert / 100})`),
    K(e.saturate) && n.push(`saturate(${e.saturate / 100})`),
    K(e.sepia) && n.push(`sepia(${e.sepia / 100})`),
    K(e.blur) && n.push(`blur(${e.blur}px)`),
    e.dropShadows && n.push(...ll(e.dropShadows)),
    n.length !== 0 && (t.filter = t.WebkitFilter = n.join(` `)));
}
function pl(e, t) {
  K(e.backgroundBlur) &&
    (t.backdropFilter = t.WebkitBackdropFilter = `blur(${e.backgroundBlur}px)`);
}
function ml(e, t) {
  (pl(e, t), fl(e, t));
}
function hl(e, t) {
  let n,
    r = (...r) => {
      (H.clearTimeout(n), (n = H.setTimeout(e, t, ...r)));
    };
  return (
    (r.cancel = () => {
      H.clearTimeout(n);
    }),
    r
  );
}
function gl(...e) {
  return e.filter(Boolean).join(` `);
}
function _l(e) {
  if (e.startsWith(Sy)) return e.substr(Cy);
}
function vl(e, t, n) {
  let i = r.map(e, (e) => (b(e) ? a(e, t) : e));
  return n ? i : /* @__PURE__ */ O(w, { children: i });
}
function yl(e) {
  let t = yo(() => bl(e));
  return (t.useSetup(e), t.cloneAsElement);
}
function bl(e) {
  let t = { forwardedRef: e, childRef: null, ref: null };
  t.ref = xl(t);
  let n = (e, n) => {
      if (!t.forwardedRef && t.forwardedRef === e) {
        t.ref = n;
        return;
      }
      let r = !1;
      (t.childRef !== n && ((t.childRef = n), (r = !0)),
        t.forwardedRef !== e && ((t.forwardedRef = e), (r = !0)),
        r && (t.ref = xl(t)));
    },
    i = !1;
  function o(o, s) {
    if (i)
      throw ReferenceError(
        `useCloneChildrenWithPropsAndRef: You should not call cloneChildrenWithPropsAndRef more than once during the render cycle.`
      );
    return (
      (i = !0),
      r.count(o) > 1 && e && ((t.forwardedRef = void 0), (t.ref = t.childRef)),
      r.map(o, (e) => {
        if (b(e)) {
          let r = `ref` in e ? e.ref : void 0;
          n(t.forwardedRef, r);
          let i = Be(s) ? s(e.props) : s;
          return a(e, t.ref === r ? i : { ...i, ref: t.ref });
        }
        return e;
      })
    );
  }
  let s = function (e, t) {
    return /* @__PURE__ */ O(w, { children: o(e, t) });
  };
  return (
    (s.cloneAsArray = o),
    {
      useSetup: (e) => {
        ((i = !1), n(e, t.childRef));
      },
      cloneAsElement: s,
    }
  );
}
function xl(e) {
  if (!e.forwardedRef) return e.childRef;
  let { forwardedRef: t, childRef: n } = e;
  return (e) => {
    (nc(n, e), nc(t, e));
  };
}
function Sl(e, t, n, r, i, a, o, s) {
  let c = f.Children.toArray(t),
    l = c[0];
  if (c.length !== 1 || !f.isValidElement(l))
    return (
      console.warn(`PropertyOverrides: expected exactly one React element for a child`, t),
      o(t, n)
    );
  let u = [],
    d = [];
  for (let [t] of Object.entries(r)) {
    if (t === i) continue;
    let n = e[t];
    if (!n || !El(l.props, n)) {
      d.push(t);
      continue;
    }
    let r = Tl([t], a);
    r.length && u.push({ variants: r, propOverrides: n });
  }
  if (u.length === 0) return o(l, n);
  let p = Tl([i, ...d], a);
  p.length && u.unshift({ variants: p });
  let m = [];
  for (let { variants: e, propOverrides: t } of u) {
    if (s && !e.includes(s)) continue;
    let c = s ? `active-branch` : e.join(`+`),
      d = /* @__PURE__ */ O(
        Ty.Provider,
        {
          value: { primaryVariantId: i, variants: new Set(e) },
          children: o(l, t ? { ...n, ...t } : n),
        },
        c
      ),
      f = wl(e, a, r);
    (f.length
      ? (B(u.length > 1, `Must branch out when there are hiddenClassNames`),
        (d = /* @__PURE__ */ O(
          `div`,
          { className: `${Ey} ${f.join(` `)}`, suppressHydrationWarning: !0, children: d },
          c
        )))
      : B(u.length === 1, `Cannot branch out when hiddenClassNames is empty`),
      m.push(d));
  }
  return (
    B(!s || m.length === 1, `Must render exactly one branch when activeVariantId is given`),
    s ? m : [...m, /* @__PURE__ */ O(`div`, { className: Dy }, `property-overrides-separator`)]
  );
}
function Cl(e) {
  return e.split(`-`)[2];
}
function wl(e, t, n) {
  let r = [];
  for (let [i, a] of Object.entries(n)) {
    let n = t && !t.has(i);
    e.includes(i) || n || r.push(`hidden-${Cl(a)}`);
  }
  return r;
}
function Tl(e, t) {
  return t ? e.filter((e) => t.has(e)) : e;
}
function El(e, t) {
  for (let n of Object.keys(t)) if (!gn(e[n], t[n], !0)) return !0;
  return !1;
}
function Dl(e, t, n) {
  return !n || !e ? t : { ...t, ...n[e] };
}
function Ol(e) {
  return f.forwardRef(({ optimized: t, ...n }, r) => {
    let i = f.useContext(wy),
      a = f.useContext(Ty)?.variants,
      o = n[Fy];
    o && !ar() && Ny.setAll(o, a, t ? n : null, i);
    let s = Ly(n);
    return /* @__PURE__ */ O(e, { ref: r, ...n, ...s });
  });
}
function kl(e) {
  return R(e) || Array.isArray(e);
}
function Al(e) {
  return e in By;
}
function jl(e, t) {
  let n = yo(() => ({ values: zy(t ? e : void 0) }));
  return (
    f.useEffect(() => {
      if (!t)
        for (let e of Ry) {
          let t = By[e];
          Ge(t) || n.values[e].set(t);
        }
    }, [t, n]),
    n
  );
}
function Ml(
  {
    loopEffectEnabled: e,
    loopRepeatDelay: t,
    loopTransition: n,
    loopRepeatType: r,
    loop: i,
    loopPauseOffscreen: a,
  },
  o
) {
  let c = re(),
    l = yo(zy),
    d = A(!1),
    f = Wy(),
    p = A(null),
    m = C(async () => {
      if (!i) return;
      let e = n || void 0,
        t = d.current && r === `mirror`,
        a = t ? By : i,
        o = t ? i : By;
      return (
        (d.current = !d.current),
        (p.current = Promise.all(
          Ry.map((t) => {
            if (!(c && t !== `opacity`))
              return (
                l[t].jump(o[t] ?? By[t]),
                new Promise((n) => {
                  let r = { ...e, onComplete: () => n() },
                    i = a[t] ?? o[t];
                  typeof i == `number` && je(l[t], i, r);
                })
              );
          })
        )),
        p.current
      );
    }, [i, r, n, c, l]),
    [g, _] = k(!1),
    v = A(!1),
    y = C(
      async function n() {
        e && v.current && (await m(), await f(t ?? 0), n());
      },
      [m, f, e, t]
    ),
    b = C(() => {
      v.current || ((v.current = !0), u(() => _(!0)), y());
    }, [y]),
    x = C(
      (e = !0) => {
        (Ry.forEach((e) => {
          l[e].stop();
        }),
          Ry.forEach((e) => {
            l[e].set(By[e]);
          }),
          (d.current = !1),
          e && ((v.current = !1), u(() => _(!1))));
      },
      [l]
    ),
    S = e && i,
    w = C(() => {
      document.hidden ? x(!1) : v.current && ((v.current = !1), b());
    }, [b, x]);
  (h(() => {
    if (S)
      return (
        document.addEventListener(`visibilitychange`, w),
        () => {
          document.removeEventListener(`visibilitychange`, w);
        }
      );
  }, [S, w]),
    h(() => {
      (S && a) || (S ? b() : x());
    }, [b, x, a, S]),
    h(() => () => x(), [x]));
  let T = A(!1),
    E = C(async () => {
      p.current && (await p.current, T.current || x());
    }, [x]),
    D = C(
      (e) => {
        e.isIntersecting ? ((T.current = !0), b()) : ((T.current = !1), E());
      },
      [b, E]
    );
  Uv(o, D, { enabled: S && a });
  let O = g || !a;
  return s(() => ({ values: l, style: S && O ? Vy : Hy }), [S, O, l]);
}
function Nl(e, t, n, r, i) {
  let a = n / 100 - 1;
  return (i ? (t - r) * a : 0) + -e * a;
}
function Pl(e, t, n) {
  let { speed: r = 100, offset: i = 0, adjustPosition: a = !1, parallaxTransformEnabled: o } = e,
    s = f.useRef(null),
    c = re(),
    l = f.useCallback(
      (e) => (s.current === null || r === 100 ? 0 : Nl(e, s.current, r, i, a)),
      [r, i, a]
    ),
    { scrollY: u } = ce(),
    d = _e(u, l),
    p = ue(a && s.current === null ? `hidden` : n),
    m = ue(0),
    h = S(Hv);
  return (
    oc(
      t,
      (e) => {
        if (e === null || !o) return;
        let t = sc(h, `undefined`, e, null, (e) => {
          ((s.current = e.boundingClientRect.top),
            L.update(() => {
              (d.set(l(u.get())), a && p.set(n ?? `initial`));
            }),
            t());
        });
        return t;
      },
      [a, o]
    ),
    Cn(() => {
      o && d.set(0);
    }),
    { values: { y: c || !o ? m : d }, style: o ? { ...Vy, visibility: p } : Hy }
  );
}
function Fl(e) {
  return typeof e == `object` && !!e;
}
function Il(e) {
  if (Fl(e)) return e?.transition;
}
function Ll(e, t, n, r, i, a) {
  let o = Il(e);
  return Promise.all(
    Ry.map(
      (s) =>
        new Promise((c) => {
          if (n && s !== `opacity`) return c();
          let l = t.values[s];
          l.stop();
          let u = Fl(e) ? (e?.[s] ?? By[s]) : By[s];
          if ((be(u) && (u = u.get()), !He(u))) return c();
          let d = se.get(r.current);
          d && d.setBaseTarget(s, u);
          let f;
          if (R(i) && !l?.hasAnimated && H.MotionHandoffAnimation) {
            let e = H.MotionHandoffAnimation(i, s, L);
            e && (f = e);
          } else R(i) && H.MotionCancelOptimisedAnimation?.(i, s, L);
          a ? l.set(u) : je(l, u, { ...o, velocity: 0, startTime: f, onComplete: () => c() });
        })
    )
  );
}
function Rl(
  { initial: e, animate: t, exit: n, presenceInitial: r, presenceAnimate: i, presenceExit: a },
  o,
  c,
  l,
  u
) {
  let d = r ?? e,
    f = i ?? t,
    p = a ?? n,
    [m, h] = me(),
    g = A({ lastPresence: !1, lastAnimate: f, hasMounted: !1, running: !1 }),
    _ = yo(() => {
      let e = d ?? l;
      if (!z(e)) return { values: zy() };
      let t = {};
      for (let n in e) {
        let r = z(e) ? e[n] : void 0;
        He(r) && (t[n] = r);
      }
      return { values: zy(t) };
    });
  oc(
    o,
    (e) => {
      let { hasMounted: t } = g.current;
      if (t && f) return;
      let n = se.get(e);
      if (n) {
        Object.assign(g.current, { hasMounted: !0 });
        for (let e in _.values) {
          if (!Al(e)) continue;
          let t = l?.[e];
          n.setBaseTarget(e, He(t) ? t : By[e]);
        }
      }
    },
    [f]
  );
  let v = re();
  oc(o, (e) => {
    if (!c) {
      h?.();
      return;
    }
    if (e === null) return;
    if (m !== g.current.lastPresence) {
      (Object.assign(g.current, { lastPresence: m }),
        m
          ? d &&
            f &&
            (Object.assign(g.current, { running: !0 }),
            Ll(f, _, v, o, u).then(() => Object.assign(g.current, { running: !1 })))
          : p
            ? (Object.assign(g.current, { running: !0 }),
              Ll(p, _, v, o, u)
                .then(() => Object.assign(g.current, { running: !1 }))
                .then(() => h()))
            : h());
      return;
    }
    let { lastAnimate: t, running: n } = g.current;
    !gn(f, t) &&
      f &&
      (Object.assign(g.current, { lastAnimate: f }),
      Ll(f, _, v, o, u, !n).then(() => Object.assign(g.current, { running: !1 })));
  });
  let y = c && f;
  return s(() => ({ values: _.values, style: y ? Vy : Hy }), [y, _]);
}
function zl(e, t) {
  let n = 0,
    r = e;
  for (; r && r !== t && r instanceof HTMLElement; ) ((n += r.offsetTop), (r = r.offsetParent));
  return n;
}
function Bl(e, t = 0, n) {
  let r = [];
  for (let n = e.length - 1; n >= 0; n--) {
    let { ref: i, offset: a } = e[n] ?? {},
      o = i?.current;
    if (!o) continue;
    let s = zl(o, document.documentElement) - qy,
      c = s - (a ?? (parseFloat(getComputedStyle(o).scrollMarginTop) || 0)) - t,
      l = a === void 0 ? s - t : void 0;
    r.push({ index: n, top: c, unadjustedTop: l, height: o.clientHeight });
  }
  let i = [];
  for (let e of r.reverse()) {
    let { top: t } = e,
      n = i[i.length - 2] ?? 0;
    e.unadjustedTop !== void 0 &&
      Math.max(t - 1, 0) < n &&
      e.unadjustedTop - 1 >= n &&
      (t = e.unadjustedTop);
    let r = i.length - 1,
      a = i[r];
    (a !== void 0 && (i[r] = Math.min(a, Math.max(t - 1, 0))),
      i.push(Math.max(t, 0), Math.max(t + e.height, 0)));
  }
  if (n) for (let { index: e } of r.reverse()) n(e);
  return i;
}
function Vl(e, t = 0) {
  return e < t ? `up` : `down`;
}
function Hl(e, t, n = {}) {
  let { direction: r, target: i } = e ?? {},
    { repeat: a = !0, enabled: o = !0 } = n,
    s = Sn();
  f.useEffect(() => {
    if (!r || !o) return;
    let e,
      n = 0,
      s,
      c;
    return ae((o, { y: l }) => {
      if ((!a && c === i) || l.current > l.scrollLength || l.current < 0) return;
      let u = Vl(l.current, e);
      e = l.current;
      let d = u !== s;
      if (((s = u), d)) n = l.current;
      else {
        if (Math.abs(l.current - n) < Jy) return;
        let e = u === r ? i : void 0;
        (e !== c && t(e), (c = e));
      }
    });
  }, [s, r, a, i, o, t]);
}
function Ul(e, t, n) {
  let r = Bl(e, t),
    i = [...Xy],
    a = r[0];
  if (!He(a)) return Zy;
  if ((a > 1 && (r.unshift(0, a - 1), i.unshift(`initial`, `initial`)), n)) {
    let e = r[r.length - 1];
    if (!He(e)) return Zy;
    (r.push(e + 1), i.push(`exit`));
  }
  return { inputRange: r, outputRange: i };
}
function Wl(e) {
  return {
    x: e?.x ?? By.x,
    y: e?.y ?? By.y,
    scale: e?.scale ?? By.scale,
    opacity: e?.opacity ?? By.opacity,
    transformPerspective: e?.transformPerspective ?? By.transformPerspective,
    rotate: e?.rotate ?? By.rotate,
    rotateX: e?.rotateX ?? By.rotateX,
    rotateY: e?.rotateY ?? By.rotateY,
    skewX: e?.skewX ?? By.skewX,
    skewY: e?.skewY ?? By.skewY,
    transition: e?.transition ?? void 0,
  };
}
function Gl({ opacity: e, targetOpacity: t, perspective: n, enter: r, exit: i, animate: a, ...o }) {
  return f.useMemo(
    () => ({
      initial: r ?? Wl({ ...o, opacity: e ?? t ?? 1, transformPerspective: n }),
      animate: a ?? Wl({ opacity: t }),
      exit: i ?? Wl(),
    }),
    [a, o, r, i, e, t, n]
  );
}
function Kl(e, t) {
  let n = re(),
    r = Gl(e),
    i = e.styleAppearEffectEnabled,
    a = jl(i ? r.initial : r.animate, i),
    o = f.useRef({
      isPlaying: !1,
      scheduledAppearState: void 0,
      lastAppearState: !e.styleAppearEffectEnabled,
    }),
    c = Sn(),
    l = f.useRef(),
    u = f.useCallback(async ({ transition: i, ...o }, s) => {
      let c = i ?? r.animate.transition ?? e.transition;
      await l.current;
      let u = se.get(t.current);
      l.current = Promise.all(
        Ry.map((e) => {
          s && a.values[e].set(r.initial[e] ?? By[e]);
          let t = o[e] ?? By[e];
          return (
            u && typeof t != `object` && u.setBaseTarget(e, t),
            new Promise((r) => {
              if (n && e !== `opacity`) (He(t) && a.values[e].set(t), r());
              else {
                let n = { restDelta: e === `scale` ? 0.001 : void 0, ...c, onComplete: () => r() };
                typeof t == `number` && je(a.values[e], t, n);
              }
            })
          );
        })
      );
    }, []),
    d = e.animateOnce && o.current.lastAppearState === !0;
  lc(
    t,
    (e) => {
      let { isPlaying: t, lastAppearState: n } = o.current;
      t
        ? (o.current.scheduledAppearState = e)
        : ((o.current.scheduledAppearState = void 0),
          (o.current.lastAppearState = e),
          n !== e && u(e ? r.animate : r.exit, e));
    },
    {
      enabled: !e.targets && e.styleAppearEffectEnabled && !e.scrollDirection && !d,
      animateOnce: !!e.animateOnce,
      threshold: { y: e.threshold },
    }
  );
  let p = e.targets && i && !e.scrollDirection;
  return (
    f.useEffect(() => {
      if (!p) return;
      let t = { initial: !0 },
        n = `initial`;
      return ae((i, { y: a }) => {
        let { targets: o } = e;
        if (!o || !o[0] || (o[0].ref && !o[0].ref.current)) return;
        let { inputRange: s, outputRange: c } = Ul(
          o,
          (e.threshold ?? 0) * a.containerLength,
          !!e.exit
        );
        if (s.length === 0 || s.length !== c.length) return;
        let l = Ee(a.current, s, c);
        if ((e.animateOnce && t[l]) || ((t[l] = !0), n === l)) return;
        n = l;
        let d = I0(r)[l];
        d && u(d);
      });
    }, [c, p]),
    Hl(e.scrollDirection, (e) => void u(e ?? r.animate), { enabled: i, repeat: !e.animateOnce }),
    Cn(() => {
      if (i && (e.targets || e.scrollDirection))
        for (let e of Ry) a.values[e].set(r.initial?.[e] ?? By[e]);
    }),
    s(() => ({ values: a.values, style: i ? Vy : Hy }), [i, a])
  );
}
function ql(e, t) {
  let n = f.useRef({});
  f.useEffect(() => {
    if (t !== void 0)
      for (let r of d_(e)) {
        let i = e[r],
          a,
          o;
        function s() {
          let e = n.current[r];
          (e && e.stop(),
            (n.current[r] = Oe({
              keyframes: [i.get(), o],
              velocity: i.getVelocity(),
              ...t,
              restDelta: 0.001,
              onUpdate: a,
            })));
        }
        i.attach((e, t) => ((o = e), (a = t), L.postRender(s), i.get()));
      }
  }, [JSON.stringify(t)]);
}
function Jl(e, t) {
  let n = e2();
  return {
    inputRange: Bl(e, t, (t) => {
      let r = e[t - 1]?.target,
        i = e[t]?.target;
      for (let e of Ry) n[e]?.unshift(r?.[e] ?? 0, i?.[e] ?? 0);
    }),
    effectKeyOutputRange: n,
  };
}
function Yl(e) {
  let t = e2();
  for (let { target: n } of e) for (let e of Ry) t[e]?.push(n[e]);
  return t;
}
function Xl(
  {
    transformTrigger: e,
    styleTransformEffectEnabled: t,
    transformTargets: r,
    spring: i,
    transformViewportThreshold: a = 0,
  },
  o
) {
  let s = re(),
    c = jl($y(r, s), t),
    l = !t || !r,
    u = e === `onScrollTarget`,
    d = Sn();
  return (
    n(() => {
      if (!l && u)
        return ae((e, { y: t }) => {
          if (!r[0] || (r[0].ref && !r[0].ref.current)) return;
          let { inputRange: n, effectKeyOutputRange: i } = Jl(r, a * t.containerLength);
          if (n.length !== 0)
            for (let e of Ry)
              (s && e !== `opacity`) ||
                (n.length === i[e].length &&
                  i[e][0] !== void 0 &&
                  c.values[e].set(Ee(t.current, n, i[e])));
        });
    }, [s, u, a, r, l, c]),
    oc(
      o,
      (t) => {
        if (l || u || t === null) return;
        let n = Yl(r);
        return ae(
          (e, { y: t }) => {
            for (let e of Ry)
              (s && e !== `opacity`) ||
                (t2.length === n[e].length &&
                  n[e][0] !== void 0 &&
                  c.values[e].set(Ee(t.progress, t2, n[e])));
          },
          e === `onInView` ? { target: t ?? void 0, offset: [`start end`, `end end`] } : void 0
        );
      },
      [d, s, e, u, r, l]
    ),
    ql(c.values, i),
    Cn(() => {
      if (l) return;
      let e = $y(r, s);
      for (let t of Ry) c.values[t].set(e?.[t] ?? By[t]);
    }),
    f.useMemo(() => ({ values: c.values, style: t ? Vy : Hy }), [t, c])
  );
}
function Zl(e, t, n) {
  return (!(e in n) && t in n) || n[e] === !0;
}
function Ql(e) {
  let t = {
    parallax: {},
    styleAppear: {},
    styleTransform: {},
    presence: { animate: e.animate, initial: e.initial, exit: e.exit },
    loop: {},
    forwardedProps: {},
    targetOpacityValue: e.__targetOpacity,
    withPerspective: e.__perspectiveFX,
    inSmartComponent: e.__smartComponentFX,
  };
  for (let n in e) {
    if (n === `__targetOpacity` || n === `__perspectiveFX` || n === `__smartComponentFX`) continue;
    let r = _l(n);
    if (r) {
      for (let i of r2)
        if (n2[i]?.has(r)) {
          t[i][r] = I0(e)[n];
          break;
        }
    } else t.forwardedProps[n] = I0(e)[n];
  }
  return (
    (t.parallax.parallaxTransformEnabled = Zl(`parallaxTransformEnabled`, `speed`, t.parallax)),
    (t.styleAppear.styleAppearEffectEnabled = Zl(
      `styleAppearEffectEnabled`,
      `animateOnce`,
      t.styleAppear
    )),
    t
  );
}
function $l(e) {
  return z(e) && o2 in e;
}
function eu(e, t) {
  if (!e || !z(e)) return t;
  for (let n in e) {
    let r = e[n];
    be(r) && Al(n) && He(r.get()) && t[n].push(r);
  }
}
function tu(e) {
  return R(e) || Array.isArray(e);
}
function nu({ componentIdentifier: e, children: t }) {
  return t(S(c2)[e] ?? {});
}
function ru() {
  return f.useContext(l2);
}
function iu(e) {
  let t = Ss(e),
    { layoutIdKey: n, duplicatedFrom: r, ...i } = e;
  return { layoutId: t, ...i };
}
function au(e) {
  return (
    e instanceof Error &&
    (e.message.includes(`A component suspended while responding to synchronous input.`) ||
      e.message.includes(`Minified React error #426`))
  );
}
function ou() {
  if (j === void 0 || h2)
    return /* @__PURE__ */ O(`div`, {
      hidden: !0,
      dangerouslySetInnerHTML: { __html: `<!-- SuspenseThatPreservesDOM fallback rendered -->` },
    });
  throw _2;
}
function su({ children: e }) {
  return S(y2) ? e : /* @__PURE__ */ O(y, { fallback: v2, children: e });
}
function cu() {
  return /* @__PURE__ */ O(`div`, {
    hidden: !0,
    dangerouslySetInnerHTML: { __html: `<!-- Code boundary fallback rendered -->` },
  });
}
function lu(e, t) {
  if (!bt || Math.random() > 0.01) return;
  let n = e instanceof Error && typeof e.stack == `string` ? e.stack : null,
    r = t?.componentStack;
  Pn(`published_site_load_recoverable_error`, {
    message: String(e),
    stack: n,
    componentStack: n ? void 0 : r,
  });
}
function uu(...e) {
  console.error(...e);
}
function du() {
  return U.current() !== U.canvas;
}
function fu({ getErrorMessage: e, fallback: t, children: n }) {
  return du()
    ? /* @__PURE__ */ O(pu, {
        fallback: t,
        children: /* @__PURE__ */ O(x2, { fallback: t, getErrorMessage: e, children: n }),
      })
    : n;
}
function pu({ children: e, fallback: t = b2 }) {
  return j === void 0
    ? /* @__PURE__ */ O(y, { fallback: t, children: e })
    : /* @__PURE__ */ O(su, { children: e });
}
function mu() {
  return /* @__PURE__ */ O(`div`, {
    style: {
      padding: `12px 16px`,
      borderWidth: 1,
      borderRadius: 6,
      borderStyle: `solid`,
      borderColor: `rgba(149, 149, 149, 0.15)`,
      backgroundColor: `rgba(149, 149, 149, 0.1)`,
      fontSize: 12,
      color: `#a5a5a5`,
    },
    children: `Code component disabled`,
  });
}
function hu() {
  return f.useContext(C2);
}
function gu() {
  let e = hu();
  return f.useMemo(() => {
    if (!e) return;
    let t = e;
    for (; t.parent && t.parent.level > 0; ) t = t.parent;
    return t;
  }, [e]);
}
function _u({ children: e, scopeId: t, nodeId: n }) {
  let r = hu(),
    i = f.useMemo(
      () => ({ level: (r?.level ?? 0) + 1, scopeId: t, nodeId: n, parent: r }),
      [t, n, r]
    );
  return /* @__PURE__ */ O(C2.Provider, { value: i, children: e });
}
function vu(e, t) {
  return `${w2}${e}:${t}`;
}
function yu(e, t) {
  return xu(`component`, e, t);
}
function bu(e, t) {
  return xu(`override`, e, t);
}
function xu(e, t, n) {
  return `A code ${e} crashed while rendering due to the error above. To find and fix it, open the project in the editor → open Quick Actions (press Cmd+K or Ctrl+K) → paste this: ${vu(t, n)} → click “Show Layer”.`;
}
function Su(e, t, n, r, i, a) {
  let o = wu(e, t, n, a);
  return (o && !i && r) || (o && i);
}
function Cu(e, t, n, r) {
  return wu(e, t, n, r);
}
function wu(e, t, n, r) {
  return !!(Ge(n) || (n === 1 && r && e === t));
}
function Tu(e, t, n, r, i, a) {
  let o = hu();
  if (Ge(t) || Ge(n)) return /* @__PURE__ */ O(S2, { children: e });
  let { disableCustomCode: s } = p2();
  return s && r
    ? /* @__PURE__ */ O(mu, {})
    : (Su(t, o?.scopeId, o?.level, r ?? !1, i ?? !1, a ?? !1) &&
        (e = /* @__PURE__ */ O(fu, {
          getErrorMessage: yu.bind(null, t, n),
          fallback: null,
          children: e,
        })),
      i && (e = /* @__PURE__ */ O(_u, { scopeId: t, nodeId: n, children: e })),
      e);
}
function Eu(e) {
  if (e !== D2) {
    D2 = e;
    for (let e of O2) e();
  }
}
function Du(e) {
  function t(n) {
    n.pointerType === `mouse` && (H.removeEventListener(`pointermove`, t, !0), e());
  }
  H.addEventListener(`pointermove`, t, !0);
}
function Ou() {
  if (D2 !== void 0 || j === void 0) return;
  let e = H.matchMedia(`(any-hover: hover)`);
  D2 = e.matches;
  let t = !1;
  (D2 ||
    Du(() => {
      ((t = !0), Eu(!0));
    }),
    e.addEventListener(`change`, function (e) {
      Eu(e.matches || t);
    }));
}
function ku() {
  return (Ou(), Au());
}
function Au() {
  return D2 ?? !1;
}
function ju(e) {
  return (
    O2.add(e),
    Ou(),
    () => {
      O2.delete(e);
    }
  );
}
function Mu(e = !1) {
  let [t, n] = k(e);
  return (
    k1(function () {
      function e(e = !0) {
        let t = Au();
        e ? u(() => n(t)) : n(t);
      }
      let t = ju(e);
      return (e(!1), t);
    }, []),
    t
  );
}
function Nu(e, t, n) {
  let r = {};
  for (let [, i] of e)
    for (let e of i) {
      let i = r[e] ?? t[e] ?? n[e];
      i && (r[e] = i);
    }
  return r;
}
function Pu(e) {
  return !(!e || e.placement || e.alignment);
}
function Fu(e) {
  switch (e) {
    case `start`:
      return `0%`;
    case `center`:
      return `-50%`;
    case `end`:
      return `-100%`;
    default:
      V(e);
  }
}
function Iu(e, t = `center`) {
  switch (e) {
    case `top`:
      return `${Fu(t)}, -100%`;
    case `right`:
      return `0%, ${Fu(t)}`;
    case `bottom`:
      return `${Fu(t)}, 0%`;
    case `left`:
      return `-100%, ${Fu(t)}`;
    default:
      return `-50%, -50%`;
  }
}
function Lu(e, t) {
  let n = document.elementFromPoint(e, t);
  for (; n; ) {
    if (n === document.body) return;
    let e = n.getAttribute(`data-framer-cursor`);
    if (e) return e;
    n = Ru(n);
  }
}
function Ru(e) {
  let t = e.getAttribute(F2),
    n = t ? document.getElementById(t) : null;
  return n ? (e.hasAttribute(`data-framer-lightbox-portal`) ? n : Ru(n)) : e.parentElement;
}
function zu(e) {
  let { registerCursors: t } = S(k2),
    r = yo(() => e),
    i = te();
  n(() => t(r, i), [t, r, i]);
}
function Bu(e) {
  return !!(e && typeof e == `object` && R2 in e);
}
function Vu(e) {
  return `${e.scopeId}:${e.nodeId}:${e.furthestExternalComponent?.scopeId}:${e.furthestExternalComponent?.nodeId}`;
}
function Hu() {
  return U.current() === U.canvas;
}
function Uu(e) {
  return e !== void 0 && !!(e.startsWith(`#`) || e.startsWith(`/`) || e.startsWith(`.`));
}
function Wu(e) {
  return e.startsWith(`/_framer/`);
}
function Gu(e, t) {
  try {
    return !!new URL(e).protocol;
  } catch {}
  return t;
}
function Ku(e, t, n, r) {
  if (R(e)) {
    let i = Uu(e);
    if (!t.routes || !t.getRoute || !n || !i || Wu(e)) return;
    let [a] = e.split(`#`, 2);
    if (a === void 0) return;
    let [o] = a.split(`?`, 2);
    if (o === void 0) return;
    try {
      let { routeId: e } = oa(t.routes, o, o === ``, r);
      return t.getRoute(e);
    } catch {
      return;
    }
  }
  let { webPageId: i } = e;
  return t.getRoute?.(i);
}
function qu(e) {
  return R(e) && e.startsWith(`data:${G2}`);
}
function Ju(e) {
  if (qu(e))
    try {
      let t = new URL(e),
        n = t.pathname.substring(17),
        r = t.searchParams,
        i = r.has(V2) ? r.get(V2) : void 0,
        a,
        o = r.get(H2),
        s = r.get(U2),
        c = r.get(W2);
      return (
        o &&
          s &&
          c &&
          (a = {
            collection: o,
            collectionItemId: s,
            pathVariables: Object.fromEntries(new URLSearchParams(c).entries()),
          }),
        { target: n === `none` ? null : n, element: i === `none` ? void 0 : i, collectionItem: a }
      );
    } catch {
      return;
    }
}
function Yu(e, t, n) {
  let r = t.getAttribute(`data-framer-page-link-target`),
    i,
    a;
  if (r) {
    i = t.getAttribute(`data-framer-page-link-element`) ?? void 0;
    let e = t.getAttribute(`data-framer-page-link-path-variables`);
    e && (a = Object.fromEntries(new URLSearchParams(e).entries()));
  } else {
    let e = t.getAttribute(`href`);
    if (!e) return !1;
    let n = Ju(e);
    if (!n?.target) return !1;
    ((r = n.target), (i = n.element ?? void 0), (a = n.collectionItem?.pathVariables));
  }
  let o = i ? t.dataset.framerSmoothScroll !== void 0 : void 0;
  return (e(r, i, Object.assign({}, n, a), o), !0);
}
function Xu(e) {
  if (!qu(e)) return e;
  let t = Ju(e);
  if (!t) return;
  let { target: n, element: r, collectionItem: i } = t;
  if (n) return { webPageId: n, hash: r ?? void 0, pathVariables: Zu(i) };
}
function Zu(e) {
  if (!e) return;
  let t = {};
  for (let n in e.pathVariables) {
    let r = e.pathVariables[n];
    r && (t[n] = r);
  }
  return t;
}
function Qu(e, t, n, i, a, o, c) {
  let l = S(K2),
    u = gu(),
    d = s(() => ({ scopeId: t, nodeId: n, furthestExternalComponent: u }), [t, n, u]),
    f = yn(),
    p = xn(),
    { locales: m } = Tr(),
    h = s(() => {
      let e = Bu(i) ? i : Xu(i);
      if (e) return Ku(e, f, p, m);
    }, [p, i, f, m]),
    g = !!(!Hu() && l?.nodeId && d.nodeId),
    _ = C(
      (e) => {
        let { href: t, rel: n, target: r, navigate: i } = a;
        if (!t) return;
        let s = () => void o?.(t);
        e ? (s(), td(t, ``, `_blank`)) : h ? i?.(s) : (s(), td(t, n, r));
      },
      [a, h, o]
    ),
    y = C(
      (e) => {
        a.href && (e.preventDefault(), e.stopPropagation(), _(lr(e)));
      },
      [a, _]
    ),
    b = C(
      (e) => {
        a.href && e.button === 1 && (e.preventDefault(), e.stopPropagation(), _(!0));
      },
      [a, _]
    ),
    x = C(
      (e) => {
        a.href && e.key === `Enter` && (e.preventDefault(), e.stopPropagation(), e.repeat || _(!1));
      },
      [a, _]
    );
  oc(
    c,
    (e) => {
      e !== null && g && (e.dataset.hydrated = `true`);
    },
    [g]
  );
  let w = e;
  return (
    g &&
      (r.forEach(e, (e) => {
        ed(e) &&
          (B(
            $u(l),
            "outerLink must have nodeId defined at this point; this was verified with `shouldReplaceLink` above"
          ),
          B(
            $u(d),
            "innerLink must have nodeId defined at this point; this was verified with `shouldReplaceLink` above"
          ),
          B2.collectNestedLink(l, d));
      }),
      (w = r.map(e, (e) => {
        if (!ed(e)) return e;
        let t = nd(e.type),
          { children: n, ...r } = e.props,
          i = {
            ...r,
            "data-nested-link": !0,
            role: `link`,
            tabIndex: 0,
            onClick: y,
            onAuxClick: b,
            onKeyDown: x,
            as: r.as && nd(r.as),
          },
          a = `ref` in e ? e.ref : void 0;
        return v(t, { ...i, ref: a }, n);
      }))),
    /* @__PURE__ */ O(K2.Provider, { value: d, children: w })
  );
}
function $u(e) {
  return !Ge(e?.nodeId);
}
function ed(e) {
  return b(e) && (nd(e.type) !== e.type || nd(e.props.as) !== e.props.as);
}
function td(e, t, n) {
  let r = document.createElement(`a`);
  ((r.href = e),
    t && (r.rel = t),
    n && (r.target = n),
    document.body.appendChild(r),
    r.click(),
    r.remove());
}
function nd(e) {
  return e === `a` ? `span` : Re(e) && Te(e) === `a` ? P.span : e;
}
function rd({ component: e, props: t }) {
  let n = S(wy),
    r = v(e, t);
  if ((`variant` in t && t.variant != null) || !n) return r;
  let { activeVariantId: i, humanReadableVariantMap: a } = n;
  if (!i || !a) return r;
  let o = {};
  for (let [e, t] of Object.entries(a)) o[t] = { variant: e };
  return /* @__PURE__ */ O(ky, { overrides: o, breakpoint: i, children: r });
}
function id(e) {
  J2 = e;
}
function ad() {
  return J2;
}
function od(e, t) {
  return e instanceof HTMLAnchorElement
    ? e
    : e instanceof Element
      ? e === t
        ? null
        : od(e.parentElement, t)
      : null;
}
function sd({ children: e }) {
  return /* @__PURE__ */ O(su, { children: e });
}
function cd(e) {
  return T(function (t, n) {
    return /* @__PURE__ */ O(sd, { children: /* @__PURE__ */ O(e, { ...t, ref: n }) });
  });
}
function ld(e, t, n, r, i, a) {
  let { webPageId: o, hash: s, pathVariables: c, hashVariables: l } = n;
  return dd(e, t, o, s, a, c, l, i, r);
}
function ud(e, t, n, r) {
  if (e.routes && e.getRoute && Uu(t) && !Wu(t))
    try {
      let [i, a] = t.split(`#`, 2);
      B(i !== void 0, `A href must have a defined pathname.`);
      let [o] = i.split(`?`, 2);
      B(o !== void 0, `A href must have a defined pathname.`);
      let s = o === ``,
        { routeId: c, pathVariables: l, localeId: u } = oa(e.routes, o, s, r),
        d = e.getRoute(c);
      if (d)
        return {
          routeId: c,
          route: d,
          href: t,
          elementId: a,
          pathVariables: Object.assign({}, n, l),
          locale: u ? r?.find(({ id: e }) => e === u) : void 0,
        };
    } catch {}
}
function dd(e, t, n, r, i, a, o, s, c) {
  let l = { ...i, ...a, ...s?.path },
    u = { ...i, ...o, ...s?.hash },
    d = e.getRoute?.(n),
    f = Li(d, {
      currentRoutePath: t?.path,
      currentRoutePathLocalized: t?.pathLocalized,
      currentPathVariables: t?.pathVariables,
      hash: r,
      pathVariables: l,
      hashVariables: u,
      preserveQueryParams: e.preserveQueryParams,
      siteCanonicalURL: e.siteCanonicalURL,
      localeId: c?.id,
    });
  return {
    routeId: n,
    route: d,
    href: f,
    elementId: f.split(`#`, 2)[1],
    pathVariables: l,
    locale: c ?? void 0,
  };
}
function fd() {
  let e = S(X2),
    t = xn()?.pathVariables;
  return e || t;
}
function pd(e, { webPageId: t, hash: n, pathVariables: r }, i) {
  if (t !== e.id || n) return !1;
  if (e.path && e.pathVariables) {
    let t = Object.assign({}, i, r);
    for (let [, n] of e.path.matchAll(Y2)) if (!n || e.pathVariables[n] !== t[n]) return !1;
  }
  return !0;
}
function md() {
  return !!ha(`ss-only-routes`);
}
function hd(e) {
  if (j === void 0) return;
  let t = j.location.href,
    n;
  try {
    n = new URL(e, t);
  } catch {
    return;
  }
  return ((n.hash = ``), n);
}
function gd(e) {
  return ma(`rewrite`, e)?.description === `external`;
}
function _d() {
  if (!p2().checkServerSideRouter) return !1;
  if (e4 === void 0) {
    let e = md();
    ((t4 = !e && rr() && or() < 16.4), (e4 = e || t4));
  }
  return e4;
}
function vd(e, t) {
  if (e.type === `opaqueredirect` || !e.ok) return { decision: `server` };
  let n = e.headers.get(`Framer-Location`);
  if (n)
    try {
      return { decision: `server`, redirectUrl: new URL(n, t).href };
    } catch {
      return { decision: `server` };
    }
  let r = e.headers.get(`Framer-Site-Id`);
  return r === null
    ? { decision: gd(e.headers.get(`server-timing`)) ? `server` : `client` }
    : { decision: r === ad() ? `client` : `server` };
}
async function yd(e) {
  let t = await fetch(e, {
    method: `HEAD`,
    redirect: `manual`,
    credentials: `same-origin`,
    headers: { "Framer-Navigation": `true` },
  });
  if (
    (t4 &&
      t.type !== `opaqueredirect` &&
      t.status !== 0 &&
      t.ok &&
      !t.headers.has(`Framer-Location`) &&
      ((t4 = !1), ma(`ss-only-routes`, t.headers.get(`server-timing`)) || (e4 = !1)),
    t.status >= 500)
  )
    throw Error(`Transient response status ${t.status}`);
  return vd(t, e);
}
function bd(e, t) {
  Z2.has(e) && Z2.set(e, t);
}
async function xd(e) {
  await Xn(Q2);
  try {
    bd(e, await yd(e));
  } catch {
    Z2.delete(e);
  }
}
async function Sd(e) {
  try {
    let t = await yd(e);
    return (bd(e, t), t);
  } catch {
    return (xd(e), { decision: `server` });
  }
}
function Cd(e) {
  if (!_d()) return;
  let t = hd(e);
  if (!t || t.origin !== j.location.origin) return;
  let n = t.href;
  Z2.has(n) || Z2.set(n, Sd(n));
}
function wd(e) {
  let t = hd(e);
  if (!t) return;
  let n = Z2.get(t.href);
  return n && !Ze(n) ? n : void 0;
}
async function Td(e) {
  let t = hd(e);
  if (!t) return;
  let n = Z2.get(t.href);
  if (n) return Ze(n) ? Promise.race([n, Xn($2).then(() => void 0)]) : n;
}
function Ed() {
  let e = d.connection || d.mozConnection || d.webkitConnection || {},
    t = d.deviceMemory && d.deviceMemory < i4,
    n,
    r,
    i;
  function a() {
    ((n = e.effectiveType || ``),
      (r = e.saveData || n.includes(`2g`)),
      (i = n === `3g` || t ? a4 : o4));
  }
  (e.addEventListener?.(`change`, a), a());
  let o = new IntersectionObserver(l, { threshold: r4 }),
    s = 0;
  async function c(e, t) {
    if (r) return;
    Cd(e.navigationUrl);
    let { id: n, preload: a } = e,
      l = l4.get(n);
    if (!l?.size || c4.has(n)) return;
    if (s >= i) {
      setTimeout(() => c(e, t), n4);
      return;
    }
    (++s, c4.add(n));
    let u = a()?.catch(() => {});
    (o.unobserve(t), s4.delete(t));
    for (let e of l) (o.unobserve(e), s4.delete(e));
    (l.clear(), l4.delete(n), await u, --s);
  }
  function l(e) {
    for (let t of e) {
      let e = t.target,
        n = s4.get(e);
      if (!n || c4.has(n.id)) {
        (o.unobserve(e), s4.delete(e));
        continue;
      }
      let r = n.id,
        i = l4.get(r),
        a = l4.get(r)?.size ?? 0;
      t.isIntersecting
        ? (i ? i.add(e) : l4.set(r, /* @__PURE__ */ new Set([e])), setTimeout(() => c(n, e), n4))
        : (i && i.delete(e), a <= 1 && l4.delete(r));
    }
  }
  return (e, t, n, r) => {
    if (!c4.has(n))
      return (
        s4.set(e, { id: n, preload: t, navigationUrl: r }),
        o.observe(e),
        () => {
          (s4.delete(e), o.unobserve(e));
        }
      );
  };
}
function Dd(e, t) {
  let n = Uu(e),
    r = {
      href: e === `` || Gu(e, n) ? e : `https://${e}`,
      target: Od(t?.openInNewTab, n),
      rel: n ? void 0 : t?.rel,
    };
  return (
    t?.preserveParams && ((r.href = _r(r.href ?? e)), (r[`data-framer-preserve-params`] = !0)),
    t?.trackLinkClick &&
      (r.onClick = () => {
        t.trackLinkClick(e);
      }),
    r
  );
}
function Od(e, t) {
  return e === void 0 ? (t ? void 0 : `_blank`) : e ? `_blank` : void 0;
}
function kd(e, t) {
  console.warn(
    $e(`Failed to resolve slug: ${e instanceof Error ? e.message : (t ?? `Unknown error`)}`)
  );
}
function Ad(e, t, n) {
  try {
    let r = t?.get(e.collectionId);
    if (!r)
      return kd(void 0, `Couldn't find collection utils for collection id: "${e.collectionId}"`);
    let i = r.getSlugByRecordId(e.collectionItemId, n ?? void 0);
    return Ze(i) ? i.catch(kd) : i;
  } catch (e) {
    kd(e);
  }
}
async function jd(e, t, n, r) {
  async function i(e) {
    if (!e) return {};
    let t = {};
    for (let i in e) {
      let a = e[i];
      B(a, `unresolvedSlug should be defined`);
      let o = Ad(a, r, n),
        s = Ze(o) ? await o : o;
      s && (t[i] = s);
    }
    return t;
  }
  let [a, o] = await Promise.allSettled([i(e), i(t)]);
  return {
    path: a.status === `fulfilled` ? a.value : void 0,
    hash: o.status === `fulfilled` ? o.value : void 0,
  };
}
function Md(e, t, n, r, i = []) {
  if (U.current() === U.canvas) return { path: void 0, hash: void 0 };
  function a(e) {
    if (!e) return;
    let t = {};
    for (let a in e) {
      let o = e[a];
      if (!o) continue;
      let s = Ad(o, r, n);
      Ze(s) ? i.push(s) : s && (t[a] = s);
    }
    return t;
  }
  let o = { path: a(e), hash: a(t) };
  return i.length > 0 ? Promise.allSettled(i) : o;
}
function Nd() {
  let e = qn();
  return C((t, n, r, i = []) => Md(t, n, r, e, i), [e]);
}
function Pd({ nodeId: e, clickTrackingId: t, router: n, href: r, activeLocale: i }) {
  let a = qn();
  return C(
    async (o) => {
      if (!n.pageviewEventData?.current) return;
      let s =
          n.pageviewEventData.current instanceof Promise
            ? await n.pageviewEventData.current
            : n.pageviewEventData.current,
        c = Bu(r) ? r : Xu(r);
      if (!Bu(c))
        return Pn(
          `published_site_click`,
          {
            ...s,
            href: o ? Fd(o) : null,
            nodeId: e ?? null,
            trackingId: t || null,
            targetRoutePath: null,
            targetWebPageId: null,
            targetCollectionItemId: null,
          },
          `eager`
        );
      let l = c.webPageId,
        u = n?.getRoute?.(l),
        d = u?.path ?? null,
        f = null;
      if (u?.collectionId && c.pathVariables) {
        let e = a?.get(u.collectionId),
          [t] = Object.values(c.pathVariables);
        if (e && R(t)) {
          let n = e.getRecordIdBySlug(t, i || void 0);
          f = (Ze(n) ? await n : n) ?? null;
        }
      }
      return Pn(
        `published_site_click`,
        {
          ...s,
          href: o ? Fd(o) : null,
          nodeId: e ?? null,
          trackingId: t ?? null,
          targetRoutePath: d,
          targetWebPageId: l,
          targetCollectionItemId: f,
        },
        `eager`
      );
    },
    [e, t, n, r, i, a]
  );
}
function Fd(e) {
  try {
    let t = new URL(e, H.document.baseURI);
    return t.origin === H.location.origin ? t.pathname + t.search + t.hash : t.href;
  } catch {
    return e;
  }
}
function Id(e, t, n, r, i, a, o) {
  (n(), e.navigate?.(t, r, i, a, o));
}
function Ld(e, t, n) {
  return async (r) => {
    let i = lr(r),
      a = od(r.target),
      o = !a || a.getAttribute(`target`) === `_blank`,
      s = !i && !o,
      c = () => void t(e);
    s
      ? (r.preventDefault(), n(c))
      : (await r1({
          priority: `user-blocking`,
          ensureContinueBeforeUnload: !0,
          continueAfter: `paint`,
        }),
        c());
  };
}
function Rd(e, t, n) {
  return async (r) => {
    let i = await zd(t);
    i.decision === `client` ? n(r) : Bd(t ?? e, r, i.redirectUrl);
  };
}
async function zd(e) {
  return !e || !_d()
    ? { decision: `client` }
    : wd(e) || (Cd(e), (await Td(e)) ?? { decision: `server` });
}
async function Bd(e, t, n) {
  (await r1({ priority: `user-blocking`, ensureContinueBeforeUnload: !0, continueAfter: `paint` }),
    t?.(),
    j.location.assign(Vd(e, n)));
}
function Vd(e, t) {
  if (!t) return e;
  try {
    let n = new URL(e, j.location.href),
      r = new URL(t);
    return (n.hash && !r.hash && (r.hash = n.hash), r.href);
  } catch {
    return t;
  }
}
function Hd(e) {
  let t = Pi(e);
  if (t && j.location.pathname === t) {
    let e = new URL(j.location.href);
    return ((e.pathname = `${t}/`), e.href);
  }
  return j.location.href;
}
function Ud(e, t, n) {
  if (t || j === void 0) return;
  let r = Hd(n),
    i;
  try {
    i = new URL(e, r);
  } catch {
    return;
  }
  let a = new URL(r);
  if (i.origin === a.origin && (i.pathname !== a.pathname || i.search !== a.search)) return i.href;
}
function Wd(e, t, n, r, i, a, o, s) {
  if (!n) return Dd(e, r);
  let c = ud(t, e, s, o);
  if (!c) return Dd(e, r);
  let { routeId: l, route: u, elementId: d, pathVariables: f, locale: p } = c;
  if (!u) return Dd(e, r);
  let m = Li(u, {
      currentRoutePath: n.path,
      currentRoutePathLocalized: n.pathLocalized,
      currentPathVariables: n.pathVariables,
      hash: d,
      pathVariables: f,
      preserveQueryParams: t.preserveQueryParams && !xt,
      siteCanonicalURL: t.siteCanonicalURL,
      localeId: a,
    }),
    h = Od(r.openInNewTab, !0),
    g = h === `_blank`,
    _ = Ud(m, g, t.siteCanonicalURL),
    v = { pathVariables: f, locale: p },
    y = Rd(m, _, (e) =>
      Id(
        t,
        l,
        () =>
          i(l, v, { priority: `user-blocking`, yieldBeforePreload: !1, shouldLoadRouteData: !g }),
        d,
        f,
        r.smoothScroll,
        e
      )
    );
  return {
    href: m,
    target: h,
    onClick: Ld(m, r.trackLinkClick, y),
    navigate: y,
    "data-framer-page-link-current":
      (n && pd(n, { webPageId: l, hash: d, pathVariables: f }, s)) || void 0,
    preload: () =>
      i(l, v, { priority: `background`, yieldBeforePreload: !0, shouldLoadRouteData: !g }),
    _routeId: l,
    _pathVariables: f,
    _locale: p,
    _navigationUrl: _,
  };
}
function Gd(e, t, n) {
  let r = qd(e.style, t.style),
    i = { ...e, ...t, ...(r && { style: r }), ref: n },
    { onTap: a, onClick: o } = t;
  if (!a && !o) return i;
  let { onClick: s, onTap: c } = e;
  return {
    ...i,
    onClick:
      o || s
        ? (e) => {
            (Be(s) && s?.(e), o?.(e));
          }
        : void 0,
    onTap:
      a || c
        ? (e, t) => {
            (Be(c) && c?.(e, t), Kd(e.target, n.current) || a?.(e, t));
          }
        : void 0,
  };
}
function Kd(e, t) {
  if (!(e instanceof Element)) return !1;
  let n = e.closest(`[data-nested-link][href]`);
  return !!(n && n !== t && t?.contains(n));
}
function qd(e, t) {
  let n = z(e) ? e : void 0,
    r = n && !We(n),
    i = t && !We(t);
  if (r || i) return { ...n, ...t };
}
function Jd(e, t, n) {
  if (!t) return e;
  let { onClick: r, ...i } = e;
  return r ? (n ? { ...i, onTap: r, onClick: Yd } : { ...i, onTap: r }) : e;
}
function Yd(e) {
  let t = od(e.target);
  t && t.getAttribute(`target`) !== `_blank` && e.preventDefault();
}
function Xd(e, t, n, r, i, a) {
  let o = Bu(e) ? e : Xu(e);
  if (!Bu(o)) return R(e) ? Dd(e).href : void 0;
  if (!t.getRoute || !t.currentRouteId) return;
  let s = t.getRoute(t.currentRouteId),
    {
      webPageId: c,
      hash: l,
      pathVariables: u,
      hashVariables: d,
      unresolvedHashSlugs: f,
      unresolvedPathSlugs: p,
    } = o,
    m = t.getRoute(c),
    h = p || f ? a?.(p, f) : void 0;
  if (Ze(h)) return;
  let g = Object.assign({}, t.currentPathVariables, n, u, h?.path),
    _ = Object.assign({}, t.currentPathVariables, n, d, h?.hash);
  return Li(m, {
    currentRoutePath: s?.path,
    currentRoutePathLocalized: s?.pathLocalized,
    currentPathVariables: t.currentPathVariables,
    hash: l,
    pathVariables: g,
    hashVariables: _,
    relative: !1,
    preserveQueryParams: t.preserveQueryParams,
    onlyHash: r,
    siteCanonicalURL: t.siteCanonicalURL,
    localeId: i?.id,
    localeSlug: i?.slug,
  });
}
function Zd() {
  return function () {
    async function e(e) {
      let t = new TextEncoder().encode(e),
        n = await crypto.subtle.digest(`SHA-256`, t);
      return Array.from(new Uint8Array(n))
        .map((e) => e.toString(16).padStart(2, `0`))
        .join(``);
    }
    function t(e) {
      let t = ``;
      for (let n = 0; n < e; n++)
        t += `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789`.charAt(
          Math.floor(Math.random() * 62)
        );
      return t;
    }
    addEventListener(`message`, async (n) => {
      let { salt: r, difficulty: i, tokenLength: a, maxTime: o } = n.data,
        s = `0`.repeat(i),
        c = performance.now(),
        l = !0;
      for (; l; ) {
        if (performance.now() - c > o) {
          ((l = !1), postMessage({ success: !1 }));
          return;
        }
        let n = t(a),
          i = `${Date.now()}:${n}`,
          u = await e(r + i);
        if (u.startsWith(s)) {
          postMessage({ success: !0, secret: i, hash: u });
          return;
        }
      }
    });
  }.toString();
}
async function Qd() {
  return new Promise((e, t) => {
    let n = URL.createObjectURL(new Blob([`(`, Zd(), `)()`], { type: `application/javascript` })),
      r = new Worker(n);
    ((r.onmessage = (t) => {
      (r.terminate(),
        URL.revokeObjectURL(n),
        t.data.success ? e({ secret: t.data.secret, hash: t.data.hash }) : e(void 0));
    }),
      (r.onerror = (e) => {
        (r.terminate(), URL.revokeObjectURL(n), t(e));
      }),
      r.postMessage({ salt: f4, difficulty: p4, tokenLength: m4, maxTime: h4 }));
  });
}
function $d(e) {
  return g4.exec(e)?.[1];
}
function ef(e, t) {
  return JSON.stringify(t === void 0 ? [e] : [e, t]);
}
function tf() {
  let e = f.useContext(k4),
    t = f.useMemo(
      () =>
        v4.map((e) => ({
          inputRef: f.createRef(),
          originalName: e,
          methodsUsed: { setAttribute: !1, valueProperty: !1 },
        })),
      []
    );
  return {
    states: t,
    convertHoneypotFieldsForSubmission: f.useCallback(() => {
      t.forEach((e) => {
        let t = e.inputRef.current;
        t && (t.name = `${Mt}_${e.originalName}`);
      });
    }, [t]),
    replaceHoneypotWithMetadata: f.useCallback(
      (n) => {
        let r = t.length,
          i = 0,
          a = [];
        (t.forEach((e) => {
          let t = e.inputRef.current;
          if (t) {
            let r = t.name,
              o = t.value;
            if (o) {
              i++;
              let t = {
                [b4.name]: e.originalName,
                [b4.value]: o,
                [b4.setAttribute]: e.methodsUsed.setAttribute,
                [b4.valueProperty]: e.methodsUsed.valueProperty,
                [b4.isInputEventTrusted]: e.methodsUsed.isInputEventTrusted,
                [b4.inputChangeTimeSinceModuleLoad]: e.methodsUsed.inputChangeTimeSinceModuleLoad,
                [b4.wasFilledBeforeHydration]: e.methodsUsed.wasFilledBeforeHydration,
              };
              a.push(JSON.stringify(t));
            }
            (n.delete(r), (t.name = e.originalName));
          }
        }),
          n.append(`${Mt}_${x4.fieldData}`, `[${a.join(`,`)}]`),
          n.append(`${Mt}_${x4.fieldCount}`, r.toString()),
          n.append(`${Mt}_${x4.fieldFilledCount}`, i.toString()),
          n.append(`${Mt}_${x4.hpVersion}`, _4),
          n.append(`${Mt}_${x4.siteId}`, e || ``),
          n.append(`${Mt}_${x4.timeToSubmissionSinceModuleLoad}`, S4()));
      },
      [t, e]
    ),
  };
}
function nf({ states: e }) {
  return /* @__PURE__ */ O(w, {
    children: e.map((e) => /* @__PURE__ */ O(C4, { inputStateRef: e }, `hp_${e.originalName}`)),
  });
}
function rf({ router: e, nodeId: t, submitTrackingId: n }) {
  e?.pageviewEventData?.current &&
    (e.pageviewEventData.current instanceof Promise
      ? e.pageviewEventData.current.then((e) => {
          af(e, t, n);
        })
      : af(e.pageviewEventData.current, t, n));
}
function af(e, t, n) {
  return Pn(
    `published_site_form_submit`,
    { ...e, nodeId: t ?? null, trackingId: n || null },
    `eager`
  );
}
function of({ state: e }, { type: t }) {
  switch (t) {
    case `complete`:
      return e === `error` ? O4 : D4;
    case `incomplete`:
      return e === `error` ? O4 : E4;
    case `submit`:
      return w4;
    case `success`:
      return T4;
    case `error`:
      return O4;
    default:
      V(t);
  }
}
function sf({ state: e }) {
  return e === `incomplete` || e === `complete`;
}
function cf(e) {
  e.preventDefault();
}
function lf(e, t) {
  let n = Gu(e, !1) ? e : `https://${e}`,
    r = document.createElement(`a`);
  ((r.href = n),
    (r.target = `_self`),
    (r.style.display = `none`),
    t.current && (t.current.appendChild(r), r.click(), r.remove()));
}
function uf(e) {
  if (e.children.length === 0) return !1;
  for (let t of e.children)
    if (
      t instanceof HTMLInputElement ||
      t instanceof HTMLTextAreaElement ||
      t instanceof HTMLSelectElement
    ) {
      if ((t.required && t.value === ``) || dt(t)) return !0;
    } else if (uf(t)) return !0;
  return !1;
}
async function df(e, t, n, r, i) {
  let a = await Qd();
  if (!a) throw Error(`Failed to calculate proof of work`);
  let o = { "Framer-Site-Id": r, "Framer-POW": a.secret, "Framer-Form-Fields": ot(n, t) };
  i && (o[`Framer-Form-Schema`] = i);
  let s = await fetch(e, { body: t, method: `POST`, headers: o });
  if (s.ok) return s;
  {
    let e = await s.json(),
      t = `Failed to submit form`;
    throw ff(e) ? Error(`${t} - ${e.error.message}`) : Error(t);
  }
}
function ff(e) {
  return (
    typeof e == `object` &&
    !!e &&
    `error` in e &&
    z(e.error) &&
    `message` in e.error &&
    typeof e.error.message == `string`
  );
}
function pf({ EditorBar: e, fast: t = !1 }) {
  let n = S(k4),
    r = l(wt, t ? N4 : P4, Et),
    i = p2(),
    a = s(() => {
      let e = {},
        t;
      for (t in i)
        i.hasOwnProperty(t) &&
          (t.startsWith(`editorBar`) || t.startsWith(`onPage`)) &&
          (e[t] = i[t]);
      return e;
    }, [i]);
  return !e || !n || !r
    ? null
    : /* @__PURE__ */ O(M4, {
        children: /* @__PURE__ */ O(y, {
          children: /* @__PURE__ */ O(e, { framerSiteId: n, features: a }),
        }),
      });
}
function mf(e, t) {
  return e.replace(a1, (e, n) => {
    let r = t[n];
    return typeof r != `string` || r.length === 0 ? e : encodeURIComponent(r);
  });
}
function hf({ currentRoutePath: e, routerAPI: t, children: n }) {
  let r = A(),
    i = A(),
    a = A(t),
    o = A(null);
  ((a.current = t),
    h(() => {
      e && ((r.current ??= /* @__PURE__ */ new Set()), r.current.add(e), i.current?.(e));
    }, [e]));
  let [s] = k(() => ({
    getInitialState: () => ({
      visitedPages: r.current ?? /* @__PURE__ */ new Set(),
      getCurrentRoutePath: () =>
        a.current ? _f(a.current, a.current.currentRouteId, a.current.currentPathVariables) : ``,
      resolveRoute: (e) => (a.current ? _f(a.current, e.webPageId, e.pathVariables) : ``),
      setRouteChangeHandler: (e) => {
        i.current = e;
      },
      sendTrackingEvent: async (e) => {
        a.current && gf(a.current.pageviewEventData.current, e);
      },
    }),
    triggerStateRef: o,
  }));
  return /* @__PURE__ */ O(F4.Provider, { value: s, children: n });
}
async function gf(e, t) {
  if (!Ln(t.trackingId)) return;
  let n = e instanceof Promise ? await e : e;
  n &&
    Pn(`published_site_trigger_invoke`, { ...n, ...t, trackingId: t.trackingId || null }, `lazy`);
}
function _f(e, t, n) {
  let r = e.getRoute(t);
  return r?.path ? (n ? mf(r.path, n) : r.path) : ``;
}
function vf(e, t) {
  if (e.routeId !== t.routeId) return !1;
  if (e.pathVariables === t.pathVariables) return !0;
  let n = e.pathVariables || {},
    r = t.pathVariables || {};
  return n.length === r.length && Object.keys(n).every((e) => n[e] === r[e]);
}
function yf() {
  let e = Intl.DateTimeFormat().resolvedOptions();
  ((I4 = e.timeZone), (L4 = e.locale));
}
function bf({
  routeId: e,
  url: t,
  pathVariables: n,
  localeId: r,
  contentLocaleId: i,
  canonicalPathVariables: a,
}) {
  fi(
    {
      routeId: e,
      pathVariables: n,
      localeId: r,
      paginationInfo: ri()?.paginationInfo,
      contentLocaleId: i,
      canonicalPathVariables: a,
    },
    t
  );
}
function xf(e, t, n) {
  let { path: r } = t;
  if (!r) return;
  let {
      historyPath: i,
      hash: a,
      pathVariables: o,
      localeId: s,
      currentRoutePath: c,
      contentLocaleId: l,
      canonicalPathVariables: u,
    } = n,
    d = c !== void 0 && c === r,
    f = ri();
  fi(
    {
      routeId: e,
      hash: a,
      pathVariables: o,
      contentLocaleId: l,
      canonicalPathVariables: u,
      localeId: s,
      queryParamBackAnchorSearch: d ? f?.queryParamBackAnchorSearch : void 0,
    },
    i
  );
}
function Sf(e, t, n, r) {
  let i = ri();
  t.path &&
    i?.hash !== n.hash &&
    (r?.(),
    fi(
      {
        routeId: e,
        hash: n.hash,
        pathVariables: n.pathVariables,
        localeId: n.localeId,
        queryParamBackAnchorSearch: i?.queryParamBackAnchorSearch,
        paginationInfo: i?.paginationInfo,
        contentLocaleId: i?.contentLocaleId,
        canonicalPathVariables: i?.canonicalPathVariables,
      },
      Li(t, n)
    ));
}
function Cf() {
  return rr() ? (or() >= 17 ? V4 : B4) : H4;
}
function wf(e = Af) {
  let t = (e) => {
    e.persisted && Nf();
  };
  (rr() && j.addEventListener(`pageshow`, t), (z4 = Date.now() - Cf()));
  let n = Tf(),
    r = jf(e);
  return function () {
    (j.removeEventListener(`pageshow`, t), n(), r());
  };
}
function Tf() {
  let e = j.history.scrollRestoration;
  return (
    (j.history.scrollRestoration = `manual`),
    function () {
      j.history.scrollRestoration = e;
    }
  );
}
function Ef(e) {
  return z(e) && typeof e.x == `number` && typeof e.y == `number`;
}
function Df() {
  return { x: j.scrollX, y: j.scrollY };
}
function Of() {
  let e = ri();
  if (!e) return;
  let { scrollPosition: t } = e;
  if (Ef(t)) return t;
}
function kf(e) {
  let t = ri();
  t && (ui({ ...t, scrollPosition: e }), (z4 = Date.now()));
}
function Af(e, t = !1) {
  let n = Of();
  if (!(n && n.x === e.x && n.y === e.y)) {
    if (!t) {
      let e = Cf();
      if (Date.now() - z4 < e) return;
    }
    kf(e);
  }
}
function jf(e) {
  let t = () => {
      e(Df());
    },
    n = () => {
      e(Df(), !0);
    },
    r = () => {
      document.visibilityState === `hidden` && n();
    };
  (document.addEventListener(`visibilitychange`, r), j.addEventListener(`pagehide`, n));
  let i = () => {
    (document.removeEventListener(`visibilitychange`, r), j.removeEventListener(`pagehide`, n));
  };
  if (!(`onscrollend` in j)) {
    let e = Mf(t);
    return function () {
      (i(), e());
    };
  }
  return (
    j.addEventListener(`scrollend`, t),
    function () {
      (i(), j.removeEventListener(`scrollend`, t));
    }
  );
}
function Mf(e) {
  let t, n;
  function r() {
    (clearTimeout(t), (t = void 0), (n = void 0));
  }
  let i = () => {
      let t = n;
      (r(), t !== void 0 && ii(ri()) === t && e());
    },
    a = () => {
      let e = ii(ri());
      e === void 0 ? r() : (clearTimeout(t), (n = e), (t = j.setTimeout(i, Cf())));
    };
  return (
    j.addEventListener(`scroll`, a),
    function () {
      (j.removeEventListener(`scroll`, a), r());
    }
  );
}
function Nf() {
  let e = Of();
  return e ? (j.scrollTo(e.x, e.y), !0) : !1;
}
function Pf(e, t) {
  let n = t ? { behavior: `smooth`, block: `start`, inline: `nearest` } : void 0;
  e.scrollIntoView(n);
}
function Ff(e, t) {
  let n = e && document.getElementById(e);
  if (n) return (Pf(n, t), !0);
}
function If(e, t, n) {
  n !== `preserve-scroll-position` &&
    L.render(
      () => {
        (n === `restore-scroll-position` && Nf()) || Ff(e, t) || j.scrollTo(0, 0);
      },
      !1,
      !0
    );
}
function Lf(e, t) {
  L.read(() => {
    j.scrollY === 0 &&
      j.scrollX === 0 &&
      L.render(
        () => {
          Nf() || Ff(e, t);
        },
        !1,
        !0
      );
  });
}
function Rf(e) {
  let t = p2().scrollRestoration,
    r = A(void 0),
    i = A(!1),
    a = !(!t || e),
    o = C(
      (e) => {
        ((r.current = e), a && (i.current = !0));
      },
      [a]
    ),
    s = C((e, t = !1) => {
      i.current || Af(e, t);
    }, []),
    c = C(() => {
      a && (i.current = !0);
    }, [a]),
    l = C(() => r.current !== void 0 || i.current, []),
    u = C((e, t) => {
      let n = r.current;
      n &&
        n.routeId === e &&
        n.remountKey === t &&
        ((r.current = void 0), (i.current = !1), If(n.hash, n.shouldSmoothScroll, n.behavior));
    }, []);
  return (
    n(() => {
      if (a) return wf(s);
    }, [a, s]),
    {
      usesCustomScrollRestoration: a,
      isNavigationCommitPending: l,
      onHistoryTraversal: c,
      scheduleScroll: o,
      commitNavigationScroll: u,
    }
  );
}
function zf({ currentRouteId: e, remountKey: t, scrollRestoration: r }) {
  let { commitNavigationScroll: i, usesCustomScrollRestoration: a } = r;
  return (
    n(() => {
      i(e, t);
    }),
    h(() => {
      a && Lf(j.location.hash.slice(1) || void 0, !1);
    }, []),
    null
  );
}
function Bf() {
  let [e, t] = f.useState(0);
  return [e, f.useCallback(() => t((e) => e + 1), [])];
}
function Vf({ children: e, loadSnippetsModule: t, serverDatabaseClient: n }) {
  let r = f.useMemo(() => ({ loadSnippetsModule: t, serverDatabaseClient: n }), [t, n]);
  return /* @__PURE__ */ O($4.Provider, { value: r, children: e });
}
function Hf() {
  return f.useContext($4);
}
function Uf(e) {
  return { start: `<!-- Snippet: ${e} -->`, end: `<!-- SnippetEnd: ${e} -->` };
}
async function Wf(e, t, n = `beforeend`) {
  let r, i;
  switch (n) {
    case `beforebegin`:
      (B(t.parentNode, `Can't use 'beforebegin' with a referenceNode at the top level`),
        (r = t.parentNode),
        (i = t));
      break;
    case `afterend`:
      (B(t.parentNode, `Can't use 'afterend' with a referenceNode at the top level`),
        (r = t.parentNode),
        (i = t.nextSibling));
      break;
    case `afterbegin`:
      ((r = t), (i = t.firstChild));
      break;
    case `beforeend`:
      ((r = t), (i = null));
      break;
    default:
      V(n);
  }
  let a = document.createRange();
  (a.selectNodeContents(r), await Gf(a.createContextualFragment(e), r, i));
}
async function Gf(e, t, n) {
  for (let r = e.firstChild; r; r = r.nextSibling) {
    if (r instanceof HTMLScriptElement) {
      let e = Kf(r, t, n);
      e !== void 0 && (await e);
      continue;
    }
    let e = r.cloneNode(!1);
    (t.insertBefore(e, n), r.firstChild && (await Gf(r, e, null)));
  }
}
function Kf(e, t, n) {
  let r = e.cloneNode(!0);
  if (
    !e.hasAttribute(`src`) ||
    e.hasAttribute(`async`) ||
    e.hasAttribute(`defer`) ||
    e.getAttribute(`type`)?.toLowerCase() === `module`
  )
    t.insertBefore(r, n);
  else return qf(r, t, n);
}
function qf(e, t, n) {
  return new Promise((r) => {
    ((e.onload = e.onerror = r), t.insertBefore(e, n));
  });
}
function Jf(e) {
  let t, n;
  switch (e) {
    case `bodyStart`:
      ((t = Y4), (n = X4));
      break;
    case `bodyEnd`:
      ((t = Z4), (n = Q4));
      break;
    case `headStart`:
      ((t = G4), (n = K4));
      break;
    case `headEnd`:
      ((t = q4), (n = J4));
  }
  let r = e === `bodyStart` || e === `bodyEnd` ? document.body : document.head,
    i = null,
    a = null;
  for (let e of r.childNodes) {
    if (e.nodeType !== Node.COMMENT_NODE) continue;
    let r = `<!--${e.nodeValue}-->`;
    r === t ? (i = e) : r === n && (a = e);
  }
  return { start: i, end: a };
}
function Yf(e, t, n) {
  if (!t || !n) return { start: null, end: null };
  let r = null,
    i = null,
    { start: a, end: o } = Uf(e),
    s = t.nextSibling;
  for (; s && s !== n; ) {
    if (s.nodeType !== Node.COMMENT_NODE) {
      s = s.nextSibling;
      continue;
    }
    let e = `<!--${s.nodeValue}-->`;
    if (e === a) r = s;
    else if (e === o) {
      i = s;
      break;
    }
    s = s.nextSibling;
  }
  return { start: r, end: i };
}
async function Xf(e, t, n) {
  if (t.length === 0) return;
  let { start: r, end: i } = Jf(e),
    a = e === `bodyStart` || e === `bodyEnd` ? document.body : document.head;
  for (let e of t) {
    let { start: t, end: o } = Yf(e.id, r, i),
      s = t && o;
    if (s && e.loadMode === `once`) continue;
    if ((Zf(t, o), s)) {
      await Wf(e.code, o, `beforebegin`);
      continue;
    }
    let { start: c, end: l } = Uf(e.id),
      u = `${c}
${e.code}
${l}`,
      d = $f(e.id, n, r, i);
    d ? await Wf(u, d, `afterend`) : await Wf(u, r ?? a, r ? `afterend` : `beforeend`);
  }
}
function Zf(e, t) {
  if (!e || !t) return;
  let n = e.nextSibling;
  for (; n && n !== t; ) {
    let e = n.nextSibling;
    (Qf(n) && n.remove(), (n = e));
  }
}
function Qf(e) {
  if (e.nodeType !== Node.ELEMENT_NODE) return !0;
  if (e.nodeName === `SCRIPT`) {
    let t = e.type;
    if (!t || t === `text/javascript` || t === `module`) return !1;
  }
  return !0;
}
function $f(e, t, n, r) {
  let i = t.indexOf(e) - 1;
  if (i < 0) return null;
  for (let e = i; e >= 0; e--) {
    let i = t[e];
    if (!i) continue;
    let a = Yf(i, n, r).end;
    if (a) return a;
  }
  return null;
}
function ep() {
  let { loadSnippetsModule: e, serverDatabaseClient: t } = Hf();
  return C(
    async (n, r, i, a) => {
      if (!e) return;
      let o = document.getElementById(U4)?.dataset[W4] !== void 0;
      if (a && o) return;
      let { getSnippets: s, snippetsSorting: c } = await e.readMaybeAsync(),
        l = await s(n, r, i, t);
      for (let e in l) {
        let t = e;
        await Xf(t, l[t], c[t]);
      }
    },
    [e, t]
  );
}
function tp(e, t) {
  e.startsWith(`/`) && (e = `.` + e);
  let n = new URL(t);
  return (n.pathname.endsWith(`/`) || (n.pathname += `/`), new URL(e, n).href);
}
async function np({
  siteCanonicalURL: e,
  activeLocale: t,
  contentLocale: n,
  currentRoute: r,
  currentRouteId: i,
  currentPathVariables: a,
  locales: o,
  collectionUtils: s,
}) {
  if (!e || !t || !n || !r) return;
  let c,
    l = [],
    u = o.find((e) => e.id === __),
    { path: d } = await xr({
      currentLocale: t,
      nextLocale: n,
      defaultLocale: u,
      route: r,
      routeId: i,
      pathVariables: a,
      collectionUtils: s,
      preserveQueryParams: !1,
    });
  d && (c = tp(d, e));
  let f;
  for (let n of o) {
    if (r.includedLocales && !r.includedLocales.includes(n.id)) continue;
    let { path: o, isMissingInLocale: c } = await xr({
      currentLocale: t,
      nextLocale: n,
      defaultLocale: u,
      route: r,
      routeId: i,
      pathVariables: a,
      collectionUtils: s,
      preserveQueryParams: !1,
    });
    if (!o || c) continue;
    let d = tp(o, e);
    (l.push({ href: d, hrefLang: n.code }), n.id === "default" && (f = d));
  }
  let p = l.length > 1;
  return (
    f && p && l.push({ href: f, hrefLang: `x-default` }),
    () => {
      (Qr(c, j.location.href), $r(p ? l : []));
    }
  );
}
function rp({
  activeLocale: e,
  contentLocale: t,
  currentPathVariables: n,
  currentRoute: r,
  currentRouteId: i,
  isInitialNavigation: a,
  locales: o,
  siteCanonicalURL: s,
}) {
  let c = qn(),
    l = ep();
  h(() => {
    let u = !0,
      d = () => void (u = !1);
    return !e || !t
      ? (l(i, n ?? {}, e, a).catch((e) => {
          u && lu(e);
        }),
        d)
      : ((e.id === t.id
          ? /* @__PURE__ */ dr()
          : xr({
              currentLocale: e,
              nextLocale: t,
              defaultLocale: o.find(({ id: e }) => e === __),
              route: r,
              routeId: i,
              pathVariables: n,
              collectionUtils: c,
              preserveQueryParams: !1,
            })
        )
          .then(async (d) => {
            if (!u) return;
            let f = d ? d.pathVariables : n;
            if ((await l(i, f ?? {}, t, a), !u)) return;
            let p = await np({
              siteCanonicalURL: s,
              activeLocale: e,
              contentLocale: t,
              currentRoute: r,
              currentRouteId: i,
              currentPathVariables: n,
              locales: o,
              collectionUtils: c,
            });
            u && p?.();
          })
          .catch((e) => {
            u && lu(e);
          }),
        d);
  }, [e, c, t, n, r, i, a, l, o, s]);
}
function ip(e) {
  if (!e) return yt;
  let t = !1;
  return () => {
    t || ((t = !0), e?.());
  };
}
function ap(e) {
  let t = vi(e),
    n = A(void 0),
    r = C(() => {
      (n.current?.abort(), (n.current = void 0));
    }, []);
  return {
    startNavigation: C(
      async (e, i, a, o = !0) => {
        r();
        let s = o ? new AbortController() : void 0;
        n.current = s;
        let c = s?.signal,
          l = Tn(c);
        if ((i.promise.finally(l), a === void 0)) return (e(c), i.promise);
        let u,
          d = new Promise((e, t) => {
            ((u = e), c?.addEventListener(`abort`, t));
          }).catch(yt);
        if ((t(d, s, a), e(c), await i.promise, c?.aborted)) return;
        let f = j.navigation?.transition;
        u();
        try {
          await f?.finished;
        } catch (e) {
          console.error(`Navigation transition failed`, e);
        }
        c?.aborted || C1();
      },
      [r, t]
    ),
    cancelPendingNavigation: r,
  };
}
function op({
  defaultPageStyle: e,
  disableHistory: t,
  initialPathVariables: r,
  initialRoute: a,
  notFoundPage: o,
  collectionUtils: c,
  routes: l,
  initialLocaleId: d,
  initialCollectionItemId: f,
  initialContentLocaleIdOverride: p,
  locales: m = g_,
  initialCanonicalPathVariables: g,
  preserveQueryParams: _ = !1,
  LayoutTemplate: v,
  EditorBar: y,
  siteCanonicalURL: b,
  adaptLayoutToTextDirection: x,
}) {
  Qi();
  let w = s(() => ba(l), [l]),
    T = C((e) => l[w(e)], [l, w]),
    E = pi({
      disabled: t,
      routes: l,
      routeId: a,
      initialPathVariables: r,
      initialLocaleId: d,
      initialContentLocaleId: p,
      initialCanonicalPathVariables: g,
    }),
    D = Xr(),
    [k, te] = Bf(),
    ne = ti(`framer-route-change`),
    M = A(!0),
    re = A(),
    N = A(0),
    ie = A(a),
    ae = A(r),
    oe = A(),
    se = A(d),
    ce = Rf(t),
    { isNavigationCommitPending: le, usesCustomScrollRestoration: ue } = ce,
    { startNavigation: de, cancelPendingNavigation: fe } = ap(ue),
    pe = qn(),
    me = ce.scheduleScroll,
    P = se.current,
    he = ie.current,
    ge = ae.current,
    F = l[he],
    _e = F?.path;
  if (!F) throw Error(`Router cannot find route for ${he}`);
  let ve = s(() => m.find(({ id: e }) => e === __), [m]),
    ye = s(() => m.find(({ id: e }) => (P ? e === P : e === "default")) ?? null, [P, m]),
    be = S(m_);
  h(() => {
    be?.(he, ge, P ?? `default`);
  }, [be, he, ge, P]);
  let {
      contentLocale: xe,
      currentCanonicalPathVariables: I,
      pageExistsInCurrentLocale: Se,
      setRouteContentState: L,
    } = cp({
      activeLocale: ye,
      currentRoute: F,
      initialCanonicalPathVariables: g,
      initialContentLocaleIdOverride: p,
      locales: m,
      routes: l,
    }),
    Ce = ye?.textDirection ?? `ltr`,
    we = x ? Ce : `ltr`;
  n(() => {
    x && document.documentElement.setAttribute(`dir`, Ce);
  }, [Ce, x]);
  let Te = ye?.code;
  n(() => {
    Te && document.documentElement.setAttribute(`lang`, Te);
  }, [Te]);
  let Ee = gi(),
    De = s(
      () => ({
        activeLocale: ye,
        contentLocale: xe,
        locales: m,
        setLocale: async (e) => {
          let n = ++N.current,
            r = ne({ localized: !0 });
          if ((await r1({ priority: `user-blocking`, continueAfter: `paint` }), n !== N.current)) {
            r.ignore?.();
            return;
          }
          let i;
          R(e) ? (i = e) : z(e) && (i = e.id);
          let a = m.find(({ id: e }) => e === i);
          if (!a) {
            r.ignore?.();
            return;
          }
          let o = ie.current,
            s = l[o];
          if (!s) {
            r.ignore?.();
            return;
          }
          let c = Pi(b);
          try {
            let e = await Ee({
              currentLocale: ye,
              nextLocale: a,
              route: s,
              routeId: o,
              defaultLocale: ve,
              pathVariables: ae.current,
              preserveQueryParams: _,
              sitePrefix: c,
            });
            if (!e || n !== N.current) {
              r.ignore?.();
              return;
            }
            let i = e.path && c + e.path,
              { contentLocaleId: l, canonicalPathVariables: d } = await wr({
                activeLocale: a,
                defaultLocale: ve,
                collectionUtilsCache: pe,
                locales: m,
                pathVariables: e.pathVariables,
                route: s,
                routeId: o,
              });
            if (n !== N.current) {
              r.ignore?.();
              return;
            }
            ((M.current = !1),
              (se.current = a.id),
              (re.current = i),
              (ae.current = e.pathVariables),
              L(l, d));
            let f = s.path && e.pathVariables ? mf(s.path, e.pathVariables) : s.path;
            (me({
              routeId: o,
              remountKey: `${a.id}${f}`,
              hash: void 0,
              shouldSmoothScroll: !1,
              behavior: `preserve-scroll-position`,
            }),
              de(
                () => {
                  D(o, o, () => u(te));
                },
                r,
                t
                  ? void 0
                  : i
                    ? () => {
                        bf({
                          routeId: o,
                          url: i,
                          pathVariables: e.pathVariables,
                          localeId: a.id,
                          contentLocaleId: l,
                          canonicalPathVariables: d,
                        });
                      }
                    : void 0,
                !1
              ));
          } catch {
            r.ignore?.();
          }
        },
      }),
      [ye, ve, xe, t, te, m, _, L, l, me, de, D, ne, Ee, pe, b]
    ),
    Oe = C(
      (e, t, n, r, i, a, o, s, c, d, f) => {
        M.current = !1;
        let p = ie.current,
          m = l[e],
          h = wn(m, n),
          g = m?.path && i ? mf(m.path, i) : m?.path;
        ((ie.current = e),
          (se.current = t),
          (ae.current = i),
          (oe.current = void 0),
          L(a, o),
          (re.current = r),
          me({
            routeId: e,
            remountKey: `${t}${g}`,
            hash: h,
            shouldSmoothScroll: d ?? !1,
            behavior: s
              ? ue
                ? `restore-scroll-position`
                : `preserve-scroll-position`
              : `scroll-to-hash-or-top`,
          }),
          s
            ? (fe(), u(te))
            : de(
                (t) => {
                  D(p, e, () => u(te), t);
                },
                c,
                f,
                !0
              ));
      },
      [te, L, l, ue, me, de, D, fe]
    );
  (mi(ce, ie, Oe, E),
    h(() => {
      if (t) return;
      let e = () => {
        let e = ri(),
          t = j.location.hash === `` ? void 0 : j.location.hash.slice(1);
        (e && wn(l[e.routeId], e.hash) === t) ||
          di({
            ...(e ||
              (oi() ?? { routeId: ie.current, pathVariables: ae.current, localeId: se.current })),
            hash: t,
            scrollPosition: void 0,
          });
      };
      return (j.addEventListener(`hashchange`, e), () => j.removeEventListener(`hashchange`, e));
    }, [t, l]));
  let ke = C(
      async (e, n, r, i, a) => {
        let o = w(e),
          s = l[o],
          c = tn(s?.page) ? s.page.getStatus() : void 0,
          u = c?.hasRendered,
          d = ne({ cached: u, preloaded: u ? void 0 : c?.hasLoaded }),
          f = ip(a);
        if (
          (r1({
            priority: `background`,
            ensureContinueBeforeUnload: !0,
            continueAfter: `paint`,
          }).then(f),
          await r1({ priority: `user-blocking`, continueAfter: `paint` }),
          r)
        ) {
          let e = /* @__PURE__ */ new Set(),
            t = s?.path ?? `/`;
          for (let n of t.matchAll(a1)) {
            let t = n[1];
            if (t === void 0) throw Error(`A matching path variable should not be undefined`);
            e.add(t);
          }
          r = Object.fromEntries(Object.entries(r).filter(([t]) => e.has(t)));
        }
        let p = wn(s, n),
          h = ae.current,
          g = se.current;
        if (
          oe.current === void 0 &&
          vf({ routeId: ie.current, pathVariables: h }, { routeId: o, pathVariables: r })
        ) {
          let e = le();
          if (e) {
            let e = s?.path && r ? mf(s.path, r) : s?.path;
            me({
              routeId: o,
              remountKey: `${g}${e}`,
              hash: p,
              shouldSmoothScroll: i ?? !1,
              behavior: `scroll-to-hash-or-top`,
            });
          } else fe();
          (d.ignore?.(), !e && ue && If(p, i, `scroll-to-hash-or-top`));
          let a = l[o];
          (!t &&
            a &&
            Sf(
              o,
              a,
              {
                currentRoutePath: a.path,
                currentRoutePathLocalized: a.pathLocalized,
                currentPathVariables: h,
                pathVariables: r,
                hash: n,
                localeId: g,
                preserveQueryParams: _,
                siteCanonicalURL: b,
              },
              f
            ),
            !e && !ue && If(p, i, `scroll-to-hash-or-top`));
          return;
        }
        if (!s) return;
        let v = l[ie.current],
          y =
            Pi(b) +
            Li(s, {
              currentRoutePath: v?.path,
              currentRoutePathLocalized: v?.pathLocalized,
              currentPathVariables: h,
              hash: n,
              pathVariables: r,
              localeId: g,
              localeSlug: m.find(({ id: e }) => e === g)?.slug,
              preserveQueryParams: _,
              relative: !1,
              siteCanonicalURL: b,
            }),
          x = {};
        oe.current = x;
        let { contentLocaleId: S, canonicalPathVariables: C } = await wr({
          activeLocale: ye,
          defaultLocale: ve,
          collectionUtilsCache: pe,
          locales: m,
          pathVariables: r,
          route: s,
          routeId: o,
        });
        oe.current === x &&
          Oe(
            o,
            g,
            n,
            y,
            r,
            S,
            C,
            !1,
            d,
            i,
            t
              ? void 0
              : () => {
                  (f(),
                    xf(o, s, {
                      historyPath: y,
                      currentRoutePath: v?.path,
                      hash: n,
                      pathVariables: r,
                      contentLocaleId: S,
                      canonicalPathVariables: C,
                      localeId: g,
                    }));
                }
          );
      },
      [fe, w, l, m, Oe, t, _, b, ne, ue, le, me, pe, ve, ye]
    ),
    Ae = re.current,
    je = R4(F, he, Ae, ge, ye, f),
    Me = M.current;
  rp({
    activeLocale: ye,
    contentLocale: xe,
    currentPathVariables: ge,
    currentRoute: F,
    currentRouteId: he,
    isInitialNavigation: Me,
    locales: m,
    siteCanonicalURL: b,
  });
  let Ne = s(
      () => ({
        navigate: ke,
        getRoute: T,
        currentRouteId: he,
        currentPathVariables: ge,
        currentCanonicalPathVariables: I,
        routes: l,
        collectionUtils: c,
        preserveQueryParams: _,
        pageviewEventData: je,
        siteCanonicalURL: b,
        isInitialNavigation: Me,
      }),
      [ke, T, he, ge, I, l, c, _, b, je, Me]
    ),
    Pe = _e && ge ? mf(_e, ge) : _e,
    Fe = `${P}${Pe}`,
    Ie = yo(() => ({ ...e, display: `contents` }));
  return /* @__PURE__ */ O(vn, {
    api: Ne,
    children: /* @__PURE__ */ O(c1.Provider, {
      value: De,
      children: /* @__PURE__ */ O(l1.Provider, {
        value: we,
        children: /* @__PURE__ */ O(N2, {
          children: /* @__PURE__ */ O(ki, {
            routerRenderKey: k,
            currentRouteId: he,
            isNavigationCommitPending: ce.isNavigationCommitPending,
            children: /* @__PURE__ */ ee(hf, {
              currentRoutePath: Pe,
              routerAPI: Ne,
              children: [
                y && /* @__PURE__ */ O(pf, { EditorBar: y, fast: !0 }),
                /* @__PURE__ */ O(g2, {
                  children: /* @__PURE__ */ ee(su, {
                    children: [
                      /* @__PURE__ */ O(Z1.Start, {}),
                      /* @__PURE__ */ O(zf, {
                        currentRouteId: he,
                        remountKey: Fe,
                        scrollRestoration: ce,
                      }),
                      /* @__PURE__ */ O($1, {
                        notFoundPage: o,
                        defaultPageStyle: e,
                        routerRenderKey: k,
                        children: /* @__PURE__ */ O(sp, {
                          LayoutTemplate: v,
                          webPageId: F?.abTestingVariantId ?? he,
                          style: e,
                          children: (t) =>
                            /* @__PURE__ */ O(
                              i,
                              { children: Se ? ra(F.page, t ? Ie : e) : o && ra(o, e) },
                              Fe
                            ),
                        }),
                      }),
                      y && /* @__PURE__ */ O(pf, { EditorBar: y }),
                      /* @__PURE__ */ O(Ji, {}),
                      /* @__PURE__ */ O(Z1.End, {}),
                    ],
                  }),
                }),
              ],
            }),
          }),
        }),
      }),
    }),
  });
}
function sp({ LayoutTemplate: e, webPageId: t, style: n, children: r }) {
  return e ? /* @__PURE__ */ O(e, { webPageId: t, style: n, children: r }) : r(!1);
}
function cp({
  activeLocale: e,
  currentRoute: t,
  initialCanonicalPathVariables: n,
  initialContentLocaleIdOverride: r,
  locales: i,
  routes: a,
}) {
  let o = A(n),
    c = A(r),
    l = c.current,
    u = !e || !t.includedLocales || t.includedLocales.includes(e.id),
    d = s(() => {
      if (!e) return null;
      let n;
      return (
        (n = u
          ? (l ?? t?.canonicalLocaleIdByLocaleId?.[e.id])
          : Object.values(a).find((e) => e.path && z1.has(e.path))?.canonicalLocaleIdByLocaleId?.[
              e.id
            ]),
        n ? (i.find(({ id: e }) => e === n) ?? e) : e
      );
    }, [e, t, i, l, u, a]),
    f = C((e, t) => {
      ((c.current = e), (o.current = t));
    }, []);
  return {
    contentLocale: d,
    currentCanonicalPathVariables: o.current,
    pageExistsInCurrentLocale: u,
    setRouteContentState: f,
  };
}
function lp(e) {
  return new Promise((t, n) => {
    try {
      new URL(e);
      let r = new Image();
      ((r.onload = () => t()), (r.onerror = n), (r.src = e));
    } catch (e) {
      n(e);
    }
  });
}
function up(e) {
  return typeof e == `object` && !!e;
}
function dp(e, t) {
  if (t === ``) return e;
  let n = t.split(/[.[\]]+/u).filter((e) => e.length > 0),
    r = e;
  for (let e of n) {
    if (!up(r)) return;
    r = r[e];
  }
  return r;
}
function fp(e) {
  return `${e.credentials}:${e.url}`;
}
function pp(e) {
  return R(e) && !Number.isNaN(Number(e));
}
function mp(e, t) {
  switch (e) {
    case `string`:
      return R(t) || He(t);
    case `color`:
      return R(t);
    case `boolean`:
      return Ve(t);
    case `number`:
      return He(t) || pp(t);
    case `link`:
    case `image`:
      return R(t) && Gu(t, !1);
    default:
      return !1;
  }
}
function hp(e, t) {
  if (e.status === `loading`) return t.fallbackValue;
  if (e.status === `error`) throw e.error;
  let n = dp(e.data, t.resultKeyPath);
  if (Ge(n)) throw Error(`Key '${t.resultKeyPath}' not found in response`);
  if (!mp(t.resultOutputType, n))
    throw Error(`Resolved value '${n}' is not valid for type '${t.resultOutputType}'`);
  return n;
}
function gp(e) {
  return Math.max(e * 1e3, t3);
}
function _p(e, t) {
  if (U.current() === U.canvas) return !1;
  let n = gp(t);
  return Date.now() >= e + n;
}
function vp(e) {
  let {
    RootComponent: t,
    isWebsite: n,
    environment: r,
    routeId: i,
    framerSiteId: a,
    formFieldSchemaHashes: o,
    pathVariables: s,
    canonicalPathVariables: c,
    routes: l,
    collectionUtils: u,
    serverDatabaseClient: d,
    notFoundPage: p,
    isReducedMotion: m = !1,
    skipAnimations: h = !1,
    includeDataObserver: g = !1,
    localeId: _,
    locales: v,
    preserveQueryParams: y,
    EditorBar: b,
    defaultPageStyle: x,
    disableHistory: S,
    LayoutTemplate: C,
    siteCanonicalURL: w,
    adaptLayoutToTextDirection: T,
    loadSnippetsModule: E,
    initialCollectionItemId: D,
    initialContentLocaleIdOverride: ee,
  } = e;
  if (
    (f.useEffect(() => {
      n || O0.start();
    }, []),
    n)
  )
    return /* @__PURE__ */ O(xi, {
      value: r ?? `preview`,
      children: /* @__PURE__ */ O(we, {
        reducedMotion: h ? `always` : m ? `user` : `never`,
        skipAnimations: h,
        children: /* @__PURE__ */ O(Kn, {
          collectionUtils: u,
          children: /* @__PURE__ */ O(Jn, {
            client: d,
            children: /* @__PURE__ */ O(o3, {
              children: /* @__PURE__ */ O(k4.Provider, {
                value: a,
                children: /* @__PURE__ */ O(A4.Provider, {
                  value: o,
                  children: /* @__PURE__ */ O(Vf, {
                    loadSnippetsModule: E,
                    serverDatabaseClient: d,
                    children: /* @__PURE__ */ O(op, {
                      initialRoute: i,
                      initialPathVariables: s,
                      initialCanonicalPathVariables: c,
                      initialLocaleId: _,
                      initialCollectionItemId: D,
                      initialContentLocaleIdOverride: ee,
                      routes: l,
                      collectionUtils: u,
                      notFoundPage: p,
                      locales: v,
                      defaultPageStyle: x ?? { minHeight: `100vh`, width: `auto` },
                      preserveQueryParams: y,
                      EditorBar: b,
                      disableHistory: S,
                      LayoutTemplate: C,
                      siteCanonicalURL: w,
                      adaptLayoutToTextDirection: T,
                    }),
                  }),
                }),
              }),
            }),
          }),
        }),
      }),
    });
  {
    let e = g ? xy : f.Fragment;
    return /* @__PURE__ */ O(e, {
      children: /* @__PURE__ */ O(bn, {
        routes: l,
        children: /* @__PURE__ */ O(cy, {
          children: f.isValidElement(t) ? t : f.createElement(t, { key: i }),
        }),
      }),
    });
  }
}
function yp(e, t) {
  let n = yn(),
    { activeLocale: r } = Tr(),
    i = Nd();
  return Ci(() => {
    let t = [];
    function a(e, n) {
      return i(e, n, r, t);
    }
    let o = e((e) => {
      if (e)
        return R(e) || Bu(e)
          ? Xd(e, n, void 0, void 0, r, a)
          : Xd(e.href, n, e.implicitPathVariables, e.refKey, r, a);
    });
    if (t.length > 0) throw Promise.allSettled(t);
    return o;
  }, [n, r, i, ...t]);
}
function bp(e) {
  return {
    trace(...t) {
      return U0.getLogger(e)?.trace(...t);
    },
    debug(...t) {
      return U0.getLogger(e)?.debug(...t);
    },
    info(...t) {
      return U0.getLogger(e)?.info(...t);
    },
    warn(...t) {
      return U0.getLogger(e)?.warn(...t);
    },
    error(...t) {
      return U0.getLogger(e)?.error(...t);
    },
    get enabled() {
      return U0.getLogger(e) !== void 0;
    },
  };
}
function xp(e) {
  return wp(e) || Dp(e);
}
function Sp(e) {
  return Ue(e) && e.every(z);
}
function Cp(e) {
  return z(e) && Be(e.read) && Be(e.preload);
}
function wp(e) {
  return Sp(e) || Cp(e);
}
function Tp(e) {
  return z(e) && z(e.schema);
}
function Ep(e) {
  return z(e) && z(e.collectionByLocaleId);
}
function Dp(e) {
  return Tp(e) || Ep(e);
}
function Op(e) {
  return e.includes(u3);
}
function kp(e) {
  if (!Dp(e) || !e.id) return;
  let t = c3.get(e.id);
  if (!t) return (c3.set(e.id, new WeakRef(e)), e.id);
  if (t.deref() === e) return e.id;
}
function Ap(e) {
  let t = kp(e);
  if (t) return t;
  let n = l3.get(e);
  if (n) return n;
  let r = `${u3}${Math.random().toString(16).slice(2)}`;
  return (l3.set(e, r), r);
}
function jp(e) {
  if (e === void 0) return;
  if (typeof e != `function`) return e;
  let t = e();
  return () => e() ?? t;
}
function Mp(e) {
  if (e !== void 0) return fr(e);
}
function Np(e) {
  return z(e) && e.type === `Collection`;
}
function Pp(e, t) {
  return Np(t) && xp(t.data) ? Ap(t.data) : t;
}
function Fp(e, t) {
  let n = t?.id ?? `default`;
  return JSON.stringify(e, Pp) + n;
}
function Ip() {
  return (
    Symbol.dispose ||
      Object.defineProperty(Symbol, "dispose", {
        value: Symbol.for(`Symbol.dispose`),
        writable: !1,
        enumerable: !1,
        configurable: !1,
      }),
    Symbol.dispose
  );
}
function Lp() {
  var e =
      typeof SuppressedError == `function`
        ? SuppressedError
        : function (e, t) {
            var n = Error();
            return ((n.name = `SuppressedError`), (n.error = e), (n.suppressed = t), n);
          },
    t = {},
    n = [];
  function r(e, t) {
    if (t != null) {
      if (Object(t) !== t)
        throw TypeError(
          `using declarations can only be used with objects, functions, null, or undefined.`
        );
      if (e) var r = t[Symbol.asyncDispose || Symbol.for(`Symbol.asyncDispose`)];
      if (r === void 0 && ((r = t[Symbol.dispose || Symbol.for(`Symbol.dispose`)]), e)) var i = r;
      if (typeof r != `function`) throw TypeError(`Object is not disposable.`);
      (i &&
        (r = function () {
          try {
            i.call(t);
          } catch (e) {
            return Promise.reject(e);
          }
        }),
        n.push({ v: t, d: r, a: e }));
    } else e && n.push({ d: t, a: e });
    return t;
  }
  return {
    e: t,
    u: r.bind(null, !1),
    a: r.bind(null, !0),
    d: function () {
      var r,
        i = this.e,
        a = 0;
      function o() {
        for (; (r = n.pop()); )
          try {
            if (!r.a && a === 1) return ((a = 0), n.push(r), Promise.resolve().then(o));
            if (r.d) {
              var e = r.d.call(r.v);
              if (r.a) return ((a |= 2), Promise.resolve(e).then(o, s));
            } else a |= 1;
          } catch (e) {
            return s(e);
          }
        if (a === 1) return i === t ? Promise.resolve() : Promise.reject(i);
        if (i !== t) throw i;
      }
      function s(n) {
        return ((i = i === t ? n : new e(n, i)), o());
      }
      return o();
    },
  };
}
function Rp() {
  return p3.priority;
}
function zp(e) {
  let t = p3;
  return (
    (p3 = e),
    {
      [Ip()]() {
        p3 = t;
      },
    }
  );
}
function Bp(e = p3.priority, t = p3.canYield) {
  if (!t || e === void 0) return;
  let n = fr(e);
  return r1({ batch: !0, priority: n });
}
function Vp(e) {
  try {
    var t = Lp();
    t.u(zp({ priority: p3.priority, canYield: !1 }));
    let n = e.next();
    return (B(n.done, `Generator must not yield`), n.value);
  } catch (e) {
    t.e = e;
  } finally {
    t.d();
  }
}
async function Hp(e, t, n = p3.priority, r = p3.canYield) {
  let i = { priority: n, canYield: r },
    a = t;
  if (a === void 0)
    try {
      var o = Lp();
      (o.u(zp(i)), (a = e.next()));
    } catch (e) {
      o.e = e;
    } finally {
      o.d();
    }
  for (; !a.done; )
    try {
      var s = Lp();
      let t = await a.value,
        o = Bp(n, r);
      (o && (await o), s.u(zp(i)), (a = e.next(t)));
    } catch (e) {
      s.e = e;
    } finally {
      s.d();
    }
  return a.value;
}
function Up(e, t = p3.priority, n = p3.canYield) {
  try {
    var r = Lp();
    r.u(zp({ priority: t, canYield: n }));
    let i = e.next();
    return i.done ? i.value : Hp(e, i, t, n);
  } catch (e) {
    r.e = e;
  } finally {
    r.d();
  }
}
function* Wp(e, t = p3.priority) {
  let n = {},
    r = Object.keys(e),
    i = [];
  for (let a of r) {
    let r = e[a];
    if (Ye(r)) {
      let e = r.next();
      e.done
        ? (n[a] = e.value)
        : i.push(
            Hp(r, e, t).then((e) => {
              n[a] = e;
            })
          );
    } else n[a] = r;
  }
  return (i.length > 0 && (yield Promise.all(i)), n);
}
function* Gp(e, t = p3.priority) {
  let n = [],
    r = e.keys(),
    i = [];
  for (let a of r) {
    let r = Bp(t);
    r && (yield r);
    let o = e[a];
    if (Ye(o)) {
      let e = o.next();
      e.done
        ? (n[a] = e.value)
        : i.push(
            Hp(o, e, t).then((e) => {
              n[a] = e;
            })
          );
    } else n[a] = o;
  }
  return (i.length > 0 && (yield Promise.all(i)), n);
}
function Kp(e, t, n) {
  let r = e.value.length,
    i = t.value.length;
  if (r < i) return -1;
  if (r > i) return 1;
  for (let i = 0; i < r; i++) {
    let r = Sm(e.value[i], t.value[i], n);
    if (r !== 0) return r;
  }
  return 0;
}
function qp(e, t) {
  switch (t.type) {
    case `array`:
      return Jp(e, t);
    case `boolean`:
      return Xp(e);
    case `color`:
      return $p(e);
    case `date`:
      return tm(e);
    case `enum`:
      return rm(e);
    case `file`:
      return am(e);
    case `link`:
      return sm(e);
    case `number`:
      return lm(e);
    case `object`:
      return fm(e, t);
    case `responsiveimage`:
      return mm(e);
    case `richtext`:
      return gm(e);
    case `string`:
      return bm(e);
    case `vectorsetitem`:
      return vm(e);
    case `unknown`:
      return e;
    default:
      V(t, `Unsupported cast`);
  }
}
function Jp(e, t) {
  return e?.type === `array`
    ? { type: `array`, value: e.value.map((e) => qp(e, t.definition)) }
    : null;
}
function Yp(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function Xp(e) {
  switch (e?.type) {
    case `boolean`:
      return e;
    case `number`:
    case `string`:
      return { type: `boolean`, value: !!e.value };
  }
  return null;
}
function Zp(e) {
  return Xp(e)?.value ?? !1;
}
function Qp(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function $p(e) {
  return e?.type === `color` ? e : null;
}
function em(e, t) {
  let n = new Date(e.value),
    r = new Date(t.value);
  return n < r ? -1 : +(n > r);
}
function tm(e) {
  switch (e?.type) {
    case `date`:
      return e;
    case `number`:
    case `string`: {
      let t = new Date(e.value);
      return Je(t) ? { type: `date`, value: t.toISOString() } : null;
    }
  }
  return null;
}
function nm(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function rm(e) {
  switch (e?.type) {
    case `enum`:
      return e;
    case `string`:
      return { type: `enum`, value: e.value };
  }
  return null;
}
function im(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function am(e) {
  return e?.type === `file` ? e : null;
}
function om(e, t) {
  let n = JSON.stringify(e.value),
    r = JSON.stringify(t.value);
  return n < r ? -1 : +(n > r);
}
function sm(e) {
  switch (e?.type) {
    case `link`:
      return e;
    case `string`:
      try {
        let { protocol: t } = new URL(e.value);
        return t === `http:` || t === `https:` ? { type: `link`, value: e.value } : null;
      } catch {
        return null;
      }
  }
  return null;
}
function cm(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function lm(e) {
  switch (e?.type) {
    case `number`:
    case `string`: {
      let t = Number(e.value);
      return Number.isFinite(t) ? { type: `number`, value: t } : null;
    }
  }
  return null;
}
function um(e) {
  return lm(e)?.value ?? null;
}
function dm(e, t, n) {
  let r = Object.keys(e.value).sort(),
    i = Object.keys(t.value).sort();
  if (r.length < i.length) return -1;
  if (r.length > i.length) return 1;
  for (let a = 0; a < r.length; a++) {
    let o = r[a],
      s = i[a];
    if (o < s) return -1;
    if (o > s) return 1;
    let c = Sm(e.value[o] ?? null, t.value[s] ?? null, n);
    if (c !== 0) return c;
  }
  return 0;
}
function fm(e, t) {
  if (e?.type === `object`) {
    let n = {},
      r = Object.entries(t.definitions);
    for (let [t, i] of r) n[t] = qp(e.value[t] ?? null, i);
    return { type: `object`, value: n };
  }
  return null;
}
function pm(e, t) {
  let n = JSON.stringify(e.value),
    r = JSON.stringify(t.value);
  return n < r ? -1 : +(n > r);
}
function mm(e) {
  return e?.type === `responsiveimage` ? e : null;
}
function hm(e, t) {
  let n = e.value,
    r = t.value;
  return n < r ? -1 : +(n > r);
}
function gm(e) {
  return e?.type === `richtext` ? e : null;
}
function _m(e, t) {
  let n = e.value,
    r = t.value;
  return n < r ? -1 : +(n > r);
}
function vm(e) {
  return e?.type === `vectorsetitem` ? e : null;
}
function ym(e, t, n) {
  let r = e.value,
    i = t.value;
  return (
    n.type === 0 && ((r = e.value.toLowerCase()), (i = t.value.toLowerCase())),
    r < i ? -1 : +(r > i)
  );
}
function bm(e) {
  switch (e?.type) {
    case `string`:
      return e;
    case `number`:
      return { type: `string`, value: String(e.value) };
  }
  return null;
}
function xm(e) {
  return bm(e)?.value ?? null;
}
function Sm(e, t, n) {
  if (Ke(e) || Ke(t)) return (B(e === t), 0);
  switch (e.type) {
    case `array`:
      return (B(e.type === t.type), Kp(e, t, n));
    case `boolean`:
      return (B(e.type === t.type), Yp(e, t));
    case `color`:
      return (B(e.type === t.type), Qp(e, t));
    case `date`:
      return (B(e.type === t.type), em(e, t));
    case `enum`:
      return (B(e.type === t.type), nm(e, t));
    case `file`:
      return (B(e.type === t.type), im(e, t));
    case `link`:
      return (B(e.type === t.type), om(e, t));
    case `number`:
      return (B(e.type === t.type), cm(e, t));
    case `object`:
      return (B(e.type === t.type), dm(e, t, n));
    case `responsiveimage`:
      return (B(e.type === t.type), pm(e, t));
    case `richtext`:
      return (B(e.type === t.type), hm(e, t));
    case `vectorsetitem`:
      return (B(e.type === t.type), _m(e, t));
    case `string`:
      return (B(e.type === t.type), ym(e, t, n));
    default:
      V(e);
  }
}
async function Cm(e, t) {
  return Cp(e) ? (await e.preload(t), e.read(t)) : e;
}
function wm(e, t) {
  if (wp(e)) {
    let n = Ap(e) + (t?.id ?? `default`),
      r = _3.get(n);
    if (r) return r;
    let i = new g3(e, t);
    return (_3.set(n, i), i);
  }
  if (Tp(e)) return e;
  if (Ep(e)) {
    for (; t; ) {
      let n = e.collectionByLocaleId[t.id];
      if (n) return n;
      t = t.fallback;
    }
    return e.collectionByLocaleId.default;
  }
  V(e, `Unsupported collection type`);
}
function Tm(e) {
  return e;
}
function Em(e) {
  return Be(e.getHash);
}
function J(e, ...t) {
  let n = `${e}(`;
  for (let e = 0; e < t.length; e++) {
    e > 0 && (n += `, `);
    let r = t[e];
    z(r) && Em(r) ? (n += r.getHash()) : (n += JSON.stringify(r) ?? ``);
  }
  return Tm(`${n})`);
}
function Dm(e, t) {
  return { collectionId: Ap(e), pointer: t };
}
function Om(e) {
  return z(e) && R(e.collectionId);
}
function km(e, t) {
  return { collectionId: Ap(e), pointer: t };
}
function Am(e) {
  return z(e) && R(e.collectionId);
}
function jm(e, t) {
  let n = /* @__PURE__ */ new Map();
  function r(e) {
    if (z(e)) {
      if (e.type === `Collection` && xp(e.data)) {
        let r = wm(e.data, t),
          i = Ap(r);
        n.set(i, r);
      } else for (let t in e) r(e[t]);
    } else if (Ue(e)) for (let t of e) r(t);
  }
  return (r(e), n);
}
function Mm(e) {
  return e;
}
function Nm(e) {
  return e;
}
function Pm(e) {
  return e;
}
function Fm() {
  return 25;
}
function Im() {
  return 12500;
}
function Lm(e) {
  let t = { type: `All` };
  return Array.from({ length: e }, () => t);
}
function Rm(e) {
  return e;
}
function zm(e, t) {
  if (e) return;
  if (typeof t == `function`)
    try {
      t = t();
    } catch {
      t = `(assert message threw)`;
    }
  typeof t == `string` && t.length > 2048 && (t = t.slice(0, 2048) + `…`);
  let n = new T6(t ? `Assertion Error: ` + t : `Assertion Error`);
  if (n.stack)
    try {
      let e = n.stack.split(`
`);
      e[1]?.includes(`assert`)
        ? (e.splice(1, 1),
          (n.stack = e.join(`
`)))
        : e[0]?.includes(`assert`) &&
          (e.splice(0, 1),
          (n.stack = e.join(`
`)));
    } catch {}
  throw n;
}
function Bm(e) {
  let t = /* @__PURE__ */ new Set();
  if (!e) return t;
  zm(e.type === `array`, () => `ScalarIntersection expects an array, got: ${e.type}`);
  for (let n of e.value)
    n &&
      (zm(
        n.type === `string`,
        () => `ScalarIntersection expects an array of strings, got an array with: ${n.type}`
      ),
      t.add(n.value));
  return t;
}
function Vm(e, t) {
  switch (e?.type) {
    case `array`:
      for (let n of e.value) Vm(n, t);
      return;
    case `object`:
      for (let n in e.value) Vm(e.value[n], t);
      return;
    case `richtext`:
      t.preloadRichTextValue(e);
      return;
    case `vectorsetitem`:
      t.preloadVectorSetItemValue(e);
      return;
  }
}
function Hm(e) {
  return e.collection ? `"${e.collection}"."${e.name}"` : `"${e.name}"`;
}
function Um(e) {
  return typeof e.value == `string` ? `'${e.value}'` : e.value;
}
function Wm(e) {
  return `${e.functionName}(${e.arguments.map((e) => Ym(e)).join(`, `)})`;
}
function Gm(e) {
  let t = `CASE`;
  e.value && (t += ` ${Ym(e.value)}`);
  for (let n of e.conditions) t += ` WHEN ${Ym(n.when)} THEN ${Ym(n.then)}`;
  return (e.else && (t += ` ELSE ${Ym(e.else)}`), (t += ` END`));
}
function Km(e) {
  let t = Ym(e.value);
  return `${e.operator.toUpperCase()} ${t}`;
}
function qm(e) {
  let t = Ym(e.left),
    n = Ym(e.right);
  return `${t} ${e.operator.toUpperCase()} ${n}`;
}
function Jm(e) {
  return `CAST(${Ym(e.value)} as ${e.dataType})`;
}
function Ym(e) {
  switch (e.type) {
    case `Identifier`:
      return Hm(e);
    case `LiteralValue`:
      return Um(e);
    case `FunctionCall`:
      return Wm(e);
    case `Case`:
      return Gm(e);
    case `UnaryOperation`:
      return Km(e);
    case `BinaryOperation`:
      return qm(e);
    case `TypeCast`:
      return Jm(e);
    case `Select`:
      return `${eh(e)}`;
    default:
      V(e);
  }
}
function Xm(e) {
  return Tp(e.data)
    ? `Collection`
    : e.alias
      ? `"${e.data.displayName}" AS "${e.alias}"`
      : `"${e.data.displayName}"`;
}
function Zm(e) {
  let t = `${Qm(e.left)} LEFT JOIN ${Qm(e.right)}`;
  return (e.constraint && (t += ` ON ${Ym(e.constraint)}`), t);
}
function Qm(e) {
  switch (e.type) {
    case `Collection`:
      return Xm(e);
    case `LeftJoin`:
      return Zm(e);
    default:
      V(e);
  }
}
function $m(e) {
  let t = ``;
  return (
    e.split(/\s+/u).forEach((e) => {
      e !== `` &&
        ([`SELECT`, `FROM`, `WHERE`, `ORDER`, `LIMIT`, `OFFSET`].includes(e)
          ? (t += `
${e}`)
          : [`AND`, `OR`].includes(e)
            ? (t += `
	${e}`)
            : (t += ` ${e}`));
    }),
    t.trim()
  );
}
function eh(e) {
  let t = ``;
  return (
    (t += `SELECT ${e.select
      .map((e) => {
        let t = Ym(e);
        return e.alias ? `${t} AS "${e.alias}"` : t;
      })
      .join(`, `)}`),
    (t += ` FROM ${Qm(e.from)}`),
    e.where && (t += ` WHERE ${Ym(e.where)}`),
    e.orderBy &&
      (t += ` ORDER BY ${e.orderBy.map((e) => `${Ym(e)} ${e.direction ?? `asc`}`).join(`, `)}`),
    e.limit && (t += ` LIMIT ${Ym(e.limit)}`),
    e.offset && (t += ` OFFSET ${Ym(e.offset)}`),
    $m(t)
  );
}
function th(e) {
  let t = [];
  for (let { id: n } of nh(e)) n !== "default" && t.push(n);
  return t;
}
function* nh(e) {
  let t = e;
  for (; t; ) (yield t, (t = t.fallback));
}
function rh(e) {
  let { activeLocale: t } = Tr();
  return B6.get(e, t).use();
}
function ih(e, t) {
  let n = Object.entries(e ?? {})
    .filter(([, e]) => !(Ge(e) || z(e)))
    .map(([e, n]) => ({
      type: `BinaryOperation`,
      operator: `==`,
      left: {
        type: `TypeCast`,
        value: { type: `Identifier`, name: e, collection: t },
        dataType: `STRING`,
      },
      right: { type: `LiteralValue`, value: String(n) },
    }));
  return n.length === 0
    ? { type: `LiteralValue`, value: !1 }
    : n.reduce((e, t) => ({ type: `BinaryOperation`, operator: `and`, left: e, right: t }));
}
function ah(e) {
  let t = A(e);
  return (
    c(() => {
      t.current = e;
    }, [e]),
    wi((...e) => (0, t.current)(...e), [])
  );
}
function oh(e, t) {
  (e.forEach((e) => clearTimeout(e)),
    e.clear(),
    t.forEach((e) => e?.(`Callback cancelled by variant change`)),
    t.clear());
}
function sh() {
  return /* @__PURE__ */ new Set();
}
function ch(e) {
  let t = yo(sh),
    n = yo(sh);
  return (
    hc(() => () => oh(n, t)),
    h(() => () => oh(n, t), [n, t]),
    h(() => {
      oh(n, t);
    }, [e]),
    A({
      activeVariantCallback:
        (e) =>
        async (...n) =>
          new Promise((r, i) => {
            (t.add(i), e(...n).then(r));
          }).catch(() => {}),
      delay: async (e, t) => {
        (await new Promise((e) => {
          n.add(globalThis.setTimeout(() => e(!0), t));
        }),
          e());
      },
    }).current
  );
}
function lh(e, t, n) {
  return f.useCallback(
    (r) => (!n || !e ? {} : t ? Object.assign({}, n[e]?.[r], n[t]?.[r]) : n[e]?.[r] || {}),
    [e, t, n]
  );
}
function uh(e) {
  for (let [t, n] of Object.entries(e)) if (H.matchMedia(n).matches) return t;
}
function dh(e) {
  let t = [];
  for (let { hash: n, mediaQuery: r } of e) r && H.matchMedia(r).matches && t.push(n);
  if (t.length > 0) return t;
  let n = e[0]?.hash;
  if (n) return [n];
}
function fh(e, t, n = !0) {
  let r = S(ay),
    i = Co(),
    a = tt(),
    o = ar() && (!i || a),
    s = A(o ? (uh(t) ?? e) : e),
    c = A(n && r ? e : s.current),
    l = Cs(),
    d = le(),
    f = C(
      (e) => {
        if (e !== s.current || e !== c.current) {
          function t() {
            ((s.current = c.current = e),
              u(() => {
                l();
              }));
          }
          i
            ? t()
            : d(() => {
                t();
              });
        }
      },
      [d, l, i]
    );
  return (
    k1(() => {
      i && f(a ? (uh(t) ?? e) : e);
    }, [e, a, i, t, f]),
    k1(() => {
      n && r === !0 && f(s.current);
    }, []),
    h(() => {
      if (!o || a) return;
      let e = [];
      for (let [n, r] of Object.entries(t)) {
        let t = H.matchMedia(r),
          i = (e) => {
            e.matches && f(n);
          };
        (ph(t, i), e.push([t, i]));
      }
      let n = uh(t);
      return (n && f(n), () => e.forEach(([e, t]) => mh(e, t)));
    }, [a, t, f, o]),
    [s.current, c.current]
  );
}
function ph(e, t) {
  e.addEventListener ? e.addEventListener(`change`, t) : e.addListener(t);
}
function mh(e, t) {
  e.removeEventListener ? e.removeEventListener(`change`, t) : e.removeListener(t);
}
function hh(e) {
  setTimeout(e, 1);
}
function gh(e) {
  let t = /* @__PURE__ */ new Set(),
    n = dh(e);
  if (n)
    for (let e of n)
      for (let n of document.querySelectorAll(`.hidden-` + e))
        (_h(n.previousSibling) && t.add(n.previousSibling), n.parentNode?.removeChild(n));
  (St ? H.requestIdleCallback : hh)(() => {
    document.querySelector(V6)?.remove();
  });
  for (let e of document.querySelectorAll(`.ssr-variant:empty`))
    (_h(e.previousSibling) && t.add(e.previousSibling), e.parentNode?.removeChild(e));
  for (let e of t)
    vh(e.nextSibling) && (e.parentNode?.removeChild(e.nextSibling), e.parentNode?.removeChild(e));
}
function _h(e) {
  return e?.nodeType === Node.COMMENT_NODE && e.textContent === `$`;
}
function vh(e) {
  return e?.nodeType === Node.COMMENT_NODE && e.textContent === `/$`;
}
function yh(e, t) {
  if (e[t]) return e[t];
  if (!(t in e)) return e.default;
}
function bh(e, t) {
  if (So()) return;
  let n = f.useRef(!0),
    r = f.useRef(t);
  (hc((t, i) => {
    let a = t && !i;
    if (!n.current && a) {
      let t = yh(r.current, e);
      t && t();
    }
    n.current = a;
  }, []),
    f.useEffect(() => {
      if (n.current) {
        let t = yh(r.current, e);
        t && t();
      }
    }, [e]));
}
function xh(e) {
  return z(e) && H6 in e && e.page !== void 0;
}
function Sh(e, t) {
  return `${e}-${t}`;
}
function Ch(e, t) {
  let n = e.indexOf(t) + 1;
  n >= e.length && (n = 0);
  let r = e[n];
  return (B(r !== void 0, `nextVariant should be defined`), r);
}
function wh(e, t) {
  if (e) {
    if (t) {
      let n = e[t];
      if (n) return n;
    }
    return e.default;
  }
}
function Th(e, t, n, r, i) {
  let { hover: a, pressed: o, loading: s, error: c } = e || {};
  if (c && i) return `error`;
  if (s && r) return `loading`;
  if (o && n) return `pressed`;
  if (a && t) return `hover`;
}
function Eh(e, t) {
  return t[e] || `framer-v-${e}`;
}
function Dh(e, t, n) {
  return e && n.has(e) ? e : t;
}
function Oh() {
  let e = A(),
    t = A(),
    n = C(() => {
      e.current &&
        (document.removeEventListener(`visibilitychange`, e.current),
        (e.current = void 0),
        (t.current = void 0));
    }, []);
  return (
    h(
      () => () => {
        n();
      },
      [n]
    ),
    C(
      (r) => {
        if (!document.hidden) {
          (r(), n());
          return;
        }
        if (((t.current = r), e.current)) return;
        let i = () => {
          document.hidden || (t.current?.(), n());
        };
        ((e.current = i), document.addEventListener(`visibilitychange`, i));
      },
      [n]
    )
  );
}
function kh() {
  let e = A(),
    t = A(!1),
    n = A(),
    r = S(Hv);
  return (
    h(
      () => () => {
        (e.current?.(), (n.current = void 0), (e.current = void 0));
      },
      []
    ),
    C(
      (i, a) => {
        if (!a?.current || t.current) {
          i();
          return;
        }
        if (((n.current = i), e.current)) return;
        let o = !1;
        e.current = sc(r, `undefined`, a.current, null, (e) => {
          ((t.current = e.isIntersecting),
            o ||
              ((o = !0),
              queueMicrotask(() => {
                ((o = !1), t.current && n.current?.());
              })));
        });
      },
      [r]
    )
  );
}
function Ah(e) {
  let t = Oh(),
    n = kh();
  return C(
    (r, i = !1) => {
      xt ? r() : t(i && e ? () => n(r, e) : r);
    },
    [t, n, e]
  );
}
async function jh() {
  return new Promise((e) => {
    let t = e;
    (setTimeout(() => {
      t && (performance.mark(`wait-for-click-fallback`), t());
    }, 150),
      (G6 = () => {
        (e(), (t = void 0));
      }));
  });
}
function Mh(e) {
  e.isTrusted && e.button === 0 && (performance.mark(`pointerdown-listener`), (W6 = jh()));
}
function Nh() {
  (performance.mark(`click-received-listener`), (W6 = void 0), G6?.(), (G6 = void 0));
}
function Ph(e = !1) {
  h(() => {
    e &&
      (document.addEventListener(`pointerup`, Mh, !0),
      document.__proto__.addEventListener.call(document, `click`, Nh, !0));
  }, [e]);
}
function Fh({
  variant: e,
  defaultVariant: t,
  transitions: n,
  enabledGestures: r,
  cycleOrder: i = [],
  variantProps: a = {},
  variantClassNames: o = {},
  ref: c,
}) {
  let l = Cs(),
    d = Hu(),
    f = yo(() => new Set(i));
  Ph(p2().yieldOnTap);
  let p = Ah(c),
    m = A({
      isHovered: !1,
      isHoveredHasUpdated: !1,
      isPressed: !1,
      isPressedHasUpdated: !1,
      isError: !1,
      hasPressedVariants: !0,
      baseVariant: Dh(e, t, f),
      lastVariant: e,
      gestureVariant: void 0,
      loadedBaseVariant: {},
      defaultVariant: t,
      enabledGestures: r,
      cycleOrder: i,
      transitions: n,
    }),
    h = C(
      (e) => {
        let {
            isHovered: t,
            isPressed: n,
            isError: r,
            enabledGestures: i,
            defaultVariant: a,
          } = m.current,
          o = Dh(e, a, f),
          s = Th(i?.[o], t, n, !1, r);
        return [o, s ? Sh(o, s) : void 0];
      },
      [f]
    ),
    g = C(
      async (e, t, n, r, i = !1, a = !1) => {
        let [o, s] = h(r);
        if (o === e && s === t) return;
        (a && (m.current.isError = !1),
          (m.current.baseVariant = o || n),
          (m.current.gestureVariant = s));
        let c = p2().yieldOnTap && m.current.isPressedHasUpdated;
        (c &&
          W6 &&
          (performance.mark(`wait-for-tap-start`),
          await W6,
          performance.measure(`wait-for-tap`, `wait-for-tap-start`)),
          c &&
            (performance.mark(`yield-on-tap-start`),
            await r1({ priority: `user-blocking`, continueAfter: `paint` }),
            performance.measure(`yield-on-tap`, `yield-on-tap-start`)));
        let {
          isHovered: d,
          isPressed: f,
          isHoveredHasUpdated: g,
          isPressedHasUpdated: _,
        } = m.current;
        d || g || f || _ ? u(l) : p(() => u(l), i);
      },
      [h, l, p]
    ),
    _ = C(
      ({ isHovered: e, isPressed: t, isError: n }) => {
        e && !d && p2().disableHoverOnMobile && !ku() && (e = !1);
        let r = t !== m.current.isPressed,
          i = e !== m.current.isHovered;
        (e !== void 0 && (m.current.isHovered = e),
          t !== void 0 && (m.current.isPressed = t),
          n !== void 0 && (m.current.isError = n));
        let { baseVariant: a, gestureVariant: o, defaultVariant: s } = m.current;
        ((m.current.isPressedHasUpdated = r),
          (m.current.isHoveredHasUpdated = i),
          g(a, o, s, a, !1));
      },
      [g, d]
    ),
    v = C(
      (e, t = !1) => {
        let { defaultVariant: n, cycleOrder: r, baseVariant: i, gestureVariant: a } = m.current,
          o = e === U6 ? Ch(r || [], i || n) : e;
        g(i, a, n, o, t, !0);
      },
      [g]
    ),
    y = C(() => {
      let { baseVariant: e } = m.current;
      ((m.current.loadedBaseVariant[e] = !0), p(() => u(l), !0));
    }, [l, p]);
  if (e !== m.current.lastVariant) {
    let [t, n] = h(e);
    ((m.current.lastVariant = t),
      (t !== m.current.baseVariant || n !== m.current.gestureVariant) &&
        ((m.current.baseVariant = t), (m.current.gestureVariant = n)));
  }
  let {
      baseVariant: b,
      gestureVariant: x,
      defaultVariant: S,
      enabledGestures: w,
      isHovered: T,
      isPressed: E,
      isError: D,
      loadedBaseVariant: O,
    } = m.current,
    ee = lh(m.current.baseVariant, m.current.gestureVariant, a);
  return s(() => {
    let e = [];
    b !== S && e.push(b);
    let t = w?.[b]?.loading,
      n = !D && !d && !!t && !O[b],
      r = n ? Sh(b, `loading`) : x;
    r && e.push(r);
    let i = w?.[b],
      a = { onMouseEnter: () => _({ isHovered: !0 }), onMouseLeave: () => _({ isHovered: !1 }) };
    return (
      i?.pressed &&
        Object.assign(a, {
          onTapStart: () => _({ isPressed: !0 }),
          onTapCancel: () => _({ isPressed: !1 }),
          onTap: () => _({ isPressed: !1 }),
        }),
      {
        variants: e,
        baseVariant: b,
        gestureVariant: r,
        isLoading: n,
        transition: wh(m.current.transitions, b),
        setVariant: v,
        setGestureState: _,
        clearLoadingGesture: y,
        addVariantProps: ee,
        gestureHandlers: a,
        classNames: gl(Eh(b, o), Th(i, T, E, n, D)),
      }
    );
  }, [b, x, T, E, O, ee, v, S, w, _, y, o]);
}
function Ih(e, { scopeId: t, nodeId: n, override: r, inComponentSlot: i }) {
  if (p2().disableCustomCode) return e;
  if (!du()) return Rh(e, r, t, n);
  let a = Lh(e, r, t, n),
    o = !1;
  function s(r, s) {
    let c = hu();
    if (Cu(t, c?.scopeId, c?.level, i ?? !1))
      return a.status === `success`
        ? /* @__PURE__ */ O(D1.Provider, {
            value: n,
            children: /* @__PURE__ */ O(fu, {
              getErrorMessage: bu.bind(null, t, n),
              fallback: /* @__PURE__ */ O(e, { ...r, ref: s }),
              children: /* @__PURE__ */ O(a.Component, { ...r, ref: s }),
            }),
          })
        : ((o ||= (uu(a.error), uu(bu(t, n)), lu(a.error), !0)),
          /* @__PURE__ */ O(e, { ...r, ref: s }));
    if (a.status === `success`)
      return /* @__PURE__ */ O(D1.Provider, {
        value: n,
        children: /* @__PURE__ */ O(a.Component, { ...r, ref: s }),
      });
    throw a.error;
  }
  return f.forwardRef(s);
}
function Lh(e, t, n, r) {
  try {
    return { status: `success`, Component: Rh(e, t, n, r) };
  } catch (e) {
    return { status: `error`, error: e };
  }
}
function Rh(e, t, n, r) {
  let i = K6.get(t);
  i || ((i = /* @__PURE__ */ new WeakMap()), K6.set(t, i));
  let a = i.get(e);
  a || ((a = /* @__PURE__ */ new Map()), i.set(e, a));
  let o = `${n}:${r}`;
  if (a.has(o)) return a.get(o);
  let s = t(e);
  return (a.set(o, s), s);
}
function zh(e) {
  let t = e.__FramerMetadata__.exports.default.annotations?.framerVariables;
  if (t)
    try {
      return JSON.parse(t);
    } catch {
      return;
    }
}
function Bh(e, t) {
  return (n) => {
    let r = {},
      i = zh(t);
    for (let e in n) I0(r)[i?.[e] ?? e] = n[e];
    return /* @__PURE__ */ O(e, { ...r });
  };
}
function Vh(e, t, n, r = J6) {
  let [i, a] = f.useState(e),
    [o, s] = f.useState(e);
  return (
    t && e !== o && (s(e), a(e)),
    [
      i,
      a,
      f.useCallback(
        (e) => {
          Gi(e) ||
            (t && a(r(e)),
            n &&
              f.startTransition(() => {
                n(e);
              }));
        },
        [r, n, t]
      ),
    ]
  );
}
function Hh(e, t) {
  return !e || t !== `date` ? e : e.includes(`T`) ? e.split(`T`)[0] : e;
}
function Uh() {
  return /* @__PURE__ */ O(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    width: `8`,
    height: `8`,
    viewBox: `0 0 8 8`,
    "aria-hidden": `true`,
    children: /* @__PURE__ */ O(`path`, {
      d: `m1.5 6.5 5-5M6.5 6.5l-5-5`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `1.5`,
      strokeLinecap: `round`,
    }),
  });
}
function Wh(e, t = !0) {
  let [n, r] = k(e);
  return (n !== t && n !== e && r(e), n);
}
function Gh(e, t) {
  h(() => {
    function n(n) {
      n.key === `Escape` && e && (n.preventDefault(), n.stopPropagation(), t());
    }
    return (j.addEventListener(`keyup`, n), () => j.removeEventListener(`keyup`, n));
  }, [e, t]);
}
function Kh(e, t, n, r) {
  let i = j.innerHeight - r,
    a = Math.min(j.innerWidth - n, t),
    o = i / e;
  return Math.min(a, o);
}
function qh(e, { width: t, height: n }) {
  if (!e.src || !e.srcSet) return;
  let r = new j.Image();
  return (
    (r.src = e.src),
    (r.srcset = e.srcSet),
    (r.sizes = e.sizes || ``),
    (r.width = t),
    (r.height = n),
    r.decode()
  );
}
function Jh() {
  return (
    document.getElementById(`template-overlay`) ??
    document.getElementById(`overlay`) ??
    document.body
  );
}
function Yh(e, t) {
  return He(e) ? e : (t ?? 0);
}
function Xh(e) {
  return Yh(e?.paddingTop, e?.padding) + Yh(e?.paddingBottom, e?.padding);
}
function Zh(e) {
  return Yh(e?.paddingLeft, e?.padding) + Yh(e?.paddingRight, e?.padding);
}
function Qh(e, t) {
  return !e || !t?.src ? t : { ...t, sizes: `min(100vw, ${e.maxWidth - Zh(e)}px)`, srcSet: void 0 };
}
function $h(e) {
  if (!e) return !1;
  for (let t in e) {
    if (!(t in db)) continue;
    let n = db[t],
      r = e[t];
    if (He(n) && He(r) && n !== r) return !0;
  }
  return !1;
}
function eg(e) {
  let t = se.get(e.current);
  if (!t) return !1;
  if ($h(t.projection?.latestValues)) return !0;
  let n = t.projection?.path;
  if (!n || n.length === 0) return !1;
  for (let e of n) if ($h(e.latestValues)) return !0;
  return !1;
}
function tg(e) {
  return T(function ({ lightbox: t, lightboxClassName: n, onClick: r, ...a }, o) {
    let c = S(ye),
      l = S(q6),
      d = !!l,
      f = l?.stop,
      p = A(null),
      m = o ?? p,
      g = A(),
      _ = s(() => Qh(t, a.background), [t, a.background]),
      [v, y] = k(!1),
      [b, T] = k(),
      E = C(() => {
        t &&
          (v
            ? u(() => {
                y(!0);
              })
            : L.read(() => {
                if (!m.current) return;
                let e = getComputedStyle(m.current),
                  n =
                    m.current.getAttribute(`data-border`) === `true`
                      ? getComputedStyle(m.current, `::after`)
                      : void 0,
                  r = m.current.offsetWidth ?? 1,
                  i = m.current.offsetHeight ?? 1,
                  a = eg(m) || d ? { duration: 0 } : t.transition;
                u(() => {
                  (T({
                    borderRadius: e.borderRadius,
                    aspectRatio: r / (i || 1),
                    borderTop: n?.borderTopWidth,
                    borderRight: n?.borderRightWidth,
                    borderBottom: n?.borderBottomWidth,
                    borderLeft: n?.borderLeftWidth,
                    borderStyle: n?.borderStyle,
                    borderColor: n?.borderColor,
                    transition: a,
                    imageRendering: e.imageRendering,
                    filter: e.filter,
                  }),
                    y(!0),
                    f?.());
                });
              }));
      }, [t, v, m, f, d]),
      D = b?.aspectRatio ?? 1,
      ne = ah(() => {
        if (!t || !_?.src) return;
        let e = g.current?.[_.src];
        if (e) return e;
        let n = Kh(D, t.maxWidth, Zh(t), Xh(t)),
          r = qh(_, { width: n, height: n * D });
        return ((g.current = { [_.src]: r }), r);
      }),
      j = C(
        async (e) => {
          (r?.(e), !v && t && _ && (await ne(), E()));
        },
        [r, E, v, _, t, ne]
      ),
      M = C((e) => {
        (e?.stopPropagation(),
          u(() => {
            y(!1);
          }));
      }, []);
    (Gh(v, M),
      h(() => {
        if (!t) return;
        let e;
        function n() {
          e = setTimeout(() => {
            ne();
          }, 50);
        }
        function r() {
          clearTimeout(e);
        }
        let i = m.current;
        return (
          i?.addEventListener(`mouseenter`, n),
          i?.addEventListener(`mouseleave`, r),
          i?.addEventListener(`pointerdown`, ne),
          () => {
            (r(),
              i?.removeEventListener(`mouseenter`, n),
              i?.removeEventListener(`mouseleave`, r),
              i?.removeEventListener(`pointerdown`, ne));
          }
        );
      }, [ne, m, t]));
    let re = te(),
      N = b?.transition ?? a.transition ?? c.transition,
      ie = b?.borderRadius,
      ae = b?.imageRendering,
      oe = b?.filter,
      se = b?.borderTop,
      ce = b?.borderRight,
      le = b?.borderBottom,
      ue = b?.borderLeft,
      de = b?.borderStyle,
      fe = b?.borderColor,
      pe = !!(se || ce || le || ue || de || fe),
      me = pe
        ? {
            "--border-top-width": se,
            "--border-right-width": ce,
            "--border-bottom-width": le,
            "--border-left-width": ue,
            "--border-style": de,
            "--border-color": fe,
          }
        : void 0,
      he = { [F2]: a.id, [I2]: `` },
      ge = Yh(t?.paddingTop, t?.padding),
      F = Yh(t?.paddingBottom, t?.padding),
      _e = Yh(t?.paddingLeft, t?.padding),
      ve = Yh(t?.paddingRight, t?.padding),
      be = b?.borderRadius ? { ...a.style, borderRadius: b.borderRadius } : a.style,
      xe = v ? (a.layoutDependency ? `${a.layoutDependency}-open` : `open`) : a.layoutDependency,
      I = d && v ? void 0 : (a.layoutId ?? (t ? re : void 0));
    return /* @__PURE__ */ ee(w, {
      children: [
        /* @__PURE__ */ O(e, {
          ...a,
          style: be,
          onClick: j,
          layoutId: I,
          ref: m,
          layoutDependency: xe,
          transition: N,
        }),
        /* @__PURE__ */ O(ke, {
          onExitComplete: () => {
            u(() => {
              (T(void 0), l?.start());
            });
          },
          children:
            v &&
            t &&
            _ &&
            /* @__PURE__ */ O(
              i,
              {
                children: x(
                  /* @__PURE__ */ ee(w, {
                    children: [
                      /* @__PURE__ */ O(P.div, {
                        ...he,
                        className: n,
                        onClick: M,
                        style: {
                          position: `fixed`,
                          inset: 0,
                          zIndex: t.zIndex,
                          backgroundColor: t.backdrop ?? `transparent`,
                        },
                        transition: N,
                        initial: fb,
                        animate: pb,
                        exit: fb,
                      }),
                      /* @__PURE__ */ O(P.div, {
                        ...he,
                        className: n,
                        style: {
                          alignItems: `center`,
                          display: `flex`,
                          inset: `${ge}px ${ve}px ${F}px ${_e}px`,
                          justifyContent: `center`,
                          pointerEvents: `none`,
                          position: `fixed`,
                          zIndex: t.zIndex,
                        },
                        children: /* @__PURE__ */ O(`div`, {
                          style: {
                            alignItems: `center`,
                            aspectRatio: D,
                            display: `flex`,
                            justifyContent: `center`,
                            maxHeight: `100%`,
                            position: `relative`,
                            width: `100%`,
                            maxWidth: t.maxWidth,
                          },
                          children: /* @__PURE__ */ O(P.div, {
                            layoutId: I,
                            transition: N,
                            onClick: E,
                            className: `framer-lightbox-container`,
                            "data-border": pe,
                            style: {
                              aspectRatio: D,
                              borderRadius: ie,
                              bottom: 0,
                              position: `absolute`,
                              top: 0,
                              userSelect: `none`,
                              imageRendering: ae,
                              filter: oe,
                              ...me,
                            },
                            children: /* @__PURE__ */ O(No, {
                              image: _,
                              alt: _.alt,
                              draggable: a.draggable,
                            }),
                          }),
                        }),
                      }),
                    ],
                  }),
                  Jh()
                ),
              },
              `backdrop`
            ),
        }),
      ],
    });
  });
}
function ng(e) {
  return f.isValidElement(e) ? e.props[`data-framer-order-id`] : void 0;
}
function rg(e, t) {
  let n = /* @__PURE__ */ new Map(),
    r = [],
    i = new Set(t);
  for (let t of e) {
    let e = ng(t);
    e && i.has(e) ? n.set(e, t) : r.push(t);
  }
  let a = [];
  for (let e of t) {
    let t = n.get(e);
    t && a.push(t);
  }
  return [...a, ...r];
}
function ig(e, t) {
  let n = f.Children.toArray(e);
  return t
    ? n.flatMap((e) =>
        f.isValidElement(e) && e.type === f.Fragment ? f.Children.toArray(e.props.children) : e
      )
    : n;
}
function ag(e, t) {
  let n = Array.from({ length: e }, () => []);
  return (
    t.forEach((t, r) => {
      let i = cg(e, r);
      n[i]?.push(t);
    }),
    n
  );
}
function og(e) {
  return { display: `flex`, flexDirection: `column`, rowGap: e, width: `100%` };
}
function sg(e) {
  return `masonry-stack-${e}`;
}
function cg(e, t) {
  return e <= 0 ? 0 : t % e;
}
function lg(e) {
  let t = {};
  for (let n in e) (Le(n) || R0(n)) && (t[n] = e[n]);
  return t;
}
function ug(e, t) {
  return vb && !t
    ? Document.parseHTMLUnsafe(e)
    : ((_b ??= new DOMParser()), _b.parseFromString(e, t ?? `text/html`));
}
function dg(e) {
  return e
    .replaceAll(`&`, `&amp;`)
    .replaceAll(`<`, `&lt;`)
    .replaceAll(`>`, `&gt;`)
    .replaceAll(`"`, `&quot;`)
    .replaceAll(`'`, `&#39;`);
}
function fg(e, t, n, r) {
  return e.replace(yb, (e, i, a, o, s, c, l) => {
    if (a.toLowerCase() !== `a`) return e;
    let u = s || c,
      d = Ju(u.replace(/&amp;/gu, `&`));
    if (!d?.target) return e;
    let f = t(d.target);
    if (!xh(f) || !xh(n)) return e;
    let p = f.path,
      m = n.path;
    if (!p || !m) return e;
    let h = ` data-framer-page-link-target="${d.target}"`,
      g = wn(f, d.element ?? void 0);
    g && (h += ` data-framer-page-link-element="${d.element}"`);
    let _ = Xu(u);
    if (!_ || R(_)) return e;
    pd(n, _, r) && (h += ` data-framer-page-link-current`);
    let v = p,
      y = Object.assign({}, r, d.collectionItem?.pathVariables);
    if (
      (Object.keys(y).length > 0 && (v = v.replace(Y2, (e, t) => `` + y[t])),
      d.collectionItem?.pathVariables)
    ) {
      let e = new URLSearchParams(d.collectionItem.pathVariables);
      h += ` data-framer-page-link-path-variables="${e}"`;
    }
    return ((v = Ai(m, v)), i + o + `"${dg(v + (g ? `#${g}` : ``))}"` + h + l);
  });
}
function pg(e, t) {
  return e.length === t.length && e.every((e, n) => e === t[n]);
}
function mg(e) {
  switch (e) {
    case `top`:
      return `flex-start`;
    case `center`:
      return `center`;
    case `bottom`:
      return `flex-end`;
  }
}
function hg(e, t, n) {
  let r = A([]);
  pg(r.current, e) ||
    ((r.current = e),
    U0.fontStore.loadFonts(e).then(({ newlyLoadedFontCount: e }) => {
      t && n.current && U.current() === U.canvas && e > 0 && ks(n.current);
    }));
}
function gg() {
  return { current: null };
}
async function _g(e, t) {
  let n = e.current;
  if (n) return n;
  let r,
    i = new Promise((e, n) => {
      ((r = e), t.signal.addEventListener(`abort`, () => n()));
    });
  return (
    Object.defineProperty(e, "current", {
      get() {
        return n;
      },
      set(e) {
        ((n = e), e === null ? t.abort() : r(e));
      },
      configurable: !0,
    }),
    i
  );
}
function vg(e) {
  return e in Cb;
}
function yg(e, t) {
  let n = {};
  for (let r in e) {
    if (!vg(r)) continue;
    let i = e[r],
      a = Cb[r];
    Ge(i) || Ge(a) || (t && r !== `opacity`) || (n[r] = [i, a]);
  }
  return n;
}
function bg(e, t = `character`, n, r, a) {
  if (r) {
    let t = gg();
    return (n.add(t), /* @__PURE__ */ O(`span`, { ref: t, style: a, children: e }));
  }
  switch (t) {
    case `character`:
    case `line`: {
      let t = e.split(` `),
        r = t.length - 1;
      return t.map((e, t) => {
        let o = t === r,
          s = e.length <= 12;
        return /* @__PURE__ */ ee(
          i,
          {
            children: [
              /* @__PURE__ */ O(`span`, {
                style: { ...Tb, whiteSpace: s ? `nowrap` : `unset` },
                children: e.match(wb)?.map((e, t) => {
                  let r = gg();
                  return (
                    n.add(r),
                    /* @__PURE__ */ O(`span`, { ref: r, style: a, children: e }, e + t)
                  );
                }),
              }),
              o ? null : ` `,
            ],
          },
          e + t + o
        );
      });
    }
    case `word`: {
      let t = e.split(` `),
        r = t.length - 1;
      return t.map((e, t) => {
        let o = t === r,
          s = gg();
        return (
          n.add(s),
          /* @__PURE__ */ ee(
            i,
            {
              children: [
                /* @__PURE__ */ O(`span`, { ref: s, style: a, children: e }),
                o ? null : ` `,
              ],
            },
            e + t + o
          )
        );
      });
    }
    default:
      return e;
  }
}
function xg(e) {
  let t = e.type;
  if (t === `appear`) return e.tokenization ?? `character`;
  V(t);
}
function Sg(e) {
  let t = [];
  return (
    He(e.x) && t.push(`translateX(${e.x}px)`),
    He(e.y) && t.push(`translateY(${e.y}px)`),
    He(e.scale) && t.push(`scale(${e.scale})`),
    He(e.rotate) && t.push(`rotate(${e.rotate}deg)`),
    He(e.rotateX) && t.push(`rotateX(${e.rotateX}deg)`),
    He(e.rotateY) && t.push(`rotateY(${e.rotateY}deg)`),
    He(e.skewX) && t.push(`skewX(${e.skewX}deg)`),
    He(e.skewY) && t.push(`skewY(${e.skewY}deg)`),
    t.join(` `)
  );
}
function Cg(e, t, n, r) {
  if (!n?.effect) return;
  let i = n.type;
  if (i === `appear`)
    return n.tokenization === `element`
      ? !e || !t
        ? void 0
        : {
            opacity: n.effect.opacity,
            filter: r ? void 0 : n.effect.filter,
            transform: r ? void 0 : Sg(n.effect),
          }
      : !e || !t
        ? { ...Tb, display: `inline-block` }
        : {
            ...Tb,
            display: `inline-block`,
            opacity: n.effect.opacity,
            filter: r ? void 0 : n.effect.filter,
            transform: r ? void 0 : Sg(n.effect),
          };
  V(i);
}
function wg(e, t, n) {
  let r = yo(() => /* @__PURE__ */ new Set()),
    i = So(),
    a = n || !i,
    o = re(),
    c = A({ hasMounted: !1, hasAnimatedOnce: !1, isAnimating: !1, effect: e });
  c.current.effect = e;
  let l = e?.trigger ?? `onMount`,
    u = e?.target,
    d = e?.threshold;
  h(() => {
    if (!a || n) return;
    c.current.hasMounted = !0;
    function e() {
      let { effect: e } = c.current;
      if (
        !a ||
        !e ||
        (e?.repeat !== !0 && c.current.hasAnimatedOnce) ||
        (e?.type === `appear` && c.current.isAnimating)
      )
        return;
      Object.assign(c.current, { hasAnimatedOnce: !0, isAnimating: !0 });
      let t = e.type;
      if (t === `appear`) {
        let { transition: t, startDelay: n, repeat: i, tokenization: a } = e,
          s = { current: void 0 };
        return (
          Eg(
            a,
            e.effect,
            r,
            t,
            n,
            i,
            o,
            () => {
              Object.assign(c.current, { isAnimating: !1 });
            },
            s
          ),
          () => s.current?.()
        );
      }
      V(t);
    }
    switch (l) {
      case `onMount`:
        e();
        return;
      case `onInView`: {
        let n = t?.current;
        return n ? ve(n, e, { amount: d ?? 0 }) : void 0;
      }
      case `onScrollTarget`: {
        let t = u?.ref?.current;
        return t
          ? ve(t, e, {
              amount: d ?? 0,
              root: document,
              margin: u?.offset ? `${u.offset}px 0px 0px 0px` : void 0,
            })
          : void 0;
      }
      default:
        V(l);
    }
  }, [a, r, n, t, u, d, l]);
  let f = !!e,
    p = e ? xg(e) : void 0;
  return s(
    () => ({
      getTokenizer: () => {
        if ((r.clear(), !f)) return;
        let { hasMounted: e, hasAnimatedOnce: t, effect: i } = c.current,
          s = Cg(a, n || Tg(e, t, i), c.current.effect, o);
        return {
          text: (e) => bg(e, p, r, o, s),
          props: (e) => {
            if (i?.tokenization !== `element`) return;
            let t = gg();
            return (r.add(t), { ref: t, style: { ...e, ...s } });
          },
        };
      },
      play: () => {
        let { effect: e } = c.current;
        if (!e) return;
        let t = e.type;
        switch (t) {
          case `appear`: {
            let { transition: t, startDelay: n } = e;
            Eg(p, e.effect, r, t, n, !1, o);
            break;
          }
          default:
            V(t);
        }
      },
    }),
    [a, f, r, n, p]
  );
}
function Tg(e, t, n) {
  return !(
    (e && n?.trigger === `onMount`) ||
    (t && !n?.repeat && (n?.trigger === `onInView` || n?.trigger === `onScrollTarget`))
  );
}
async function Eg(e = `character`, t, n, r, i = 0, a = !1, o, s, c) {
  let l = yg(t, o),
    u = new AbortController();
  switch ((c && (c.current = () => u.abort()), e)) {
    case `character`:
    case `element`:
    case `word`: {
      let e = await Dg(n, u);
      if (
        e === null ||
        (je(e, l, { ...r, restDelta: 0.001, delay: pe(r?.delay ?? 0, { startDelay: i }) }).then(
          () => s?.()
        ),
        !a || !c)
      )
        return;
      c.current = () => {
        let n = o ? { opacity: t.opacity } : t;
        je(e, n, { ...r, restDelta: 0.001, delay: pe(r?.delay ?? 0, { startDelay: i }) });
      };
      return;
    }
    case `line`: {
      try {
        for (let e of n) await _g(e, u);
      } catch {
        return;
      }
      let e;
      if (
        (L.read(() => {
          ((e = Og(n)),
            e.length !== 0 &&
              L.update(() => {
                let t = e.map((e, t) =>
                  je(e, l, { ...r, restDelta: 0.001, delay: i + t * (r?.delay ?? 0) })
                );
                Promise.all(t).then(() => s?.());
              }));
        }),
        !a || !c)
      )
        return;
      c.current = () => {
        if (e.length === 0) return;
        let n = o ? { opacity: t.opacity } : t;
        e.forEach((e, t) => {
          je(e, n, { ...r, restDelta: 0.001, delay: i + t * (r?.delay ?? 0) });
        });
      };
      return;
    }
    default:
      V(e);
  }
}
async function Dg(e, t) {
  if (e.size === 0) return null;
  let n = [];
  for (let r of e)
    try {
      let e = await _g(r, t);
      e && n.push(e);
    } catch {
      return null;
    }
  return n;
}
function Og(e) {
  let t = [],
    n = [],
    r = null;
  for (let i of e) {
    if (!i.current) continue;
    let e = i.current.offsetTop,
      a = i.current.offsetHeight;
    (!a || r === null || e === r ? n.push(i.current) : (t.push(n), (n = [i.current])),
      a && (r = e));
  }
  return (t.push(n), t);
}
function kg(e) {
  return e.type === i;
}
function Ag(e) {
  return e.type === `br`;
}
function jg(e, t, n, i, o = {}, s, c = kg(e) ? -1 : 0) {
  let l = r.toArray(e.props.children);
  Ge(n) || (l = l.slice(0, 1));
  let u = !0;
  l = l.map((e) => {
    if (((b(e) && Ag(e)) || (u = !1), b(e))) return jg(e, t, n, i, o, s, c + 1);
    let r = Ge(n) ? e : n;
    return R(r) && s ? s.text(r) : r;
  });
  let { "data-preset-tag": d, ...f } = e.props;
  if (R(e.type) || Re(e.type)) {
    let n = Te(e.type) || e.type,
      a = d || n,
      p = R(a) ? t?.[a] : void 0;
    ((f.className = gl(`framer-text`, f.className, p)),
      s && c === 0 && !u && Object.assign(f, s.props(f.style)));
    let m = n === `h1` || n === `h2` || n === `h3` || n === `h4` || n === `h5` || n === `h6`,
      h = t?.anchor;
    if (m && h) {
      let e = Mg(l, o);
      f.id = e;
      let t = gl(`framer-text`, h),
        n = /* @__PURE__ */ O(`a`, { href: `#${e}`, className: t, children: l });
      ((f.style = { ...f.style, scrollMarginTop: i }), (l = [n]));
    }
    a === `ol` &&
      (f.style = {
        ...f.style,
        [Yt]: Pg(f.start ?? 1, r.count(f.children), f.style?.[`--list-style-type`] ?? ``),
      });
  }
  return a(e, f, ...l);
}
function Mg(e, t) {
  let n = bi(e.map(Ng).join(``)),
    r = t[n] ?? 0;
  return (r > 0 && (n += `-${r}`), (t[n] = r + 1), n);
}
function Ng(e) {
  return R(e) || He(e)
    ? e.toString()
    : b(e)
      ? Ng(e.props.children)
      : Array.isArray(e)
        ? e.map(Ng).join(``)
        : ``;
}
function Pg(e, t, n) {
  return mt(Number(e) || 1, t, n);
}
function Fg(e, t) {
  return (h(() => Lb.subscribeToTemplate(e), [e]), Lb.template(e, t));
}
function Ig(e) {
  try {
    let t = ug(e).getElementsByTagName(`svg`)[0];
    if (!t) throw Error(`no svg element found`);
    return t;
  } catch {
    return;
  }
}
function Lg(e, t) {
  zg(e, Rg(t));
}
function Rg(e) {
  return e.replace(/[^\w\-:.]|^[^a-z]+/gi, ``);
}
function zg(e, t) {
  (Bg(e, t),
    Array.from(e.children).forEach((e) => {
      zg(e, t);
    }));
}
function Bg(e, t) {
  e.getAttributeNames().forEach((n) => {
    let r = e.getAttribute(n);
    if (!r) return;
    if ((n === `id` && e.setAttribute(n, `${t}_${r}`), n === `href` || n === `xlink:href`)) {
      let [i, a] = r.split(`#`);
      if (i) return;
      e.setAttribute(n, `#${t}_${a}`);
      return;
    }
    let i = `url(#`;
    if (r.includes(i)) {
      let a = r.replace(i, `${i}${t}_`);
      e.setAttribute(n, a);
    }
  });
}
function Vg(e) {
  if (!e) return;
  let t = /(-?[\d.]+)([a-z%]*)/u.exec(e);
  if (t?.[1] !== void 0 && t?.[2] !== void 0 && !t[2]?.startsWith(`%`))
    return Math.round(parseFloat(t[1]) * (Rb[t[2]] || 1));
}
function Hg(e) {
  let t = Vg(e.getAttribute(`width`)),
    n = Vg(e.getAttribute(`height`));
  if (typeof t == `number` && typeof n == `number` && !(t <= 0 || n <= 0))
    return { width: t, height: n };
}
function Ug(e) {
  return e > zb ? `lazy` : void 0;
}
function Wg(e, t, n) {
  let r = qg(t);
  (!n?.supportsExplicitInterCodegen &&
    !r.some((e) => e.explicitInter === !1) &&
    r.push({ explicitInter: !1, fonts: [] }),
    Object.assign(e, { fonts: r }));
}
function Gg(e) {
  return e ? (e.fonts ?? ia()) : ia();
}
function Kg(e) {
  return e.length === 0 ? [{ explicitInter: !1, fonts: [] }] : qg(e);
}
function qg(e) {
  let t = { explicitInter: !1, fonts: [] },
    n = [];
  for (let r of e)
    Jg(r)
      ? n.push({ explicitInter: r.explicitInter, fonts: r.fonts.map(Yg) })
      : t.fonts.push(Yg(r));
  return (t.fonts.length > 0 && n.push(t), n);
}
function Jg(e) {
  return Vb in e;
}
function Yg(e) {
  let t = Xg(e) || Zg(e) ? e : Qg(e);
  return Zg(t) ? t : $g(t);
}
function Xg(e) {
  return `source` in e;
}
function Zg(e) {
  return `cssFamilyName` in e;
}
function Qg(e) {
  let t;
  return (
    (t = e.url.startsWith(`https://fonts.gstatic.com/s/`)
      ? `google`
      : e.url.startsWith(`https://framerusercontent.com/third-party-assets/fontshare/`)
        ? `fontshare`
        : `custom`),
    { ...e, source: t }
  );
}
function $g(e) {
  let { family: t, ...n } = e,
    r = e.variationAxes && e.source !== `custom` ? `${t} ${Bb}` : t;
  return { ...n, uiFamilyName: t, cssFamilyName: r };
}
function e_(e, t) {
  let n = `${e}-start`;
  (performance.mark(n), t());
  let r = `${e}-end`;
  (performance.mark(r), performance.measure(e, n, r));
}
function t_(e, t) {
  let n = r1({ batch: !0, priority: t.priority, signal: t.signal });
  return n ? n.then(e) : e();
}
async function n_(e, t) {
  let n = [],
    r = !0;
  for (let i of e) {
    if (!r) {
      let e = r1({ batch: !0, priority: t.priority, signal: t.signal });
      e && (await e);
    }
    r = !1;
    try {
      let e = i();
      n.push(
        Promise.resolve(e).then(
          (e) => ({ status: `fulfilled`, value: e }),
          (e) => ({ status: `rejected`, reason: e })
        )
      );
    } catch (e) {
      n.push(Promise.resolve({ status: `rejected`, reason: e }));
    }
  }
  return Promise.all(n);
}
function r_(e) {
  return e.loader;
}
function i_(e, t, n) {
  let r = r_(e);
  return r ? r.load(t, n) : Promise.resolve(void 0);
}
var a_,
  o_,
  s_,
  c_,
  l_,
  u_,
  d_,
  f_,
  p_,
  m_,
  h_,
  g_,
  __,
  v_,
  y_,
  b_,
  x_,
  S_,
  C_,
  w_,
  T_,
  E_,
  D_,
  O_,
  k_,
  A_,
  j_,
  M_,
  N_,
  P_,
  F_,
  I_,
  L_,
  R_,
  z_,
  B_,
  V_,
  H_,
  U_,
  W_,
  G_,
  K_,
  q_,
  J_,
  Y_,
  X_,
  Z_,
  Q_,
  $_,
  e1,
  t1,
  n1,
  r1,
  i1,
  a1,
  o1,
  s1,
  c1,
  l1,
  u1,
  d1,
  f1,
  p1,
  m1,
  h1,
  g1,
  _1,
  v1,
  y1,
  b1,
  x1,
  S1,
  C1,
  w1,
  T1,
  E1,
  D1,
  O1,
  k1,
  A1,
  j1,
  M1,
  N1,
  P1,
  F1,
  I1,
  L1,
  R1,
  z1,
  B1,
  V1,
  H1,
  U1,
  W1,
  G1,
  K1,
  q1,
  J1,
  Y1,
  X1,
  Z1,
  Q1,
  $1,
  e0,
  t0,
  n0,
  r0,
  i0,
  a0,
  o0,
  s0,
  c0,
  l0,
  u0,
  d0,
  f0,
  p0,
  m0,
  h0,
  g0,
  _0,
  v0,
  Y,
  y0,
  b0,
  x0,
  S0,
  C0,
  w0,
  T0,
  E0,
  D0,
  O0,
  k0,
  A0,
  j0,
  M0,
  N0,
  P0,
  F0,
  I0,
  L0,
  R0,
  z0,
  B0,
  V0,
  H0,
  U0,
  W0,
  G0,
  K0,
  q0,
  J0,
  Y0,
  X,
  X0,
  Z0,
  Q0,
  $0,
  ev,
  tv,
  nv,
  rv,
  iv,
  av,
  ov,
  sv,
  cv,
  lv,
  uv,
  dv,
  fv,
  pv,
  mv,
  hv,
  gv,
  _v,
  vv,
  yv,
  bv,
  xv,
  Sv,
  Cv,
  wv,
  Tv,
  Ev,
  Dv,
  Ov,
  kv,
  Av,
  jv,
  Mv,
  Nv,
  Pv,
  Fv,
  Iv,
  Lv,
  Rv,
  zv,
  Bv,
  Vv,
  Hv,
  Uv,
  Wv,
  Gv,
  Kv,
  qv,
  Jv,
  Yv,
  Xv,
  Zv,
  Qv,
  $v,
  ey,
  ty,
  ny,
  ry,
  iy,
  ay,
  oy,
  sy,
  cy,
  ly,
  uy,
  dy,
  fy,
  py,
  my,
  hy,
  gy,
  _y,
  vy,
  yy,
  by,
  xy,
  Sy,
  Cy,
  wy,
  Ty,
  Ey,
  Dy,
  Oy,
  ky,
  Ay,
  jy,
  My,
  Ny,
  Py,
  Fy,
  Iy,
  Ly,
  Ry,
  zy,
  By,
  Vy,
  Hy,
  Uy,
  Wy,
  Gy,
  Ky,
  qy,
  Jy,
  Yy,
  Xy,
  Zy,
  Qy,
  $y,
  e2,
  t2,
  n2,
  r2,
  i2,
  a2,
  o2,
  s2,
  c2,
  l2,
  u2,
  d2,
  f2,
  p2,
  m2,
  h2,
  g2,
  _2,
  v2,
  y2,
  b2,
  x2,
  S2,
  C2,
  w2,
  T2,
  E2,
  D2,
  O2,
  k2,
  A2,
  j2,
  M2,
  N2,
  P2,
  F2,
  I2,
  L2,
  R2,
  z2,
  B2,
  V2,
  H2,
  U2,
  W2,
  G2,
  K2,
  q2,
  J2,
  Y2,
  X2,
  Z2,
  Q2,
  $2,
  e4,
  t4,
  n4,
  r4,
  i4,
  a4,
  o4,
  s4,
  c4,
  l4,
  u4,
  d4,
  f4,
  p4,
  m4,
  h4,
  g4,
  _4,
  v4,
  y4,
  b4,
  x4,
  S4,
  C4,
  w4,
  T4,
  E4,
  D4,
  O4,
  k4,
  A4,
  j4,
  M4,
  N4,
  P4,
  F4,
  I4,
  L4,
  R4,
  z4,
  B4,
  V4,
  H4,
  U4,
  W4,
  G4,
  K4,
  q4,
  J4,
  Y4,
  X4,
  Z4,
  Q4,
  $4,
  e3,
  t3,
  n3,
  r3,
  i3,
  a3,
  o3,
  s3,
  c3,
  l3,
  u3,
  d3,
  f3,
  p3,
  m3,
  h3,
  g3,
  _3,
  v3,
  y3,
  b3,
  x3,
  Z,
  S3,
  C3,
  w3,
  T3,
  E3,
  D3,
  O3,
  k3,
  Q,
  A3,
  j3,
  M3,
  N3,
  P3,
  F3,
  I3,
  L3,
  R3,
  z3,
  B3,
  V3,
  H3,
  U3,
  W3,
  G3,
  K3,
  q3,
  J3,
  Y3,
  X3,
  Z3,
  Q3,
  $3,
  e6,
  t6,
  n6,
  r6,
  i6,
  a6,
  o6,
  s6,
  c6,
  l6,
  u6,
  d6,
  f6,
  p6,
  m6,
  h6,
  g6,
  _6,
  v6,
  y6,
  b6,
  x6,
  S6,
  C6,
  w6,
  T6,
  E6,
  D6,
  O6,
  k6,
  A6,
  j6,
  M6,
  N6,
  P6,
  F6,
  I6,
  L6,
  R6,
  z6,
  B6,
  V6,
  H6,
  U6,
  W6,
  G6,
  K6,
  q6,
  J6,
  Y6,
  X6,
  $,
  Z6,
  Q6,
  $6,
  eb,
  tb,
  nb,
  rb,
  ib,
  ab,
  ob,
  sb,
  cb,
  lb,
  ub,
  db,
  fb,
  pb,
  mb,
  hb,
  gb,
  _b,
  vb,
  yb,
  bb,
  xb,
  Sb,
  Cb,
  wb,
  Tb,
  Eb,
  Db,
  Ob,
  kb,
  Ab,
  jb,
  Mb,
  Nb,
  Pb,
  Fb,
  Ib,
  Lb,
  Rb,
  zb,
  Bb,
  Vb;
function Hb() {
  return (Hb = e(() => {
    (o(),
      p(),
      Zt(),
      g(),
      Fe(),
      E(),
      (a_ = /* @__PURE__ */ new Map()),
      (o_ = /* @__PURE__ */ new Map()),
      (s_ = /* @__PURE__ */ new Set()),
      (c_ = `:`),
      (l_ = bt ? void 0 : /* @__PURE__ */ new Set()),
      (u_ = `preload`),
      (d_ = Object.keys),
      (f_ = `equals`),
      (p_ = /* @__PURE__ */ f.createContext({})),
      (m_ = /* @__PURE__ */ f.createContext(void 0)),
      (h_ = /* @__PURE__ */ f.createContext({})),
      (g_ = []),
      (__ = `default`),
      (v_ = { Pending: `pending`, Fulfilled: `fulfilled`, Rejected: `rejected` }),
      (y_ = class e {
        resolver;
        cacheHash;
        static is(t) {
          return t instanceof e;
        }
        promiseState = v_.Pending;
        preloadPromise;
        value;
        reason;
        get status() {
          return (this.preload(), this.state);
        }
        get state() {
          return this.promiseState;
        }
        constructor(e, t) {
          ((this.resolver = e), (this.cacheHash = t), t !== void 0 && $t(t, e));
        }
        then(e, t) {
          return this.promiseState === v_.Fulfilled
            ? Promise.resolve(this.value).then(e, t)
            : this.promiseState === v_.Rejected
              ? Promise.reject(this.reason).then(e, t)
              : this.readAsync().then(e, t);
        }
        preload() {
          if (this.promiseState !== v_.Pending) return;
          if (this.preloadPromise) return this.preloadPromise;
          this.cacheHash !== void 0 && l_ !== void 0 && l_.add(this.cacheHash);
          let e = (e) => {
              ((this.promiseState = v_.Fulfilled), (this.value = e));
            },
            t = (e) => {
              ((this.promiseState = v_.Rejected), (this.reason = e));
            },
            n;
          try {
            n = this.cacheHash && a_.has(this.cacheHash) ? a_.get(this.cacheHash) : this.resolver();
          } catch (e) {
            t(e);
            return;
          }
          if (!Ze(n)) {
            e(n);
            return;
          }
          let r = n.then(e, t);
          return ((this.preloadPromise = r), r);
        }
        read = () => {
          if (this.promiseState === v_.Fulfilled) return this.value;
          throw this.promiseState === v_.Rejected
            ? this.reason
            : Error(`Need to call preload() before read()`);
        };
        async readAsync() {
          return this.readMaybeAsync();
        }
        readMaybeAsync() {
          let e = this.preload();
          return e ? e.then(this.read) : this.read();
        }
        use() {
          let e = this.preload();
          if (e) throw e;
          return this.read();
        }
      }),
      (b_ = 2 ** 32 - 1),
      (x_ = b_ - 1),
      (S_ = typeof Uint8Array.fromBase64 == `function`),
      (C_ = typeof process == `object` && process.versions?.node !== void 0),
      (w_ = S_ ? On : C_ ? kn : An),
      (T_ = Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, `byteLength`).get),
      (E_ =
        typeof SharedArrayBuffer > `u`
          ? void 0
          : Object.getOwnPropertyDescriptor(SharedArrayBuffer.prototype, `byteLength`).get),
      (D_ = /* @__PURE__ */ Object.freeze({
        fromPrimitive: (e) => e,
        fromISOString: (e) => new Date(e),
        fromStringValue: (e, t) =>
          e === `URL`
            ? new URL(t)
            : e === `URLSearchParams`
              ? new URLSearchParams(t)
              : Temporal[e.slice(9)].from(t),
        fromArrayBuffer: (e) => e,
        fromRegExpInfo: (e, t) => new RegExp(e, t),
        fromViewInfo: (e, t, n, r) => {
          try {
            T_.call(t);
          } catch (e) {
            if (!E_) throw e;
            E_.call(t);
          }
          let i = globalThis[e];
          return n === void 0 ? new i(t) : new i(t, n, r);
        },
        box: (e) => Object(e),
        createArray: (e) => Array(e),
        createSparseArray: (e) => {
          let t = [];
          return ((t[x_] = void 0), delete t[x_], (t.length = e), t);
        },
        createObject: () => ({}),
        createNullPrototypeObject: () => Object.create(null),
        createSet: () => /* @__PURE__ */ new Set(),
        createMap: () => /* @__PURE__ */ new Map(),
        set: (e, t, n) => {
          e[t] = n;
        },
        addValue: (e, t) => {
          e.add(t);
        },
        addEntry: (e, t, n) => {
          e.set(t, n);
        },
      })),
      (O_ = /^[a-z0-9]+(?:-[a-z0-9]+)*$/u),
      (k_ = { QueryCache: 0, CollectionUtilsCache: 1, ServerDatabaseClient: 2 }),
      (j_ = class {
        payload = Rn();
        isEmpty = !0;
        set(e, t, n) {
          (this.payload[e].set(t, n), (this.isEmpty = !1));
        }
        has(e, t) {
          return this.payload[e].has(t);
        }
        get(e, t) {
          return this.payload[e].get(t);
        }
        getPayload() {
          return this.isEmpty ? void 0 : this.payload;
        }
        clear() {
          for (let e of Object.values(this.payload)) e.clear();
          this.isEmpty = !0;
        }
      }),
      (M_ = bt ? void 0 : new j_()),
      (N_ = k_.CollectionUtilsCache),
      (P_ = /* @__PURE__ */ new WeakMap()),
      (F_ = /* @__PURE__ */ _(void 0)),
      (I_ = class {
        collectionId;
        module;
        cacheMap = /* @__PURE__ */ new Map();
        constructor(e, t) {
          ((this.collectionId = t),
            (this.module = new y_(async () => {
              try {
                let t = await e();
                return (B(t, `Couldn't find CollectionUtils`), t);
              } catch (e) {
                console.error($e(`Failed to import collection module.`, e));
                return;
              }
            })));
        }
        callUtilsMethod(e, t, n) {
          let r = Un(n),
            i = Wn(e, this.collectionId, r, t);
          if (this.cacheMap.has(i)) {
            let e = this.cacheMap.get(i)?.readMaybeAsync();
            if (M_ !== void 0) {
              if (Ze(e)) return e.then((e) => (M_.set(N_, i, e), e));
              M_.set(N_, i, e);
            }
            return e;
          }
          if (Vn(N_, i)) {
            let e = Hn(N_, i);
            return (this.cacheMap.set(i, new y_(() => e)), e);
          }
          let a = this.module.readMaybeAsync(),
            o = Ze(a),
            s;
          try {
            s = o ? a.then((r) => r?.[e]?.(t, n)) : a?.[e]?.(t, n);
          } catch (e) {
            (console.error($e(`Failed to call CollectionUtils method.`, e)), (s = void 0));
          }
          if (s === void 0) {
            (M_ !== void 0 && M_.set(N_, i, s), this.cacheMap.set(i, s));
            return;
          }
          let c = new y_(async () => {
            try {
              let e = Ze(s) ? await s : s;
              return (M_ !== void 0 && M_.set(N_, i, e), e);
            } catch (e) {
              console.error($e(`Failed to call CollectionUtils method.`, e));
              return;
            }
          });
          return (this.cacheMap.set(i, c), c.readMaybeAsync());
        }
        getSlugByRecordId(e, t) {
          return this.callUtilsMethod(`getSlugByRecordId`, e, t);
        }
        getRecordIdBySlug(e, t) {
          return this.callUtilsMethod(`getRecordIdBySlug`, e, t);
        }
        getContentLocaleIdByRecordId(e, t) {
          return this.callUtilsMethod(`getContentLocaleIdByRecordId`, e, t);
        }
      }),
      (L_ = /* @__PURE__ */ (() => {
        let e = _(void 0);
        return ((e.displayName = `ServerDatabaseClientContext`), e);
      })()),
      (R_ = `__framer_force_showing_editorbar_since`),
      (z_ = /Mac/u),
      (B_ = /iPhone|iPod|iPad/iu),
      (V_ = /MacIntel/iu),
      (H_ = /Edg\//u),
      (U_ = /Chrome/u),
      (W_ = /Google Inc/u),
      (G_ = /Safari/u),
      (K_ = /Apple Computer/u),
      (q_ = /Firefox\/\d+\.\d+$/u),
      (J_ = /Version\/([\d.]+)/u),
      (Y_ = /FramerX/u),
      (X_ = 1e3 / 60),
      (Z_ = 40),
      (Q_ = 500),
      ($_ = { background: 0, "user-visible": 1, "user-blocking": 2 }),
      (e1 = /* @__PURE__ */ Promise.resolve()),
      (t1 = 100),
      (n1 = (e) => {
        L.read(e, !1, !0);
      }),
      (r1 = /* @__PURE__ */ gr(n1)),
      (i1 = `framer_variant`),
      (a1 = /* @__PURE__ */ RegExp(`:([a-z]\\w*)`, `gi`)),
      (o1 = async () => {}),
      (s1 = { contentLocale: null, activeLocale: null, locales: [], setLocale: o1 }),
      (c1 = /* @__PURE__ */ (() => {
        let e = f.createContext(s1);
        return ((e.displayName = `LocaleInfoContext`), e);
      })()),
      (l1 = /* @__PURE__ */ (() => {
        let e = f.createContext(`ltr`);
        return ((e.displayName = `LayoutDirectionContext`), e);
      })()),
      (u1 = !xt),
      (d1 = !1),
      (f1 = /* @__PURE__ */ f.createContext({ global: void 0, routes: {} })),
      (p1 = 10),
      (m1 = 1e4),
      (h1 = (e) => `--view-transition-${e}`),
      (g1 = {
        circle: {
          makeKeyframe: (e, t) => `${h1(`circle-progress`)}: ${t === `start` ? 0 : 1};`,
          makeStyles: (e) => {
            let t = `calc(100% * var(${h1(`circle-progress`)}))`,
              n = `radial-gradient(circle ${zr(e)}px at ${e.x} ${e.y}, black ${t}, transparent ${t})`;
            return `mask-image: ${n}; -webkit-mask-image: ${n};`;
          },
          makePropertyRules: () => `
        @property ${h1(`circle-progress`)} {
            syntax: '<number>';
            initial-value: 0;
            inherits: false;
        }
    `,
        },
        conic: {
          makeKeyframe: (e, t, n) => {
            let r = 0;
            return (
              ((n === `exit` && e.angularDirection === `clockwise` && t === `start`) ||
                (n === `exit` && e.angularDirection === `counter-clockwise` && t === `end`) ||
                (n === `enter` && e.angularDirection === `counter-clockwise` && t === `start`) ||
                (n === `enter` && e.angularDirection === `clockwise` && t === `end`)) &&
                (r = (e.sweepAngle / 360) * 100),
              `${h1(`conic-offset`)}: ${r}%;`
            );
          },
          makeStyles: (e, t) => {
            let n = `var(${h1(`conic-offset`)})`,
              r =
                (t === `exit` && e.angularDirection === `clockwise`) ||
                (t === `enter` && e.angularDirection === `counter-clockwise`),
              i = r ? `transparent` : `black`,
              a = r ? `black` : `transparent`,
              o = `conic-gradient(from `;
            return (
              (o += `${e.angle}deg at ${e.x} ${e.y}, `),
              (o += `${i} 0%, ${i} ${n}, `),
              (o += `${a} ${n}, ${a} 100%)`),
              `mask-image: ${o}; -webkit-mask-image: ${o};`
            );
          },
          makePropertyRules: () => `
        @property ${h1(`conic-offset`)} {
            syntax: '<percentage>';
            initial-value: 0%;
            inherits: false;
        }
    `,
        },
        inset: {
          makeKeyframe: (e, t) =>
            t === `start`
              ? `clip-path: inset(${e.y} ${Rr(e.x)} ${Rr(e.y)} ${e.x} round ${e.round}px);`
              : `clip-path: inset(0 round 0);`,
        },
        blinds: {
          makeKeyframe: (e, t, n) => {
            let [, r] = Ir(e.width),
              i = `0${r}`;
            return (
              ((t === `start` && n === `exit`) || (t === `end` && n === `enter`)) && (i = e.width),
              `${h1(`blinds-width`)}: ${i};`
            );
          },
          makeStyles: (e, t) => {
            let n = `var(${h1(`blinds-width`)})`,
              r = t === `exit` ? `transparent` : `black`,
              i = t === `exit` ? `black` : `transparent`,
              a = `repeating-linear-gradient(`;
            return (
              (a += e.angle + 90 + `deg, `),
              (a += `${r} 0px, ${r} ${n}, `),
              (a += `${i} ${n}, ${i} ${e.width})`),
              `mask-image: ${a}; -webkit-mask-image: ${a};`
            );
          },
          makePropertyRules: () => `
            @property ${h1(`blinds-width`)} {
                syntax: '<length-percentage>';
                initial-value: 0px;
                inherits: false;
            }
        `,
        },
        wipe: {
          makeKeyframe: (e, t, n) => {
            let r = +((t === `start` && n === `exit`) || (t === `end` && n === `enter`));
            return `${h1(`wipe-offset`)}: ${r};`;
          },
          makeStyles: (e, t) => {
            let n = `var(${h1(`wipe-offset`)})`,
              r = t === `exit` ? `transparent` : `black`,
              i = t === `exit` ? `black` : `transparent`,
              a = `linear-gradient(`;
            return (
              (a += e.angle + 90 + `deg, `),
              (a += `${r} calc(calc(0% - ${e.width}) + calc(calc(100% + ${e.width}) * ${n})), `),
              (a += `${i} calc(calc(100% + ${e.width}) * ${n}))`),
              `mask-image: ${a}; -webkit-mask-image: ${a};`
            );
          },
          makePropertyRules: () => `
            @property ${h1(`wipe-offset`)} {
                syntax: '<number>';
                initial-value: 0;
                inherits: false;
            }
        `,
        },
      }),
      (_1 = {
        opacity: 1,
        x: `0px`,
        y: `0px`,
        scale: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        mask: void 0,
      }),
      (v1 = `view-transition-styles`),
      (y1 = {
        x: `0px`,
        y: `0px`,
        scale: 1,
        opacity: 1,
        rotate3d: !1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        mask: void 0,
        transition: {
          type: `tween`,
          delay: 0,
          duration: 0.2,
          ease: [0.27, 0, 0.51, 1],
          stiffness: 400,
          damping: 30,
          mass: 1,
        },
      }),
      (b1 = () => {}),
      (x1 = `link[rel='canonical'][data-framer-generated-canonical]`),
      (S1 = `link[rel='canonical']:not([data-framer-generated-canonical])`),
      (C1 = () => {
        et(document.title, `high`);
      }),
      (T1 =
        bt &&
        typeof j.navigation?.back == `function` &&
        !(
          /* @__PURE__ */ (() => {
            if (d === void 0) return !1;
            let e = d.userAgent,
              t = e.indexOf(`Chrome/`),
              n = +e.slice(t + 7, e.indexOf(`.`, t));
            return n > 101 && n < 128;
          })()
        ) &&
        !rr()),
      (E1 = /[\s?#[\]@!$&'*+,;:="<>%{}|\\^`/]+/gu),
      (D1 = /* @__PURE__ */ f.createContext(null)),
      (O1 = /* @__PURE__ */ (() => {
        let e = _(`preview`);
        return ((e.displayName = `RenderTargetEnvironmentContext`), e);
      })()),
      (k1 = typeof document < `u` ? n : h),
      (A1 = /* @__PURE__ */ new Set()),
      (j1 = /* @__PURE__ */ (() => {
        let e = _({ urlSearchParams: new URLSearchParams(), replaceSearchParams: async () => {} });
        return ((e.displayName = `URLSearchParamsContext`), e);
      })()),
      (M1 = 46),
      (N1 = 47),
      (P1 = (e, t) => e.charCodeAt(t)),
      (F1 = (e, t) => e.lastIndexOf(t)),
      (I1 = (e, t, n) => e.slice(t, n)),
      (L1 = `/`),
      (R1 = (e) => e === N1),
      (z1 = /* @__PURE__ */ new Set([`/404.html`, `/404`, `/404/`])),
      (B1 = `__f_replay`),
      (V1 = `__f_replay_ignore`),
      (H1 = `data-framer-form-hydrated`),
      (U1 = `data-framer-form-pending-submit`),
      (W1 = () => bt),
      (G1 =
        /* @__PURE__ */ `mousedown.mouseup.touchcancel.touchend.touchstart.auxclick.dblclick.pointercancel.pointerdown.pointerup.dragend.dragstart.drop.compositionend.compositionstart.keydown.keypress.keyup.input.textInput.copy.cut.paste.click.change.contextmenu.reset`.split(
          `.`
        )),
      (K1 = (e) => {
        e.target?.closest?.(`#main`) &&
          (Wi(e) ||
            (e.stopPropagation(), performance.mark(`framer-react-event-handling-prevented`)));
      }),
      (q1 = !1),
      (J1 = class {
        markRenderStart = Yi(() => {
          performance.mark(`framer-hydration-start`);
        });
        markRenderEnd = Yi(() => {
          (performance.mark(`framer-hydration-render-end`),
            Xi(`framer-hydration-render`, `framer-hydration-start`, `framer-hydration-render-end`));
        });
        markUseInsertionEffectsStart = Yi(() => {
          performance.mark(`framer-hydration-insertion-effects-start`);
        });
        markUseInsertionEffectRouterStart = Yi(() => {
          performance.mark(`framer-hydration-router-insertion-effect`);
        });
        markUseInsertionEffectsEnd = Yi(() => {
          (performance.mark(`framer-hydration-insertion-effects-end`),
            Xi(
              `framer-hydration-insertion-effects`,
              `framer-hydration-insertion-effects-start`,
              `framer-hydration-insertion-effects-end`
            ));
        });
        markUseLayoutEffectsStart = Yi(() => {
          performance.mark(`framer-hydration-layout-effects-start`);
        });
        markRouterUseLayoutEffectStart = Yi(() => {
          performance.mark(`framer-hydration-router-layout-effect`);
        });
        markUseLayoutEffectsEnd = Yi(() => {
          (performance.mark(`framer-hydration-layout-effects-end`),
            Xi(
              `framer-hydration-layout-effects`,
              `framer-hydration-layout-effects-start`,
              `framer-hydration-layout-effects-end`
            ));
        });
        markUseEffectsStart = Yi(() => {
          performance.mark(`framer-hydration-effects-start`);
        });
        markUseEffectsRouterStart = Yi(() => {
          performance.mark(`framer-hydration-router-effect`);
        });
        markUseEffectsAreSynchronous = Yi(() => {
          performance.mark(`framer-hydration-effects-sync`);
        });
        markUseEffectsEnd = Yi(() => {
          (performance.mark(`framer-hydration-effects-end`),
            Xi(
              `framer-hydration-effects`,
              performance.getEntriesByName(`framer-hydration-first-paint`)[0]?.name ??
                performance.getEntriesByName(`framer-hydration-effects-start`)[0]?.name,
              `framer-hydration-effects-end`
            ));
        });
        markRafStart = Yi(() => {
          ((this.browserRendering.hasStarted = !0),
            performance.mark(`framer-hydration-browser-render-start`));
        });
        markRafEnd = Yi(() => {
          (performance.mark(`framer-hydration-browser-raf-end`),
            Xi(
              `framer-hydration-raf`,
              `framer-hydration-browser-render-start`,
              `framer-hydration-browser-raf-end`
            ));
        });
        markLayoutStylePaintEnd = Yi(() => {
          (performance.mark(`framer-hydration-first-paint`),
            Xi(
              `framer-hydration-time-to-first-paint`,
              `framer-hydration-start`,
              `framer-hydration-first-paint`
            ),
            Xi(
              `framer-hydration-browser-render`,
              `framer-hydration-browser-raf-end`,
              `framer-hydration-first-paint`
            ));
        });
        measureMutationEffects = Yi(() => {
          Xi(
            `framer-hydration-commit`,
            `framer-hydration-layout-effects-end`,
            `framer-hydration-effects-start`
          );
        });
        measureUnattributedHydrationOverhead = Yi(() => {
          Xi(
            `framer-hydration-uho`,
            performance.getEntriesByName(`framer-hydration-effects-end`)[0]?.name ??
              performance.getEntriesByName(`framer-hydration-layout-effects-end`)[0]?.name,
            `framer-hydration-browser-render-start`
          );
        });
        render = { markStart: () => this.markRenderStart(), markEnd: () => this.markRenderEnd() };
        mutationEffects = { measure: () => this.measureMutationEffects() };
        useInsertionEffects = {
          markStart: () => this.markUseInsertionEffectsStart(),
          markRouterStart: () => this.markUseInsertionEffectRouterStart(),
          markEnd: () => this.markUseInsertionEffectsEnd(),
        };
        useLayoutEffects = {
          markStart: () => this.markUseLayoutEffectsStart(),
          markRouterStart: () => this.markRouterUseLayoutEffectStart(),
          markEnd: () => this.markUseLayoutEffectsEnd(),
        };
        useEffects = {
          markStart: () => this.markUseEffectsStart(),
          markRouterStart: () => this.markUseEffectsRouterStart(),
          markEnd: () => this.markUseEffectsEnd(),
          markAreSynchronous: () => this.markUseEffectsAreSynchronous(),
        };
        browserRendering = {
          hasStarted: !1,
          requestAnimationFrame: {
            markStart: () => this.markRafStart(),
            markEnd: () => this.markRafEnd(),
          },
          layoutStylePaint: { markEnd: () => this.markLayoutStylePaintEnd() },
        };
        unattributedHydrationOverhead = {
          measure: () => this.measureUnattributedHydrationOverhead(),
        };
      }),
      (X1 = !1),
      (Z1 = { Start: ta, End: na }),
      (Q1 = class extends Error {}),
      ($1 = class extends D {
        constructor(e) {
          (super(e), (this.state = { error: void 0, routerRenderKey: e.routerRenderKey }));
        }
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        static getDerivedStateFromProps(e, t) {
          if (e.routerRenderKey !== t.routerRenderKey) {
            let n = { routerRenderKey: e.routerRenderKey };
            return (t.error && (n.error = void 0), n);
          }
          return null;
        }
        render() {
          if (this.state.error === void 0) return this.props.children;
          if (!(this.state.error instanceof Q1)) throw this.state.error;
          let { notFoundPage: e, defaultPageStyle: t } = this.props;
          if (!e) throw this.state.error;
          return ra(e, t);
        }
      }),
      (e0 = /* @__PURE__ */ Object.freeze([])),
      (n0 = /* @__PURE__ */ new Set()),
      (r0 = class {
        observers = /* @__PURE__ */ new Set();
        transactions = {};
        add(e) {
          this.observers.add(e);
          let t = !1;
          return () => {
            t || ((t = !0), this.remove(e));
          };
        }
        remove(e) {
          this.observers.delete(e);
        }
        notify(e, t) {
          if (t) {
            let n = this.transactions[t] || e;
            ((n.value = e.value), (this.transactions[t] = n));
          } else this.callObservers(e);
        }
        finishTransaction(e) {
          let t = this.transactions[e];
          return (delete this.transactions[e], this.callObservers(t, e));
        }
        callObservers(e, t) {
          let n = [];
          return (
            new Set(this.observers).forEach((r) => {
              typeof r == `function` ? r(e, t) : (r.update(e, t), n.push(r.finish));
            }),
            n
          );
        }
      }),
      (i0 = /* @__PURE__ */ (() => {
        function e(e) {
          return (
            Ta(
              `Animatable()`,
              `2.0.0`,
              `the new animation API (https://www.framer.com/api/animation/)`
            ),
            Ea(e) ? e : new s0(e)
          );
        }
        return (
          (e.transaction = (e) => {
            let t = Math.random(),
              n = /* @__PURE__ */ new Set();
            e((e, r) => {
              (e.set(r, t), n.add(e));
            }, t);
            let r = [];
            (n.forEach((e) => {
              r.push(...e.finishTransaction(t));
            }),
              r.forEach((e) => {
                e(t);
              }));
          }),
          (e.getNumber = (t, n = 0) => e.get(t, n)),
          (e.get = (e, t) => (e == null ? t : Ea(e) ? e.get() : e)),
          (e.objectToValues = (e) => {
            if (!e) return e;
            let t = {};
            for (let n in e) {
              let r = e[n];
              t[n] = Ea(r) ? r.get() : r;
            }
            return t;
          }),
          e
        );
      })()),
      (a0 = `onUpdate`),
      (o0 = `finishTransaction`),
      (s0 = class {
        value;
        observers = new r0();
        constructor(e) {
          this.value = e;
        }
        static interpolationFor(e, t) {
          if (Ea(e)) return Da(e, t);
        }
        get() {
          return this.value;
        }
        set(e, t) {
          let n = this.value;
          (Ea(e) && (e = e.get()), (this.value = e));
          let r = { value: e, oldValue: n };
          this.observers.notify(r, t);
        }
        finishTransaction(e) {
          return this.observers.finishTransaction(e);
        }
        onUpdate(e) {
          return this.observers.add(e);
        }
      }),
      (function (e) {
        ((e.isQuadrilateralPoints = (e) => e?.length === 4),
          (e.add = (...e) => e.reduce((e, t) => ({ x: e.x + t.x, y: e.y + t.y }), { x: 0, y: 0 })),
          (e.subtract = (e, t) => ({ x: e.x - t.x, y: e.y - t.y })),
          (e.multiply = (e, t) => ({ x: e.x * t, y: e.y * t })),
          (e.divide = (e, t) => ({ x: e.x / t, y: e.y / t })),
          (e.absolute = (e) => ({ x: Math.abs(e.x), y: Math.abs(e.y) })),
          (e.reverse = (e) => ({ x: e.x * -1, y: e.y * -1 })),
          (e.pixelAligned = (e, t = { x: 0, y: 0 }) => ({ x: ka(e.x, t.x), y: ka(e.y, t.y) })),
          (e.distance = (e, t) => {
            let n = Math.abs(e.x - t.x),
              r = Math.abs(e.y - t.y);
            return Math.sqrt(n * n + r * r);
          }),
          (e.angle = (e, t) => (Math.atan2(t.y - e.y, t.x - e.x) * 180) / Math.PI - 90),
          (e.angleFromX = (e, t) => (Math.atan2(t.y - e.y, t.x - e.x) * 180) / Math.PI),
          (e.isEqual = (e, t) => e.x === t.x && e.y === t.y),
          (e.rotationNormalizer = () => {
            let e;
            return (t) => {
              typeof e != `number` && (e = t);
              let n = e - t,
                r = Math.abs(n) + 180,
                i = Math.floor(r / 360);
              return (n < 180 && (t -= i * 360), n > 180 && (t += i * 360), (e = t), t);
            };
          }),
          (e.center = function (e, t) {
            return { x: (e.x + t.x) / 2, y: (e.y + t.y) / 2 };
          }),
          (e.centroid = function (e) {
            let t = 0,
              n = 0;
            return (
              e.forEach((e) => {
                ((t += e.x), (n += e.y));
              }),
              { x: t / e.length, y: n / e.length }
            );
          }),
          (e.sortClockwise = function (e) {
            let t = ja.centroid(e),
              n = /* @__PURE__ */ new Map();
            for (let r = 0; r < e.length; r++) {
              let i = e[r];
              i && n.set(i, Math.atan2(i.y - t.y, i.x - t.x));
            }
            return e.sort((e, t) => (n.get(e) ?? 0) - (n.get(t) ?? 0));
          }));
      })((ja ||= {})),
      (c0 = {
        aliceblue: `f0f8ff`,
        antiquewhite: `faebd7`,
        aqua: `0ff`,
        aquamarine: `7fffd4`,
        azure: `f0ffff`,
        beige: `f5f5dc`,
        bisque: `ffe4c4`,
        black: `000`,
        blanchedalmond: `ffebcd`,
        blue: `00f`,
        blueviolet: `8a2be2`,
        brown: `a52a2a`,
        burlywood: `deb887`,
        burntsienna: `ea7e5d`,
        cadetblue: `5f9ea0`,
        chartreuse: `7fff00`,
        chocolate: `d2691e`,
        coral: `ff7f50`,
        cornflowerblue: `6495ed`,
        cornsilk: `fff8dc`,
        crimson: `dc143c`,
        cyan: `0ff`,
        darkblue: `00008b`,
        darkcyan: `008b8b`,
        darkgoldenrod: `b8860b`,
        darkgray: `a9a9a9`,
        darkgreen: `006400`,
        darkgrey: `a9a9a9`,
        darkkhaki: `bdb76b`,
        darkmagenta: `8b008b`,
        darkolivegreen: `556b2f`,
        darkorange: `ff8c00`,
        darkorchid: `9932cc`,
        darkred: `8b0000`,
        darksalmon: `e9967a`,
        darkseagreen: `8fbc8f`,
        darkslateblue: `483d8b`,
        darkslategray: `2f4f4f`,
        darkslategrey: `2f4f4f`,
        darkturquoise: `00ced1`,
        darkviolet: `9400d3`,
        deeppink: `ff1493`,
        deepskyblue: `00bfff`,
        dimgray: `696969`,
        dimgrey: `696969`,
        dodgerblue: `1e90ff`,
        firebrick: `b22222`,
        floralwhite: `fffaf0`,
        forestgreen: `228b22`,
        fuchsia: `f0f`,
        gainsboro: `dcdcdc`,
        ghostwhite: `f8f8ff`,
        gold: `ffd700`,
        goldenrod: `daa520`,
        gray: `808080`,
        green: `008000`,
        greenyellow: `adff2f`,
        grey: `808080`,
        honeydew: `f0fff0`,
        hotpink: `ff69b4`,
        indianred: `cd5c5c`,
        indigo: `4b0082`,
        ivory: `fffff0`,
        khaki: `f0e68c`,
        lavender: `e6e6fa`,
        lavenderblush: `fff0f5`,
        lawngreen: `7cfc00`,
        lemonchiffon: `fffacd`,
        lightblue: `add8e6`,
        lightcoral: `f08080`,
        lightcyan: `e0ffff`,
        lightgoldenrodyellow: `fafad2`,
        lightgray: `d3d3d3`,
        lightgreen: `90ee90`,
        lightgrey: `d3d3d3`,
        lightpink: `ffb6c1`,
        lightsalmon: `ffa07a`,
        lightseagreen: `20b2aa`,
        lightskyblue: `87cefa`,
        lightslategray: `789`,
        lightslategrey: `789`,
        lightsteelblue: `b0c4de`,
        lightyellow: `ffffe0`,
        lime: `0f0`,
        limegreen: `32cd32`,
        linen: `faf0e6`,
        magenta: `f0f`,
        maroon: `800000`,
        mediumaquamarine: `66cdaa`,
        mediumblue: `0000cd`,
        mediumorchid: `ba55d3`,
        mediumpurple: `9370db`,
        mediumseagreen: `3cb371`,
        mediumslateblue: `7b68ee`,
        mediumspringgreen: `00fa9a`,
        mediumturquoise: `48d1cc`,
        mediumvioletred: `c71585`,
        midnightblue: `191970`,
        mintcream: `f5fffa`,
        mistyrose: `ffe4e1`,
        moccasin: `ffe4b5`,
        navajowhite: `ffdead`,
        navy: `000080`,
        oldlace: `fdf5e6`,
        olive: `808000`,
        olivedrab: `6b8e23`,
        orange: `ffa500`,
        orangered: `ff4500`,
        orchid: `da70d6`,
        palegoldenrod: `eee8aa`,
        palegreen: `98fb98`,
        paleturquoise: `afeeee`,
        palevioletred: `db7093`,
        papayawhip: `ffefd5`,
        peachpuff: `ffdab9`,
        peru: `cd853f`,
        pink: `ffc0cb`,
        plum: `dda0dd`,
        powderblue: `b0e0e6`,
        purple: `800080`,
        rebeccapurple: `663399`,
        red: `f00`,
        rosybrown: `bc8f8f`,
        royalblue: `4169e1`,
        saddlebrown: `8b4513`,
        salmon: `fa8072`,
        sandybrown: `f4a460`,
        seagreen: `2e8b57`,
        seashell: `fff5ee`,
        sienna: `a0522d`,
        silver: `c0c0c0`,
        skyblue: `87ceeb`,
        slateblue: `6a5acd`,
        slategray: `708090`,
        slategrey: `708090`,
        snow: `fffafa`,
        springgreen: `00ff7f`,
        steelblue: `4682b4`,
        tan: `d2b48c`,
        teal: `008080`,
        thistle: `d8bfd8`,
        tomato: `ff6347`,
        turquoise: `40e0d0`,
        violet: `ee82ee`,
        wheat: `f5deb3`,
        white: `fff`,
        whitesmoke: `f5f5f5`,
        yellow: `ff0`,
        yellowgreen: `9acd32`,
      }),
      (l0 = class e {
        constructor() {
          ((this.hex = `#000000`),
            (this.rgb_r = 0),
            (this.rgb_g = 0),
            (this.rgb_b = 0),
            (this.xyz_x = 0),
            (this.xyz_y = 0),
            (this.xyz_z = 0),
            (this.luv_l = 0),
            (this.luv_u = 0),
            (this.luv_v = 0),
            (this.lch_l = 0),
            (this.lch_c = 0),
            (this.lch_h = 0),
            (this.hsluv_h = 0),
            (this.hsluv_s = 0),
            (this.hsluv_l = 0),
            (this.hpluv_h = 0),
            (this.hpluv_p = 0),
            (this.hpluv_l = 0),
            (this.r0s = 0),
            (this.r0i = 0),
            (this.r1s = 0),
            (this.r1i = 0),
            (this.g0s = 0),
            (this.g0i = 0),
            (this.g1s = 0),
            (this.g1i = 0),
            (this.b0s = 0),
            (this.b0i = 0),
            (this.b1s = 0),
            (this.b1i = 0));
        }
        static fromLinear(e) {
          return e <= 0.0031308 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - 0.055;
        }
        static toLinear(e) {
          return e > 0.04045 ? ((e + 0.055) / 1.055) ** 2.4 : e / 12.92;
        }
        static yToL(t) {
          return t <= e.epsilon ? (t / e.refY) * e.kappa : 116 * (t / e.refY) ** (1 / 3) - 16;
        }
        static lToY(t) {
          return t <= 8 ? (e.refY * t) / e.kappa : e.refY * ((t + 16) / 116) ** 3;
        }
        static rgbChannelToHex(t) {
          let n = Math.round(t * 255),
            r = n % 16,
            i = ((n - r) / 16) | 0;
          return e.hexChars.charAt(i) + e.hexChars.charAt(r);
        }
        static hexToRgbChannel(t, n) {
          let r = e.hexChars.indexOf(t.charAt(n)),
            i = e.hexChars.indexOf(t.charAt(n + 1));
          return (r * 16 + i) / 255;
        }
        static distanceFromOriginAngle(e, t, n) {
          let r = t / (Math.sin(n) - e * Math.cos(n));
          return r < 0 ? 1 / 0 : r;
        }
        static distanceFromOrigin(e, t) {
          return Math.abs(t) / Math.sqrt(e ** 2 + 1);
        }
        static min6(e, t, n, r, i, a) {
          return Math.min(e, Math.min(t, Math.min(n, Math.min(r, Math.min(i, a)))));
        }
        rgbToHex() {
          ((this.hex = `#`),
            (this.hex += e.rgbChannelToHex(this.rgb_r)),
            (this.hex += e.rgbChannelToHex(this.rgb_g)),
            (this.hex += e.rgbChannelToHex(this.rgb_b)));
        }
        hexToRgb() {
          ((this.hex = this.hex.toLowerCase()),
            (this.rgb_r = e.hexToRgbChannel(this.hex, 1)),
            (this.rgb_g = e.hexToRgbChannel(this.hex, 3)),
            (this.rgb_b = e.hexToRgbChannel(this.hex, 5)));
        }
        xyzToRgb() {
          ((this.rgb_r = e.fromLinear(
            e.m_r0 * this.xyz_x + e.m_r1 * this.xyz_y + e.m_r2 * this.xyz_z
          )),
            (this.rgb_g = e.fromLinear(
              e.m_g0 * this.xyz_x + e.m_g1 * this.xyz_y + e.m_g2 * this.xyz_z
            )),
            (this.rgb_b = e.fromLinear(
              e.m_b0 * this.xyz_x + e.m_b1 * this.xyz_y + e.m_b2 * this.xyz_z
            )));
        }
        rgbToXyz() {
          let t = e.toLinear(this.rgb_r),
            n = e.toLinear(this.rgb_g),
            r = e.toLinear(this.rgb_b);
          ((this.xyz_x = 0.41239079926595 * t + 0.35758433938387 * n + 0.18048078840183 * r),
            (this.xyz_y = 0.21263900587151 * t + 0.71516867876775 * n + 0.072192315360733 * r),
            (this.xyz_z = 0.019330818715591 * t + 0.11919477979462 * n + 0.95053215224966 * r));
        }
        xyzToLuv() {
          let t = this.xyz_x + 15 * this.xyz_y + 3 * this.xyz_z,
            n = 4 * this.xyz_x,
            r = 9 * this.xyz_y;
          (t === 0 ? ((n = NaN), (r = NaN)) : ((n /= t), (r /= t)),
            (this.luv_l = e.yToL(this.xyz_y)),
            this.luv_l === 0
              ? ((this.luv_u = 0), (this.luv_v = 0))
              : ((this.luv_u = 13 * this.luv_l * (n - e.refU)),
                (this.luv_v = 13 * this.luv_l * (r - e.refV))));
        }
        luvToXyz() {
          if (this.luv_l === 0) {
            ((this.xyz_x = 0), (this.xyz_y = 0), (this.xyz_z = 0));
            return;
          }
          let t = this.luv_u / (13 * this.luv_l) + e.refU,
            n = this.luv_v / (13 * this.luv_l) + e.refV;
          ((this.xyz_y = e.lToY(this.luv_l)),
            (this.xyz_x = 0 - (9 * this.xyz_y * t) / ((t - 4) * n - t * n)),
            (this.xyz_z = (9 * this.xyz_y - 15 * n * this.xyz_y - n * this.xyz_x) / (3 * n)));
        }
        luvToLch() {
          if (
            ((this.lch_l = this.luv_l),
            (this.lch_c = Math.sqrt(this.luv_u * this.luv_u + this.luv_v * this.luv_v)),
            this.lch_c < 1e-8)
          )
            this.lch_h = 0;
          else {
            let e = Math.atan2(this.luv_v, this.luv_u);
            ((this.lch_h = (e * 180) / Math.PI), this.lch_h < 0 && (this.lch_h = 360 + this.lch_h));
          }
        }
        lchToLuv() {
          let e = (this.lch_h / 180) * Math.PI;
          ((this.luv_l = this.lch_l),
            (this.luv_u = Math.cos(e) * this.lch_c),
            (this.luv_v = Math.sin(e) * this.lch_c));
        }
        calculateBoundingLines(t) {
          let n = (t + 16) ** 3 / 1560896,
            r = n > e.epsilon ? n : t / e.kappa,
            i = r * (284517 * e.m_r0 - 94839 * e.m_r2),
            a = r * (838422 * e.m_r2 + 769860 * e.m_r1 + 731718 * e.m_r0),
            o = r * (632260 * e.m_r2 - 126452 * e.m_r1),
            s = r * (284517 * e.m_g0 - 94839 * e.m_g2),
            c = r * (838422 * e.m_g2 + 769860 * e.m_g1 + 731718 * e.m_g0),
            l = r * (632260 * e.m_g2 - 126452 * e.m_g1),
            u = r * (284517 * e.m_b0 - 94839 * e.m_b2),
            d = r * (838422 * e.m_b2 + 769860 * e.m_b1 + 731718 * e.m_b0),
            f = r * (632260 * e.m_b2 - 126452 * e.m_b1);
          ((this.r0s = i / o),
            (this.r0i = (a * t) / o),
            (this.r1s = i / (o + 126452)),
            (this.r1i = ((a - 769860) * t) / (o + 126452)),
            (this.g0s = s / l),
            (this.g0i = (c * t) / l),
            (this.g1s = s / (l + 126452)),
            (this.g1i = ((c - 769860) * t) / (l + 126452)),
            (this.b0s = u / f),
            (this.b0i = (d * t) / f),
            (this.b1s = u / (f + 126452)),
            (this.b1i = ((d - 769860) * t) / (f + 126452)));
        }
        calcMaxChromaHpluv() {
          let t = e.distanceFromOrigin(this.r0s, this.r0i),
            n = e.distanceFromOrigin(this.r1s, this.r1i),
            r = e.distanceFromOrigin(this.g0s, this.g0i),
            i = e.distanceFromOrigin(this.g1s, this.g1i),
            a = e.distanceFromOrigin(this.b0s, this.b0i),
            o = e.distanceFromOrigin(this.b1s, this.b1i);
          return e.min6(t, n, r, i, a, o);
        }
        calcMaxChromaHsluv(t) {
          let n = (t / 360) * Math.PI * 2,
            r = e.distanceFromOriginAngle(this.r0s, this.r0i, n),
            i = e.distanceFromOriginAngle(this.r1s, this.r1i, n),
            a = e.distanceFromOriginAngle(this.g0s, this.g0i, n),
            o = e.distanceFromOriginAngle(this.g1s, this.g1i, n),
            s = e.distanceFromOriginAngle(this.b0s, this.b0i, n),
            c = e.distanceFromOriginAngle(this.b1s, this.b1i, n);
          return e.min6(r, i, a, o, s, c);
        }
        hsluvToLch() {
          if (this.hsluv_l > 99.9999999) ((this.lch_l = 100), (this.lch_c = 0));
          else if (this.hsluv_l < 1e-8) ((this.lch_l = 0), (this.lch_c = 0));
          else {
            ((this.lch_l = this.hsluv_l), this.calculateBoundingLines(this.hsluv_l));
            let e = this.calcMaxChromaHsluv(this.hsluv_h);
            this.lch_c = (e / 100) * this.hsluv_s;
          }
          this.lch_h = this.hsluv_h;
        }
        lchToHsluv() {
          if (this.lch_l > 99.9999999) ((this.hsluv_s = 0), (this.hsluv_l = 100));
          else if (this.lch_l < 1e-8) ((this.hsluv_s = 0), (this.hsluv_l = 0));
          else {
            this.calculateBoundingLines(this.lch_l);
            let e = this.calcMaxChromaHsluv(this.lch_h);
            ((this.hsluv_s = (this.lch_c / e) * 100), (this.hsluv_l = this.lch_l));
          }
          this.hsluv_h = this.lch_h;
        }
        hpluvToLch() {
          if (this.hpluv_l > 99.9999999) ((this.lch_l = 100), (this.lch_c = 0));
          else if (this.hpluv_l < 1e-8) ((this.lch_l = 0), (this.lch_c = 0));
          else {
            ((this.lch_l = this.hpluv_l), this.calculateBoundingLines(this.hpluv_l));
            let e = this.calcMaxChromaHpluv();
            this.lch_c = (e / 100) * this.hpluv_p;
          }
          this.lch_h = this.hpluv_h;
        }
        lchToHpluv() {
          if (this.lch_l > 99.9999999) ((this.hpluv_p = 0), (this.hpluv_l = 100));
          else if (this.lch_l < 1e-8) ((this.hpluv_p = 0), (this.hpluv_l = 0));
          else {
            this.calculateBoundingLines(this.lch_l);
            let e = this.calcMaxChromaHpluv();
            ((this.hpluv_p = (this.lch_c / e) * 100), (this.hpluv_l = this.lch_l));
          }
          this.hpluv_h = this.lch_h;
        }
        hsluvToRgb() {
          (this.hsluvToLch(), this.lchToLuv(), this.luvToXyz(), this.xyzToRgb());
        }
        hpluvToRgb() {
          (this.hpluvToLch(), this.lchToLuv(), this.luvToXyz(), this.xyzToRgb());
        }
        hsluvToHex() {
          (this.hsluvToRgb(), this.rgbToHex());
        }
        hpluvToHex() {
          (this.hpluvToRgb(), this.rgbToHex());
        }
        rgbToHsluv() {
          (this.rgbToXyz(), this.xyzToLuv(), this.luvToLch(), this.lchToHpluv(), this.lchToHsluv());
        }
        rgbToHpluv() {
          (this.rgbToXyz(), this.xyzToLuv(), this.luvToLch(), this.lchToHpluv(), this.lchToHpluv());
        }
        hexToHsluv() {
          (this.hexToRgb(), this.rgbToHsluv());
        }
        hexToHpluv() {
          (this.hexToRgb(), this.rgbToHpluv());
        }
      }),
      (l0.hexChars = `0123456789abcdef`),
      (l0.refY = 1),
      (l0.refU = 0.19783000664283),
      (l0.refV = 0.46831999493879),
      (l0.kappa = 903.2962962),
      (l0.epsilon = 0.0088564516),
      (l0.m_r0 = 3.240969941904521),
      (l0.m_r1 = -1.537383177570093),
      (l0.m_r2 = -0.498610760293),
      (l0.m_g0 = -0.96924363628087),
      (l0.m_g1 = 1.87596750150772),
      (l0.m_g2 = 0.041555057407175),
      (l0.m_b0 = 0.055630079696993),
      (l0.m_b1 = -0.20397695888897),
      (l0.m_b2 = 1.056971514242878),
      (u0 = /* @__PURE__ */ new l0()),
      (d0 = /* @__PURE__ */ (() => {
        let e = `(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)`,
          t = `[\\s|\\(]+(` + e + `)[,|\\s]+(` + e + `)[,|\\s]+(` + e + `)\\s*\\)?`,
          n =
            `[\\s|\\(]+(` +
            e +
            `)[,|\\s]+(` +
            e +
            `)[,|\\s]+(` +
            e +
            `)[,|\\s]+(` +
            e +
            `)\\s*\\)?`;
        return {
          rgb: RegExp(`rgb` + t),
          rgba: RegExp(`rgba` + n),
          hsl: RegExp(`hsl` + t),
          hsla: RegExp(`hsla` + n),
          hsv: RegExp(`hsv` + t),
          hsva: RegExp(`hsva` + n),
          hex3: /^([\da-f])([\da-f])([\da-f])$/iu,
          hex6: /^([\da-f]{2})([\da-f]{2})([\da-f]{2})$/iu,
          hex4: /^#?([\da-f])([\da-f])([\da-f])([\da-f])$/iu,
          hex8: /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})([\da-f]{2})$/iu,
        };
      })()),
      (f0 =
        /^color\(display-p3\s+(?<r>\d+\.\d+|\d+|\.\d+)\s+(?<g>\d+\.\d+|\d+|\.\d+)\s+(?<b>\d+\.\d+|\d+|\.\d+)(?:\s*\/\s*(?<a>\d+\.\d+|\d+|\.\d+))?\)$/u),
      (p0 = (e) => {
        let { r: t, g: n, b: r, a: i } = to(e);
        return {
          x: 0.486570948648216 * t + 0.265667693169093 * n + 0.1982172852343625 * r,
          y: 0.2289745640697487 * t + 0.6917385218365062 * n + 0.079286914093745 * r,
          z: 0 * t + 0.0451133818589026 * n + 1.043944368900976 * r,
          a: i,
        };
      }),
      (m0 = ({ x: e = 0, y: t = 0, z: n = 0, a: r = 1 }) =>
        ro({
          r: e * 3.2409699419045226 - t * 1.537383177570094 - 0.4986107602930034 * n,
          g: e * -0.9692436362808796 + t * 1.8759675015077204 + 0.0415550574071756 * n,
          b: e * 0.0556300796969936 - t * 0.2039769588889765 + 1.0569715142428784 * n,
          a: r,
        })),
      (h0 = (e) => {
        let { r: t, g: n, b: r, a: i } = to(e);
        return {
          x: 0.4123907992659593 * t + 0.357584339383878 * n + 0.1804807884018343 * r,
          y: 0.2126390058715102 * t + 0.715168678767756 * n + 0.0721923153607337 * r,
          z: 0.0193308187155918 * t + 0.119194779794626 * n + 0.9505321522496607 * r,
          a: i,
        };
      }),
      (g0 = ({ x: e = 0, y: t = 0, z: n = 0, a: r = 1 }) =>
        ro({
          r: e * 2.4934969119414263 - t * 0.9313836179191242 - 0.402710784450717 * n,
          g: e * -0.8294889695615749 + t * 1.7626640603183465 + 0.0236246858419436 * n,
          b: e * 0.0358458302437845 - t * 0.0761723892680418 + 0.9568845240076871 * n,
          a: r,
        })),
      (_0 = class e {
        format = `p3`;
        r;
        g;
        b;
        a;
        constructor(e) {
          ((this.r = e.r ?? 0), (this.g = e.g ?? 0), (this.b = e.b ?? 0), (this.a = e.a ?? 1));
        }
        hsv() {
          return io(this);
        }
        rgb() {
          return co(this);
        }
        hsl() {
          return Va(this.r, this.g, this.b);
        }
        toString(e = `p3`, t) {
          switch (e) {
            case `p3`: {
              let e = t?.r ?? this.r,
                n = t?.g ?? this.g,
                r = t?.b ?? this.b,
                i = t?.a ?? this.a;
              return i === 1
                ? `color(display-p3 ${e} ${n} ${r})`
                : `color(display-p3 ${e} ${n} ${r} / ${i})`;
            }
            case `srgb`: {
              let e = this.rgb(),
                n = Math.round(Math.max(0, Math.min(e.r, 1)) * 100) / 100,
                r = Math.round(Math.max(0, Math.min(e.g, 1)) * 100) / 100,
                i = Math.round(Math.max(0, Math.min(e.b, 1)) * 100) / 100,
                a = t?.r ?? n * 255,
                o = t?.g ?? r * 255,
                s = t?.b ?? i * 255,
                c = t?.a ?? e.a ?? 1;
              return c === 1 ? `rgb(${a}, ${o}, ${s})` : `rgba(${a}, ${o}, ${s}, ${c})`;
            }
          }
        }
        static isP3String(e) {
          return e.startsWith(`color(display-p3`);
        }
        static fromHSV(t, n = `p3`) {
          switch (n) {
            case `p3`:
              return new e(oo(t));
            case `srgb`:
              return new e(so(oo(t)));
          }
        }
        static fromRGB(t) {
          return new e(
            so({
              r: Math.round((t.r / 255) * 1e4) / 1e4,
              g: Math.round((t.g / 255) * 1e4) / 1e4,
              b: Math.round((t.b / 255) * 1e4) / 1e4,
              a: t.a ?? 1,
            })
          );
        }
        static fromRGBString(t) {
          let n = Y(t);
          if (n) return e.fromRGB(n);
        }
        static fromString(t) {
          if (!e.isP3String(t)) return;
          let n = $a(t);
          if (n) return new e({ r: n.r, g: n.g, b: n.b, a: n.a });
        }
        static srgbFromValue(t) {
          if (!R(t)) return t;
          let n = e.fromString(t);
          return n ? n.toString(`srgb`) : t;
        }
        static multiplyAlpha(t, n) {
          return new e({ r: t.r, g: t.g, b: t.b, a: t.a * n });
        }
      }),
      (v0 = /* @__PURE__ */ new Map()),
      (Y = /* @__PURE__ */ (() => {
        function e(n, r, i, a) {
          if (typeof n == `string`) {
            let r = v0.get(n);
            return (
              r || ((r = t(n)), r === void 0 ? { ...e(`black`), isValid: !1 } : (v0.set(n, r), r))
            );
          }
          let o = t(n, r, i, a);
          return o === void 0 ? { ...e(`black`), isValid: !1 } : o;
        }
        function t(t, n, r, i) {
          if (t === ``) return;
          let a = lo(t, n, r, i);
          if (a) {
            let n = {
              r: a.r,
              g: a.g,
              b: a.b,
              a: a.a,
              h: a.h,
              s: a.s,
              l: a.l,
              initialValue: typeof t == `string` && a.format !== `hsv` ? t : void 0,
              roundA: Math.round(100 * a.a) / 100,
              format: a.format,
              mix: e.mix,
              toValue: () => e.toRgbString(n),
            };
            return n;
          }
        }
        let n = {
          isRGB(e) {
            return e === `rgb` || e === `rgba`;
          },
          isHSL(e) {
            return e === `hsl` || e === `hsla`;
          },
        };
        ((e.inspect = (e, t) =>
          e.format === `hsl`
            ? `<${e.constructor.name} h:${e.h} s:${e.s} l:${e.l} a:${e.a}>`
            : e.format === `hex` || e.format === `name`
              ? `<${e.constructor.name} "${t}">`
              : `<${e.constructor.name} r:${e.r} g:${e.g} b:${e.b} a:${e.a}>`),
          (e.isColor = (t) => (typeof t == `string` ? e.isColorString(t) : e.isColorObject(t))),
          (e.isColorString = (e) => typeof e == `string` && Xa(e) !== !1),
          (e.isColorObject = (e) =>
            z(e) &&
            typeof e.r == `number` &&
            typeof e.g == `number` &&
            typeof e.b == `number` &&
            typeof e.h == `number` &&
            typeof e.s == `number` &&
            typeof e.l == `number` &&
            typeof e.a == `number` &&
            typeof e.roundA == `number` &&
            typeof e.format == `string`),
          (e.toString = (t) => e.toRgbString(t)),
          (e.toHex = (e, t = !1) => Ba(e.r, e.g, e.b, t)),
          (e.toHexString = (t, n = !1) => `#${e.toHex(t, n)}`),
          (e.isP3String = (e) => typeof e == `string` && _0.isP3String(e)),
          (e.toRgbString = (e) =>
            e.a === 1
              ? `rgb(` + Math.round(e.r) + `, ` + Math.round(e.g) + `, ` + Math.round(e.b) + `)`
              : `rgba(` +
                Math.round(e.r) +
                `, ` +
                Math.round(e.g) +
                `, ` +
                Math.round(e.b) +
                `, ` +
                e.roundA +
                `)`),
          (e.toHusl = (e) => ({ ...Ia(e.r, e.g, e.b), a: e.roundA })),
          (e.toHslString = (t) => {
            let n = e.toHsl(t),
              r = Math.round(n.h),
              i = Math.round(n.s * 100),
              a = Math.round(n.l * 100);
            return t.a === 1
              ? `hsl(` + r + `, ` + i + `%, ` + a + `%)`
              : `hsla(` + r + `, ` + i + `%, ` + a + `%, ` + t.roundA + `)`;
          }),
          (e.toHsv = (e) => {
            let t = Wa(e.r, e.g, e.b);
            return { h: t.h * 360, s: t.s, v: t.v, a: e.a };
          }),
          (e.toHsvString = (e) => {
            let t = Wa(e.r, e.g, e.b),
              n = Math.round(t.h * 360),
              r = Math.round(t.s * 100),
              i = Math.round(t.v * 100);
            return e.a === 1
              ? `hsv(` + n + `, ` + r + `%, ` + i + `%)`
              : `hsva(` + n + `, ` + r + `%, ` + i + `%, ` + e.roundA + `)`;
          }),
          (e.toName = (e) => {
            if (e.a === 0) return `transparent`;
            if (e.a < 1) return !1;
            let t = Ba(e.r, e.g, e.b, !0);
            for (let e of Object.keys(c0)) if (c0[e] === t) return e;
            return !1;
          }),
          (e.toHsl = (e) => ({ h: Math.round(e.h), s: e.s, l: e.l, a: e.a })),
          (e.toRgb = (e) => ({
            r: Math.round(e.r),
            g: Math.round(e.g),
            b: Math.round(e.b),
            a: e.a,
          })),
          (e.brighten = (t, n = 10) => {
            let r = e.toRgb(t);
            return (
              (r.r = Math.max(0, Math.min(255, r.r - Math.round(255 * -(n / 100))))),
              (r.g = Math.max(0, Math.min(255, r.g - Math.round(255 * -(n / 100))))),
              (r.b = Math.max(0, Math.min(255, r.b - Math.round(255 * -(n / 100))))),
              e(r)
            );
          }),
          (e.lighten = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.l += n / 100), (r.l = Math.min(1, Math.max(0, r.l))), e(r));
          }),
          (e.darken = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.l -= n / 100), (r.l = Math.min(1, Math.max(0, r.l))), e(r));
          }),
          (e.saturate = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.s += n / 100), (r.s = Math.min(1, Math.max(0, r.s))), e(r));
          }),
          (e.desaturate = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.s -= n / 100), (r.s = Math.min(1, Math.max(0, r.s))), e(r));
          }),
          (e.grayscale = (t) => e.desaturate(t, 100)),
          (e.hueRotate = (t, n) => {
            let r = e.toHsl(t);
            return ((r.h += n), (r.h = r.h > 360 ? r.h - 360 : r.h), e(r));
          }),
          (e.alpha = (t, n = 1) => e({ r: t.r, g: t.g, b: t.b, a: n })),
          (e.transparent = (t) => e.alpha(t, 0)),
          (e.multiplyAlpha = (t, n = 1) => e({ r: t.r, g: t.g, b: t.b, a: t.a * n })),
          (e.alphaComposite = (t, n) => {
            if (t.a === 1) return t;
            if (n.a < 1)
              throw Error(
                "Bottom color must be fully opaque for alpha blending, you should check and determine your own strategy for resolving alpha bottom layers, ie. `Color.alphaComposite(bottom, Color('white'))`"
              );
            return t.a === 0
              ? n
              : e({
                  r: Math.round(t.r * t.a + n.r * (1 - t.a)),
                  g: Math.round(t.g * t.a + n.g * (1 - t.a)),
                  b: Math.round(t.b * t.a + n.b * (1 - t.a)),
                  a: 1,
                });
          }),
          (e.interpolate = (t, n, r = `rgb`) => {
            if (!e.isColorObject(t) || !e.isColorObject(n))
              throw TypeError(`Both arguments for Color.interpolate must be Color objects`);
            return (i) => e.mixAsColor(t, n, i, !1, r);
          }),
          (e.mix = (t, n, { model: r = `rgb` } = {}) => {
            let i = typeof t == `string` ? e(t) : t,
              a = e.interpolate(i, n, r);
            return (t) => e.toRgbString(a(t));
          }),
          (e.mixAsColor = (t, r, i = 0.5, a = !1, o = `rgb`) => {
            let s = null;
            if (n.isRGB(o))
              s = e({
                r: Ma(i, [0, 1], [t.r, r.r], a),
                g: Ma(i, [0, 1], [t.g, r.g], a),
                b: Ma(i, [0, 1], [t.b, r.b], a),
                a: Ma(i, [0, 1], [t.a, r.a], a),
              });
            else {
              let c, l;
              (n.isHSL(o)
                ? ((c = e.toHsl(t)), (l = e.toHsl(r)))
                : ((c = e.toHusl(t)), (l = e.toHusl(r))),
                c.s === 0 ? (c.h = l.h) : l.s === 0 && (l.h = c.h));
              let u = c.h,
                d = l.h,
                f = d - u;
              f > 180 ? (f = d - 360 - u) : f < -180 && (f = d + 360 - u);
              let p = {
                h: Ma(i, [0, 1], [u, u + f], a),
                s: Ma(i, [0, 1], [c.s, l.s], a),
                l: Ma(i, [0, 1], [c.l, l.l], a),
                a: Ma(i, [0, 1], [t.a, r.a], a),
              };
              s = n.isHSL(o) ? e(p) : e(La(p.h, p.s, p.l, p.a));
            }
            return s;
          }),
          (e.random = (t = 1) => {
            function n() {
              return Math.floor(Math.random() * 255);
            }
            return e(`rgba(` + n() + `, ` + n() + `, ` + n() + `, ` + t + `)`);
          }),
          (e.grey = (t = 0.5, n = 1) => (
            (t = Math.floor(t * 255)),
            e(`rgba(` + t + `, ` + t + `, ` + t + `, ` + n + `)`)
          )),
          (e.gray = e.grey),
          (e.rgbToHsl = (e, t, n) => Va(e, t, n)),
          (e.isValidColorProperty = (t, n) =>
            !(
              (t.toLowerCase().slice(-5) !== `color` && t !== `fill` && t !== `stroke`) ||
              typeof n != `string` ||
              !e.isColorString(n)
            )),
          (e.difference = (e, t) => {
            let n = (e.r + t.r) / 2,
              r = e.r - t.r,
              i = e.g - t.g,
              a = e.b - t.b,
              o = r ** 2,
              s = i ** 2,
              c = a ** 2;
            return Math.sqrt(2 * o + 4 * s + 3 * c + (n * (o - c)) / 256);
          }),
          (e.equal = (e, t, n = 0.1) =>
            !(
              Math.abs(e.r - t.r) >= n ||
              Math.abs(e.g - t.g) >= n ||
              Math.abs(e.b - t.b) >= n ||
              Math.abs(e.a - t.a) * 256 >= n
            )));
        function r(e) {
          e /= 255;
          let t = Math.abs(e);
          return t < 0.04045 ? e / 12.92 : (Math.sign(e) || 1) * ((t + 0.055) / 1.055) ** 2.4;
        }
        return (
          (e.luminance = (t) => {
            let { r: n, g: i, b: a } = e.toRgb(t);
            return 0.2126 * r(n) + 0.7152 * r(i) + 0.0722 * r(a);
          }),
          (e.contrast = (t, n) => {
            let r = e.luminance(t),
              i = e.luminance(n);
            return (Math.max(r, i) + 0.05) / (Math.min(r, i) + 0.05);
          }),
          e
        );
      })()),
      (y0 = (e) => e instanceof Ne),
      (b0 = /* @__PURE__ */ I((e, t) => {
        var n = Object.prototype.hasOwnProperty,
          r = `~`;
        function i() {}
        Object.create && ((i.prototype = Object.create(null)), new i().__proto__ || (r = !1));
        function a(e, t, n) {
          ((this.fn = e), (this.context = t), (this.once = n || !1));
        }
        function o(e, t, n, i, o) {
          if (typeof n != `function`) throw TypeError(`The listener must be a function`);
          var s = new a(n, i || e, o),
            c = r ? r + t : t;
          return (
            e._events[c]
              ? e._events[c].fn
                ? (e._events[c] = [e._events[c], s])
                : e._events[c].push(s)
              : ((e._events[c] = s), e._eventsCount++),
            e
          );
        }
        function s(e, t) {
          --e._eventsCount === 0 ? (e._events = new i()) : delete e._events[t];
        }
        function c() {
          ((this._events = new i()), (this._eventsCount = 0));
        }
        ((c.prototype.eventNames = function () {
          var e = [],
            t,
            i;
          if (this._eventsCount === 0) return e;
          for (i in (t = this._events)) n.call(t, i) && e.push(r ? i.slice(1) : i);
          return Object.getOwnPropertySymbols ? e.concat(Object.getOwnPropertySymbols(t)) : e;
        }),
          (c.prototype.listeners = function (e) {
            var t = r ? r + e : e,
              n = this._events[t];
            if (!n) return [];
            if (n.fn) return [n.fn];
            for (var i = 0, a = n.length, o = Array(a); i < a; i++) o[i] = n[i].fn;
            return o;
          }),
          (c.prototype.listenerCount = function (e) {
            var t = r ? r + e : e,
              n = this._events[t];
            return n ? (n.fn ? 1 : n.length) : 0;
          }),
          (c.prototype.emit = function (e, t, n, i, a, o) {
            var s = r ? r + e : e;
            if (!this._events[s]) return !1;
            var c = this._events[s],
              l = arguments.length,
              u,
              d;
            if (c.fn) {
              switch ((c.once && this.removeListener(e, c.fn, void 0, !0), l)) {
                case 1:
                  return (c.fn.call(c.context), !0);
                case 2:
                  return (c.fn.call(c.context, t), !0);
                case 3:
                  return (c.fn.call(c.context, t, n), !0);
                case 4:
                  return (c.fn.call(c.context, t, n, i), !0);
                case 5:
                  return (c.fn.call(c.context, t, n, i, a), !0);
                case 6:
                  return (c.fn.call(c.context, t, n, i, a, o), !0);
              }
              for (d = 1, u = Array(l - 1); d < l; d++) u[d - 1] = arguments[d];
              c.fn.apply(c.context, u);
            } else {
              var f = c.length,
                p;
              for (d = 0; d < f; d++)
                switch ((c[d].once && this.removeListener(e, c[d].fn, void 0, !0), l)) {
                  case 1:
                    c[d].fn.call(c[d].context);
                    break;
                  case 2:
                    c[d].fn.call(c[d].context, t);
                    break;
                  case 3:
                    c[d].fn.call(c[d].context, t, n);
                    break;
                  case 4:
                    c[d].fn.call(c[d].context, t, n, i);
                    break;
                  default:
                    if (!u) for (p = 1, u = Array(l - 1); p < l; p++) u[p - 1] = arguments[p];
                    c[d].fn.apply(c[d].context, u);
                }
            }
            return !0;
          }),
          (c.prototype.on = function (e, t, n) {
            return o(this, e, t, n, !1);
          }),
          (c.prototype.once = function (e, t, n) {
            return o(this, e, t, n, !0);
          }),
          (c.prototype.removeListener = function (e, t, n, i) {
            var a = r ? r + e : e;
            if (!this._events[a]) return this;
            if (!t) return (s(this, a), this);
            var o = this._events[a];
            if (o.fn) o.fn !== t || (i && !o.once) || (n && o.context !== n) || s(this, a);
            else {
              for (var c = 0, l = [], u = o.length; c < u; c++)
                (o[c].fn !== t || (i && !o[c].once) || (n && o[c].context !== n)) && l.push(o[c]);
              l.length ? (this._events[a] = l.length === 1 ? l[0] : l) : s(this, a);
            }
            return this;
          }),
          (c.prototype.removeAllListeners = function (e) {
            var t;
            return (
              e
                ? ((t = r ? r + e : e), this._events[t] && s(this, t))
                : ((this._events = new i()), (this._eventsCount = 0)),
              this
            );
          }),
          (c.prototype.off = c.prototype.removeListener),
          (c.prototype.addListener = c.prototype.on),
          (c.prefixed = r),
          (c.EventEmitter = c),
          t !== void 0 && (t.exports = c));
      })),
      (x0 = b0().EventEmitter),
      (S0 = class {
        _emitter = new x0();
        eventNames() {
          return this._emitter.eventNames();
        }
        eventListeners() {
          let e = {};
          for (let t of this._emitter.eventNames()) e[t] = this._emitter.listeners(t);
          return e;
        }
        on(e, t) {
          this.addEventListener(e, t, !1, !1, this);
        }
        off(e, t) {
          this.removeEventListeners(e, t);
        }
        once(e, t) {
          this.addEventListener(e, t, !0, !1, this);
        }
        unique(e, t) {
          this.addEventListener(e, t, !1, !0, this);
        }
        addEventListener(e, t, n, r, i) {
          if (r) {
            for (let e of this._emitter.eventNames()) if (t === this._emitter.listeners(e)) return;
          }
          n === !0 ? this._emitter.once(e, t, i) : this._emitter.addListener(e, t, i);
        }
        removeEventListeners(e, t) {
          e ? this._emitter.removeListener(e, t) : this.removeAllEventListeners();
        }
        removeAllEventListeners() {
          this._emitter.removeAllListeners();
        }
        countEventListeners(e) {
          if (e) return this._emitter.listeners(e).length;
          {
            let e = 0;
            for (let t of this._emitter.eventNames()) e += this._emitter.listeners(t).length;
            return e;
          }
        }
        emit(e, ...t) {
          this._emitter.emit(e, ...t);
        }
      }),
      (C0 = (e) => {
        setTimeout(e, 1 / 60);
      }),
      (w0 = H.requestAnimationFrame || C0),
      (T0 = (e) => w0(e)),
      (E0 = 1 / 60),
      (D0 = class extends S0 {
        _started = !1;
        _frame = 0;
        _frameTasks = [];
        addFrameTask(e) {
          this._frameTasks.push(e);
        }
        _processFrameTasks() {
          let e = this._frameTasks,
            t = e.length;
          if (t !== 0) {
            for (let n = 0; n < t; n++) e[n]?.();
            e.length = 0;
          }
        }
        static set TimeStep(e) {
          E0 = e;
        }
        static get TimeStep() {
          return E0;
        }
        constructor(e = !1) {
          (super(), e && this.start());
        }
        start() {
          return (this._started || ((this._frame = 0), (this._started = !0), T0(this.tick)), this);
        }
        stop() {
          return ((this._started = !1), this);
        }
        get frame() {
          return this._frame;
        }
        get time() {
          return this._frame * E0;
        }
        tick = () => {
          this._started &&
            (T0(this.tick),
            this.emit(`update`, this._frame, E0),
            this.emit(`render`, this._frame, E0),
            this._processFrameTasks(),
            this._frame++);
        };
      }),
      (O0 = /* @__PURE__ */ new D0()),
      (k0 = (e) => ({
        correct: (t, { projectionDelta: n, treeScale: r }) => {
          if ((typeof t == `string` && (t = parseFloat(t)), t === 0)) return `0px`;
          let i = t;
          return (
            n && r && ((i = Math.round(t / n[e].scale / r[e])), (i = Math.max(i, 1))),
            i + `px`
          );
        },
      })),
      Se({
        borderTopWidth: k0(`y`),
        borderLeftWidth: k0(`x`),
        borderRightWidth: k0(`x`),
        borderBottomWidth: k0(`y`),
      }),
      (A0 = /* @__PURE__ */ f.createContext({
        getLayoutId: (e) => null,
        persistLayoutIdCache: () => {},
        top: !1,
        enabled: !0,
      })),
      (j0 = {
        background: void 0,
        display: `flex`,
        flexDirection: `column`,
        justifyContent: `center`,
        alignItems: `center`,
        lineHeight: `1.4em`,
        textOverflow: `ellipsis`,
        overflow: `hidden`,
        minHeight: 0,
        width: `100%`,
        height: `100%`,
      }),
      (M0 = {
        ...j0,
        border: `1px solid rgba(149, 149, 149, 0.15)`,
        borderRadius: 6,
        fontSize: `12px`,
        backgroundColor: `rgba(149, 149, 149, 0.1)`,
        color: `#a5a5a5`,
      }),
      (N0 = {
        overflow: `hidden`,
        whiteSpace: `nowrap`,
        textOverflow: `ellipsis`,
        maxWidth: `100%`,
        flexShrink: 0,
        padding: `0 10px`,
      }),
      (P0 = { ...N0, fontWeight: 500 }),
      (F0 = {
        ...N0,
        whiteSpace: `pre`,
        maxHeight: `calc(50% - calc(20px * var(--framerInternalCanvas-canvasPlaceholderContentScaleFactor, 1)))`,
        WebkitMaskImage: `linear-gradient(to bottom, black 80%, transparent 100%)`,
      }),
      (I0 = (e) => e),
      (L0 =
        /^(?:children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|download|draggable|encType|enterKeyHint|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|[dkrxyz]|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y1|y2|yChannelSelector|zoomAndPan|for|class|autofocus|(?:[Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*)$/u),
      (R0 = /* #__PURE__ */ wo(
        (e) =>
          L0.test(e) || (e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) < 91)
      )),
      (z0 = (e) => () => {
        wa(e);
      }),
      (B0 = () => () => {}),
      (V0 = {
        imagePlaceholderSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="126" height="126"><path id="a" d="M126 0v21.584L21.584 126H0v-17.585L108.415 0H126Zm0 108.414V126h-17.586L126 108.414Zm0-84v39.171L63.585 126H24.414L126 24.414Zm0 42v39.17L105.584 126h-39.17L126 66.414ZM105.586 0 0 105.586V66.415L66.415 0h39.171Zm-42 0L0 63.586V24.415L24.415 0h39.171Zm-42 0L0 21.586V0h21.586Z" fill="rgb(136, 136, 136, 0.2)" fill-rule="evenodd"/></svg>`,
        useImageSource(e) {
          return e.src ?? ``;
        },
        useImageElement(e, t, n) {
          let r = U0.useImageSource(e, t, n);
          return s(() => {
            let t = new Image();
            return ((t.src = r), e.srcSet && (t.srcset = e.srcSet), t);
          }, [r, e.srcSet]);
        },
        canRenderOptimizedCanvasImage() {
          return !1;
        },
        fontStore: {
          isSelectorLoaded() {
            return !0;
          },
          async loadFonts() {
            return { newlyLoadedFontCount: 0 };
          },
          async loadWebFontsFromSelectors() {
            return [];
          },
          async loadMissingFonts() {},
        },
        isOnPageCanvas: !1,
      }),
      (H0 = !1),
      (U0 = /* @__PURE__ */ new Proxy(V0, {
        get(e, t, n) {
          return Reflect.has(e, t)
            ? Reflect.get(e, t, n)
            : [`getLogger`].includes(String(t))
              ? B0()
              : z0(
                  H0
                    ? `${String(t)} is not available in this version of Framer.`
                    : `${String(t)} is only available inside of Framer. https://www.framer.com/`
                );
        },
      })),
      (W0 = {
        isSelectorLoaded(e) {
          return U0.fontStore.isSelectorLoaded(e);
        },
        loadFonts(e) {
          return U0.fontStore.loadFonts(e);
        },
        loadWebFontsFromSelectors(e) {
          return U0.fontStore.loadWebFontsFromSelectors(e);
        },
        loadMissingFonts(e, t) {
          return U0.fontStore.loadMissingFonts(e, t);
        },
      }),
      (G0 = { borderRadius: `inherit`, cornerShape: `inherit` }),
      (K0 = { position: `absolute`, ...G0, top: 0, right: 0, bottom: 0, left: 0 }),
      (q0 = `src`),
      (J0 = {
        isImageObject: function (e) {
          return !e || typeof e == `string` ? !1 : typeof e == `object` && q0 in e;
        },
      }),
      (Y0 = /* @__PURE__ */ (() => {
        function e(e, t) {
          return { a: e, b: t };
        }
        return (
          (e.offset = (t, n) => {
            let r = Vo(ja.angleFromX(t.a, t.b)),
              i = n * Math.sin(r),
              a = n * Math.cos(r);
            return e({ x: t.a.x + i, y: t.a.y - a }, { x: t.b.x + i, y: t.b.y - a });
          }),
          (e.intersection = (e, t, n) => {
            let r = e.a.x,
              i = e.a.y,
              a = e.b.x,
              o = e.b.y,
              s = t.a.x,
              c = t.a.y,
              l = t.b.x,
              u = t.b.y,
              d = (l - s) * (c - i) - (u - c) * (s - r),
              f = (l - s) * (o - i) - (u - c) * (a - r),
              p = (a - r) * (c - i) - (o - i) * (s - r);
            if ((d === 0 && f === 0) || f === 0) return null;
            let m = d / f,
              h = p / f;
            return n && (m < 0 || m > 1 || h < 0 || h > 1)
              ? null
              : { x: r + m * (a - r), y: i + m * (o - i) };
          }),
          (e.intersectionAngle = (e, t) => {
            let n = e.b.x - e.a.x,
              r = e.b.y - e.a.y,
              i = t.b.x - t.a.x,
              a = t.b.y - t.a.y;
            return Math.atan2(n * a - r * i, n * i + r * a) * (180 / Math.PI);
          }),
          (e.isOrthogonal = (e) => e.a.x === e.b.x || e.a.y === e.b.y),
          (e.perpendicular = (t, n) => {
            let r = t.a.x - t.b.x,
              i = t.a.y - t.b.y;
            return e(ja(n.x - i, n.y + r), n);
          }),
          (e.projectPoint = (t, n) => {
            let r = e.perpendicular(t, n);
            return e.intersection(t, r);
          }),
          (e.pointAtPercentDistance = (t, n) => {
            let r = e.distance(t),
              i = (n * r) / r;
            return { x: i * t.b.x + (1 - i) * t.a.x, y: i * t.b.y + (1 - i) * t.a.y };
          }),
          (e.distance = (e) => ja.distance(e.a, e.b)),
          e
        );
      })()),
      (X = {
        equals: function (e, t) {
          return e === t
            ? !0
            : !e || !t
              ? !1
              : e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
        },
        from: (e) => ({ x: e.x, y: e.y, width: e.width, height: e.height }),
        atOrigin: (e) => ({ x: 0, y: 0, width: e.width, height: e.height }),
        fromTwoPoints: (e, t) => ({
          x: Math.min(e.x, t.x),
          y: Math.min(e.y, t.y),
          width: Math.abs(e.x - t.x),
          height: Math.abs(e.y - t.y),
        }),
        fromRect: (e) => ({
          x: e.left,
          y: e.top,
          width: e.right - e.left,
          height: e.bottom - e.top,
        }),
        multiply: (e, t) => ({ x: e.x * t, y: e.y * t, width: e.width * t, height: e.height * t }),
        divide: (e, t) => X.multiply(e, 1 / t),
        offset: (e, t) => {
          let n = typeof t.x == `number` ? t.x : 0,
            r = typeof t.y == `number` ? t.y : 0;
          return { ...e, x: e.x + n, y: e.y + r };
        },
        inflate: (e, t) => {
          if (t === 0) return e;
          let n = 2 * t;
          return { x: e.x - t, y: e.y - t, width: e.width + n, height: e.height + n };
        },
        pixelAligned: (e) => {
          let t = Math.round(e.x),
            n = Math.round(e.y),
            r = Math.round(e.x + e.width),
            i = Math.round(e.y + e.height);
          return { x: t, y: n, width: Math.max(r - t, 0), height: Math.max(i - n, 0) };
        },
        halfPixelAligned: (e) => {
          let t = Math.round(e.x * 2) / 2,
            n = Math.round(e.y * 2) / 2,
            r = Math.round((e.x + e.width) * 2) / 2,
            i = Math.round((e.y + e.height) * 2) / 2;
          return { x: t, y: n, width: Math.max(r - t, 1), height: Math.max(i - n, 1) };
        },
        round: (e, t = 0) => ({
          x: Oa(e.x, t),
          y: Oa(e.y, t),
          width: Oa(e.width, t),
          height: Oa(e.height, t),
        }),
        roundToOutside: (e) => {
          let t = Math.floor(e.x),
            n = Math.floor(e.y),
            r = Math.ceil(e.x + e.width),
            i = Math.ceil(e.y + e.height);
          return { x: t, y: n, width: Math.max(r - t, 0), height: Math.max(i - n, 0) };
        },
        minX: (e) => e.x,
        maxX: (e) => e.x + e.width,
        minY: (e) => e.y,
        maxY: (e) => e.y + e.height,
        positions: (e) => ({
          minX: e.x,
          midX: e.x + e.width / 2,
          maxX: X.maxX(e),
          minY: e.y,
          midY: e.y + e.height / 2,
          maxY: X.maxY(e),
        }),
        center: (e) => ({ x: e.x + e.width / 2, y: e.y + e.height / 2 }),
        boundingRectFromPoints: (e) => {
          let t = 1 / 0,
            n = -1 / 0,
            r = 1 / 0,
            i = -1 / 0;
          for (let a = 0; a < e.length; a++) {
            let o = e[a];
            ((t = Math.min(t, o.x)),
              (n = Math.max(n, o.x)),
              (r = Math.min(r, o.y)),
              (i = Math.max(i, o.y)));
          }
          return { x: t, y: r, width: n - t, height: i - r };
        },
        fromPoints: (e) => {
          let [t, n, r, i] = e,
            { x: a, y: o } = t;
          return { x: a, y: o, width: ja.distance(t, n), height: ja.distance(t, i) };
        },
        merge: (...e) => {
          let t = { x: Math.min(...e.map(X.minX)), y: Math.min(...e.map(X.minY)) },
            n = { x: Math.max(...e.map(X.maxX)), y: Math.max(...e.map(X.maxY)) };
          return X.fromTwoPoints(t, n);
        },
        intersection: (e, t) => {
          let n = Math.max(e.x, t.x),
            r = Math.min(e.x + e.width, t.x + t.width),
            i = Math.max(e.y, t.y),
            a = Math.min(e.y + e.height, t.y + t.height);
          return { x: n, y: i, width: r - n, height: a - i };
        },
        points: (e) => [
          { x: X.minX(e), y: X.minY(e) },
          { x: X.minX(e), y: X.maxY(e) },
          { x: X.maxX(e), y: X.minY(e) },
          { x: X.maxX(e), y: X.maxY(e) },
        ],
        pointsAtOrigin: (e) => [
          { x: 0, y: 0 },
          { x: e.width, y: 0 },
          { x: e.width, y: e.height },
          { x: 0, y: e.height },
        ],
        transform: (e, t) => {
          let { x: n, y: r } = t.transformPoint({ x: e.x, y: e.y }),
            { x: i, y: a } = t.transformPoint({ x: e.x + e.width, y: e.y }),
            { x: o, y: s } = t.transformPoint({ x: e.x + e.width, y: e.y + e.height }),
            { x: c, y: l } = t.transformPoint({ x: e.x, y: e.y + e.height }),
            u = Math.min(n, i, o, c),
            d = Math.max(n, i, o, c) - u,
            f = Math.min(r, a, s, l);
          return { x: u, y: f, width: d, height: Math.max(r, a, s, l) - f };
        },
        containsPoint: (e, t) =>
          !(
            t.x < X.minX(e) ||
            t.x > X.maxX(e) ||
            t.y < X.minY(e) ||
            t.y > X.maxY(e) ||
            Number.isNaN(e.x) ||
            Number.isNaN(e.y)
          ),
        containsRect: (e, t) => {
          for (let n of X.points(t)) if (!X.containsPoint(e, n)) return !1;
          return !0;
        },
        toCSS: (e) => ({
          display: `block`,
          transform: `translate(${e.x}px, ${e.y}px)`,
          width: `${e.width}px`,
          height: `${e.height}px`,
        }),
        inset: (e, t) => ({
          x: e.x + t,
          y: e.y + t,
          width: Math.max(0, e.width - 2 * t),
          height: Math.max(0, e.height - 2 * t),
        }),
        intersects: (e, t) =>
          !(t.x >= X.maxX(e) || X.maxX(t) <= e.x || t.y >= X.maxY(e) || X.maxY(t) <= e.y),
        overlapHorizontally: (e, t) => {
          let n = X.maxX(e),
            r = X.maxX(t);
          return n > t.x && r > e.x;
        },
        overlapVertically: (e, t) => {
          let n = X.maxY(e),
            r = X.maxY(t);
          return n > t.y && r > e.y;
        },
        doesNotIntersect: (e, t) => !t.some((t) => X.intersects(t, e)),
        isEqual: (e, t) => X.equals(e, t),
        cornerPoints: (e) => {
          let t = e.x,
            n = e.x + e.width,
            r = e.y,
            i = e.y + e.height;
          return [
            { x: t, y: r },
            { x: n, y: r },
            { x: n, y: i },
            { x: t, y: i },
          ];
        },
        midPoints: (e) => {
          let t = e.x,
            n = e.x + e.width / 2,
            r = e.x + e.width,
            i = e.y,
            a = e.y + e.height / 2,
            o = e.y + e.height;
          return [
            { x: n, y: i },
            { x: r, y: a },
            { x: n, y: o },
            { x: t, y: a },
          ];
        },
        pointDistance: (e, t) => {
          let n = 0,
            r = 0;
          return (
            t.x < e.x ? (n = e.x - t.x) : t.x > X.maxX(e) && (n = t.x - X.maxX(e)),
            t.y < e.y ? (r = e.y - t.y) : t.y > X.maxY(e) && (r = t.y - X.maxY(e)),
            ja.distance({ x: n, y: r }, { x: 0, y: 0 })
          );
        },
        delta: (e, t) => {
          let n = { x: X.minX(e), y: X.minY(e) },
            r = { x: X.minX(t), y: X.minY(t) };
          return { x: n.x - r.x, y: n.y - r.y };
        },
        withMinSize: (e, t) => {
          let { width: n, height: r } = t,
            i = e.width - n,
            a = e.height - r;
          return {
            width: Math.max(e.width, n),
            height: Math.max(e.height, r),
            x: e.width < n ? e.x + i / 2 : e.x,
            y: e.height < r ? e.y + a / 2 : e.y,
          };
        },
        anyPointsOutsideRect: (e, t) => {
          let n = X.minX(e),
            r = X.minY(e),
            i = X.maxX(e),
            a = X.maxY(e);
          for (let e of t) if (e.x < n || e.x > i || e.y < r || e.y > a) return !0;
          return !1;
        },
        edges: (e) => {
          let [t, n, r, i] = X.cornerPoints(e);
          return [Y0(t, n), Y0(n, r), Y0(r, i), Y0(i, t)];
        },
        rebaseRectOnto: (e, t, n, r) => {
          let i = { ...e };
          switch (n) {
            case `bottom`:
            case `top`:
              switch (r) {
                case `start`:
                  i.x = t.x;
                  break;
                case `center`:
                  i.x = t.x + t.width / 2 - e.width / 2;
                  break;
                case `end`:
                  i.x = t.x + t.width - e.width;
                  break;
                default:
                  V(r);
              }
              break;
            case `left`:
              i.x = t.x - e.width;
              break;
            case `right`:
              i.x = t.x + t.width;
              break;
            default:
              V(n);
          }
          switch (n) {
            case `left`:
            case `right`:
              switch (r) {
                case `start`:
                  i.y = t.y;
                  break;
                case `center`:
                  i.y = t.y + t.height / 2 - e.height / 2;
                  break;
                case `end`:
                  i.y = t.y + t.height - e.height;
                  break;
                default:
                  V(r);
              }
              break;
            case `top`:
              i.y = t.y - e.height;
              break;
            case `bottom`:
              i.y = t.y + t.height;
              break;
            default:
              V(n);
          }
          return i;
        },
        constrain: (e, t) => {
          if (!t) return e;
          let n = Math.max(e.y, t.y);
          n = Math.min(n, t.y + t.height - e.height);
          let r = Math.max(e.x, t.x);
          return (
            (r = Math.min(r, t.x + t.width - e.width)),
            { x: r, y: n, width: e.width, height: e.height }
          );
        },
        closestEdge: (e, t) => {
          let n = X.center(e),
            r = Y0(t, n),
            i = X.edges(e);
          for (let e = 0; e < i.length; e++) {
            let t = i[e];
            if (t && Y0.intersection(r, t, !0)) {
              let n = X0[e];
              return (B(n, () => `Invalid edge name: ${JSON.stringify(X0)}`), { edge: t, name: n });
            }
          }
        },
        closestRect: (e, t) => {
          let n = 0,
            r = e[0];
          B(r, `Rect array is empty`);
          let i = X.pointDistance(r, t);
          for (let a = 1; a < e.length; a += 1) {
            let o = e[a];
            B(o);
            let s = X.pointDistance(o, t);
            if ((s < i && ((n = a), (r = o), (i = s)), i === 0)) break;
          }
          return { rect: r, index: n };
        },
      }),
      (X0 = [`top`, `right`, `bottom`, `left`]),
      (Z0 = {
        quickfix: (e) => (
          (Ho(e.widthType) || Ho(e.heightType)) && (e.aspectRatio = null),
          K(e.aspectRatio) &&
            (e.left && e.right && (e.widthType = 0),
            e.top && e.bottom && (e.heightType = 0),
            e.left && e.right && e.top && e.bottom && (e.bottom = !1),
            e.widthType !== 0 && e.heightType !== 0 && (e.heightType = 0)),
          e.left &&
            e.right &&
            ((e.fixedSize || Ho(e.widthType) || K(e.maxWidth)) && (e.right = !1),
            (e.widthType = 0)),
          e.top &&
            e.bottom &&
            ((e.fixedSize || Ho(e.heightType) || K(e.maxHeight)) && (e.bottom = !1),
            (e.heightType = 0)),
          e
        ),
      }),
      (Q0 = {
        fromProperties: (e) => {
          let {
              left: t,
              right: n,
              top: r,
              bottom: i,
              width: a,
              height: o,
              centerX: s,
              centerY: c,
              aspectRatio: l,
              autoSize: u,
            } = e,
            d = Z0.quickfix({
              left: K(t) || Ea(t),
              right: K(n) || Ea(n),
              top: K(r) || Ea(r),
              bottom: K(i) || Ea(i),
              widthType: Uo(a),
              heightType: Uo(o),
              aspectRatio: l || null,
              fixedSize: u === !0,
            }),
            f = null,
            p = null,
            m = 0,
            h = 0;
          if (d.widthType !== 0 && typeof a == `string`) {
            let e = parseFloat(a);
            a.endsWith(`fr`)
              ? ((m = 3), (f = e))
              : a === `auto`
                ? (m = 2)
                : ((m = 1), (f = e / 100));
          } else a !== void 0 && typeof a != `string` && (f = i0.getNumber(a));
          if (d.heightType !== 0 && typeof o == `string`) {
            let e = parseFloat(o);
            o.endsWith(`fr`)
              ? ((h = 3), (p = e))
              : o === `auto`
                ? (h = 2)
                : ((h = 1), (p = parseFloat(o) / 100));
          } else o !== void 0 && typeof o != `string` && (p = i0.getNumber(o));
          let g = 0.5,
            _ = 0.5;
          return (
            s && (g = parseFloat(s) / 100),
            c && (_ = parseFloat(c) / 100),
            {
              left: d.left ? i0.getNumber(t) : null,
              right: d.right ? i0.getNumber(n) : null,
              top: d.top ? i0.getNumber(r) : null,
              bottom: d.bottom ? i0.getNumber(i) : null,
              widthType: m,
              heightType: h,
              width: f,
              height: p,
              aspectRatio: d.aspectRatio || null,
              centerAnchorX: g,
              centerAnchorY: _,
            }
          );
        },
        toSize: (e, t, n, r) => {
          let i = null,
            a = null,
            o = t?.sizing ? i0.getNumber(t?.sizing.width) : null,
            s = t?.sizing ? i0.getNumber(t?.sizing.height) : null,
            c = Yo(e.left, e.right);
          if (o && K(c)) i = o - c;
          else if (n && Ho(e.widthType)) i = n.width;
          else if (K(e.width))
            switch (e.widthType) {
              case 0:
                i = e.width;
                break;
              case 3:
                i = r ? (r.freeSpaceInParent.width / r.freeSpaceUnitDivisor.width) * e.width : null;
                break;
              case 1:
              case 4:
                o && (i = o * e.width);
                break;
              case 2:
              case 5:
                break;
              default:
                V(e.widthType);
            }
          let l = Yo(e.top, e.bottom);
          if (s && K(l)) a = s - l;
          else if (n && Ho(e.heightType)) a = n.height;
          else if (K(e.height))
            switch (e.heightType) {
              case 0:
                a = e.height;
                break;
              case 3:
                a = r
                  ? (r.freeSpaceInParent.height / r.freeSpaceUnitDivisor.height) * e.height
                  : null;
                break;
              case 1:
              case 4:
                s && (a = s * e.height);
                break;
              case 2:
              case 5:
                break;
              default:
                V(e.heightType);
            }
          return Jo(i, a, e, { height: s ?? 0, width: o ?? 0 }, t?.viewport);
        },
        toRect: (e, t = null, n = null, r = !1, i = null) => {
          let a = e.left || 0,
            o = e.top || 0,
            { width: s, height: c } = Q0.toSize(e, t, n, i),
            l = t?.positioning ?? null,
            u = l ? i0.getNumber(l.width) : null,
            d = l ? i0.getNumber(l.height) : null;
          (e.left === null
            ? u && e.right !== null
              ? (a = u - e.right - s)
              : u && (a = e.centerAnchorX * u - s / 2)
            : (a = e.left),
            e.top === null
              ? d && e.bottom !== null
                ? (o = d - e.bottom - c)
                : d && (o = e.centerAnchorY * d - c / 2)
              : (o = e.top));
          let f = { x: a, y: o, width: s, height: c };
          return r ? X.pixelAligned(f) : f;
        },
      }),
      ($0 = 200),
      (ev = 200),
      (tv = /* @__PURE__ */ f.createContext({ parentSize: 0 })),
      (nv = (e) => {
        let t = rs(),
          { parentSize: n, children: r } = e,
          i = f.useMemo(() => ({ parentSize: n }), [as(n), os(n)]);
        return t === 1 ? r || null : /* @__PURE__ */ O(tv.Provider, { value: i, children: r });
      }),
      (rv = /* @__PURE__ */ f.createContext(void 0)),
      (iv = `style[data-framer-css-ssr-minified]`),
      (av = /* #__PURE__ */ (() => {
        if (!ar()) return /* @__PURE__ */ new Set();
        let e = document.querySelector(iv)?.getAttribute(`data-framer-components`);
        return e ? new Set(e.split(` `)) : /* @__PURE__ */ new Set();
      })()),
      (ov = `data-framer-css-ssr`),
      (sv = (e, t, n) => (
        fs() &&
          n !== void 0 &&
          !Be(t) &&
          (Array.isArray(t)
            ? t
            : t.split(`
`)
          ).filter(Boolean),
        f.forwardRef((r, i) => {
          let { sheet: a, cache: o } = f.useContext(rv) ?? {},
            s = n;
          if (!ar()) {
            Be(t) && (t = t(ps(), r));
            let e = Array.isArray(t)
              ? t.join(`
`)
              : t;
            lv.add(e, s);
          }
          return (
            c(() => {
              (s && av.has(s)) ||
                (Be(t)
                  ? t(ps(), r)
                  : Array.isArray(t)
                    ? t
                    : t.split(`
`)
                ).forEach((e) => e && nt(e, a, o));
            }, []),
            /* @__PURE__ */ O(e, { ...r, ref: i })
          );
        })
      )),
      (cv = class {
        styles = /* @__PURE__ */ new Set();
        componentIds = /* @__PURE__ */ new Set();
        add(e, t) {
          (this.styles.add(e), t && this.componentIds.add(t));
        }
        getStyles() {
          return this.styles;
        }
        getComponentIds() {
          return this.componentIds;
        }
        clear() {
          (this.styles.clear(), this.componentIds.clear());
        }
      }),
      (lv = /* @__PURE__ */ new cv()),
      (fv = /* @__PURE__ */ nr()),
      (pv = /* @__PURE__ */ f.createContext(!1)),
      (mv = class {
        sharedResizeObserver;
        callbacks = /* @__PURE__ */ new WeakMap();
        constructor() {
          this.sharedResizeObserver = new ResizeObserver(this.updateResizedElements.bind(this));
        }
        updateResizedElements(e) {
          for (let t of e) {
            let e = this.callbacks.get(t.target);
            e && e(t.contentRect);
          }
        }
        observeElementWithCallback(e, t) {
          (this.sharedResizeObserver.observe(e), this.callbacks.set(e, t));
        }
        unobserve(e) {
          (this.sharedResizeObserver.unobserve(e), this.callbacks.delete(e));
        }
      }),
      (hv = ar() ? new mv() : void 0),
      (gv = `0.000001px`),
      (_v = ` translateZ(${gv})`),
      (vv = sr() || rr() || cr()),
      (yv = /* @__PURE__ */ (() => {
        class e extends D {
          static defaultProps = {};
          static applyWillChange(e, t, n) {
            e.willChangeTransform && (n ? As(t) : js(t));
          }
          layerElement = null;
          setLayerElement = (e) => {
            this.layerElement = e;
          };
          shouldComponentUpdate(e, t) {
            return e._needsMeasure || this.state !== t || !gn(this.props, e);
          }
          componentDidUpdate(e) {
            I0(this.props).clip &&
              I0(this.props).radius === 0 &&
              I0(e).radius !== 0 &&
              Ns(this.layerElement, `overflow`, `hidden`, !1);
          }
        }
        return e;
      })()),
      (bv = (e) => {
        let t = 0,
          n,
          r;
        if (e.length === 0) return t;
        for (n = 0; n < e.length; n++) ((r = e.charCodeAt(n)), (t = (t << 5) - t + r), (t |= 0));
        return t;
      }),
      (xv = {
        hueRotate: (e, t) => Y.toHslString(Y.hueRotate(Y(e), t)),
        setAlpha: (e, t) => Y.toRgbString(Y.alpha(Y(e), t)),
        getAlpha: (e) => {
          let t = Xa(e);
          return t ? t.a : 1;
        },
        multiplyAlpha: (e, t) => Y.toRgbString(Y.multiplyAlpha(Y(e), t)),
        toHexValue: (e) => Y.toHex(Y(e)).toUpperCase(),
        toHex: (e) => Y.toHexString(Y(e)).toUpperCase(),
        toRgb: (e) => Y.toRgb(Y(e)),
        toRgbString: (e) => Y.toRgbString(Y(e)),
        toHSV: (e) => Y.toHsv(Y(e)),
        toHSL: (e) => Y.toHsl(Y(e)),
        toHslString: (e) => Y.toHslString(Y(e)),
        toHsvString: (e) => Y.toHsvString(Y(e)),
        hsvToHSLString: (e) => Y.toHslString(Y(Ra(e.h, e.s, e.v, e.a))),
        hsvToHexValue: (e) => Y.toHex(Y(Ra(e.h, e.s, e.v, e.a))).toUpperCase(),
        hsvToHex: (e) => Y.toHexString(Y(Ra(e.h, e.s, e.v, e.a))).toUpperCase(),
        hsvToRgbString: (e) => Y.toRgbString(Y(Ra(e.h, e.s, e.v, e.a))),
        hsvToString: (e) => Ra(e.h, e.s, e.v),
        rgbaToString: (e) => Y.toRgbString(Y(e)),
        rgbToHexValue: (e) => Y.toHex(Y(e)),
        rgbToHexString: (e) => Y.toHexString(Y(e)),
        hslToString: (e) => Y.toHslString(Y(e)),
        hslToRgbString: (e) => Y.toRgbString(Y(e)),
        toColorPickerSquare: (e) => Y.toRgbString(Y({ h: e, s: 1, l: 0.5, a: 1 })),
        isValid: (e) => Y(e).isValid !== !1,
        equals: (e, t) =>
          Y.isP3String(e) || Y.isP3String(t)
            ? e === t
            : (typeof e == `string` && (e = Y(e)),
              typeof t == `string` && (t = Y(t)),
              Y.equal(e, t)),
        toHexOrRgbaString: (e) => {
          let t = Y(e);
          return t.a === 1 ? Y.toHexString(t) : Y.toRgbString(t);
        },
        toFormatString: (e) => (Y.isP3String(e) ? e : Y.toRgbString(Y(e))),
      }),
      (Sv = /var\(.+\)/u),
      (Cv = /* @__PURE__ */ new Map()),
      (wv = [`stops`]),
      (Tv = [`start`, `end`]),
      (Ev = [`angle`, `alpha`]),
      (Dv = {
        isLinearGradient: (e) => z(e) && Ev.every((t) => t in e) && (Vs(e) || Bs(e)),
        hash: (e) => e.angle ^ zs(e, e.alpha),
        toCSS: (e, t, n) => {
          let r = Rs(e, e.alpha),
            i = t === void 0 ? e.angle : t;
          return `linear-gradient(${Math.round(i)}deg, ${r.map((e) => `${n?.(e.value) ?? e.value} ${e.position * 100}%`).join(`, `)})`;
        },
      }),
      (Ov = [`widthFactor`, `heightFactor`, `centerAnchorX`, `centerAnchorY`, `alpha`]),
      (kv = {
        isRadialGradient: (e) => z(e) && Ov.every((t) => t in e) && (Vs(e) || Bs(e)),
        hash: (e) =>
          e.centerAnchorX ^ e.centerAnchorY ^ e.widthFactor ^ e.heightFactor ^ zs(e, e.alpha),
        toCSS: (e, t) => {
          let { alpha: n, widthFactor: r, heightFactor: i, centerAnchorX: a, centerAnchorY: o } = e,
            s = Rs(e, n),
            c = s.map((e, n) => {
              let r = s[n + 1],
                i = e.position === 1 && r?.position === 1 ? e.position - 1e-4 : e.position;
              return `${t?.(e.value) ?? e.value} ${i * 100}%`;
            });
          return `radial-gradient(${r * 100}% ${i * 100}% at ${a * 100}% ${o * 100}%, ${c.join(`, `)})`;
        },
      }),
      (Av = [
        `onClick`,
        `onDoubleClick`,
        `onMouse`,
        `onMouseDown`,
        `onMouseUp`,
        `onTapDown`,
        `onTap`,
        `onTapUp`,
        `onPointer`,
        `onPointerDown`,
        `onPointerUp`,
        `onTouch`,
        `onTouchDown`,
        `onTouchUp`,
      ]),
      (jv = /* @__PURE__ */ new Set([...Av, ...Av.map((e) => `${e}Capture`)])),
      (Mv = `overflow`),
      (Nv = { x: 0, y: 0, width: 200, height: 200 }),
      (Pv = /* @__PURE__ */ new Set([
        `width`,
        `height`,
        `opacity`,
        `overflow`,
        `radius`,
        `background`,
        `color`,
        `x`,
        `y`,
        `z`,
        `rotate`,
        `rotateX`,
        `rotateY`,
        `rotateZ`,
        `scale`,
        `scaleX`,
        `scaleY`,
        `skew`,
        `skewX`,
        `skewY`,
        `originX`,
        `originY`,
        `originZ`,
      ])),
      (Fv = /* @__PURE__ */ T(function (e, t) {
        let { name: n, center: r, border: i, _border: a, __portal: o } = e,
          { props: s, children: c } = bs(e),
          l = Qs(s),
          u = Ss(e),
          d = qs(e),
          f = A(null),
          p = t ?? f,
          m = {
            "data-framer-component-type": e.componentType ?? `Frame`,
            "data-framer-cursor": d,
            "data-framer-highlight": d === `pointer` || void 0,
            "data-layoutid": u,
            "data-framer-offset-parent-id": I0(e)[`data-framer-offset-parent-id`],
          };
        !$s(e) && n && (I0(m)[`data-framer-name`] = n);
        let [h, g] = Zs(s),
          _ = Xs(s),
          v = ls(_),
          y = r && !(g && !v && Zo(_)) ? r : void 0;
        (y ? (l.transformTemplate ||= xs(r)) : (l.transformTemplate ||= void 0),
          Object.assign(m, vs(y, s.style)),
          Os(e, p));
        let b = Lo(e),
          x = ec(s, _, g, S(pv)),
          C = ss(
            /* @__PURE__ */ ee(w, {
              children: [
                b
                  ? /* @__PURE__ */ O(No, {
                      alt: e.alt ?? ``,
                      image: b,
                      containerSize: g ?? void 0,
                      nodeId: e.id && ys(e.id),
                      layoutId: u,
                    })
                  : null,
                c,
                /* @__PURE__ */ O(Fo, { ...a, border: i, layoutId: u }),
              ],
            }),
            x
          ),
          T = ds(e.as),
          E = us(b);
        return (
          e.fitImageDimension &&
            E &&
            ((h[e.fitImageDimension] = `auto`), (h.aspectRatio = E.width / E.height)),
          /* @__PURE__ */ ee(T, { ...m, ...l, layoutId: u, style: h, ref: p, children: [C, o] })
        );
      })),
      (Iv = /* @__PURE__ */ gs(
        /* @__PURE__ */ T(function (e, t) {
          let { visible: n = !0 } = e;
          return n ? /* @__PURE__ */ O(Fv, { ...e, ref: t }) : null;
        })
      )),
      (Lv = `__LAYOUT_TREE_ROOT`),
      (Rv = /* @__PURE__ */ f.createContext({
        schedulePromoteTree: () => {},
        scheduleProjectionDidUpdate: () => {},
        initLead: () => {},
      })),
      (zv = class extends D {
        shouldAnimate = !1;
        transition;
        lead;
        follow;
        scheduledPromotion = !1;
        scheduledDidUpdate = !1;
        getSnapshotBeforeUpdate() {
          if (!this.scheduledPromotion || !this.lead || !this.follow) return null;
          let e = this.lead?.layoutMaybeMutated && !this.shouldAnimate;
          return (
            this.lead.projectionNodes.forEach((t) => {
              t?.promote({
                needsReset: e,
                transition: this.shouldAnimate ? this.transition : void 0,
                preserveFollowOpacity:
                  t.options.layoutId === `__LAYOUT_TREE_ROOT` && !this.follow?.isExiting,
              });
            }),
            this.shouldAnimate
              ? (this.follow.layoutMaybeMutated = !0)
              : this.scheduleProjectionDidUpdate(),
            (this.lead.layoutMaybeMutated = !1),
            (this.transition = void 0),
            (this.scheduledPromotion = !1),
            null
          );
        }
        componentDidUpdate() {
          if (!this.lead) return null;
          this.scheduledDidUpdate &&= (this.lead.rootProjectionNode?.root?.didUpdate(), !1);
        }
        scheduleProjectionDidUpdate = () => {
          this.scheduledDidUpdate = !0;
        };
        schedulePromoteTree = (e, t, n) => {
          ((this.follow = this.lead),
            (this.shouldAnimate = n),
            (this.lead = e),
            (this.transition = t),
            (this.scheduledPromotion = !0));
        };
        initLead = (e, t) => {
          ((this.follow = this.lead),
            (this.lead = e),
            this.follow && t && (this.follow.layoutMaybeMutated = !0));
        };
        sharedLayoutContext = {
          schedulePromoteTree: this.schedulePromoteTree,
          scheduleProjectionDidUpdate: this.scheduleProjectionDidUpdate,
          initLead: this.initLead,
        };
        render() {
          return /* @__PURE__ */ O(Rv.Provider, {
            value: this.sharedLayoutContext,
            children: this.props.children,
          });
        }
      }),
      (Bv = { width: `100%`, height: `100%`, backgroundColor: `none` }),
      (Vv = class {
        sharedIntersectionObserver;
        callbacks = /* @__PURE__ */ new WeakMap();
        constructor(e) {
          this.sharedIntersectionObserver = new IntersectionObserver(
            this.intersectionObserverCallback.bind(this),
            e
          );
        }
        intersectionObserverCallback(e, t) {
          for (let n of e) {
            let e = this.callbacks.get(n.target);
            e && e(n, t);
          }
        }
        observeElementWithCallback(e, t) {
          this.sharedIntersectionObserver &&
            (this.sharedIntersectionObserver.observe(e), this.callbacks.set(e, t));
        }
        unobserve(e) {
          this.sharedIntersectionObserver &&
            (this.sharedIntersectionObserver.unobserve(e), this.callbacks.delete(e));
        }
        get root() {
          return this.sharedIntersectionObserver?.root;
        }
      }),
      (Hv = /* @__PURE__ */ _(/* @__PURE__ */ new Map())),
      (Uv = typeof IntersectionObserver > `u` ? yt : cc),
      (Wv = /* @__PURE__ */ Array(100)
        .fill(void 0)
        .map((e, t) => t * 0.01)),
      (Gv = /* @__PURE__ */ f.createContext(null)),
      (Kv = class extends D {
        layoutMaybeMutated = !1;
        projectionNodes = /* @__PURE__ */ new Map();
        rootProjectionNode;
        isExiting;
        componentDidMount() {
          this.props.isLead &&
            this.props.sharedLayoutContext.initLead(this, !!this.props.animatesLayout);
        }
        shouldComponentUpdate(e) {
          let {
            isLead: t,
            isExiting: n,
            isOverlayed: r,
            animatesLayout: i,
            transition: a,
            sharedLayoutContext: o,
          } = e;
          if (((this.isExiting = n), t === void 0)) return !0;
          let s = !this.props.isLead && t,
            c = this.props.isExiting && !n,
            l = s || c,
            u = !!this.props.isLead && !t,
            d = this.props.isOverlayed !== r;
          return (
            (l || u) && this.projectionNodes.forEach((e) => e?.willUpdate()),
            l ? o.schedulePromoteTree(this, a, !!i) : d && o.scheduleProjectionDidUpdate(),
            !!l && !!i
          );
        }
        shouldPreserveFollowOpacity = (e) =>
          e.options.layoutId === `__LAYOUT_TREE_ROOT` && !this.props.isExiting;
        switchLayoutGroupContext = {
          register: (e) => this.addChild(e),
          deregister: (e) => this.removeChild(e),
          transition:
            this.props.isLead !== void 0 && this.props.animatesLayout
              ? this.props.transition
              : void 0,
          shouldPreserveFollowOpacity: this.shouldPreserveFollowOpacity,
        };
        addChild(e) {
          let t = e.options.layoutId;
          t && (this.projectionNodes.set(t, e), this.setRootChild(e));
        }
        setRootChild(e) {
          if (!this.rootProjectionNode) return (this.rootProjectionNode = e);
          this.rootProjectionNode =
            this.rootProjectionNode.depth < e.depth ? this.rootProjectionNode : e;
        }
        removeChild(e) {
          let t = e.options.layoutId;
          t && this.projectionNodes.delete(t);
        }
        render() {
          return /* @__PURE__ */ O(De.Provider, {
            value: this.switchLayoutGroupContext,
            children: this.props.children,
          });
        }
      }),
      (qv = (e) => {
        let t = f.useContext(Rv);
        return /* @__PURE__ */ O(Kv, { ...e, sharedLayoutContext: t });
      }),
      (Jv = /* @__PURE__ */ f.createContext(!0)),
      (Yv = /* @__PURE__ */ _({ register: () => {}, deregister: () => {} })),
      (Xv = ({ isCurrent: e, isOverlayed: t, children: n }) => {
        let r = mc(),
          i = C(
            (e) => {
              r.has(e)
                ? console.warn(`NavigationTargetWrapper: already registered`)
                : r.set(e, void 0);
            },
            [r]
          ),
          a = C(
            (e) => {
              (r.get(e)?.(), r.delete(e));
            },
            [r]
          ),
          o = A({ register: i, deregister: a }).current;
        return (
          h(
            () => (
              r.forEach((n, i) => {
                let a = i(e, t);
                r.set(i, Be(a) ? a : void 0);
              }),
              () => {
                r.forEach((e, t) => {
                  e && (e(), r.set(t, void 0));
                });
              }
            ),
            [e, t, r]
          ),
          /* @__PURE__ */ O(Yv.Provider, { value: o, children: n })
        );
      }),
      (Zv = /* @__PURE__ */ f.memo(function ({
        isLayeredContainer: e,
        isCurrent: t,
        isPrevious: n,
        isOverlayed: r = !1,
        visible: i,
        transitionProps: a,
        children: o,
        backdropColor: s,
        onTapBackdrop: c,
        backfaceVisible: l,
        exitBackfaceVisible: u,
        animation: d,
        exitAnimation: f,
        instant: p,
        initialProps: m,
        exitProps: g,
        position: _ = { top: 0, right: 0, bottom: 0, left: 0 },
        withMagicMotion: v,
        index: y,
        areMagicMotionLayersPresent: b,
        id: x,
        isInitial: C,
      }) {
        let w = de(),
          T = S(xe),
          { persistLayoutIdCache: E } = S(A0),
          D = A({
            wasCurrent: void 0,
            wasPrevious: !1,
            wasBeingRemoved: !1,
            wasReset: !0,
            origins: _c({}, m, a),
          }),
          k = A(null),
          te = T !== null && !T.isPresent;
        (t && D.current.wasCurrent === void 0 && E(),
          h(() => {
            if (e || !w) return;
            if (te) {
              D.current = { ...D.current, wasBeingRemoved: te };
              return;
            }
            let { wasPrevious: r, wasCurrent: i } = D.current,
              o = (t && !i) || (!te && D.current.wasBeingRemoved && t),
              s = n && !r,
              c = _c(D.current.origins, m, a),
              l = D.current.wasReset;
            (o || s
              ? (w.stop(), w.start({ zIndex: y, ...c, ...a }), (l = !1))
              : l === !1 && (w.stop(), w.set({ zIndex: y, ...Qv, opacity: 0 }), (l = !0)),
              (D.current = {
                wasCurrent: !!t,
                wasPrevious: !!n,
                wasBeingRemoved: !1,
                wasReset: l,
                origins: c,
              }));
          }, [t, n, te]));
        let ne = p ? { type: !1 } : `velocity` in d ? { ...d, velocity: 0 } : d,
          j = p ? { type: !1 } : f || d,
          M = { ..._ };
        ((M.left === void 0 || M.right === void 0) && (M.width = `auto`),
          (M.top === void 0 || M.bottom === void 0) && (M.height = `auto`));
        let re = (vc(a) || vc(m)) && (e || t || n) ? 1200 : void 0,
          N = { ...Qv, ...D.current.origins },
          ie = e
            ? {
                initial: { ...N, ...m },
                animate: { ...N, ...a, transition: ne },
                exit: { ...N, ...g, transition: d },
              }
            : { animate: w, exit: { ...N, ...g, transition: j } },
          ae = !(te || b === !1),
          oe = !!t && ae,
          se = t && C;
        return /* @__PURE__ */ ee(Iv, {
          "data-framer-component-type": `NavigationContainerWrapper`,
          width: `100%`,
          height: `100%`,
          style: {
            position: `absolute`,
            transformStyle: `flat`,
            backgroundColor: `transparent`,
            overflow: `hidden`,
            zIndex: e || te || (t && v) ? y : void 0,
            pointerEvents: void 0,
            visibility: i ? `visible` : `hidden`,
            perspective: re,
          },
          children: [
            e &&
              /* @__PURE__ */ O(Iv, {
                width: `100%`,
                height: `100%`,
                "data-framer-component-type": `NavigationContainerBackdrop`,
                transition: d,
                initial: { opacity: p && i ? 1 : 0 },
                animate: { opacity: 1 },
                exit: { opacity: 0 },
                backgroundColor: s || `transparent`,
                onTap: te ? void 0 : c,
              }),
            /* @__PURE__ */ O(Iv, {
              ...M,
              ...ie,
              transition: {
                default: ne,
                originX: { type: !1 },
                originY: { type: !1 },
                originZ: { type: !1 },
              },
              backgroundColor: `transparent`,
              backfaceVisible: te ? u : l,
              "data-framer-component-type": `NavigationContainer`,
              "data-framer-is-current-navigation-target": !!t,
              style: { pointerEvents: void 0, opacity: se || e || (t && v) ? 1 : 0 },
              "data-is-present": ae ? void 0 : !1,
              ref: k,
              children: /* @__PURE__ */ O(Gv.Provider, {
                value: k,
                children: /* @__PURE__ */ O(Jv.Provider, {
                  value: oe,
                  children: /* @__PURE__ */ O(Xv, {
                    isCurrent: oe,
                    isOverlayed: r,
                    children: /* @__PURE__ */ O(qv, {
                      isLead: t,
                      animatesLayout: !!v,
                      transition: ne,
                      isExiting: !ae,
                      isOverlayed: r,
                      id: x,
                      children: o,
                    }),
                  }),
                }),
              }),
            }),
          ],
        });
      }, gc)),
      (Qv = {
        x: 0,
        y: 0,
        z: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        rotateZ: 0,
        scale: 1,
        scaleX: 1,
        scaleY: 1,
        scaleZ: 1,
        skew: 0,
        skewX: 0,
        skewY: 0,
        originX: 0.5,
        originY: 0.5,
        originZ: 0,
        opacity: 1,
      }),
      ($v = class {
        warning = () => {
          wa(`The Navigator API is only available inside of Framer: https://www.framer.com/`);
        };
        goBack = () => this.warning();
        instant = () => this.warning();
        fade = () => this.warning();
        push = () => this.warning();
        modal = () => this.warning();
        overlay = () => this.warning();
        flip = () => this.warning();
        customTransition = () => this.warning();
        magicMotion = () => this.warning();
      }),
      (ey = /* @__PURE__ */ _(/* @__PURE__ */ new $v())),
      (ty = {
        Fade: { exit: { opacity: 0 }, enter: { opacity: 0 } },
        PushLeft: { exit: { x: `-30%` }, enter: { x: `100%` } },
        PushRight: { exit: { x: `30%` }, enter: { x: `-100%` } },
        PushUp: { exit: { y: `-30%` }, enter: { y: `100%` } },
        PushDown: { exit: { y: `30%` }, enter: { y: `-100%` } },
        Instant: { animation: { type: !1 }, enter: { opacity: 0 } },
        Modal: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { center: !0 },
          enter: { opacity: 0, scale: 1.2 },
        },
        OverlayLeft: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { right: 0, top: 0, bottom: 0 },
          enter: { x: `100%` },
        },
        OverlayRight: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { left: 0, top: 0, bottom: 0 },
          enter: { x: `-100%` },
        },
        OverlayUp: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { bottom: 0, left: 0, right: 0 },
          enter: { y: `100%` },
        },
        OverlayDown: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { top: 0, left: 0, right: 0 },
          enter: { y: `-100%` },
        },
        FlipLeft: { backfaceVisible: !1, exit: { rotateY: -180 }, enter: { rotateY: 180 } },
        FlipRight: { backfaceVisible: !1, exit: { rotateY: 180 }, enter: { rotateY: -180 } },
        FlipUp: { backfaceVisible: !1, exit: { rotateX: 180 }, enter: { rotateX: -180 } },
        FlipDown: { backfaceVisible: !1, exit: { rotateX: -180 }, enter: { rotateX: 180 } },
        MagicMotion: { withMagicMotion: !0 },
      }),
      (ny = () => ({
        current: -1,
        previous: -1,
        currentOverlay: -1,
        previousOverlay: -1,
        visualIndex: 0,
        overlayItemId: 0,
        historyItemId: 0,
        history: [],
        overlayStack: [],
        containers: {},
        containerIndex: {},
        containerVisualIndex: {},
        containerIsRemoved: {},
        transitionForContainer: {},
        previousTransition: null,
      })),
      (ry = /* @__PURE__ */ d_(Qv)),
      (iy = /* @__PURE__ */ f.createContext(void 0)),
      (ay = /* @__PURE__ */ f.createContext(void 0)),
      (oy = /* @__PURE__ */ (() => {
        class e extends D {
          #e = null;
          state = ny();
          static defaultProps = { enabled: !0 };
          static contextType = iy;
          constructor(e) {
            super(e);
            let t = this.props.children;
            if (!t || !Bo(t) || !zo(t)) return;
            let n = { ...ty.Instant },
              r = {
                type: `add`,
                key: t.key?.toString() || `stack-${this.state.historyItemId + 1}`,
                transition: n,
                component: t,
              },
              i = Sc(this.state, r);
            i && (this.state = i);
          }
          componentDidMount() {
            let e = this.state.history[this.state.current];
            e && this.context?.(e.key);
          }
          UNSAFE_componentWillReceiveProps(e) {
            let t = e.children;
            if (!Bo(t) || !zo(t)) return;
            let n = t.key?.toString();
            n &&
              (this.state.history.length === 0
                ? this.#i(t, ty.Instant)
                : this.#r({ type: `update`, key: n, component: t }));
          }
          componentWillUnmount() {
            this.props.resetProjection?.();
          }
          #t(e) {
            let { current: t, previous: n, currentOverlay: r, previousOverlay: i } = this.state;
            return e.overCurrentContext
              ? { current: r, previous: i, history: this.state.overlayStack }
              : { current: t, previous: n, history: this.state.history };
          }
          #n() {
            return globalThis.event ? this.#e === globalThis.event.timeStamp : !1;
          }
          #r = (e) => {
            if (!this.props.enabled && this.state.history.length > 0) return;
            let t = Sc(this.state, e);
            if (!t) return;
            let { skipLayoutAnimation: n } = this.props,
              r = t.history[t.current],
              i =
                (e.type === `add` && e.transition.withMagicMotion) ||
                (e.type === `forward` && r?.transition.withMagicMotion) ||
                (e.type === `remove` && !!t.previousTransition),
              a = () => {
                (this.setState(t), r?.key && this.context?.(r.key));
              };
            n && !i ? n(a) : a();
          };
          #i(e, t, n) {
            if (
              this.#n() ||
              ((this.#e = globalThis.event?.timeStamp || null), !e || !Bo(e) || !zo(e))
            )
              return;
            let r = { ...t, ...n };
            if (r.overCurrentContext)
              return this.#r({ type: `addOverlay`, transition: r, component: e });
            let i = e.key?.toString() || `stack-${this.state.historyItemId + 1}`;
            this.#r({ type: `add`, key: i, transition: r, component: e });
          }
          goBack = () => {
            if (!this.#n())
              return (
                (this.#e = globalThis.event?.timeStamp || null),
                this.state.currentOverlay === -1
                  ? this.#r({ type: `remove` })
                  : this.#r({ type: `removeOverlay` })
              );
          };
          instant(e) {
            this.#i(e, ty.Instant, void 0);
          }
          fade(e, t) {
            this.#i(e, ty.Fade, t);
          }
          push(e, t) {
            this.#i(e, yc(t), t);
          }
          modal(e, t) {
            this.#i(e, ty.Modal, t);
          }
          overlay(e, t) {
            this.#i(e, bc(t), t);
          }
          flip(e, t) {
            this.#i(e, xc(t), t);
          }
          magicMotion(e, t) {
            this.#i(e, ty.MagicMotion, t);
          }
          customTransition(e, t) {
            this.#i(e, t);
          }
          render() {
            let e = this.#t({ overCurrentContext: !1 }),
              t = this.#t({ overCurrentContext: !0 }),
              n = Lc(t),
              r = t.current > -1,
              i = this.state.history.length === 1,
              a = [];
            for (let [t, n] of Object.entries(this.state.containers)) {
              let o = this.state.containerIndex[t];
              B(o !== void 0, `Container's index must be registered`);
              let s = this.state.containerVisualIndex[t];
              B(s !== void 0, `Container's visual index must be registered`);
              let c = this.state.containerIsRemoved[t],
                l = this.state.history[o],
                u = this.state.transitionForContainer[t],
                d = o === this.state.current,
                f = o === this.state.previous,
                p = !d && c,
                m = l?.transition?.withMagicMotion || (d && !!this.state.previousTransition);
              a.push(
                /* @__PURE__ */ O(
                  Zv,
                  {
                    id: t,
                    index: s,
                    isInitial: i,
                    isCurrent: d,
                    isPrevious: f,
                    isOverlayed: r,
                    visible: d || f,
                    position: l?.transition?.position,
                    instant: qc(o, e),
                    transitionProps: u,
                    animation: Kc(o, e),
                    backfaceVisible: Wc(o, e),
                    exitAnimation: l?.transition?.animation,
                    exitBackfaceVisible: l?.transition?.backfaceVisible,
                    exitProps: l?.transition?.enter,
                    withMagicMotion: m,
                    areMagicMotionLayersPresent: !p && void 0,
                    children: /* @__PURE__ */ O(tc, {
                      children: Yc({ component: n, transition: l?.transition }),
                    }),
                  },
                  t
                )
              );
            }
            let o = this.state.overlayStack.map((e, n) =>
              /* @__PURE__ */ O(
                Zv,
                {
                  isLayeredContainer: !0,
                  isCurrent: n === this.state.currentOverlay,
                  position: e.transition.position,
                  initialProps: Uc(n, t),
                  transitionProps: Gc(n, t),
                  instant: qc(n, t, !0),
                  animation: Kc(n, t),
                  exitProps: e.transition.enter,
                  visible: Jc(n, t),
                  backdropColor: Vc(e.transition),
                  backfaceVisible: Hc(n, t),
                  onTapBackdrop: Xc(e.transition, this.goBack),
                  index: this.state.current + 1 + n,
                  children: Yc({ component: e.component, transition: e.transition }),
                },
                e.key
              )
            );
            return /* @__PURE__ */ O(Iv, {
              "data-framer-component-type": `NavigationRoot`,
              top: 0,
              left: 0,
              width: `100%`,
              height: `100%`,
              position: `relative`,
              style: {
                overflow: `hidden`,
                backgroundColor: `unset`,
                pointerEvents: void 0,
                ...this.props.style,
              },
              children: /* @__PURE__ */ O(ey.Provider, {
                value: this,
                children: /* @__PURE__ */ ee(ay.Provider, {
                  value: i,
                  children: [
                    /* @__PURE__ */ O(Zv, {
                      isLayeredContainer: !0,
                      position: void 0,
                      initialProps: {},
                      instant: !1,
                      transitionProps: Rc(n),
                      animation: zc(n),
                      backfaceVisible: Bc(n),
                      visible: !0,
                      backdropColor: void 0,
                      onTapBackdrop: void 0,
                      index: 0,
                      children: /* @__PURE__ */ O(go, {
                        children: /* @__PURE__ */ O(zv, {
                          children: /* @__PURE__ */ O(ke, {
                            presenceAffectsLayout: !1,
                            children: a,
                          }),
                        }),
                      }),
                    }),
                    /* @__PURE__ */ O(ke, { children: o }),
                  ],
                }),
              }),
            });
          }
        }
        return e;
      })()),
      (sy = { stiffness: 500, damping: 50, restDelta: 1, type: `spring` }),
      (cy = /* @__PURE__ */ gs(/* @__PURE__ */ f.forwardRef(Zc))),
      (ly = /* @__PURE__ */ (function (e) {
        return (
          (e.Boolean = `boolean`),
          (e.Number = `number`),
          (e.MotionValue = `motionvalue`),
          (e.Dimension = `dimension`),
          (e.String = `string`),
          (e.RichText = `richtext`),
          (e.FusedNumber = `fusednumber`),
          (e.Enum = `enum`),
          (e.SegmentedEnum = `segmentedenum`),
          (e.Color = `color`),
          (e.Image = `image`),
          (e.ResponsiveImage = `responsiveimage`),
          (e.File = `file`),
          (e.ComponentInstance = `componentinstance`),
          (e.Slot = `slot`),
          (e.Array = `array`),
          (e.EventHandler = `eventhandler`),
          (e.ChangeHandler = `changehandler`),
          (e.Transition = `transition`),
          (e.BoxShadow = `boxshadow`),
          (e.Link = `link`),
          (e.Date = `date`),
          (e.Object = `object`),
          (e.Font = `font`),
          (e.PageScope = `pagescope`),
          (e.ScrollSectionRef = `scrollsectionref`),
          (e.Ref = `ref`),
          (e.CustomCursor = `customcursor`),
          (e.Border = `border`),
          (e.Cursor = `cursor`),
          (e.Padding = `padding`),
          (e.BorderRadius = `borderradius`),
          (e.Gap = `gap`),
          (e.CollectionReference = `collectionreference`),
          (e.MultiCollectionReference = `multicollectionreference`),
          (e.TrackingId = `trackingid`),
          (e.VectorSetItem = `vectorsetitem`),
          (e.LinkRelValues = `linkrelvalues`),
          (e.Location = `location`),
          (e.SharedType = `sharedtype`),
          e
        );
      })({})),
      (uy = /* @__PURE__ */ Symbol.for(`framer.sharedEnum`)),
      (dy = `optional`),
      (fy = `outputControls`),
      (py = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
      (my = /* @__PURE__ */ Symbol(`private`)),
      (hy = /* @__PURE__ */ (() => {
        function e(e = {}, t = !1, n = !0) {
          let r = {
              [my]: {
                makeAnimatables: t,
                observeAnimatables: n,
                observers: new r0(),
                reset() {
                  for (let t in i)
                    if (py(i, t)) {
                      let n = py(e, t) ? I0(e)[t] : void 0;
                      n === void 0 ? delete i[t] : (i[t] = n);
                    }
                },
                transactions: /* @__PURE__ */ new Set(),
              },
            },
            i = new Proxy(r, _y);
          return (Object.assign(i, e), i);
        }
        return (
          (e.resetObject = (e) => e[my].reset()),
          (e.addObserver = (e, t) => e[my].observers.add(t)),
          e
        );
      })()),
      (gy = class {
        set = (e, t, n, r) => {
          if (t === my) return !1;
          let i = e[my],
            a,
            o;
          if (
            (Ea(n) ? ((a = n), (o = a.get())) : (o = n),
            i.makeAnimatables &&
              typeof n != `function` &&
              typeof n != `object` &&
              !a &&
              (a = i0(n)),
            i.observeAnimatables && a)
          ) {
            let e = i.transactions;
            a.onUpdate({
              update: (t, n) => {
                (n && e.add(n), i.observers.notify({ value: r }, n));
              },
              finish: (t) => {
                e.delete(t) && i.observers.finishTransaction(t);
              },
            });
          }
          let s = !1,
            c = !0,
            l = I0(e)[t];
          if (l !== void 0) {
            Ea(l) ? ((c = l.get() !== o), l.set(o)) : ((c = l !== o), (I0(e)[t] = o));
            let n = typeof o == `object` && !!o;
            ((Array.isArray(o) || n) && (c = !0), (s = !0));
          } else (a && (n = a), (s = Reflect.set(e, t, n)));
          return (c && i.observers.notify({ value: r }), s);
        };
        get = (e, t, n) => {
          if (t === my) return I0(e)[t];
          let r = Reflect.get(e, t, n);
          return typeof r == `function` ? r.bind(n) : r;
        };
        deleteProperty(e, t) {
          let n = Reflect.deleteProperty(e, t);
          return (e[my].observers.notify({ value: e }), n);
        }
        ownKeys(e) {
          let t = Reflect.ownKeys(e),
            n = t.indexOf(my);
          return (n !== -1 && t.splice(n, 1), t);
        }
        getOwnPropertyDescriptor(e, t) {
          if (t !== my) return Reflect.getOwnPropertyDescriptor(e, t);
        }
      }),
      (_y = /* @__PURE__ */ new gy()),
      (vy = /* @__PURE__ */ (() => {
        function e(t = {}) {
          let n = hy(t, !1, !1);
          return (e.addData(n), n);
        }
        return (
          (e._stores = []),
          (e.addData = (t) => {
            e._stores.push(t);
          }),
          (e.reset = () => {
            e._stores.forEach((e) => hy.resetObject(e));
          }),
          (e.addObserver = (e, t) => hy.addObserver(e, t)),
          e
        );
      })()),
      (yy = { update: 0 }),
      (by = /* @__PURE__ */ f.createContext({ update: NaN })),
      (xy = class extends D {
        observers = [];
        state = yy;
        taskAdded = !1;
        frameTask = () => {
          (this.setState({ update: this.state.update + 1 }), (this.taskAdded = !1));
        };
        observer = () => {
          this.taskAdded || ((this.taskAdded = !0), O0.addFrameTask(this.frameTask));
        };
        componentWillUnmount() {
          (this.observers.map((e) => e()), vy.reset());
        }
        render() {
          let { children: e } = this.props;
          return (
            this.observers.map((e) => e()),
            (this.observers = []),
            vy._stores.forEach((e) => {
              let t = vy.addObserver(e, this.observer);
              this.observers.push(t);
            }),
            /* @__PURE__ */ O(by.Provider, { value: { ...this.state }, children: e })
          );
        }
      }),
      (Sy = `__framer__`),
      (Cy = 10),
      (wy = /* @__PURE__ */ f.createContext(void 0)),
      (Ty = /* @__PURE__ */ f.createContext(void 0)),
      (Ey = `ssr-variant`),
      (Dy = `ssr-variant-group-separator`),
      (Oy = /* @__PURE__ */ f.forwardRef(function (e, t) {
        let n = yl(t),
          r = f.useContext(Ty),
          i = f.useSyncExternalStore(wt, Et, Tt),
          a = yo(() => (i ? (ar() ? 1 : 2) : 0)),
          o = f.useContext(wy);
        return Ci(() => {
          let { breakpoint: t, overrides: i, children: s, ...c } = e;
          if (!o)
            return (
              console.warn(`PropertyOverrides is missing GeneratedComponentContext`),
              n(s, c)
            );
          let { primaryVariantId: l, variantClassNames: u } = o,
            d = r?.primaryVariantId === l ? r?.variants : void 0;
          switch (a) {
            case 0:
              return n(s, Dl(t, c, i));
            case 1:
              return Sl(i, s, c, u, l, d, n, t);
            case 2:
              return Sl(i, s, c, u, l, d, vl, void 0);
            default:
              V(a);
          }
        }, [o, r, n, e, a]);
      })),
      (ky = /* @__PURE__ */ sv(Oy, `.${Ey} { display: contents }`, `PropertyOverrides`)),
      (Ay = `default`),
      (jy = /* @__PURE__ */ new Set([Ay])),
      (My = class {
        entries = /* @__PURE__ */ new Map();
        set(e, t, n, r) {
          switch (t) {
            case `transformTemplate`:
              (B(typeof n == `string`, `transformTemplate must be a string, received: ${n}`),
                this.setHash(e, r, { transformTemplate: n, legacy: !0 }));
              break;
            case `initial`:
            case `animate`:
              (B(typeof n == `object`, `${t} must be a valid object, received: ${n}`),
                this.setHash(e, r, { [t]: n, legacy: !0 }));
          }
        }
        setHash(e, t = Ay, n) {
          let r = this.entries.get(e) ?? {},
            i = r[t] ?? {};
          ((r[t] = n === null ? null : { ...i, ...n }), this.entries.set(e, r));
        }
        #e = {};
        variantHash(e, t) {
          if (e === t?.primaryVariantId) return Ay;
          let n = this.#e[e];
          if (n) return n;
          let r = t?.variantClassNames[e];
          return r ? (this.#e[e] = Cl(r)) : Ay;
        }
        setAll(e, t = jy, n, r) {
          if (n === null) {
            for (let n of t) this.setHash(e, this.variantHash(n, r), null);
            return;
          }
          let i = Be(n.transformTemplate) ? n.transformTemplate?.({}, Py) : void 0,
            a = n.__framer__presenceInitial ?? n.initial,
            o = n.__framer__presenceAnimate ?? n.animate,
            s = {
              initial: z(a) ? a : void 0,
              animate: z(o) ? o : void 0,
              transformTemplate: R(i) ? i : void 0,
            };
          for (let n of t) this.setHash(e, this.variantHash(n, r), s);
        }
        clear() {
          this.entries.clear();
        }
        toObject() {
          return Object.fromEntries(this.entries);
        }
      }),
      (Ny = /* @__PURE__ */ new My()),
      (Py = `__Appear_Animation_Transform__`),
      (Fy = `data-framer-appear-id`),
      (Iy = `data-framer-appear-animation`),
      (Ly = (e) => {
        if (So())
          return {
            animate: kl(e.animate) ? e.animate : void 0,
            initial: kl(e.initial) ? e.initial : void 0,
            exit: void 0,
          };
      }),
      (Ry = [
        `opacity`,
        `x`,
        `y`,
        `scale`,
        `rotate`,
        `rotateX`,
        `rotateY`,
        `skewX`,
        `skewY`,
        `transformPerspective`,
      ]),
      (zy = (e) => ({
        x: N(e?.x ?? 0),
        y: N(e?.y ?? 0),
        opacity: N(e?.opacity ?? 1),
        scale: N(e?.scale ?? 1),
        rotate: N(e?.rotate ?? 0),
        rotateX: N(e?.rotateX ?? 0),
        rotateY: N(e?.rotateY ?? 0),
        skewX: N(e?.skewX ?? 0),
        skewY: N(e?.skewY ?? 0),
        transformPerspective: N(e?.transformPerspective ?? 0),
      })),
      (By = {
        x: 0,
        y: 0,
        scale: 1,
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        skewX: 0,
        skewY: 0,
        transformPerspective: 0,
      }),
      (Vy = /* @__PURE__ */ Object.freeze({ willChange: `transform` })),
      (Hy = /* @__PURE__ */ Object.freeze({})),
      (Uy = /* @__PURE__ */ new Set([
        `loopEffectEnabled`,
        `loopTransition`,
        `loop`,
        `loopRepeatType`,
        `loopRepeatDelay`,
        `loopPauseOffscreen`,
      ])),
      (Wy = () => {
        let e = A();
        return (
          h(
            () => () => {
              clearTimeout(e.current);
            },
            []
          ),
          async (t) =>
            new Promise((n) => {
              e.current = setTimeout(() => {
                n(!0);
              }, t * 1e3);
            })
        );
      }),
      (Gy = /* @__PURE__ */ new Set([
        `speed`,
        `adjustPosition`,
        `offset`,
        `parallaxTransformEnabled`,
      ])),
      (Ky = /* @__PURE__ */ new Set([`presenceInitial`, `presenceAnimate`, `presenceExit`])),
      (qy = 1),
      (Jy = 4),
      (Yy = /* @__PURE__ */ new Set([
        `threshold`,
        `animateOnce`,
        `opacity`,
        `targetOpacity`,
        `x`,
        `y`,
        `scale`,
        `transition`,
        `rotate`,
        `rotateX`,
        `rotateY`,
        `perspective`,
        `enter`,
        `exit`,
        `animate`,
        `styleAppearEffectEnabled`,
        `targets`,
        `scrollDirection`,
      ])),
      (Xy = [`animate`, `animate`]),
      (Zy = { inputRange: [], outputRange: [] }),
      (Qy = /* @__PURE__ */ new Set([
        `transformViewportThreshold`,
        `styleTransformEffectEnabled`,
        `transformTargets`,
        `spring`,
        `transformTrigger`,
      ])),
      ($y = (e, t) => {
        let n = e?.[0]?.target;
        return t ? { opacity: n?.opacity ?? 1 } : n;
      }),
      (e2 = () => ({
        opacity: [],
        x: [],
        y: [],
        scale: [],
        rotate: [],
        rotateX: [],
        rotateY: [],
        skewX: [],
        skewY: [],
        transformPerspective: [],
      })),
      (t2 = [0, 1]),
      (n2 = { parallax: Gy, styleAppear: Yy, styleTransform: Qy, loop: Uy, presence: Ky }),
      (r2 = /* @__PURE__ */ d_(n2)),
      (i2 = (e) => e.reduce((e, t) => (e += t), 0)),
      (a2 = (e) => e.reduce((e, t) => (e *= t), 1)),
      (o2 = `current`),
      (s2 = (e) =>
        f.forwardRef((t, n) => {
          let r = !Re(e);
          if (t.__withFX) {
            let i = { ...t };
            return (
              r || Reflect.deleteProperty(i, `__withFX`),
              /* @__PURE__ */ O(e, { ...i, animate: void 0, initial: void 0, exit: void 0, ref: n })
            );
          }
          let i = Ly(t);
          if (i) return /* @__PURE__ */ O(e, { ...Ql(t).forwardedProps, ...i, ref: n });
          let {
              parallax: a = {},
              styleAppear: o = {},
              styleTransform: s = {},
              presence: c = {},
              loop: l = {},
              forwardedProps: u,
              targetOpacityValue: d,
              withPerspective: p,
              inSmartComponent: m = !1,
            } = Ql(t),
            h = ac(n),
            { values: g, style: _ } = Rl(
              c,
              h,
              m,
              Ge(d) ? t.style : { ...t.style, opacity: void 0 },
              t[Ie]
            ),
            { values: v, style: y } = Pl(a, h, t.style?.visibility),
            { values: b, style: x } = Xl(s, h),
            { values: S, style: C } = Kl(o, h),
            { values: w, style: T } = Ml(l, h),
            E = f.useMemo(() => {
              let e = new Ne(d ?? 1);
              return {
                scale: [S.scale, w.scale, g.scale, b.scale],
                opacity: [S.opacity, w.opacity, g.opacity, e, b.opacity],
                x: [S.x, w.x, g.x, b.x],
                y: [S.y, w.y, v.y, g.y, b.y],
                rotate: [S.rotate, w.rotate, g.rotate, b.rotate],
                rotateX: [S.rotateX, w.rotateX, g.rotateX, b.rotateX],
                rotateY: [S.rotateY, w.rotateY, g.rotateY, b.rotateY],
                skewX: [S.skewX, w.skewX, g.skewX, b.skewX],
                skewY: [S.skewY, w.skewY, g.skewY, b.skewY],
                transformPerspective: [b.transformPerspective, S.transformPerspective],
              };
            }, [d, b, v, S, w, g]);
          eu(t.style, E);
          let D = _e(E.scale, a2),
            ee = _e(E.opacity, a2),
            k = _e(E.x, i2),
            te = _e(E.y, i2),
            A = _e(E.rotate, i2),
            ne = _e(E.rotateX, i2),
            j = _e(E.rotateY, i2),
            M = _e(E.skewX, i2),
            re = _e(E.skewY, i2),
            N = _e(E.transformPerspective, i2),
            { drag: ie, dragConstraints: ae } = u;
          ws(ie && $l(ae) ? ae : void 0);
          let oe = {
            opacity: ee,
            scale: D,
            x: k,
            y: te,
            rotate: A,
            rotateX: ne,
            rotateY: j,
            skewX: M,
            skewY: re,
          };
          Ge(p) && (oe.transformPerspective = N);
          let se = tu(t.animate) ? t.animate : void 0,
            ce = tu(t.initial) ? t.initial : void 0,
            le = tu(t.exit) ? t.exit : void 0,
            ue = m && !c.presenceInitial ? { initial: ce, animate: se, exit: le } : {},
            de = r ? { __withFX: !0 } : {};
          return /* @__PURE__ */ O(e, {
            ...u,
            ...ue,
            ...de,
            style: { ...t.style, ...y, ...x, ...T, ...oe, ...C, ..._ },
            values: g,
            ref: h,
          });
        })),
      (c2 = /* @__PURE__ */ _({})),
      (l2 = /* @__PURE__ */ f.createContext({})),
      (u2 = /* @__PURE__ */ f.forwardRef(function (
        { width: e, height: t, y: n, children: r, ...i },
        a
      ) {
        let o = f.useMemo(() => ({ width: e, height: t, y: n }), [e, t, n]),
          s = yl(a);
        return /* @__PURE__ */ O(l2.Provider, { value: o, children: s(r, i) });
      })),
      (d2 = (e) =>
        f.forwardRef((t, n) => {
          let r = iu(t);
          return /* @__PURE__ */ O(e, { ...r, ref: n });
        })),
      (f2 = {}),
      (p2 = () => f2),
      (m2 = (e) => {
        f2 = e;
      }),
      (h2 = !1),
      (g2 = class extends D {
        state = { error: void 0 };
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        componentDidCatch(e, t) {
          if (!au(e)) return;
          let n = t?.componentStack;
          console.error(
            `Caught an error in SynchronousSuspenseErrorBoundary:

`,
            e,
            `

Component stack:
`,
            n,
            `

This error indicates a state update wasn’t wrapped with \`startTransition\`. Some of the UI might flash as a result. ` +
              $e(
                `If you are the author of this website, update external components and check recently added custom code or code overrides.`
              )
          );
          let r = e instanceof Error && typeof e.stack == `string` ? e.stack : void 0;
          Pn(`published_site_load_recoverable_error`, {
            message: String(e),
            stack: r,
            componentStack: r ? void 0 : n,
          });
        }
        render() {
          let e = this.state.error;
          if (e === void 0) return this.props.children;
          if (!au(e)) throw e;
          return ((h2 = !0), this.props.children);
        }
      }),
      (_2 = j === void 0 ? null : new Promise(() => {})),
      (v2 = /* @__PURE__ */ O(ou, {})),
      (y2 = /* @__PURE__ */ (() => {
        let e = _(!1);
        return ((e.displayName = `DisableSuspenseSuspenseThatPreservesDomContext`), e);
      })()),
      (b2 = /* @__PURE__ */ O(cu, {})),
      (x2 = class extends D {
        state = { hasError: !1 };
        static getDerivedStateFromError() {
          return { hasError: !0 };
        }
        componentDidCatch(e, t) {
          (uu(this.props.getErrorMessage(), t?.componentStack), lu(e, t));
        }
        render() {
          let { children: e, fallback: t = b2 } = this.props,
            { hasError: n } = this.state;
          return n ? t : e;
        }
      }),
      (S2 = class extends D {
        state = { hasError: !1 };
        componentDidCatch(e, t) {
          let n = t?.componentStack;
          (console.error(
            `Error in component (see previous log). This component has been hidden. Please check any custom code or code overrides to fix.`,
            n
          ),
            this.setState({ hasError: !0 }),
            lu(e, t));
        }
        render() {
          let { children: e } = this.props,
            { hasError: t } = this.state;
          return t ? null : e;
        }
      }),
      (C2 = /* @__PURE__ */ f.createContext(void 0)),
      (w2 = `code-crash:`),
      (T2 = /* @__PURE__ */ d2(
        /* @__PURE__ */ f.forwardRef(function (
          {
            children: e,
            layoutId: t,
            as: n,
            scopeId: r,
            nodeId: i,
            isAuthoredByUser: a,
            isModuleExternal: o,
            inComponentSlot: s,
            rendersWithMotion: c,
            __withFX: l,
            ...u
          },
          d
        ) {
          let p = yo(() => (t ? `${t}-container` : void 0)),
            m = ds(n),
            h = f.useId(),
            g = Tu(
              f.Children.map(e, (e) =>
                f.isValidElement(e) ? f.cloneElement(e, { layoutId: t ?? e.props.layoutId }) : e
              ),
              r,
              i,
              a,
              o,
              s
            );
          return /* @__PURE__ */ O(m, {
            layoutId: p,
            ...u,
            ref: d,
            children: /* @__PURE__ */ O(pv.Provider, {
              value: !0,
              children: /* @__PURE__ */ O(D1.Provider, {
                value: i ?? null,
                children: /* @__PURE__ */ O(vo, {
                  enabled: !1,
                  children: /* @__PURE__ */ O(Me, {
                    id: t ?? (s ? h : ``),
                    inherit: u.layout ? !0 : `id`,
                    children: g,
                  }),
                }),
              }),
            }),
          });
        })
      )),
      (E2 = /* @__PURE__ */ f.forwardRef(function (e, t) {
        let {
            as: n,
            children: r,
            scopeId: i,
            nodeId: a,
            isAuthoredByUser: o,
            rendersWithMotion: s,
            isModuleExternal: c,
            inComponentSlot: l,
            ...u
          } = e,
          d = Tu(r, i, a, o, c, l),
          f = e.as ?? `div`;
        if (e.rendersWithMotion) {
          let n = ds(f);
          return /* @__PURE__ */ O(D1.Provider, {
            value: a ?? null,
            children: /* @__PURE__ */ O(n, { ...u, ref: t, style: e.style, children: d }),
          });
        }
        {
          let n = f,
            { layoutId: r, layoutDependency: i, ...o } = u;
          return /* @__PURE__ */ O(D1.Provider, {
            value: a ?? null,
            children: /* @__PURE__ */ O(n, { ...o, ref: t, style: e.style, children: d }),
          });
        }
      })),
      (O2 = /* @__PURE__ */ new Set()),
      (k2 = /* @__PURE__ */ _({ onRegisterCursors: () => () => {}, registerCursors: () => {} })),
      (A2 = `framer-cursor-none`),
      (j2 = `framer-pointer-events-none`),
      (M2 = /* @__PURE__ */ t(function ({ children: e }) {
        let t = yo(() => {
            let e = /* @__PURE__ */ new Set(),
              t = {},
              n = /* @__PURE__ */ new Map();
            return {
              onRegisterCursors: (n) => (n(t), e.add(n), () => e.delete(n)),
              registerCursors: (r, i) => {
                (n.set(i, Object.keys(r)), (t = Nu(n, t, r)));
                for (let n of e) n(t);
                return () => {
                  n.delete(i);
                };
              },
            };
          }),
          n = re();
        return /* @__PURE__ */ ee(k2.Provider, {
          value: t,
          children: [e, !n && /* @__PURE__ */ O(L2, {})],
        });
      })),
      (N2 = /* @__PURE__ */ sv(
        M2,
        [
          `.${A2}, .${A2} * { cursor: none !important; }`,
          `.${j2}, .${j2} * { pointer-events: none !important; }`,
        ],
        `framer-lib-cursors-host`
      )),
      (P2 = { position: `fixed`, top: 0, left: 0, zIndex: 13, pointerEvents: `none` }),
      (F2 = `data-framer-portal-id`),
      (I2 = `data-framer-lightbox-portal`),
      (L2 = /* @__PURE__ */ t(function () {
        let { onRegisterCursors: e } = S(k2),
          t = Mu(!1),
          r = ue(0),
          i = ue(0),
          a = ue(0),
          o = A(null),
          s = A({ cursors: {}, cursorHash: void 0 }),
          c = Cs();
        (h(() => {
          if (!t) return;
          let e = 0,
            n = 0;
          function l() {
            (r.set(e), i.set(n), je(a, 1, { type: `tween`, duration: 0.2 }));
          }
          let u = () => {
            if (We(s.current.cursors)) return;
            let t = Lu(e, n);
            t !== s.current.cursorHash && ((s.current.cursorHash = t), L.update(() => c()));
          };
          function d(t) {
            t.pointerType === `touch`
              ? Ce(u)
              : (L.read(u, !0), (e = t.clientX), (n = t.clientY), L.update(l));
          }
          function f(e) {
            if (e.target === o.current || !o.current) return;
            let t = new PointerEvent(e.type, {
              bubbles: !0,
              cancelable: e.cancelable,
              pointerType: e.pointerType,
              pointerId: e.pointerId,
              composed: e.composed,
              isPrimary: e.isPrimary,
              buttons: e.buttons,
              button: e.button,
            });
            L.update(() => {
              o.current?.dispatchEvent(t);
            });
          }
          return (
            H.addEventListener(`pointermove`, d),
            document.addEventListener(`pointerdown`, f),
            document.addEventListener(`pointerup`, f),
            L.read(u, !0),
            () => {
              (H.removeEventListener(`pointermove`, d),
                document.removeEventListener(`pointerdown`, f),
                document.removeEventListener(`pointerup`, f),
                Ce(u));
            }
          );
        }, [a, r, i, c, t]),
          h(() => {
            if (!t) return;
            function e() {
              je(a, 0, { type: `tween`, duration: 0.2 });
            }
            return (
              document.addEventListener(`mouseleave`, e),
              H.addEventListener(`blur`, e),
              () => {
                (document.removeEventListener(`mouseleave`, e), H.removeEventListener(`blur`, e));
              }
            );
          }, [a, t]),
          n(() => {
            function t(e) {
              ((s.current.cursors = e),
                (s.current.cursorHash = We(e) ? null : Lu(r.get(), i.get())),
                c());
            }
            let n = e(t);
            return () => {
              (n(), document.body.classList.toggle(A2, !1));
            };
          }, [r, i, e, c]));
        let { cursors: l, cursorHash: u } = s.current,
          d = u ? l[u] : null,
          f = Pu(d);
        n(() => {
          t && document.body.classList.toggle(A2, f);
        }, [f, t]);
        let p = d?.component,
          m = d?.transition ?? { duration: 0 },
          g = m.duration === void 0 ? m : { ...m, duration: m.duration * 1e3 },
          _ = ge(r, g),
          v = ge(i, g),
          b = _e(() => _.get() + (d?.offset?.x ?? 0)),
          x = _e(() => v.get() + (d?.offset?.y ?? 0)),
          w = d?.alignment,
          T = d?.placement,
          E = C((e, t) => `translate(${Iu(T, w)}) ${t}`, [w, T]);
        return !t || !d || !p
          ? null
          : /* @__PURE__ */ O(y, {
              children: /* @__PURE__ */ O(p, {
                transformTemplate: E,
                style: { ...P2, x: b, y: x, opacity: a },
                globalTapTarget: !0,
                variant: d?.variant,
                ref: o,
                className: j2,
              }),
            });
      })),
      (R2 = `webPageId`),
      (z2 = class {
        collectedLinks = /* @__PURE__ */ new Map();
        nestingInfo = /* @__PURE__ */ new Map();
        clear() {
          (this.collectedLinks.clear(), this.nestingInfo.clear());
        }
        getLinks() {
          let e = /* @__PURE__ */ new Map();
          for (let [t, n] of this.nestingInfo) {
            let r = this.collectedLinks.get(t);
            B(r, `Outer link not found: ${t}`);
            let i = Array.from(n).map((e) => {
              let t = this.collectedLinks.get(e);
              return (B(t, `Inner link not found: ${e}`), t);
            });
            e.set(r, i);
          }
          return e;
        }
        collectNestedLink(e, t) {
          if ((bt && !cr()) || !e.nodeId || !t.nodeId) return;
          (this.collectedLinks.set(Vu(e), e), this.collectedLinks.set(Vu(t), t));
          let n = this.nestingInfo.get(Vu(e)) ?? /* @__PURE__ */ new Set();
          (n.add(Vu(t)), this.nestingInfo.set(Vu(e), n));
        }
      }),
      (B2 = /* @__PURE__ */ new z2()),
      (V2 = `element`),
      (H2 = `collection`),
      (U2 = `collectionItemId`),
      (W2 = `pathVariables`),
      (G2 = `framer/page-link,`),
      (K2 = /* @__PURE__ */ _(void 0)),
      (q2 = class extends D {
        state = { error: void 0 };
        message = `Made UI non-interactive due to an error.`;
        messageFatal = `Fatal error.`;
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        componentDidCatch(e) {
          if (
            ((j.__framer_hadFatalError = !0),
            `cause` in e && (e = e.cause),
            console.error($e(xt ? this.message : this.messageFatal, e)),
            Math.random() > 0.5)
          )
            return;
          let t = e instanceof Error && typeof e.stack == `string` ? e.stack : null;
          Pn(`published_site_load_error`, { message: String(e), stack: t });
        }
        render() {
          let e = this.state.error;
          if (!e) return this.props.children;
          let t = `cause` in e ? e.cause : e,
            n = /-->/gu,
            r = (xt && document.getElementById(`main`)?.innerHTML) || ``;
          return /* @__PURE__ */ O(`div`, {
            style: { display: `contents` },
            suppressHydrationWarning: !0,
            dangerouslySetInnerHTML: {
              __html:
                `<!-- DOM replaced by GracefullyDegradingErrorBoundary due to "${t.message.replace(n, `--!>`)}". ${$e()}: --><!-- Stack: ${e.stack?.replace(n, `--!>`)} -->` +
                r,
            },
          });
        }
      }),
      (Y2 = /:([a-z]\w*)/gi),
      (X2 = /* @__PURE__ */ _(void 0)),
      (Z2 = /* @__PURE__ */ new Map()),
      (Q2 = 500),
      ($2 = 500),
      (t4 = !1),
      (n4 = 500),
      (r4 = 0.9),
      (i4 = 1.7),
      (a4 = 4),
      (o4 = 1 / 0),
      (s4 = /* @__PURE__ */ new WeakMap()),
      (c4 = /* @__PURE__ */ new Set()),
      (l4 = /* @__PURE__ */ new Map()),
      (u4 = !u1 || typeof IntersectionObserver > `u` ? null : /* @__PURE__ */ Ed()),
      (d4 = /* @__PURE__ */ cd(
        /* @__PURE__ */ T(function (
          {
            children: e,
            href: t,
            openInNewTab: n,
            smoothScroll: r,
            clickTrackingId: i,
            relValues: a,
            preserveParams: o,
            nodeId: c,
            scopeId: l,
            motionChild: u,
            ...d
          },
          f
        ) {
          let p = yn(),
            m = xn(),
            h = fd(),
            { activeLocale: g, locales: _ } = Tr(),
            v = Nd(),
            y = Dr(),
            x = Hu(),
            S = Pd({ nodeId: c, clickTrackingId: i, router: p, href: t, activeLocale: g }),
            C = s(() => {
              if (!t) return {};
              let e = Bu(t) ? t : Xu(t);
              if (!e) return {};
              if (R(e))
                return Wd(
                  e,
                  p,
                  m,
                  {
                    openInNewTab: n,
                    trackLinkClick: S,
                    rel: a?.join(` `),
                    preserveParams: o,
                    smoothScroll: r,
                  },
                  y,
                  g?.id,
                  _,
                  h
                );
              let { unresolvedPathSlugs: i, unresolvedHashSlugs: s } = e,
                c = v(i, s, g);
              if (Ze(c)) throw c;
              let {
                  routeId: l,
                  href: u,
                  elementId: d,
                  pathVariables: f,
                  locale: b,
                } = ld(p, m, e, g, c, h),
                x = Od(n, !0),
                C = x === `_blank`,
                w = Ud(u, C, p.siteCanonicalURL),
                T = { pathVariables: f, locale: b },
                E = Rd(u, w, (e) =>
                  Id(
                    p,
                    l,
                    () =>
                      y(l, T, {
                        priority: `user-blocking`,
                        yieldBeforePreload: !1,
                        shouldLoadRouteData: !C,
                      }),
                    d,
                    f,
                    r,
                    e
                  )
                );
              return {
                href: u,
                target: x,
                onClick: Ld(u, S, E),
                "data-framer-page-link-current": (m && pd(m, e, h)) || void 0,
                navigate: E,
                preload: () =>
                  y(l, T, {
                    priority: `background`,
                    yieldBeforePreload: !0,
                    shouldLoadRouteData: !C,
                  }),
                _routeId: l,
                _pathVariables: f,
                _locale: b,
                _navigationUrl: w,
              };
            }, [t, p, g, h, n, m, r, S, a, _, o, v, y]),
            w = ac(b(e) && `ref` in e ? e.ref : void 0),
            {
              navigate: T,
              preload: E,
              _routeId: D,
              _pathVariables: O,
              _locale: ee,
              _navigationUrl: k,
              ...te
            } = C;
          oc(
            w,
            (e) => {
              if (e !== null && D && E && k && !x)
                return u4?.(e, E, `${D}:${ee?.id}:${JSON.stringify(O)}`, k);
            },
            [E, D, O, ee, k, x]
          );
          let A = !!T,
            ne = !!(u && $n());
          return Qu(
            yl(f).cloneAsArray(e, (e) => Gd(e, { ...d, ...Jd(te, ne, A) }, w)),
            l,
            c,
            t,
            C,
            ne ? void 0 : S,
            w
          );
        })
      )),
      (f4 = `framer`),
      (p4 = 3),
      (m4 = 30),
      (h4 = 1e4),
      (g4 = /\/forms\/v1\/forms\/([^/]+)\/submit$/),
      (_4 = `3`),
      (v4 = [
        `website`,
        `company`,
        `message`,
        `subject`,
        `title`,
        `description`,
        `feedback`,
        `notes`,
        `details`,
        `remarks`,
        `comments`,
      ]),
      (y4 = /* @__PURE__ */ Date.now()),
      (b4 = {
        name: 0,
        value: 1,
        setAttribute: 2,
        valueProperty: 3,
        isInputEventTrusted: 4,
        inputChangeTimeSinceModuleLoad: 5,
        wasFilledBeforeHydration: 6,
      }),
      (x4 = {
        fieldData: 0,
        fieldCount: 1,
        fieldFilledCount: 2,
        hpVersion: 3,
        siteId: 4,
        timeToSubmissionSinceModuleLoad: 5,
      }),
      (S4 = () => ((Date.now() - y4) / 1e3).toFixed(2)),
      (C4 = ({ inputStateRef: e }) => {
        let { inputRef: t, originalName: n } = e;
        return (
          f.useLayoutEffect(() => {
            let n = t.current;
            if (!n) return;
            let r = e.methodsUsed;
            n.value && (r.wasFilledBeforeHydration = !0);
          }, [t, e]),
          f.useEffect(() => {
            let n = t.current;
            if (!n) return;
            let r = e.methodsUsed,
              i = Element.prototype.setAttribute,
              a = i.bind(n);
            n.setAttribute = function (e, t) {
              (e === `value` && ((r.setAttribute = !0), (r.inputChangeTimeSinceModuleLoad = S4())),
                a(e, t));
            };
            let o = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, `value`);
            o &&
              Object.defineProperty(n, "value", {
                configurable: !0,
                enumerable: !0,
                get: function () {
                  return o.get?.call(this) ?? ``;
                },
                set: function (e) {
                  ((r.valueProperty = !0),
                    (r.inputChangeTimeSinceModuleLoad = S4()),
                    o.set?.call(this, e));
                },
              });
            let s = (e) => {
              ((r.isInputEventTrusted = e.isTrusted), (r.inputChangeTimeSinceModuleLoad = S4()));
            };
            return (
              n.addEventListener(`input`, s),
              () => {
                ((n.setAttribute = i.bind(n)),
                  o && Object.defineProperty(n, "value", o),
                  n.removeEventListener(`input`, s));
              }
            );
          }, [t, e]),
          /* @__PURE__ */ O(`input`, {
            ref: t,
            type: `text`,
            name: n,
            suppressHydrationWarning: !0,
            tabIndex: -1,
            autoComplete: `one-time-code`,
            "aria-hidden": `true`,
            style: { position: `absolute`, transform: `scale(0)` },
            defaultValue: ``,
            "data-1p-ignore": !0,
            "data-lpignore": `true`,
            "data-form-type": `other`,
            "data-bwignore": !0,
          })
        );
      }),
      (w4 = { state: `pending` }),
      (T4 = { state: `success` }),
      (E4 = { state: `incomplete` }),
      (D4 = { state: `complete` }),
      (O4 = { state: `error` }),
      (k4 = /* @__PURE__ */ f.createContext(void 0)),
      (A4 = /* @__PURE__ */ f.createContext(void 0)),
      (j4 = /* @__PURE__ */ f.forwardRef(function (
        {
          action: e,
          children: t,
          redirectUrl: n,
          onSuccess: r,
          onError: i,
          onLoading: a,
          submitTrackingId: o,
          nodeId: s,
          ...c
        },
        l
      ) {
        let d = f.useRef(null),
          p = fe(l, d),
          {
            states: m,
            convertHoneypotFieldsForSubmission: h,
            replaceHoneypotWithMetadata: g,
          } = tf(),
          _ = yn(),
          v = xn(),
          y = fd(),
          b = qn(),
          [x, C] = f.useReducer(of, E4),
          { activeLocale: w, locales: T } = Tr(),
          E = S(k4),
          D = S(A4),
          k = f.useRef({ onSuccess: r, onError: i, onLoading: a });
        k.current = { onSuccess: r, onError: i, onLoading: a };
        let te = f.useRef(!1),
          A = f.useRef(!1);
        (f.useEffect(
          function () {
            let e = {
              pending: `Submitting form`,
              success: `Form submitted`,
              error: `Form submission failed`,
              incomplete: ``,
              complete: ``,
            }[x.state];
            e && et(e, `normal`);
          },
          [x.state]
        ),
          f.useEffect(
            function () {
              if (x.state !== `pending` && x.state !== `success` && x.state !== `error`) return;
              let e = A.current;
              A.current = !1;
              let t = d.current;
              if (!e || (x.state === `success` && n) || !t?.isConnected) return;
              let r = document.activeElement;
              function i() {
                if (
                  !t?.isConnected ||
                  (document.activeElement && document.activeElement !== document.body)
                )
                  return;
                let e = Array.from(
                  t.querySelectorAll(`h1, h2, h3, h4, h5, h6, [role=heading]`)
                ).find(
                  (e) =>
                    e.checkVisibility?.({ visibilityProperty: !0 }) ?? e.getClientRects().length > 0
                );
                function n(e) {
                  let t = !e.hasAttribute(`tabindex`),
                    n = e.style.outline;
                  return (
                    t && ((e.tabIndex = -1), (e.style.outline = `none`)),
                    e.focus({ preventScroll: !0 }),
                    document.activeElement === e ||
                      (t && (e.removeAttribute(`tabindex`), (e.style.outline = n)), !1)
                  );
                }
                (e && n(e)) || n(t);
              }
              if (!r || r === document.body) {
                i();
                return;
              }
              if (r === t || !t.contains(r)) return;
              let a = new MutationObserver(() => {
                r.isConnected || (o(), i());
              });
              function o() {
                (a.disconnect(), document.removeEventListener(`focusin`, o));
              }
              return (
                a.observe(t, { childList: !0, subtree: !0 }),
                document.addEventListener(`focusin`, o),
                o
              );
            },
            [x.state, n]
          ));
        async function ne(e) {
          if (R(e)) {
            let t = ud(_, e, y, T);
            if (!t) {
              lf(e, d);
              return;
            }
            let { routeId: n, elementId: r, pathVariables: i } = t;
            _.navigate?.(n, r, i);
            return;
          }
          B(
            Bu(e),
            () => `Expected link to be either a LinkToWebPage or a string: ${JSON.stringify(e)}`
          );
          let t = await jd(e.unresolvedPathSlugs, e.unresolvedHashSlugs, w, b),
            { routeId: n, elementId: r, pathVariables: i } = ld(_, v, e, w, t, y);
          _.navigate?.(n, r, i);
        }
        let j = (e) => {
          (e.preventDefault(), M(e.currentTarget));
        };
        async function M(t) {
          if (!e || !E || te.current) return;
          ((te.current = !0), (A.current = t.contains(document.activeElement)), h());
          let r = new FormData(t),
            i = it(t);
          (await r1({ priority: `user-visible`, continueAfter: `paint` }),
            g(r),
            u(() => C({ type: `submit` })),
            st(r, H.document));
          for (let [e, t] of r) t instanceof File && r.delete(e);
          try {
            (k.current.onLoading?.(),
              rf({ router: _, nodeId: s, submitTrackingId: o, activeLocale: w }));
            let a = $d(e),
              c = a ? D?.[ef(a, s)] : void 0;
            (await df(e, r, i, E, c),
              (A.current = t.contains(document.activeElement)),
              u(() => C({ type: `success` })),
              k.current.onSuccess?.(),
              n && (await ne(n)));
          } catch (e) {
            ((A.current = t.contains(document.activeElement)),
              u(() => C({ type: `error` })),
              k.current.onError?.(),
              console.error(e));
          }
          te.current = !1;
        }
        let re = (e) => {
            let { target: t, currentTarget: n, key: r } = e;
            t instanceof HTMLTextAreaElement ||
              (r === `Enter` && n.checkValidity() && (e.preventDefault(), j(e)));
          },
          N = async (e) => {
            let t = e.currentTarget;
            (await r1({ priority: `background`, continueAfter: `paint` }),
              u(() => C({ type: uf(t) ? `incomplete` : `complete` })));
          };
        Bi(d, (e) => void M(e));
        let ie = f.useMemo(() => t(x), [t, x]);
        return /* @__PURE__ */ ee(P.form, {
          ...c,
          method: `post`,
          "data-framer-form": ``,
          "aria-busy": x.state === `pending` || c[`aria-busy`],
          onSubmit: sf(x) ? j : cf,
          onKeyDown: re,
          onChange: N,
          ref: p,
          children: [
            ie,
            /* @__PURE__ */ O(nf, { states: m }),
            /* @__PURE__ */ O(`script`, { dangerouslySetInnerHTML: { __html: zi() } }),
            /* @__PURE__ */ ee(`noscript`, {
              children: [
                /* @__PURE__ */ O(`style`, {
                  children: `[data-framer-form] input[name=framer-noscript] { position: absolute; transform: scale(0); }`,
                }),
                /* @__PURE__ */ O(`input`, {
                  required: !0,
                  pattern: `(?!)`,
                  name: `framer-noscript`,
                  tabIndex: -1,
                  "aria-label": `Enable JavaScript to submit this form`,
                  title: `Enable JavaScript to submit this form`,
                }),
                /* @__PURE__ */ O(`p`, { children: `Enable JavaScript to submit this form.` }),
              ],
            }),
          ],
        });
      })),
      (M4 = class extends D {
        state = { error: void 0 };
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        render() {
          return this.state.error ? null : this.props.children;
        }
      }),
      (N4 = () => {
        try {
          return !!localStorage[R_];
        } catch {
          return !1;
        }
      }),
      (P4 = () => !N4()),
      (F4 = /* @__PURE__ */ (() => {
        let e = _(void 0);
        return ((e.displayName = `TriggerStateContext`), e);
      })()),
      (I4 = null),
      (L4 = null),
      Ct(yf),
      (R4 = (e, t, n, r, i, a) => {
        let o = S(k4),
          s = A(),
          c = qn(),
          l = A(!0);
        return (
          h(() => {
            function u() {
              (I4 && L4) || yf();
              let s = n ? new URL(n, H.location.href) : H.location,
                u = e?.abTestingVariantId,
                d = {
                  version: 2,
                  abTestId: e?.abTestId,
                  framerSiteId: o ?? null,
                  webPageId: u ?? t,
                  routePath: e?.path || `/`,
                  collectionItemId: null,
                  framerLocale: i?.code || null,
                  referrer: null,
                  url: s.href,
                  hostname: s.hostname,
                  pathname: s.pathname,
                  search: s.search || null,
                  hash: s.hash || null,
                  timezone: I4,
                  locale: L4,
                };
              u !== void 0 &&
                ((d.controlWebPageId = t), (d.abTestingVariantName = e?.abTestingVariantName));
              let f = l.current && a !== void 0 ? a : void 0;
              return e?.collectionId && r
                ? (async () => {
                    let t = f ?? null;
                    if (f === void 0) {
                      let n = e.collectionId && c?.get(e.collectionId),
                        [a] = Object.values(r);
                      if (n && R(a)) {
                        let e = n.getRecordIdBySlug(a, i || void 0);
                        t = (Ze(e) ? await e : e) ?? null;
                      }
                    }
                    return { ...d, collectionItemId: t };
                  })()
                : d;
            }
            (async () => {
              let e = (s.current = u()),
                t = e instanceof Promise ? await e : e;
              ((s.current = t),
                l.current ? (l.current = !1) : Pn(`published_site_pageview`, t, `eager`));
            })();
            let d = async (e) => {
              if (e.persisted) {
                let e = (s.current = u()),
                  t = e instanceof Promise ? await e : e;
                ((s.current = t), Pn(`published_site_pageview`, t, `eager`));
              }
            };
            return (
              j.addEventListener(`pageshow`, d),
              () => {
                j.removeEventListener(`pageshow`, d);
              }
            );
          }, [e, t, n, r, i, o, c, a]),
          s
        );
      }),
      (z4 = 0),
      (B4 = 500),
      (V4 = 200),
      (H4 = 100),
      (U4 = `main`),
      (W4 = `framerGeneratedPage`),
      (G4 = `<!-- Start of headStart -->`),
      (K4 = `<!-- End of headStart -->`),
      (q4 = `<!-- Start of headEnd -->`),
      (J4 = `<!-- End of headEnd -->`),
      (Y4 = `<!-- Start of bodyStart -->`),
      (X4 = `<!-- End of bodyStart -->`),
      (Z4 = `<!-- Start of bodyEnd -->`),
      (Q4 = `<!-- End of bodyEnd -->`),
      ($4 = /* @__PURE__ */ f.createContext({
        loadSnippetsModule: void 0,
        serverDatabaseClient: void 0,
      })),
      (e3 = { status: `loading`, data: void 0 }),
      (t3 = 5e3),
      (n3 = () => {}),
      (r3 = class e {
        static cacheKey = `framer-fetch-client-cache`;
        responseValues = /* @__PURE__ */ new Map();
        #e = /* @__PURE__ */ new Map();
        #t = /* @__PURE__ */ new Set();
        #n = /* @__PURE__ */ new Map();
        #r = /* @__PURE__ */ new Map();
        #i = /* @__PURE__ */ new Map();
        #a = /* @__PURE__ */ new Map();
        unmount() {
          for (let [e, t] of this.#a) (clearInterval(t), this.#a.delete(e));
        }
        stopQueryRefetching(e) {
          let t = fp(e),
            n = this.#a.get(t);
          n && (clearInterval(n), this.#a.delete(t));
        }
        startQueryRefetching(e) {
          let t = fp(e),
            n = this.#a.get(t),
            r = this.#n.get(t);
          if (n || !r) return;
          let i = Math.min(gp(r), 2 ** 31 - 1),
            a = H.setInterval(() => {
              if (document.visibilityState === `hidden`) return;
              let n = this.#r.get(t);
              r && n && this.fetchWithCache({ ...e, cacheDuration: r });
            }, i);
          this.#a.set(t, a);
        }
        hydrateCache() {
          try {
            let t = localStorage.getItem(e.cacheKey);
            if (!t) return;
            let n = JSON.parse(t);
            if (typeof n != `object`) throw Error(`Invalid cache data`);
            for (let e in n) {
              let t = n[e];
              if (!Array.isArray(t) || t.length !== 3) throw Error(`Invalid cache data`);
              let [r, i, a] = t;
              _p(r, i) ||
                (this.#r.set(e, r),
                this.#n.set(e, i),
                this.responseValues.set(e, { status: `success`, data: a }));
            }
          } catch {
            try {
              localStorage.removeItem(e.cacheKey);
            } catch {}
          }
        }
        setResponseValue(e, t) {
          (this.responseValues.set(e, t), this.persistCache());
          let n = this.#e.get(e);
          if (n) for (let e of n) e();
        }
        persistCache = hl(() => {
          let t = {};
          for (let [e, n] of this.responseValues) {
            if (!n || n.status !== `success`) continue;
            let r = this.#n.get(e);
            if (!r || r === 0) continue;
            let i = this.#r.get(e);
            i && ((i && _p(i, r)) || (t[e] = [i, r, n.data]));
          }
          try {
            localStorage.setItem(e.cacheKey, JSON.stringify(t));
          } catch {}
        }, 500);
        async prefetch(e) {
          if (!ar() || !Gu(e.url, !1)) return;
          let t = fp(e);
          (this.#t.add(t), await this.fetchWithCache(e));
          let n = this.getValue(t);
          if (!n || n.status === `loading`) throw Error(`Unexpected result status for prefetch`);
          let r = this.#e.get(t);
          for (let e of r ?? []) e();
          let i = hp(n, e);
          return (e.resultOutputType === `image` && R(i) && (await lp(i).catch(n3)), i);
        }
        async fetchWithCache(e) {
          if (!ar()) return;
          let t = fp(e),
            n = this.#i.get(t);
          if (n) return n;
          let r = this.#r.get(t),
            i = r && _p(r, e.cacheDuration);
          if (this.responseValues.has(t) && !i) return;
          this.responseValues.get(t) || this.setResponseValue(t, e3);
          let a = (async () => {
            try {
              let n = await fetch(e.url, { method: `GET`, credentials: e.credentials });
              if (!n.ok) {
                this.setResponseValue(t, {
                  status: `error`,
                  error: /* @__PURE__ */ Error(`Invalid Response Status`),
                  data: void 0,
                });
                return;
              }
              let r = await n.json();
              (this.setResponseValue(t, { status: `success`, data: r }),
                this.#r.set(t, Date.now()));
            } catch (e) {
              this.setResponseValue(t, { status: `error`, error: e, data: void 0 });
            }
          })();
          return (
            this.#i.set(t, a),
            a.finally(() => {
              this.#i.delete(t);
            }),
            a
          );
        }
        getValue(e, t = !1) {
          if (!t || this.#t.has(e)) return this.responseValues.get(e);
        }
        subscribe(e, t, n = !1) {
          let { url: r, cacheDuration: i } = e;
          if (!Gu(r, !1)) return n3;
          let a = fp(e),
            o = this.#n.get(a);
          ((!o || i < o) && this.#n.set(a, i),
            n || (this.startQueryRefetching(e), this.fetchWithCache(e)));
          let s = this.#e.get(a) ?? /* @__PURE__ */ new Set();
          return (
            s.add(t),
            this.#e.set(a, s),
            () => {
              let n = this.#e.get(a);
              n && (n.delete(t), n.size === 0 && (this.#e.delete(a), this.stopQueryRefetching(e)));
            }
          );
        }
      }),
      (i3 = /* @__PURE__ */ _(void 0)),
      (a3 = /* @__PURE__ */ _(!0)),
      (o3 = ({ children: e, client: t }) => {
        let [n] = k(() => t ?? new r3()),
          [r, i] = k(!0);
        return (
          h(
            () => (
              n.hydrateCache(),
              u(() => {
                i(!1);
              }),
              () => n.unmount()
            ),
            [n]
          ),
          /* @__PURE__ */ O(a3.Provider, {
            value: r,
            children: /* @__PURE__ */ O(i3.Provider, { value: n, children: e }),
          })
        );
      }),
      (Ae.WillChange = class extends Pe {
        add(e) {
          e !== `backgroundColor` && super.add(e);
        }
      }),
      (s3 = /* @__PURE__ */ cd(
        /* @__PURE__ */ T(function ({ links: e, children: t, ...n }, r) {
          return yl(r)(t(yp((t) => e.map(t), [e])), n);
        })
      )),
      (c3 = /* @__PURE__ */ new Map()),
      (l3 = /* @__PURE__ */ new WeakMap()),
      (u3 = `$r_`),
      (d3 = k_.QueryCache),
      (f3 = class {
        queryEngine;
        maxSize;
        cache = /* @__PURE__ */ new Map();
        serializedCache = M_ === void 0 ? void 0 : /* @__PURE__ */ new Map();
        constructor(e, t = 1 / 0) {
          ((this.queryEngine = e), (this.maxSize = t));
        }
        clear() {
          for (let e of this.cache.values()) (clearTimeout(e.eviction), e.unsubscribe?.());
          (this.cache.clear(), this.serializedCache?.clear());
        }
        async scheduleEviction(e, t) {
          (await t.value.preload(),
            clearTimeout(t.eviction),
            (t.eviction = setTimeout(() => {
              this.cache.get(e) !== t ||
                t.listeners?.size ||
                (t.unsubscribe?.(), this.cache.delete(e), this.serializedCache?.delete(e));
            }, 1e3)));
        }
        prune() {
          if (!(this.cache.size <= this.maxSize))
            for (let [e, t] of this.cache) {
              if (this.cache.size <= this.maxSize) break;
              t.value.state === `pending` ||
                t.listeners?.size ||
                (clearTimeout(t.eviction), this.cache.delete(e), this.serializedCache?.delete(e));
            }
        }
        get(e, t, n) {
          return this.getEntry(e, t, Fp(e, t), n).value;
        }
        getEntry(e, t, n, r) {
          let i = this.cache.get(n);
          if (i) {
            let a = Mp(r) ?? `user-visible`,
              o = Mp(i.priority);
            if (o === void 0 && r !== void 0 && i.value.state === `pending`)
              return (this.cache.delete(n), this.getEntry(e, t, n, r));
            if (o !== void 0 && pr(a, o) && i.value.state === `pending`)
              return (this.cache.delete(n), this.getEntry(e, t, n, a));
            if (
              (this.cache.delete(n),
              this.cache.set(n, i),
              M_ !== void 0 &&
                this.serializedCache !== void 0 &&
                !Op(n) &&
                i.value.state === `fulfilled`)
            ) {
              let e = this.serializedCache.get(n);
              e !== void 0 && M_.set(d3, n, e);
            }
            return i;
          }
          let a = {
            value: new y_(() => {
              let i = Op(n),
                o = i ? void 0 : Hn(d3, n);
              if (o)
                try {
                  return this.queryEngine.resolveSerializableQueryResult(o, e, t);
                } catch (e) {
                  Bn(e, n);
                }
              return (
                (a.rows = void 0),
                a.rows && Promise.resolve().then(() => this.scheduleEviction(n, a)),
                M_ !== void 0 && !i
                  ? this.queryEngine
                      .serializeableQuery(e, t, r)
                      .then(([e, t]) => (this.serializedCache?.set(n, t), M_.set(d3, n, t), e))
                  : this.queryEngine.query(e, t, r, a.rows)
              );
            }),
            priority: r,
          };
          return (this.cache.set(n, a), this.prune(), a);
        }
        getStore(e, t) {
          let n = Fp(e, t),
            r = this.getEntry(e, t, n);
          return (r.store ??= { getSnapshot: () => r.value, subscribe: (e) => () => {} });
        }
      }),
      (p3 = { priority: void 0, canYield: !0 }),
      (m3 = {
        cast: qp,
        parse(e) {
          return Ve(e)
            ? { type: `boolean`, value: e }
            : Je(e)
              ? { type: `date`, value: e.toISOString() }
              : He(e)
                ? { type: `number`, value: e }
                : R(e)
                  ? { type: `string`, value: e }
                  : Ue(e)
                    ? { type: `array`, value: e.map(m3.parse) }
                    : null;
        },
        equal(e, t, n) {
          return e?.type === t?.type && Sm(e, t, n) === 0;
        },
        lessThan(e, t, n) {
          return e?.type === t?.type && Sm(e, t, n) < 0;
        },
        lessThanOrEqual(e, t, n) {
          return e?.type === t?.type && Sm(e, t, n) <= 0;
        },
        greaterThan(e, t, n) {
          return e?.type === t?.type && Sm(e, t, n) > 0;
        },
        greaterThanOrEqual(e, t, n) {
          return e?.type === t?.type && Sm(e, t, n) >= 0;
        },
        in(e, t, n) {
          return t?.type === `array` && t.value.some((t) => m3.equal(t, e, n));
        },
        indexOf(e, t, n) {
          return e?.type === `array` ? e.value.findIndex((e) => m3.equal(e, t, n)) : -1;
        },
        contains(e, t, n) {
          let r = xm(e),
            i = xm(t);
          return Ke(r) || Ke(i)
            ? !1
            : (n.type === 0 && ((r = r.toLowerCase()), (i = i.toLowerCase())), r.includes(i));
        },
        startsWith(e, t, n) {
          let r = xm(e),
            i = xm(t);
          return Ke(r) || Ke(i)
            ? !1
            : (n.type === 0 && ((r = r.toLowerCase()), (i = i.toLowerCase())), r.startsWith(i));
        },
        endsWith(e, t, n) {
          let r = xm(e),
            i = xm(t);
          return Ke(r) || Ke(i)
            ? !1
            : (n.type === 0 && ((r = r.toLowerCase()), (i = i.toLowerCase())), r.endsWith(i));
        },
        length(e) {
          return e?.type === `array` ? e.value.length : 0;
        },
        stringify(e) {
          if (e === null) return `null`;
          switch (e.type) {
            case `array`:
              return `[${e.value.map(m3.stringify).join(`, `)}]`;
            case `boolean`:
            case `number`:
              return String(e.value);
            case `string`:
              return `'${e.value}'`;
            case `enum`:
              return `'${e.value}' /* Enum */`;
            case `color`:
              return `'${e.value}' /* Color */`;
            case `date`:
              return `'${e.value}' /* Date */`;
            case `richtext`:
              return `RichText`;
            case `vectorsetitem`:
              return `VectorSetItem`;
            case `responsiveimage`:
              return `ResponsiveImage`;
            case `file`:
              return `File`;
            case `link`:
              return R(e.value) ? `'${e.value}' /* Link */` : `Link`;
            case `object`:
              return `Object`;
            default:
              V(e);
          }
        },
      }),
      (h3 = { type: `unknown`, isNullable: !0 }),
      (g3 = class {
        collection;
        locale;
        schema;
        indexes = [];
        constructor(e, t) {
          ((this.collection = e), (this.locale = t));
          let n = cl(e);
          B(n, `Collection does not have properties`);
          let r = { id: { type: `string`, isNullable: !1 } },
            i = Object.entries(n);
          for (let [e, t] of i) {
            if (!t) continue;
            let n = t.type;
            (B(n !== `array`, `Array properties are not supported`),
              B(n !== `object`, `Object properties are not supported`),
              (r[e] = { type: n, isNullable: !0 }));
          }
          this.schema = r;
        }
        getDatabaseItem(e, t) {
          let n = {},
            r = Number(t);
          for (let t in this.schema) {
            let i = e[t];
            if (qe(i)) continue;
            let a = this.schema[t];
            Ge(a) ||
              (B(a.type !== `unknown`, `Invalid definition type`),
              (n[t] =
                a.type === `richtext`
                  ? { type: a.type, value: { itemIndex: r, key: t } }
                  : { type: a.type, value: i }));
          }
          return { pointer: t, data: n };
        }
        async resolveRichText(e) {
          let { itemIndex: t, key: n } = e,
            r = (await Cm(this.collection, this.locale))[t]?.[n];
          return y_.is(r) ? r.readMaybeAsync() : r;
        }
        async scanItems(e) {
          let t = await Cm(this.collection, this.locale),
            n = [];
          for (let r = 0; r < t.length; r++) {
            let i = Bp(e);
            i && (await i);
            let a = t[r];
            B(a, `Can't find collection item`);
            let o = String(r);
            n.push(this.getDatabaseItem(a, o));
          }
          return n;
        }
        async resolveItems(e, t) {
          let n = await Cm(this.collection, this.locale),
            r = [];
          for (let i of e) {
            let e = Bp(t);
            e && (await e);
            let a = n[Number(i)];
            (B(a, `Can't find collection item`), r.push(this.getDatabaseItem(a, i)));
          }
          return r;
        }
        compareItems(e, t) {
          return Number(e.pointer) - Number(t.pointer);
        }
      }),
      (_3 = /* @__PURE__ */ new Map()),
      (v3 = class {
        collections;
        priority;
        constructor(e, t, n) {
          ((this.collections = jm(e, t)), (this.priority = jp(n)));
        }
        *resolveArrayValue(e) {
          return yield* Gp(e.value.map((e) => this.resolveValue(e)));
        }
        *resolveObjectValue(e) {
          let t = {};
          for (let n in e.value) {
            let r = e.value[n];
            t[n] = this.resolveValue(r);
          }
          return yield* Wp(t);
        }
        richTextCache = /* @__PURE__ */ new WeakMap();
        loadRichTextValue(e) {
          let t = e.value;
          B(Om(t), `Rich text pointer must be wrapped`);
          let n = this.collections.get(t.collectionId);
          B(n, `Can't find collection for rich text pointer`);
          let r = this.richTextCache.get(n) ?? /* @__PURE__ */ new Map();
          this.richTextCache.set(n, r);
          let i = r.get(t.pointer);
          if (i) return i;
          let a = n.resolveRichText(t.pointer);
          return (r.set(t.pointer, a), a);
        }
        preloadRichTextValue(e) {
          this.loadRichTextValue(e);
        }
        *resolveRichTextValue(e) {
          let t = this.loadRichTextValue(e);
          return Xe(t) ? yield t : t;
        }
        vectorSetItemCache = /* @__PURE__ */ new WeakMap();
        loadVectorSetItemValue(e) {
          let t = e.value;
          B(Am(t), `Vector set item pointer must be wrapped`);
          let n = this.collections.get(t.collectionId);
          (B(n, `Can't find collection for vector set item pointer`),
            B(n.resolveVectorSetItem, `Can't resolve vector set item pointer`));
          let r = this.vectorSetItemCache.get(n) ?? /* @__PURE__ */ new Map();
          this.vectorSetItemCache.set(n, r);
          let i = r.get(t.pointer);
          if (i) return i;
          let a = n.resolveVectorSetItem(t.pointer);
          return (r.set(t.pointer, a), a);
        }
        preloadVectorSetItemValue(e) {
          this.loadVectorSetItemValue(e);
        }
        *resolveVectorSetItemValue(e) {
          let t = this.loadVectorSetItemValue(e);
          return Xe(t) ? yield t : t;
        }
        *resolveValue(e) {
          switch (e?.type) {
            case `array`:
              return yield* this.resolveArrayValue(e);
            case `object`:
              return yield* this.resolveObjectValue(e);
            case `richtext`:
              return yield* this.resolveRichTextValue(e);
            case `vectorsetitem`:
              return yield* this.resolveVectorSetItemValue(e);
          }
          return e?.value ?? null;
        }
      }),
      (y3 = `index`),
      (b3 = class extends Set {
        merge(e) {
          for (let t of e) this.add(t);
        }
        equals(e) {
          if (this === e) return !0;
          if (this.size !== e.size) return !1;
          for (let t of this) if (!e.has(t)) return !1;
          return !0;
        }
        subsetOf(e) {
          if (this === e) return !0;
          if (this.size > e.size) return !1;
          for (let t of this) if (!e.has(t)) return !1;
          return !0;
        }
        getHash() {
          let e = [];
          for (let t of this) e.push(t.id);
          return (e.sort((e, t) => e - t), J(this.name, ...e));
        }
      }),
      (x3 = class extends b3 {
        name = `Indexes`;
      }),
      (Z = class extends b3 {
        name = `Fields`;
      }),
      (S3 = class {
        id;
        name;
        data;
        indexes = new x3();
        fields = new Z();
        fieldByName = /* @__PURE__ */ new Map();
        constructor(e, t, n) {
          ((this.id = e), (this.name = t), (this.data = n));
        }
        addNamedField(e, t) {
          (this.fields.add(t), this.fieldByName.set(e, t));
        }
        getFieldByName(e) {
          return this.fieldByName.get(e);
        }
      }),
      (C3 = class {
        id;
        data;
        collection;
        lookupNodes;
        constraint;
        ordering;
        resolvedFields = new Z();
        constructor(e, t, n, r, i, a) {
          ((this.id = e),
            (this.data = t),
            (this.collection = n),
            (this.lookupNodes = r),
            (this.constraint = i),
            (this.ordering = a));
          for (let e in t.schema) {
            let t = n.getFieldByName(e);
            t && this.resolvedFields.add(t);
          }
        }
      }),
      (w3 = class {
        id;
        name;
        definition;
        collection;
        constructor(e, t, n, r) {
          ((this.id = e), (this.name = t), (this.definition = n), (this.collection = r));
        }
        isProvidedByScan() {
          let e = this.collection?.data.scannedFields;
          return !e || (this.name !== void 0 && this.name in e);
        }
        getValue(e) {
          B(this.name, `Can only get value of field with a name`);
          let t = e.data[this.name];
          return t ? this.wrapPointers(t) : null;
        }
        wrapPointers(e) {
          switch (e?.type) {
            case `array`:
              return { type: `array`, value: e.value.map((e) => this.wrapPointers(e)) };
            case `object`: {
              let t = {};
              for (let n in e.value) t[n] = this.wrapPointers(e.value[n]);
              return { type: `object`, value: t };
            }
            case `richtext`:
              return (
                B(this.collection, `Rich text field must have a collection`),
                { type: `richtext`, value: Dm(this.collection.data, e.value) }
              );
            case `vectorsetitem`:
              return (
                B(this.collection, `Vector set item field must have a collection`),
                { type: `vectorsetitem`, value: km(this.collection.data, e.value) }
              );
          }
          return e;
        }
      }),
      (T3 = class {
        field;
        direction;
        constructor(e, t = `asc`) {
          ((this.field = e), (this.direction = t));
        }
        getHash() {
          return J(`OrderingField`, this.field.id, this.direction);
        }
      }),
      (E3 = class {
        fields = [];
        constructor(e) {
          e && this.merge(e);
        }
        get length() {
          return this.fields.length;
        }
        getHash() {
          return J(`Ordering`, ...this.fields);
        }
        push(e) {
          this.fields.push(e);
        }
        merge(e) {
          this.fields.push(...e.fields);
        }
        equals(e) {
          return this === e || (this.length === e.length && this.getHash() === e.getHash());
        }
        providedByFields(e) {
          for (let { field: t } of this.fields) if (!e.has(t) && t.name !== `index`) return !1;
          return !0;
        }
      }),
      (D3 = class {
        ordering;
        resolvedFields;
        constructor(e, t) {
          ((this.ordering = e), (this.resolvedFields = t));
        }
        getHash() {
          return J(`RequiredProps`, this.ordering, this.resolvedFields);
        }
        get isMinimal() {
          return this.ordering.length === 0 && this.resolvedFields.size === 0;
        }
        canProvide(e) {
          return this.canProvideOrdering(e) && this.canProvideResolvedFields(e);
        }
        canProvideOrdering(e) {
          return this.ordering.length === 0 || e.canProvideOrdering(this.ordering);
        }
        canProvideResolvedFields(e) {
          return this.resolvedFields.size === 0 || e.canProvideResolvedFields(this.resolvedFields);
        }
      }),
      (O3 = class e {
        parent;
        node;
        takeNode() {
          let e = this.node;
          return (B(e, `Node is missing`), (this.node = void 0), e);
        }
        setNode(e) {
          (B(!this.node, `Node already set`), (this.node = e));
        }
        ordering;
        setOrdering(e) {
          this.ordering = e;
        }
        fields = [];
        fieldsByName = /* @__PURE__ */ new Map();
        constructor(e) {
          this.parent = e;
        }
        push() {
          return new e(this);
        }
        replace() {
          return new e(this.parent);
        }
        addField(e) {
          this.fields.push(e);
          let t = this.fieldsByName.get(e.name);
          t ? t.push(e) : this.fieldsByName.set(e.name, [e]);
        }
        addFieldsFromScope(e) {
          for (let t of e.fields) this.fields.push(t);
          for (let [t, n] of e.fieldsByName) {
            let e = this.fieldsByName.get(t);
            e ? e.push(...n) : this.fieldsByName.set(t, n.slice());
          }
        }
        resolveField(e, t) {
          let n = this.fieldsByName.get(e);
          if (n) {
            let e;
            for (let r of n)
              if (!(t && r.collectionName !== t)) {
                if (e) throw Error(`Ambiguous fields`);
                e = r;
              }
            if (e) return e;
          }
          return this.parent?.resolveField(e, t);
        }
        has(e) {
          return this.fieldsByName.get(e.name)?.includes(e) ? !0 : (this.parent?.has(e) ?? !1);
        }
        getRequiredOrdering() {
          return this.ordering ?? new E3();
        }
        getRequiredResolvedFields() {
          let e = new Z();
          for (let { field: t } of this.fields) t.collection && e.add(t);
          return e;
        }
        getRequiredProps() {
          return new D3(this.getRequiredOrdering(), this.getRequiredResolvedFields());
        }
        getNamedFields() {
          let e = {};
          for (let { name: t, field: n } of this.fields) e[t] = n;
          return e;
        }
        getSingleField() {
          B(this.fields.length === 1, `Scope must contain exactly one field`);
          let e = this.fields[0];
          return (B(e, `Field must exist`), e.field);
        }
      }),
      (k3 = 1e3),
      (Q = class e {
        network;
        constructor(e) {
          this.network = e;
        }
        static estimate(t, n) {
          let r = Fm(),
            i = Im(),
            a = t * r + n / i;
          return new e(a);
        }
        static max(t, n) {
          let r = Math.max(t.network, n.network);
          return new e(r);
        }
        static compare(e, t) {
          return e.network < t.network ? -1 : +(e.network > t.network);
        }
        add(e) {
          return ((this.network += e.network), this);
        }
        toString() {
          return `${this.network}ms`;
        }
      }),
      (A3 = class e {
        pointers = /* @__PURE__ */ new Map();
        values = /* @__PURE__ */ new Map();
        static fromItem(t, n, r) {
          let i = new e();
          for (let e of r) {
            let r = e.getValue(n);
            (i.addPointer(t, n.pointer), i.addValue(e, r));
          }
          return i;
        }
        getKey() {
          let e = [];
          for (let [t, n] of this.pointers) e.push(`${t.id}-${n}`);
          return e.sort().join(`-`);
        }
        addValue(e, t) {
          this.values.set(e, t);
        }
        getValue(e) {
          return this.values.get(e) ?? null;
        }
        mergeValues(e) {
          for (let [t, n] of e.values) this.addValue(t, n);
        }
        addPointer(e, t) {
          this.pointers.set(e, t);
        }
        getPointer(e) {
          return this.pointers.get(e);
        }
        mergePointers(e) {
          for (let [t, n] of e.pointers) this.addPointer(t, n);
        }
        merge(e) {
          (this.mergeValues(e), this.mergePointers(e));
        }
      }),
      (j3 = class e {
        fields;
        tuples;
        constructor(e, t = []) {
          ((this.fields = e), (this.tuples = t));
        }
        push(e) {
          this.tuples.push(e);
        }
        filter(t) {
          let n = this.tuples.filter(t);
          return new e(this.fields, n);
        }
        map(t, n) {
          let r = this.tuples.map(n);
          return new e(t, r);
        }
        sort(t) {
          let n = Array.from(this.tuples).sort(t);
          return new e(this.fields, n);
        }
        slice(t, n) {
          let r = this.tuples.slice(t, n);
          return new e(this.fields, r);
        }
        union(t) {
          let n = new Z();
          for (let e of this.fields) t.fields.has(e) && n.add(e);
          let r = /* @__PURE__ */ new Set(),
            i = new e(n);
          for (let e of this.tuples) {
            let t = e.getKey();
            (r.add(t), i.push(e));
          }
          for (let e of t.tuples) {
            let t = e.getKey();
            r.has(t) || i.push(e);
          }
          return i;
        }
        intersection(t) {
          let n = new Z();
          for (let e of this.fields) t.fields.has(e) && n.add(e);
          let r = /* @__PURE__ */ new Set(),
            i = new e(n);
          for (let e of this.tuples) {
            let t = e.getKey();
            r.add(t);
          }
          for (let e of t.tuples) {
            let t = e.getKey();
            r.has(t) && i.push(e);
          }
          return i;
        }
      }),
      (M3 = class {
        isSynchronous;
        constructor(e) {
          this.isSynchronous = e;
        }
      }),
      (N3 = class extends M3 {
        group;
        getGroup() {
          return (B(this.group, `Node must be in a group`), this.group);
        }
        setGroup(e) {
          (B(!this.group, `Node is already in a group`), (this.group = e));
        }
        evaluateSync() {
          return Vp(this.evaluate(void 0));
        }
        evaluateAsync(e) {
          return Hp(this.evaluate(void 0), void 0, e);
        }
      }),
      (P3 = class {
        input;
        field;
        constructor(e, t) {
          ((this.input = e), (this.field = t));
        }
        getHash() {
          return J(`ProjectionField`, this.input, this.field.id);
        }
      }),
      (F3 = class e extends N3 {
        input;
        projections;
        passthrough;
        inputGroup;
        constructor(e, t, n) {
          let r = e.isSynchronous;
          for (let e of t) r &&= e.input.isSynchronous;
          (super(r),
            (this.input = e),
            (this.projections = t),
            (this.passthrough = n),
            (this.inputGroup = e.getGroup()));
        }
        getHash() {
          return J(`RelationalProject`, this.inputGroup.id, ...this.projections, this.passthrough);
        }
        getOutputFields() {
          let e = new Z();
          e.merge(this.passthrough);
          for (let t of this.projections) e.add(t.field);
          return e;
        }
        canProvideOrdering(e) {
          let t = new Z();
          for (let e of this.projections) t.add(e.field);
          for (let { field: n } of e.fields) if (t.has(n)) return !1;
          return !0;
        }
        canProvideResolvedFields() {
          return !0;
        }
        getInputRequiredProps(e) {
          let t = new Z(e.resolvedFields);
          for (let e of this.projections) (t.merge(e.input.referencedFields), t.delete(e.field));
          return new D3(e.ordering, t);
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n),
            i = new Q(0);
          for (let t of this.projections) {
            let n = t.input.optimize(e);
            i = Q.max(i, n);
          }
          return new Q(0).add(Q.max(r, i));
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n),
            i = this.projections.map((e) => new P3(e.input.getOptimized(), e.field));
          return new e(r, i, this.passthrough);
        }
        *evaluate(e) {
          let t = this.getOutputFields(),
            n = yield* this.input.evaluate(e),
            r = yield* Gp(
              n.tuples.map((t) =>
                Gp(
                  this.projections.map((n) => Wp({ field: n.field, value: n.input.evaluate(e, t) }))
                )
              )
            );
          return n.map(t, (e, t) => {
            let n = new A3();
            n.mergePointers(e);
            for (let t of this.passthrough) {
              let r = e.getValue(t);
              n.addValue(t, r);
            }
            let i = r[t];
            B(i, `Projections must exist`);
            for (let { field: e, value: t } of i) n.addValue(e, t);
            return n;
          });
        }
      }),
      (I3 = { type: 0 }),
      (L3 = class extends M3 {
        referencedFields;
        referencedOuterFields;
        isSynchronous;
        constructor(e, t, n) {
          (super(n),
            (this.referencedFields = e),
            (this.referencedOuterFields = t),
            (this.isSynchronous = n));
        }
        evaluateSync() {
          return Vp(this.evaluate(void 0, void 0));
        }
        evaluateAsync() {
          return Hp(this.evaluate(void 0, void 0));
        }
      }),
      (R3 = { type: 0 }),
      (z3 = class {
        when;
        then;
        constructor(e, t) {
          ((this.when = e), (this.then = t));
        }
        getHash() {
          return J(`CaseCondition`, this.when, this.then);
        }
      }),
      (B3 = class e extends L3 {
        input;
        conditions;
        otherwise;
        definition = { type: `unknown`, isNullable: !0 };
        constructor(e, t, n) {
          let r = new Z(),
            i = new Z(),
            a = !0;
          e &&
            (r.merge(e.referencedFields),
            i.merge(e.referencedOuterFields),
            (a &&= e.isSynchronous));
          for (let { when: e, then: n } of t)
            (r.merge(e.referencedFields),
              i.merge(e.referencedOuterFields),
              (a &&= e.isSynchronous),
              r.merge(n.referencedFields),
              i.merge(n.referencedOuterFields),
              (a &&= n.isSynchronous));
          (n &&
            (r.merge(n.referencedFields),
            i.merge(n.referencedOuterFields),
            (a &&= n.isSynchronous)),
            super(r, i, a),
            (this.input = e),
            (this.conditions = t),
            (this.otherwise = n));
        }
        getHash() {
          return J(`ScalarCase`, this.input, ...this.conditions, this.otherwise);
        }
        optimize(e) {
          this.input?.optimize(e);
          for (let t of this.conditions) (t.when.optimize(e), t.then.optimize(e));
          return (this.otherwise?.optimize(e), new Q(0));
        }
        getOptimized() {
          let t = this.input?.getOptimized(),
            n = this.conditions.map((e) => new z3(e.when.getOptimized(), e.then.getOptimized())),
            r = this.otherwise?.getOptimized();
          return new e(t, n, r);
        }
        *evaluate(e, t) {
          let {
            input: n,
            conditions: r,
            otherwise: i,
          } = yield* Wp({
            input: this.input?.evaluate(e, t) ?? null,
            conditions: Gp(
              this.conditions.map((n) =>
                Wp({ when: n.when.evaluate(e, t), then: n.then.evaluate(e, t) })
              )
            ),
            otherwise: this.otherwise?.evaluate(e, t) ?? null,
          });
          if (this.input) {
            for (let { when: e, then: t } of r) if (m3.equal(n, e, R3)) return t;
          } else for (let { when: e, then: t } of r) if (Zp(e)) return t;
          return i;
        }
      }),
      (V3 = class {
        normalizer;
        query;
        locale;
        collectionId = 0;
        indexId = 0;
        fieldId = 0;
        subqueries = [];
        constructor(e, t, n) {
          ((this.normalizer = e), (this.query = t), (this.locale = n));
        }
        build() {
          let e = new O3();
          return this.buildQuery(e, this.query);
        }
        buildQuery(e, t) {
          let n = { type: `Select`, ...t };
          return this.buildSelect(e, n);
        }
        buildSelect(e, t) {
          let n = this.buildFrom(e, t.from),
            r = n.getRequiredOrdering();
          if (t.where) {
            let e = n.takeNode(),
              r = this.buildExpression(n, t.where),
              i = this.normalizer.newRelationalFilter(e, r);
            n.setNode(i);
          }
          let i = [],
            a = new Z(),
            o;
          if (t.orderBy) {
            o = new E3();
            for (let e of t.orderBy)
              if (e.type === `Identifier`) {
                let t = n.resolveField(e.name, e.collection);
                if (Ge(t)) continue;
                a.add(t.field);
                let r = new T3(t.field, e.direction);
                o.push(r);
              } else {
                let t = this.buildExpression(n, e),
                  r = new w3(Pm(this.fieldId++), void 0, t.definition, void 0),
                  a = new P3(t, r);
                i.push(a);
                let s = new T3(r, e.direction);
                o.push(s);
              }
            o.merge(r);
          } else o = r;
          let s = this.buildSelectList(n, t.select, a, i);
          if ((s.setOrdering(o), t.offset)) {
            let n = s.takeNode(),
              r = this.buildExpression(e, t.offset),
              i = this.normalizer.newRelationalOffset(n, r, o);
            s.setNode(i);
          }
          if (t.limit) {
            let n = s.takeNode(),
              r = this.buildExpression(e, t.limit),
              i = this.normalizer.newRelationalLimit(n, r, o);
            s.setNode(i);
          }
          return s;
        }
        buildSelectList(e, t, n, r) {
          let i = e.push(),
            a = new Z(n),
            o = [...r];
          for (let n of t)
            if (n.type === `Identifier`) {
              let t = e.resolveField(n.name, n.collection);
              if (Ge(t)) continue;
              (a.add(t.field), i.addField({ ...t, name: n.alias ?? t.name }));
            } else {
              let t = this.buildExpression(e, n);
              B(n.alias, `Subqueries should have an alias`);
              let r = Pm(this.fieldId++),
                a = n.alias,
                s = new w3(r, a, t.definition, void 0),
                c = new P3(t, s);
              (o.push(c), i.addField({ field: s, name: a }));
            }
          let s = e.takeNode(),
            c = this.normalizer.newRelationalProject(s, o, a);
          return (i.setNode(c), i);
        }
        buildFrom(e, t) {
          switch (t.type) {
            case `Collection`:
              return this.buildCollection(e, t);
            case `LeftJoin`:
              return this.buildJoin(e, t);
            default:
              V(t, `Unsupported from type`);
          }
        }
        buildCollection(e, t) {
          let n = e.push(),
            r = wm(t.data, this.locale),
            i = t.alias,
            a = new S3(Mm(this.collectionId++), i, r);
          for (let [e, t] of Object.entries(r.schema)) {
            let r = new w3(Pm(this.fieldId++), e, t, a);
            (n.addField({ field: r, name: e, collectionName: i }), a.addNamedField(e, r));
          }
          {
            let e = new w3(Pm(this.fieldId++), y3, { type: `number`, isNullable: !1 }, a);
            n.addField({ field: e, name: y3, collectionName: i });
            let t = new E3(),
              r = new T3(e);
            (t.push(r), n.setOrdering(t));
          }
          for (let e of r.indexes) {
            let t = [];
            for (let r of e.fields) {
              let e = this.buildExpression(n, r);
              t.push(e);
            }
            let r;
            e.where && (r = this.buildExpression(n, e.where));
            let i = new E3(),
              o = new C3(Nm(this.indexId++), e, a, t, r, i);
            a.indexes.add(o);
          }
          let o = this.normalizer.newRelationalScan(a);
          return (n.setNode(o), n);
        }
        buildJoin(e, t) {
          let n = this.buildFrom(e, t.left),
            r = this.buildFrom(e, t.right),
            i = new E3(),
            a = n.getRequiredOrdering();
          i.merge(a);
          let o = r.getRequiredOrdering();
          i.merge(o);
          let s = e.push();
          (s.addFieldsFromScope(n), s.addFieldsFromScope(r), s.setOrdering(i));
          let c = this.buildExpression(s, t.constraint),
            l = n.takeNode(),
            u = r.takeNode(),
            d;
          return (
            t.type === `LeftJoin`
              ? (d = this.normalizer.newRelationalLeftJoin(l, u, c))
              : V(t.type, `Unsupported join type`),
            s.setNode(d),
            s
          );
        }
        buildExpression(e, t) {
          switch (t.type) {
            case `Identifier`:
              return this.buildIdentifier(e, t);
            case `LiteralValue`:
              return this.buildLiteralValue(t);
            case `FunctionCall`:
              return this.buildFunctionCall(e, t);
            case `Case`:
              return this.buildCase(e, t);
            case `UnaryOperation`:
              return this.buildUnaryOperation(e, t);
            case `BinaryOperation`:
              return this.buildBinaryOperation(e, t);
            case `TypeCast`:
              return this.buildTypeCast(e, t);
            case `Select`:
              throw Error(`Subqueries are only supported inside subquery function calls`);
            default:
              V(t, `Unsupported expression`);
          }
        }
        buildIdentifier(e, t) {
          let n = e.resolveField(t.name, t.collection);
          if (n) {
            let e = !1;
            for (let t of this.subqueries)
              e
                ? t.referencedOuterFields.add(n.field)
                : ((e = t.inScope.has(n)), e && t.referencedFields.add(n.field));
            return this.normalizer.newScalarVariable(n.field, e);
          }
          return this.normalizer.newScalarConstant(h3, null);
        }
        buildLiteralValue(e) {
          let t = m3.parse(e.value);
          return this.normalizer.newScalarConstant(h3, t);
        }
        buildFunctionCall(e, t) {
          let n = (n) => {
              let r = t.arguments[n];
              return (B(r, `Missing argument`), this.buildExpression(e, r));
            },
            r = t.functionName;
          switch (r) {
            case `CONTAINS`: {
              let e = n(0),
                t = n(1);
              return this.normalizer.newScalarContains(e, t);
            }
            case `STARTS_WITH`: {
              let e = n(0),
                t = n(1);
              return this.normalizer.newScalarStartsWith(e, t);
            }
            case `ENDS_WITH`: {
              let e = n(0),
                t = n(1);
              return this.normalizer.newScalarEndsWith(e, t);
            }
            case `LENGTH`: {
              let e = n(0);
              return this.normalizer.newScalarLength(e);
            }
            case `INDEX_OF`: {
              let e = n(0),
                t = n(1);
              return this.normalizer.newScalarIndexOf(e, t);
            }
            case `ARRAY`: {
              let n = t.arguments[0];
              return (
                B(n, `Missing argument`),
                B(n.type === `Select`, `Subqueries require a select expression`),
                this.buildSubqueryArray(e, n)
              );
            }
            case `FLAT_ARRAY`: {
              let n = t.arguments[0];
              return (
                B(n, `Missing argument`),
                B(n.type === `Select`, `Subqueries require a select expression`),
                this.buildSubqueryFlatArray(e, n)
              );
            }
            case `INTERSECT`: {
              let e = n(0),
                t = n(1);
              return this.normalizer.newScalarIntersection(e, t);
            }
            default:
              V(r, `Unsupported function name`);
          }
        }
        buildSubqueryArray(e, t) {
          try {
            let n = new H3(e);
            this.subqueries.push(n);
            let r = this.buildSelect(e, t),
              i = r.takeNode(),
              a = r.getNamedFields(),
              o = r.getRequiredOrdering(),
              s = n.referencedFields,
              c = n.referencedOuterFields;
            return this.normalizer.newScalarArray(i, a, o, s, c);
          } finally {
            this.subqueries.pop();
          }
        }
        buildSubqueryFlatArray(e, t) {
          try {
            let n = new H3(e);
            this.subqueries.push(n);
            let r = this.buildSelect(e, t),
              i = r.takeNode(),
              a = r.getSingleField(),
              o = r.getRequiredOrdering(),
              s = n.referencedFields,
              c = n.referencedOuterFields;
            return this.normalizer.newScalarFlatArray(i, a, o, s, c);
          } finally {
            this.subqueries.pop();
          }
        }
        buildCase(e, t) {
          let n;
          t.value && (n = this.buildExpression(e, t.value));
          let r = t.conditions.map(
              (t) => new z3(this.buildExpression(e, t.when), this.buildExpression(e, t.then))
            ),
            i;
          return (
            t.else && (i = this.buildExpression(e, t.else)),
            this.normalizer.newScalarCase(n, r, i)
          );
        }
        buildUnaryOperation(e, t) {
          let n = this.buildExpression(e, t.value);
          if (t.operator === `not`) return this.normalizer.newScalarNot(n);
          V(t.operator, `Unsupported unary operator`);
        }
        buildBinaryOperation(e, t) {
          let n = this.buildExpression(e, t.left),
            r = this.buildExpression(e, t.right);
          switch (t.operator) {
            case `and`:
              return this.normalizer.newScalarAnd(n, r);
            case `or`:
              return this.normalizer.newScalarOr(n, r);
            case `==`:
              return this.normalizer.newScalarEquals(n, r);
            case `!=`:
              return this.normalizer.newScalarNotEquals(n, r);
            case `<`:
              return this.normalizer.newScalarLessThan(n, r);
            case `<=`:
              return this.normalizer.newScalarLessThanOrEqual(n, r);
            case `>`:
              return this.normalizer.newScalarGreaterThan(n, r);
            case `>=`:
              return this.normalizer.newScalarGreaterThanOrEqual(n, r);
            case `in`:
              return this.normalizer.newScalarIn(n, r);
            default:
              V(t.operator, `Unsupported binary operator`);
          }
        }
        buildTypeCast(e, t) {
          let n = this.buildExpression(e, t.value);
          switch (t.dataType) {
            case `BOOLEAN`:
              return this.normalizer.newScalarCast(n, { type: `boolean`, isNullable: !0 });
            case `DATE`:
              return this.normalizer.newScalarCast(n, { type: `date`, isNullable: !0 });
            case `NUMBER`:
              return this.normalizer.newScalarCast(n, { type: `number`, isNullable: !0 });
            case `STRING`:
              return this.normalizer.newScalarCast(n, { type: `string`, isNullable: !0 });
            default:
              throw Error(`Unsupported data type`);
          }
        }
      }),
      (H3 = class {
        inScope;
        referencedFields = new Z();
        referencedOuterFields = new Z();
        constructor(e) {
          this.inScope = e;
        }
      }),
      (U3 = class e extends N3 {
        input;
        predicate;
        inputGroup;
        constructor(e, t) {
          (super(e.isSynchronous && t.isSynchronous),
            (this.input = e),
            (this.predicate = t),
            (this.inputGroup = e.getGroup()));
        }
        getHash() {
          return J(`RelationalFilter`, this.inputGroup.id, this.predicate);
        }
        getOutputFields() {
          return this.inputGroup.relational.outputFields;
        }
        canProvideOrdering() {
          return !0;
        }
        canProvideResolvedFields() {
          return !0;
        }
        getInputRequiredProps(e) {
          let t = new Z(e.resolvedFields);
          return (t.merge(this.predicate.referencedFields), new D3(e.ordering, t));
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n),
            i = this.predicate.optimize(e);
          return new Q(0).add(Q.max(r, i));
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n),
            i = this.predicate.getOptimized();
          return new e(r, i);
        }
        *evaluate(e) {
          let t = yield* this.input.evaluate(e),
            n = yield* Gp(t.tuples.map((t) => this.predicate.evaluate(e, t)));
          return t.filter((e, t) => Zp(n[t] ?? null));
        }
      }),
      (W3 = class e extends N3 {
        index;
        query;
        constructor(e, t) {
          (super(!1), (this.index = e), (this.query = t));
        }
        getHash() {
          return J(`RelationalIndexLookup`, this.index.id, ...this.query);
        }
        getOutputFields() {
          return this.index.collection.fields;
        }
        canProvideOrdering(e) {
          return e.equals(this.index.ordering);
        }
        canProvideResolvedFields(e) {
          return e.subsetOf(this.index.resolvedFields);
        }
        optimize() {
          let e = this.query.every((e) => e.type === `All`);
          return Q.estimate(1, e ? 100 * k3 : 50 * k3);
        }
        getOptimized() {
          return new e(this.index, this.query);
        }
        *evaluate() {
          let e = this.index,
            t = e.collection,
            n = this.getOutputFields(),
            r = yield e.data.lookupItems(this.query, Rp()),
            i = Rp(),
            a = [];
          for (let n of r) {
            let r = Bp(i);
            (r && (yield r), a.push(A3.fromItem(t, n, e.resolvedFields)));
          }
          return new j3(n, a);
        }
      }),
      (G3 = class e extends N3 {
        index;
        values;
        constructor(e, t) {
          (super(!1), (this.index = e), (this.values = t));
        }
        getHash() {
          return J(`RelationalIndexLookupIn`, this.index.id, this.values);
        }
        getOutputFields() {
          return this.index.collection.fields;
        }
        canProvideOrdering(e) {
          return e.length === 0;
        }
        canProvideResolvedFields(e) {
          return e.subsetOf(this.index.resolvedFields);
        }
        optimize(e) {
          let t = Q.estimate(1, 50 * k3),
            n = this.values.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          return new e(this.index, this.values.getOptimized());
        }
        *evaluate(e) {
          let t = this.index,
            n = t.collection,
            r = this.getOutputFields(),
            i = yield* this.values.evaluate(e, void 0);
          if (i?.type !== `array`) return new j3(r, []);
          let a = i.value.map((e) => {
              let n = Lm(t.lookupNodes.length);
              return ((n[0] = { type: `Equals`, value: e }), t.data.lookupItems(n, Rp()));
            }),
            o = yield Promise.all(a),
            s = Rp(),
            c = /* @__PURE__ */ new Set(),
            l = [];
          for (let e of o)
            for (let r of e) {
              if (c.has(r.pointer)) continue;
              c.add(r.pointer);
              let e = Bp(s);
              (e && (yield e), l.push(A3.fromItem(n, r, t.resolvedFields)));
            }
          return new j3(r, l);
        }
      }),
      (K3 = class e extends N3 {
        left;
        right;
        leftGroup;
        rightGroup;
        constructor(e, t) {
          (super(e.isSynchronous && t.isSynchronous),
            (this.left = e),
            (this.right = t),
            (this.leftGroup = e.getGroup()),
            (this.rightGroup = t.getGroup()));
        }
        getHash() {
          return J(`RelationalIntersection`, this.leftGroup.id, this.rightGroup.id);
        }
        getOutputFields() {
          let e = new Z(),
            t = this.leftGroup.relational.outputFields,
            n = this.rightGroup.relational.outputFields;
          for (let r of t) n.has(r) && e.add(r);
          return e;
        }
        canProvideOrdering() {
          return !1;
        }
        canProvideResolvedFields() {
          return !0;
        }
        getChildRequiredProps(e) {
          return new D3(new E3(), e.resolvedFields);
        }
        optimize(e, t) {
          let n = this.getChildRequiredProps(t),
            r = e.optimizeGroup(this.leftGroup, n),
            i = this.getChildRequiredProps(t),
            a = e.optimizeGroup(this.rightGroup, i);
          return Q.max(r, a);
        }
        getOptimized(t) {
          let n = this.getChildRequiredProps(t),
            r = this.leftGroup.getOptimized(n),
            i = this.getChildRequiredProps(t),
            a = this.rightGroup.getOptimized(i);
          return new e(r, a);
        }
        *evaluate(e) {
          let { left: t, right: n } = yield* Wp({
            left: this.left.evaluate(e),
            right: this.right.evaluate(e),
          });
          return t.intersection(n);
        }
      }),
      (q3 = class e extends N3 {
        collection;
        constructor(e) {
          (super(!1), (this.collection = e));
        }
        getHash() {
          return J(`RelationalScan`, this.collection.id);
        }
        getOutputFields() {
          return this.collection.fields;
        }
        canProvideOrdering() {
          return !1;
        }
        getScanFields() {
          return this.collection.data.scannedFields
            ? new Z(Array.from(this.collection.fields).filter((e) => e.isProvidedByScan()))
            : this.collection.fields;
        }
        canProvideResolvedFields(e) {
          return e.subsetOf(this.getScanFields());
        }
        optimize() {
          return Q.estimate(1, 200 * k3);
        }
        getOptimized() {
          return new e(this.collection);
        }
        *evaluate() {
          let e = this.collection,
            t = this.getOutputFields(),
            n = this.getScanFields(),
            r = yield e.data.scanItems(Rp()),
            i = Rp(),
            a = [];
          for (let t of r) {
            let r = Bp(i);
            (r && (yield r), a.push(A3.fromItem(e, t, n)));
          }
          return new j3(t, a);
        }
      }),
      (J3 = class e extends N3 {
        left;
        right;
        leftGroup;
        rightGroup;
        constructor(e, t) {
          (super(e.isSynchronous && t.isSynchronous),
            (this.left = e),
            (this.right = t),
            (this.leftGroup = e.getGroup()),
            (this.rightGroup = t.getGroup()));
        }
        getHash() {
          return J(`RelationalUnion`, this.leftGroup.id, this.rightGroup.id);
        }
        getOutputFields() {
          let e = new Z(),
            t = this.leftGroup.relational.outputFields,
            n = this.rightGroup.relational.outputFields;
          for (let r of t) n.has(r) && e.add(r);
          return e;
        }
        canProvideOrdering() {
          return !1;
        }
        canProvideResolvedFields() {
          return !0;
        }
        getChildRequiredProps(e) {
          return new D3(new E3(), e.resolvedFields);
        }
        optimize(e, t) {
          let n = this.getChildRequiredProps(t),
            r = e.optimizeGroup(this.leftGroup, n),
            i = this.getChildRequiredProps(t),
            a = e.optimizeGroup(this.rightGroup, i);
          return Q.max(r, a);
        }
        getOptimized(t) {
          let n = this.getChildRequiredProps(t),
            r = this.leftGroup.getOptimized(n),
            i = this.getChildRequiredProps(t),
            a = this.rightGroup.getOptimized(i);
          return new e(r, a);
        }
        *evaluate(e) {
          let { left: t, right: n } = yield* Wp({
            left: this.left.evaluate(e),
            right: this.right.evaluate(e),
          });
          return t.union(n);
        }
      }),
      (Y3 = class e extends L3 {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarAnd`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Wp({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: Zp(n) && Zp(r) };
        }
      }),
      (X3 = class extends L3 {
        definition;
        value;
        constructor(e, t) {
          let n = new Z(),
            r = new Z();
          (super(n, r, !0), (this.definition = e), (this.value = t));
        }
        getHash() {
          return J(`ScalarConstant`, this.definition, this.value);
        }
        optimize() {
          return new Q(0);
        }
        getOptimized() {
          return this;
        }
        *evaluate() {
          return this.value;
        }
      }),
      (Z3 = { type: 0 }),
      (Q3 = class e extends L3 {
        source;
        target;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.source = e), (this.target = t));
        }
        getHash() {
          return J(`ScalarContains`, this.source, this.target);
        }
        optimize(e) {
          let t = this.source.optimize(e),
            n = this.target.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.source.getOptimized(),
            n = this.target.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { source: n, target: r } = yield* Wp({
            source: this.source.evaluate(e, t),
            target: this.target.evaluate(e, t),
          });
          return { type: `boolean`, value: m3.contains(n, r, Z3) };
        }
      }),
      ($3 = { type: 0 }),
      (e6 = class e extends L3 {
        source;
        target;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.source = e), (this.target = t));
        }
        getHash() {
          return J(`ScalarEndsWith`, this.source, this.target);
        }
        optimize(e) {
          let t = this.source.optimize(e),
            n = this.target.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.source.getOptimized(),
            n = this.target.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { source: n, target: r } = yield* Wp({
            source: this.source.evaluate(e, t),
            target: this.target.evaluate(e, t),
          });
          return { type: `boolean`, value: m3.endsWith(n, r, $3) };
        }
      }),
      (t6 = class e extends L3 {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarEquals`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Wp({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: m3.equal(n, r, I3) };
        }
      }),
      (n6 = class e extends L3 {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarGreaterThan`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Wp({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: m3.greaterThan(n, r, I3) };
        }
      }),
      (r6 = class e extends L3 {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarGreaterThanOrEqual`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Wp({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: m3.greaterThanOrEqual(n, r, I3) };
        }
      }),
      (i6 = { type: 0 }),
      (a6 = class e extends L3 {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarIn`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Wp({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: m3.in(n, r, i6) };
        }
      }),
      (o6 = class e extends L3 {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarLessThan`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Wp({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: m3.lessThan(n, r, I3) };
        }
      }),
      (s6 = class e extends L3 {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarLessThanOrEqual`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Wp({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: m3.lessThanOrEqual(n, r, I3) };
        }
      }),
      (c6 = class e extends L3 {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarNotEquals`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Wp({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: !m3.equal(n, r, I3) };
        }
      }),
      (l6 = class e extends L3 {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarOr`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Wp({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: Zp(n) || Zp(r) };
        }
      }),
      (u6 = { type: 0 }),
      (d6 = class e extends L3 {
        source;
        target;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.source = e), (this.target = t));
        }
        getHash() {
          return J(`ScalarStartsWith`, this.source, this.target);
        }
        optimize(e) {
          let t = this.source.optimize(e),
            n = this.target.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.source.getOptimized(),
            n = this.target.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { source: n, target: r } = yield* Wp({
            source: this.source.evaluate(e, t),
            target: this.target.evaluate(e, t),
          });
          return { type: `boolean`, value: m3.startsWith(n, r, u6) };
        }
      }),
      (f6 = class {
        normalizer;
        memo;
        constructor(e) {
          ((this.normalizer = e), (this.memo = e.memo));
        }
        explore(e) {
          let t = e.getGroup();
          if (e instanceof U3) {
            if (e.predicate instanceof Y3) {
              let n = new K3(
                this.normalizer.newRelationalFilter(e.input, e.predicate.left),
                this.normalizer.newRelationalFilter(e.input, e.predicate.right)
              );
              this.memo.addRelational(n, t);
            }
            if (e.predicate instanceof l6) {
              let n = new J3(
                this.normalizer.newRelationalFilter(e.input, e.predicate.left),
                this.normalizer.newRelationalFilter(e.input, e.predicate.right)
              );
              this.memo.addRelational(n, t);
            }
          }
          if (e instanceof q3)
            for (let n of e.collection.indexes) {
              if (n.constraint) continue;
              let e = new W3(n, Lm(n.lookupNodes.length));
              this.memo.addRelational(e, t);
            }
          if (e instanceof U3) {
            for (let n of e.inputGroup.nodes)
              if (n instanceof q3)
                for (let r of n.collection.indexes) {
                  if (
                    e.predicate instanceof t6 &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof X3 &&
                    r.data.supportedLookupTypes.includes(`Equals`)
                  ) {
                    let n = Lm(r.lookupNodes.length);
                    n[0] = { type: `Equals`, value: e.predicate.right.value };
                    let i = new W3(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof a6 &&
                    !r.constraint &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right.referencedFields.size === 0 &&
                    r.data.supportedLookupTypes.includes(`Equals`)
                  ) {
                    let n = new G3(r, e.predicate.right);
                    this.memo.addRelational(n, t);
                  }
                  if (
                    e.predicate instanceof c6 &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof X3 &&
                    r.data.supportedLookupTypes.includes(`NotEquals`)
                  ) {
                    let n = Lm(r.lookupNodes.length);
                    n[0] = { type: `NotEquals`, value: e.predicate.right.value };
                    let i = new W3(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof o6 &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof X3 &&
                    r.data.supportedLookupTypes.includes(`LessThan`)
                  ) {
                    let n = Lm(r.lookupNodes.length);
                    n[0] = { type: `LessThan`, value: e.predicate.right.value, inclusive: !1 };
                    let i = new W3(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof s6 &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof X3 &&
                    r.data.supportedLookupTypes.includes(`LessThan`)
                  ) {
                    let n = Lm(r.lookupNodes.length);
                    n[0] = { type: `LessThan`, value: e.predicate.right.value, inclusive: !0 };
                    let i = new W3(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof n6 &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof X3 &&
                    r.data.supportedLookupTypes.includes(`GreaterThan`)
                  ) {
                    let n = Lm(r.lookupNodes.length);
                    n[0] = { type: `GreaterThan`, value: e.predicate.right.value, inclusive: !1 };
                    let i = new W3(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof r6 &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof X3 &&
                    r.data.supportedLookupTypes.includes(`GreaterThan`)
                  ) {
                    let n = Lm(r.lookupNodes.length);
                    n[0] = { type: `GreaterThan`, value: e.predicate.right.value, inclusive: !0 };
                    let i = new W3(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof Q3 &&
                    e.predicate.source === r.lookupNodes[0] &&
                    e.predicate.target instanceof X3 &&
                    r.data.supportedLookupTypes.includes(`Contains`)
                  ) {
                    let n = Lm(r.lookupNodes.length);
                    n[0] = { type: `Contains`, value: e.predicate.target.value };
                    let i = new W3(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof d6 &&
                    e.predicate.source === r.lookupNodes[0] &&
                    e.predicate.target instanceof X3 &&
                    r.data.supportedLookupTypes.includes(`StartsWith`)
                  ) {
                    let n = Lm(r.lookupNodes.length);
                    n[0] = { type: `StartsWith`, value: e.predicate.target.value };
                    let i = new W3(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof e6 &&
                    e.predicate.source === r.lookupNodes[0] &&
                    e.predicate.target instanceof X3 &&
                    r.data.supportedLookupTypes.includes(`EndsWith`)
                  ) {
                    let n = Lm(r.lookupNodes.length);
                    n[0] = { type: `EndsWith`, value: e.predicate.target.value };
                    let i = new W3(r, n);
                    this.memo.addRelational(i, t);
                  }
                }
          }
        }
      }),
      (p6 = class {
        id;
        relational;
        nodes = [];
        winners = /* @__PURE__ */ new Map();
        constructor(e, t) {
          ((this.id = e), (this.relational = t));
        }
        addNode(e) {
          (this.nodes.push(e), e.setGroup(this));
        }
        getWinner(e) {
          let t = e.getHash(),
            n = this.winners.get(t);
          if (n) return n;
          let r = new m6();
          return (this.winners.set(t, r), r);
        }
        getOptimized(e) {
          let t = this.getWinner(e);
          B(t.node, `Group not optimized`);
          let n = t.node.getOptimized(e);
          return (n.setGroup(this), n);
        }
      }),
      (m6 = class {
        node;
        cost = new Q(1 / 0);
        nodes = [];
        update(e, t) {
          (this.nodes.push(e), Q.compare(t, this.cost) < 0 && ((this.node = e), (this.cost = t)));
        }
      }),
      (h6 = class {
        outputFields;
        constructor(e) {
          this.outputFields = e;
        }
        isCompatible(e) {
          return this.outputFields.equals(e.outputFields);
        }
      }),
      (g6 = class {
        nodes = /* @__PURE__ */ new Map();
        groups = [];
        addGroup(e) {
          let t = new p6(Rm(this.groups.length), e);
          return (this.groups.push(t), t);
        }
        addRelational(e, t) {
          let n = e.getHash(),
            r = this.nodes.get(n);
          if (r) return r;
          this.nodes.set(n, e);
          let i = new h6(e.getOutputFields());
          return (
            (t ??= this.addGroup(i)),
            t.addNode(e),
            B(i.isCompatible(t.relational), `Group has inconsistent relational props`),
            e
          );
        }
        addScalar(e) {
          let t = e.getHash();
          return this.nodes.get(t) || (this.nodes.set(t, e), e);
        }
      }),
      (_6 = class e extends N3 {
        left;
        right;
        constraint;
        leftGroup;
        rightGroup;
        constructor(e, t, n) {
          (super(e.isSynchronous && t.isSynchronous && n.isSynchronous),
            (this.left = e),
            (this.right = t),
            (this.constraint = n),
            (this.leftGroup = e.getGroup()),
            (this.rightGroup = t.getGroup()));
        }
        getHash() {
          return J(`RelationalLeftJoin`, this.leftGroup.id, this.rightGroup.id, this.constraint);
        }
        getOutputFields() {
          let e = new Z();
          return (
            e.merge(this.leftGroup.relational.outputFields),
            e.merge(this.rightGroup.relational.outputFields),
            e
          );
        }
        canProvideOrdering() {
          return !1;
        }
        canProvideResolvedFields() {
          return !0;
        }
        getChildRequiredProps(e, t) {
          let n = new Z(),
            r = e.relational.outputFields;
          for (let e of t.resolvedFields) r.has(e) && n.add(e);
          for (let e of this.constraint.referencedFields) r.has(e) && n.add(e);
          return new D3(new E3(), n);
        }
        optimize(e, t) {
          let n = this.getChildRequiredProps(this.leftGroup, t),
            r = e.optimizeGroup(this.leftGroup, n),
            i = this.getChildRequiredProps(this.rightGroup, t),
            a = e.optimizeGroup(this.rightGroup, i),
            o = this.constraint.optimize(e);
          return Q.max(Q.max(r, a), o);
        }
        getOptimized(t) {
          let n = this.getChildRequiredProps(this.leftGroup, t),
            r = this.leftGroup.getOptimized(n),
            i = this.getChildRequiredProps(this.rightGroup, t),
            a = this.rightGroup.getOptimized(i),
            o = this.constraint.getOptimized();
          return new e(r, a, o);
        }
        *evaluateScalarEquals(e, t, n, r, i) {
          let a = /* @__PURE__ */ new Map();
          for (let e of t.tuples) {
            let t = yield* r.evaluate(i, e),
              n = JSON.stringify(t?.value ?? null),
              o = a.get(n) ?? [];
            (o.push(e), a.set(n, o));
          }
          let o = new j3(this.getOutputFields());
          for (let t of e.tuples) {
            let e = yield* n.evaluate(i, t),
              r = JSON.stringify(e?.value ?? null),
              s = a.get(r) ?? [];
            if (s.length === 0) o.push(t);
            else
              for (let e of s) {
                let n = new A3();
                (n.merge(t), n.merge(e), o.push(n));
              }
          }
          return o;
        }
        *evaluate(e) {
          let { left: t, right: n } = yield* Wp({
            left: this.left.evaluate(e),
            right: this.right.evaluate(e),
          });
          if (this.constraint instanceof t6) {
            if (
              this.constraint.left.referencedFields.subsetOf(
                this.leftGroup.relational.outputFields
              ) &&
              this.constraint.right.referencedFields.subsetOf(
                this.rightGroup.relational.outputFields
              )
            )
              return yield* this.evaluateScalarEquals(
                t,
                n,
                this.constraint.left,
                this.constraint.right,
                e
              );
            if (
              this.constraint.right.referencedFields.subsetOf(
                this.leftGroup.relational.outputFields
              ) &&
              this.constraint.left.referencedFields.subsetOf(
                this.rightGroup.relational.outputFields
              )
            )
              return yield* this.evaluateScalarEquals(
                t,
                n,
                this.constraint.right,
                this.constraint.left,
                e
              );
          }
          let r = new j3(this.getOutputFields());
          for (let i of t.tuples) {
            let t = !1;
            for (let a of n.tuples) {
              let n = new A3();
              (n.merge(i),
                n.merge(a),
                Zp(yield* this.constraint.evaluate(e, n)) && (r.push(n), (t = !0)));
            }
            t || r.push(i);
          }
          return r;
        }
      }),
      (v6 = class e extends N3 {
        input;
        limit;
        ordering;
        inputGroup;
        constructor(e, t, n) {
          (super(e.isSynchronous && t.isSynchronous),
            (this.input = e),
            (this.limit = t),
            (this.ordering = n),
            (this.inputGroup = e.getGroup()));
        }
        getHash() {
          return J(`RelationalLimit`, this.inputGroup.id, this.limit);
        }
        getOutputFields() {
          return this.inputGroup.relational.outputFields;
        }
        canProvideOrdering(e) {
          return e.equals(this.ordering);
        }
        canProvideResolvedFields(e) {
          return Array.from(e).every((e) => e.isProvidedByScan());
        }
        getInputRequiredProps(e) {
          let t = new Z(e.resolvedFields);
          return (t.merge(this.limit.referencedFields), new D3(this.ordering, t));
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n),
            i = this.limit.optimize(e);
          return new Q(0).add(Q.max(r, i));
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n),
            i = this.limit.getOptimized();
          return new e(r, i, this.ordering);
        }
        *evaluate(e) {
          let { input: t, limit: n } = yield* Wp({
              input: this.input.evaluate(e),
              limit: this.limit.evaluate(e, void 0),
            }),
            r = um(n) ?? 1 / 0;
          return r === 1 / 0 ? t : t.slice(0, r);
        }
      }),
      (y6 = class e extends N3 {
        input;
        offset;
        ordering;
        inputGroup;
        constructor(e, t, n) {
          (super(e.isSynchronous && t.isSynchronous),
            (this.input = e),
            (this.offset = t),
            (this.ordering = n),
            (this.inputGroup = e.getGroup()));
        }
        getHash() {
          return J(`RelationalOffset`, this.inputGroup.id, this.offset);
        }
        getOutputFields() {
          return this.inputGroup.relational.outputFields;
        }
        canProvideOrdering(e) {
          return e.equals(this.ordering);
        }
        canProvideResolvedFields() {
          return !0;
        }
        getInputRequiredProps(e) {
          let t = new Z(e.resolvedFields);
          return (t.merge(this.offset.referencedFields), new D3(this.ordering, t));
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n),
            i = this.offset.optimize(e);
          return new Q(0).add(Q.max(r, i));
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n),
            i = this.offset.getOptimized();
          return new e(r, i, this.ordering);
        }
        *evaluate(e) {
          let { input: t, offset: n } = yield* Wp({
              input: this.input.evaluate(e),
              offset: this.offset.evaluate(e, void 0),
            }),
            r = um(n) ?? 0;
          return r === 0 ? t : t.slice(r);
        }
      }),
      (b6 = class e extends L3 {
        input;
        namedFields;
        ordering;
        referencedFields;
        referencedOuterFields;
        inputGroup;
        definition;
        constructor(e, t, n, r, i) {
          (super(r, i, e.isSynchronous),
            (this.input = e),
            (this.namedFields = t),
            (this.ordering = n),
            (this.referencedFields = r),
            (this.referencedOuterFields = i),
            (this.inputGroup = e.getGroup()));
          let a = {},
            o = Object.entries(t);
          for (let [e, t] of o) a[e] = t.definition;
          this.definition = {
            type: `array`,
            isNullable: !1,
            definition: { type: `object`, isNullable: !1, definitions: a },
          };
        }
        getHash() {
          let e = {},
            t = Object.entries(this.namedFields);
          for (let [n, r] of t) e[n] = r.id;
          return J(
            `ScalarArray`,
            this.inputGroup.id,
            e,
            this.ordering,
            this.referencedFields,
            this.referencedOuterFields
          );
        }
        getInputRequiredProps() {
          let e = new Z(),
            t = Object.values(this.namedFields);
          for (let n of t) Ge(n.collection) || e.add(n);
          return new D3(this.ordering, e);
        }
        optimize(e) {
          let t = this.getInputRequiredProps(),
            n = e.optimizeGroup(this.inputGroup, t);
          return new Q(0).add(n);
        }
        getOptimized() {
          let t = this.getInputRequiredProps(),
            n = this.inputGroup.getOptimized(t);
          return new e(
            n,
            this.namedFields,
            this.ordering,
            this.referencedFields,
            this.referencedOuterFields
          );
        }
        *evaluate(e, t) {
          let n = new A3();
          (e && n.merge(e), t && n.merge(t));
          let r = yield* this.input.evaluate(n),
            i = Object.entries(this.namedFields);
          return {
            type: `array`,
            value: r.tuples.map((e) => {
              let t = {};
              for (let [n, r] of i) t[n] = e.getValue(r);
              return { type: `object`, value: t };
            }),
          };
        }
      }),
      (x6 = class e extends L3 {
        input;
        definition;
        constructor(e, t) {
          (super(e.referencedFields, e.referencedOuterFields, e.isSynchronous),
            (this.input = e),
            (this.definition = t),
            B(t.isNullable, `Unsupported non-nullable cast`));
        }
        getHash() {
          return J(`ScalarCast`, this.input, this.definition);
        }
        optimize(e) {
          return this.input.optimize(e);
        }
        getOptimized() {
          let t = this.input.getOptimized();
          return new e(t, this.definition);
        }
        *evaluate(e, t) {
          let n = yield* this.input.evaluate(e, t);
          return m3.cast(n, this.definition);
        }
      }),
      (S6 = class e extends L3 {
        input;
        field;
        ordering;
        referencedFields;
        referencedOuterFields;
        inputGroup;
        definition;
        constructor(e, t, n, r, i) {
          (super(r, i, e.isSynchronous),
            (this.input = e),
            (this.field = t),
            (this.ordering = n),
            (this.referencedFields = r),
            (this.referencedOuterFields = i),
            (this.inputGroup = e.getGroup()),
            (this.definition = { type: `array`, isNullable: !1, definition: t.definition }));
        }
        getHash() {
          return J(
            `ScalarFlatArray`,
            this.inputGroup.id,
            this.field.id,
            this.ordering,
            this.referencedFields,
            this.referencedOuterFields
          );
        }
        getInputRequiredProps() {
          let e = new Z();
          return (Ge(this.field.collection) || e.add(this.field), new D3(this.ordering, e));
        }
        optimize(e) {
          let t = this.getInputRequiredProps(),
            n = e.optimizeGroup(this.inputGroup, t);
          return new Q(0).add(n);
        }
        getOptimized() {
          let t = this.getInputRequiredProps(),
            n = this.inputGroup.getOptimized(t);
          return new e(
            n,
            this.field,
            this.ordering,
            this.referencedFields,
            this.referencedOuterFields
          );
        }
        *evaluate(e, t) {
          let n = new A3();
          return (
            e && n.merge(e),
            t && n.merge(t),
            {
              type: `array`,
              value: (yield* this.input.evaluate(n)).tuples.map((e) => e.getValue(this.field)),
            }
          );
        }
      }),
      (C6 = { type: 1 }),
      (w6 = class e extends L3 {
        source;
        target;
        definition = { type: `number`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.source = e), (this.target = t));
        }
        getHash() {
          return J(`ScalarIndexOf`, this.source, this.target);
        }
        optimize(e) {
          let t = this.source.optimize(e),
            n = this.target.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.source.getOptimized(),
            n = this.target.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { source: n, target: r } = yield* Wp({
            source: this.source.evaluate(e, t),
            target: this.target.evaluate(e, t),
          });
          return { type: `number`, value: m3.indexOf(n, r, C6) };
        }
      }),
      (T6 = class extends Error {}),
      (E6 = class e extends L3 {
        left;
        right;
        definition = {
          type: `array`,
          definition: { type: `string`, isNullable: !1 },
          isNullable: !1,
        };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarIntersection`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Wp({
              left: this.left.evaluate(e, t),
              right: this.right.evaluate(e, t),
            }),
            i = Bm(n),
            a = Bm(r),
            o = [],
            s = i.size < a.size ? i : a,
            c = s === i ? a : i;
          for (let e of s) c.has(e) && o.push({ type: `string`, value: e });
          return { type: `array`, value: o };
        }
      }),
      (D6 = class e extends L3 {
        input;
        definition = { type: `number`, isNullable: !1 };
        constructor(e) {
          (super(e.referencedFields, e.referencedOuterFields, e.isSynchronous), (this.input = e));
        }
        getHash() {
          return J(`ScalarLength`, this.input);
        }
        optimize(e) {
          return this.input.optimize(e);
        }
        getOptimized() {
          let t = this.input.getOptimized();
          return new e(t);
        }
        *evaluate(e, t) {
          let n = yield* this.input.evaluate(e, t);
          return { type: `number`, value: m3.length(n) };
        }
      }),
      (O6 = class e extends L3 {
        input;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e) {
          (super(e.referencedFields, e.referencedOuterFields, e.isSynchronous), (this.input = e));
        }
        getHash() {
          return J(`ScalarNot`, this.input);
        }
        optimize(e) {
          return this.input.optimize(e);
        }
        getOptimized() {
          let t = this.input.getOptimized();
          return new e(t);
        }
        *evaluate(e, t) {
          return { type: `boolean`, value: !Zp(yield* this.input.evaluate(e, t)) };
        }
      }),
      (k6 = { type: 0 }),
      (A6 = class e extends L3 {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarNotIn`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Wp({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: !m3.in(n, r, k6) };
        }
      }),
      (j6 = class extends L3 {
        field;
        isOuterField;
        definition;
        constructor(e, t) {
          B(e.name !== y3, `Invalid field name`);
          let n = new Z(),
            r = new Z();
          (t ? r.add(e) : n.add(e),
            super(n, r, !0),
            (this.field = e),
            (this.isOuterField = t),
            (this.definition = e.definition));
        }
        getHash() {
          return J(`ScalarVariable`, this.field.id, this.isOuterField);
        }
        optimize() {
          return new Q(0);
        }
        getOptimized() {
          return this;
        }
        *evaluate(e, t) {
          return this.isOuterField
            ? (B(e, `Context must exist`), e.getValue(this.field))
            : (B(t, `Tuple must exist`), t.getValue(this.field));
        }
      }),
      (M6 = class {
        memo;
        constructor(e) {
          this.memo = e;
        }
        finishRelational(e) {
          return this.memo.addRelational(e);
        }
        newRelationalScan(e) {
          let t = new q3(e);
          return this.finishRelational(t);
        }
        newRelationalIndexLookup(e, t) {
          let n = new W3(e, t);
          return this.finishRelational(n);
        }
        newRelationalLeftJoin(e, t, n) {
          let r = new _6(e, t, n);
          return this.finishRelational(r);
        }
        newRelationalRightJoin(e, t, n) {
          return this.newRelationalLeftJoin(t, e, n);
        }
        newRelationalFilter(e, t) {
          if (t instanceof X3 && t.value?.type === `boolean` && t.value.value === !0) return e;
          if (e instanceof _6 && t.referencedFields.subsetOf(e.leftGroup.relational.outputFields)) {
            let n = this.newRelationalFilter(e.left, t);
            return this.newRelationalLeftJoin(n, e.right, e.constraint);
          }
          let n = new U3(e, t);
          return this.finishRelational(n);
        }
        newRelationalProject(e, t, n) {
          let r = new F3(e, t, n);
          return this.finishRelational(r);
        }
        newRelationalLimit(e, t, n) {
          if (
            e instanceof F3 &&
            t.referencedFields.subsetOf(e.inputGroup.relational.outputFields) &&
            n.providedByFields(e.inputGroup.relational.outputFields)
          ) {
            let r = this.newRelationalLimit(e.input, t, n);
            return this.newRelationalProject(r, e.projections, e.passthrough);
          }
          let r = new v6(e, t, n);
          return this.finishRelational(r);
        }
        newRelationalOffset(e, t, n) {
          let r = new y6(e, t, n);
          return this.finishRelational(r);
        }
        finishScalar(e) {
          if (
            !(e instanceof X3) &&
            e.isSynchronous &&
            e.referencedFields.size === 0 &&
            e.referencedOuterFields.size === 0
          ) {
            let t = e.evaluateSync();
            return this.newScalarConstant(e.definition, t);
          }
          return this.memo.addScalar(e);
        }
        removeUnknown(e, t) {
          if (e.definition.type !== `unknown` || t.type === `unknown`) return e;
          let n = { ...t, isNullable: !0 };
          return this.newScalarCast(e, n);
        }
        newScalarVariable(e, t) {
          let n = new j6(e, t);
          return this.finishScalar(n);
        }
        newScalarConstant(e, t) {
          let n = new X3(e, t);
          return this.finishScalar(n);
        }
        newScalarNot(e) {
          if (e instanceof O6)
            return e.input.definition.type === `boolean`
              ? e.input
              : this.newScalarCast(e.input, { type: `boolean`, isNullable: !0 });
          if (e instanceof t6) return this.newScalarNotEquals(e.left, e.right);
          if (e instanceof c6) return this.newScalarEquals(e.left, e.right);
          if (e instanceof o6) return this.newScalarGreaterThanOrEqual(e.left, e.right);
          if (e instanceof s6) return this.newScalarGreaterThan(e.left, e.right);
          if (e instanceof n6) return this.newScalarLessThanOrEqual(e.left, e.right);
          if (e instanceof r6) return this.newScalarLessThan(e.left, e.right);
          if (e instanceof Y3) {
            let t = this.newScalarNot(e.left),
              n = this.newScalarNot(e.right);
            return this.newScalarOr(t, n);
          }
          if (e instanceof l6) {
            let t = this.newScalarNot(e.left),
              n = this.newScalarNot(e.right);
            return this.newScalarAnd(t, n);
          }
          let t = new O6(e);
          return this.finishScalar(t);
        }
        newScalarAnd(e, t) {
          if (t instanceof X3 && t.value?.type === `boolean` && t.value.value === !0) return e;
          if (
            (e instanceof X3 && e.value?.type === `boolean` && e.value.value === !0) ||
            (t instanceof X3 && t.value?.type === `boolean` && t.value.value === !1)
          )
            return t;
          if (e instanceof X3 && e.value?.type === `boolean` && e.value.value === !1) return e;
          let n = new Y3(e, t);
          return this.finishScalar(n);
        }
        newScalarOr(e, t) {
          if (t instanceof X3 && t.value?.type === `boolean` && t.value.value === !0) return t;
          if (
            (e instanceof X3 && e.value?.type === `boolean` && e.value.value === !0) ||
            (t instanceof X3 && t.value?.type === `boolean` && t.value.value === !1)
          )
            return e;
          if (e instanceof X3 && e.value?.type === `boolean` && e.value.value === !1) return t;
          let n = new l6(e, t);
          return this.finishScalar(n);
        }
        newScalarEquals(e, t) {
          let n = e instanceof j6;
          if (t instanceof j6 && !n) return this.newScalarEquals(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new t6(e, t);
          return this.finishScalar(r);
        }
        newScalarNotEquals(e, t) {
          let n = e instanceof j6;
          if (t instanceof j6 && !n) return this.newScalarNotEquals(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new c6(e, t);
          return this.finishScalar(r);
        }
        newScalarLessThan(e, t) {
          let n = e instanceof j6;
          if (t instanceof j6 && !n) return this.newScalarGreaterThan(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new o6(e, t);
          return this.finishScalar(r);
        }
        newScalarLessThanOrEqual(e, t) {
          let n = e instanceof j6;
          if (t instanceof j6 && !n) return this.newScalarGreaterThanOrEqual(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new s6(e, t);
          return this.finishScalar(r);
        }
        newScalarGreaterThan(e, t) {
          let n = e instanceof j6;
          if (t instanceof j6 && !n) return this.newScalarLessThan(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new n6(e, t);
          return this.finishScalar(r);
        }
        newScalarGreaterThanOrEqual(e, t) {
          let n = e instanceof j6;
          if (t instanceof j6 && !n) return this.newScalarLessThanOrEqual(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new r6(e, t);
          return this.finishScalar(r);
        }
        newScalarIn(e, t) {
          t.definition.type === `array` && (e = this.removeUnknown(e, t.definition.definition));
          let n = { type: `array`, isNullable: !0, definition: e.definition };
          t = this.removeUnknown(t, n);
          let r = new a6(e, t);
          return this.finishScalar(r);
        }
        newScalarNotIn(e, t) {
          t.definition.type === `array` && (e = this.removeUnknown(e, t.definition.definition));
          let n = { type: `array`, isNullable: !0, definition: e.definition };
          t = this.removeUnknown(t, n);
          let r = new A6(e, t);
          return this.finishScalar(r);
        }
        newScalarCase(e, t, n) {
          if (e) {
            let n = [];
            for (let { when: r, then: i } of t) {
              let t = new z3(this.removeUnknown(r, e.definition), i);
              n.push(t);
            }
            t = n;
          }
          let r = new B3(e, t, n);
          return this.finishScalar(r);
        }
        newScalarContains(e, t) {
          let n = new Q3(e, t);
          return this.finishScalar(n);
        }
        newScalarStartsWith(e, t) {
          let n = new d6(e, t);
          return this.finishScalar(n);
        }
        newScalarEndsWith(e, t) {
          let n = new e6(e, t);
          return this.finishScalar(n);
        }
        newScalarLength(e) {
          let t = new D6(e);
          return this.finishScalar(t);
        }
        newScalarIndexOf(e, t) {
          let n = new w6(e, t);
          return this.finishScalar(n);
        }
        newScalarArray(e, t, n, r, i) {
          let a = new b6(e, t, n, r, i);
          return this.finishScalar(a);
        }
        newScalarFlatArray(e, t, n, r, i) {
          let a = new S6(e, t, n, r, i);
          return this.finishScalar(a);
        }
        newScalarIntersection(e, t) {
          let n = new E6(e, t);
          return this.finishScalar(n);
        }
        newScalarCast(e, t) {
          if (e.definition.type === t.type) return e;
          let n = new x6(e, t);
          return this.finishScalar(n);
        }
      }),
      (N6 = class extends N3 {}),
      (P6 = class e extends N6 {
        input;
        fields;
        resolver;
        inputGroup;
        constructor(e, t, n) {
          (super(!1),
            (this.input = e),
            (this.fields = t),
            (this.resolver = n),
            (this.inputGroup = e.getGroup()));
        }
        getHash() {
          return J(`EnforcerResolve`, this.inputGroup.id, this.fields);
        }
        getOutputFields() {
          return this.inputGroup.relational.outputFields;
        }
        canProvideOrdering() {
          return !0;
        }
        canProvideResolvedFields(e) {
          return e.subsetOf(this.fields);
        }
        getInputRequiredProps(e) {
          let t = new Z();
          return new D3(e.ordering, t);
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n);
          return Q.estimate(0, 100 * k3).add(r);
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n);
          return new e(r, this.fields, this.resolver);
        }
        *evaluate(e) {
          let t = yield* this.input.evaluate(e);
          B(this.fields.subsetOf(t.fields), `Fields can't be resolved`);
          let n = /* @__PURE__ */ new Map();
          for (let e of this.fields) {
            B(e.collection, `Collection required to resolve field`);
            let t = n.get(e.collection);
            (t || ((t = new Z()), n.set(e.collection, t)), t.add(e));
          }
          for (let e of t.tuples) for (let t of this.fields) Vm(e.getValue(t), this.resolver);
          let r = yield Promise.all(
            Array.from(n).map(async ([e, n]) => {
              let r = [];
              for (let n of t.tuples) {
                let t = n.getPointer(e);
                t && r.push(t);
              }
              let i = await e.data.resolveItems(r, this.resolver.priority);
              return (
                B(i.length === r.length, `Invalid number of items`),
                { collection: e, fields: n, items: i, nextItemIndex: 0 }
              );
            })
          );
          return t.map(t.fields, (e) => {
            let t = new A3();
            t.merge(e);
            for (let n of r) {
              let { collection: r, fields: i, items: a } = n,
                o = e.getPointer(r);
              if (!o) continue;
              let s = a[n.nextItemIndex++];
              (B(s, `Item not found`), B(s.pointer === o, `Pointer mismatch`));
              for (let e of i) {
                let n = e.getValue(s);
                t.addValue(e, n);
              }
            }
            return t;
          });
        }
      }),
      (F6 = { type: 0 }),
      (I6 = class e extends N6 {
        input;
        ordering;
        inputGroup;
        constructor(e, t) {
          (super(e.isSynchronous),
            (this.input = e),
            (this.ordering = t),
            (this.inputGroup = e.getGroup()));
        }
        getHash() {
          return J(`EnforcerSort`, this.inputGroup.id, this.ordering);
        }
        getOutputFields() {
          return this.inputGroup.relational.outputFields;
        }
        canProvideOrdering(e) {
          return e.equals(this.ordering);
        }
        canProvideResolvedFields() {
          return !0;
        }
        getInputRequiredProps(e) {
          let t = new Z(e.resolvedFields);
          for (let { field: e } of this.ordering.fields)
            e.name !== `index` && (Ge(e.collection) || t.add(e));
          return new D3(new E3(), t);
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n);
          return new Q(0).add(r);
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n);
          return new e(r, this.ordering);
        }
        *evaluate(e) {
          return (yield* this.input.evaluate(e)).sort((e, t) => {
            for (let { field: n, direction: r } of this.ordering.fields) {
              let i = r === `asc`;
              if (n.name === `index`) {
                let r = n.collection;
                B(r, `Collection required for sorting`);
                let a = e.getPointer(r);
                B(a, `Pointer required for sorting`);
                let o = { pointer: a, data: {} },
                  s = t.getPointer(r);
                B(s, `Pointer required for sorting`);
                let c = { pointer: s, data: {} },
                  l = r.data.compareItems(o, c);
                return i ? l : -l;
              }
              let a = e.getValue(n),
                o = t.getValue(n);
              if (!m3.equal(a, o, F6)) {
                if (Ke(a) || m3.lessThan(a, o, F6)) return i ? -1 : 1;
                if (Ke(o) || m3.greaterThan(a, o, F6)) return i ? 1 : -1;
                throw Error(`Invalid comparison`);
              }
            }
            return 0;
          });
        }
      }),
      (L6 = class {
        query;
        locale;
        resolver;
        memo = new g6();
        normalizer = new M6(this.memo);
        explorer = new f6(this.normalizer);
        constructor(e, t, n) {
          ((this.query = e), (this.locale = t), (this.resolver = n));
        }
        optimize(e) {
          let t = new V3(this.normalizer, this.query, this.locale).build(),
            n = Bp(e);
          return n ? n.then(() => this.optimizeBuiltQuery(t)) : this.optimizeBuiltQuery(t);
        }
        optimizeBuiltQuery(e) {
          let t = e.takeNode().getGroup(),
            n = e.getRequiredProps();
          return (this.optimizeGroup(t, n), [t.getOptimized(n), e.getNamedFields()]);
        }
        optimizeGroup(e, t) {
          let n = e.getWinner(t);
          if (n.node) return n.cost;
          let r = e.nodes[0];
          (B(r, `Normalized node not found`), this.createEnforcer(n, r, t));
          for (let r of e.nodes) {
            if (t.canProvide(r)) {
              let e = r.optimize(this, t);
              n.update(r, e);
            }
            t.isMinimal && this.explorer.explore(r);
          }
          return n.cost;
        }
        createEnforcer(e, t, n) {
          if (n.resolvedFields.size > 0) {
            let r = new P6(t, n.resolvedFields, this.resolver),
              i = r.optimize(this, n);
            e.update(r, i);
          }
          if (n.ordering.length > 0) {
            let r = new I6(t, n.ordering),
              i = r.optimize(this, n);
            e.update(r, i);
          }
        }
      }),
      (R6 = /* @__PURE__ */ bp(`query-engine`)),
      (z6 = class {
        options;
        constructor(e) {
          this.options = e;
        }
        async evalQuery(e, t, n, r, i) {
          let a = !this.options?.localOnly && void 0;
          if (a) {
            let o = await a;
            if (o) {
              let a = await this.resolveSerializableQueryResult(o.rows, o.query ?? e, t, r, i);
              return n ? [a, o.rows] : a;
            }
          }
          R6.enabled &&
            R6.debug(`Query:
${eh(e)}`);
          let o = new v3(e, t, r),
            s = new L6(e, t, o),
            c = Bp(o.priority);
          c && (await c);
          let l = s.optimize(r),
            [u, d] = Ze(l) ? await l : l,
            f = Bp(r);
          f && (await f);
          let p = await u.evaluateAsync(r),
            m = Object.entries(d),
            h = [],
            g = [];
          for (let e of p.tuples) {
            let t = Bp(r);
            t && (await t);
            let i = {},
              a = {};
            for (let [t, r] of m) {
              let s = e.getValue(r);
              ((i[t] = o.resolveValue(s)), n && (a[t] = s));
            }
            (n && h.push(a), g.push(Wp(i, r)));
          }
          let _ = Up(Gp(g, r), r);
          return n ? [Ze(_) ? await _ : _, h] : _;
        }
        async serializeableQuery(e, t, n) {
          return this.evalQuery(e, t, !0, n);
        }
        async query(e, t, n, r) {
          return this.evalQuery(e, t, !1, n, r);
        }
        resolveSerializableQueryResult(e, t, n, r, i) {
          let a = new v3(t, n, r);
          return Up(
            Gp(
              e.map(function* (e) {
                let t = i?.get(e);
                if (t) return t;
                let n = {},
                  r;
                for (r in e) {
                  let t = e[r];
                  n[r] = a.resolveValue(t);
                }
                let o = yield* Wp(n);
                return (i?.set(e, o), o);
              })
            ),
            void 0,
            !1
          );
        }
      }),
      (B6 = /* @__PURE__ */ new f3(/* @__PURE__ */ new z6())),
      (V6 = `style[data-framer-breakpoint-css]`),
      (H6 = `page`),
      (U6 = /* @__PURE__ */ Symbol(`cycle`)),
      (K6 = /* @__PURE__ */ new WeakMap()),
      (q6 = /* @__PURE__ */ (() => {
        let e = _(void 0);
        return ((e.displayName = `TickerContext`), e);
      })()),
      (J6 = (e) => e.target.value),
      (Y6 = {
        "data-1p-ignore": !0,
        "data-lpignore": !0,
        "data-form-type": `other`,
        autocomplete: `off`,
      }),
      (X6 = /* @__PURE__ */ T(function (e, t) {
        let {
            "aria-label": n,
            "aria-labelledby": r,
            "aria-describedby": i,
            autoFocus: a,
            className: o,
            inputName: s,
            max: c,
            min: l,
            placeholder: d,
            required: f,
            step: p,
            style: h,
            type: g,
            maxLength: _,
            value: v,
            defaultValue: y,
            autofillEnabled: b,
            onChange: x,
            onBlur: S,
            onInvalid: w,
            onFocus: T,
            onValid: E,
            onClear: D,
            ...k
          } = e,
          te = Hh(v ?? y, g) ?? ``,
          [A, ne, j] = Vh(te, !0, x),
          M = Ki(te),
          re = C(() => {
            (m(() => ne(``)), M.current?.focus(), D && u(() => D()));
          }, [D, ne, M]),
          N = pt({ controlRef: M, onValid: E, onInvalid: w, onChange: j, onBlur: S, onFocus: T }),
          ie = C(
            (e) => {
              e.target === e.currentTarget && M.current?.focus();
            },
            [M]
          );
        if (g === `hidden`)
          return /* @__PURE__ */ O(P.input, { type: `hidden`, name: s, defaultValue: y });
        let ae = b === !1 ? Y6 : void 0,
          oe = !!A,
          se = !!D && oe,
          ce = gl($, Ft, o, g === `text` && Z6, g === `textarea` && Q6);
        return /* @__PURE__ */ ee(P.div, {
          ref: t,
          onClick: ie,
          style: h,
          className: ce,
          ...k,
          children: [
            g === `textarea`
              ? /* @__PURE__ */ O(P.textarea, {
                  ref: M,
                  ...ae,
                  ...N,
                  "aria-label": n,
                  "aria-labelledby": r,
                  "aria-describedby": i,
                  required: f,
                  autoFocus: a,
                  name: s,
                  placeholder: d,
                  className: Pt,
                  value: A,
                  maxLength: _,
                })
              : /* @__PURE__ */ O(P.input, {
                  ref: M,
                  ...ae,
                  ...N,
                  "aria-label": n,
                  "aria-labelledby": r,
                  "aria-describedby": i,
                  type: g,
                  required: f,
                  autoFocus: a,
                  name: s,
                  placeholder: d,
                  className: gl(Pt, !oe && `framer-form-input-empty`),
                  value: A,
                  min: l,
                  max: c,
                  step: p,
                  maxLength: _,
                }),
            se &&
              /* @__PURE__ */ O(`button`, {
                type: `button`,
                className: $6,
                onClick: re,
                "aria-label": `Clear`,
                children: /* @__PURE__ */ O(Uh, {}),
              }),
          ],
        });
      })),
      ($ = `framer-form-text-input`),
      (Z6 = `framer-form-text-input-type`),
      (Q6 = `framer-form-textarea-input-type`),
      ($6 = `framer-form-text-input-clear`),
      (eb = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14"><path d="m1.5 8 7-7M9 5.5l-3 3" stroke="%23999" stroke-width="1.5" stroke-linecap="round"></path></svg>`),
      (tb = `<svg xmlns="http://www.w3.org/2000/svg" transform="scale(-1, 1)" width="14" height="14"><path d="m1.5 8 7-7M9 5.5l-3 3" stroke="%23999" stroke-width="1.5" stroke-linecap="round"></path></svg>`),
      (nb = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><path fill="rgb(153, 153, 153)" d="M3 5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2H3Z" opacity=".3"/><path fill="transparent" stroke="rgb(153, 153, 153)" stroke-width="1.5" d="M3.25 5.25a2 2 0 0 1 2-2h5.5a2 2 0 0 1 2 2v5.5a2 2 0 0 1-2 2h-5.5a2 2 0 0 1-2-2ZM3 6.75h9.5"/></svg>`),
      (rb = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><path fill="transparent" stroke="rgb(153, 153, 153)" stroke-width="1.5" d="M2.5 8a5.5 5.5 0 1 1 11 0 5.5 5.5 0 1 1-11 0Z"/><path fill="transparent" stroke="rgb(153, 153, 153)" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7.75 8.25v-3m0 3h2"/></svg>`),
      (ib = /* @__PURE__ */ sv(
        X6,
        [
          ...zt,
          ...Ht,
          ...Bt,
          G(`.${Ft}`, {
            boxShadow: G.variable(`--framer-input-box-shadow`),
            borderTopLeftRadius: G.variable(`--framer-input-border-radius-top-left`),
            borderTopRightRadius: G.variable(`--framer-input-border-radius-top-right`),
            borderBottomRightRadius: G.variable(`--framer-input-border-radius-bottom-right`),
            borderBottomLeftRadius: G.variable(`--framer-input-border-radius-bottom-left`),
            cornerShape: G.variable(`--framer-input-corner-shape`),
            background: G.variable(`--framer-input-background`),
            transition: G.variable(`--framer-input-focused-transition`),
            transitionProperty: `background, box-shadow`,
          }),
          G(`.${$} .${Pt}::placeholder`, { color: G.variable(`--framer-input-placeholder-color`) }),
          G(`.${$}`, {
            display: `flex`,
            alignItems: `center`,
            padding: G.variable(`--framer-input-padding`),
          }),
          G(`.${$} .${Pt}`, { flex: 1, minWidth: 0, width: `auto`, padding: 0 }),
          G(`.${$}.${Q6}`, { padding: 0 }),
          G(`.${$}.${Q6} textarea.${Pt}`, {
            width: `100%`,
            padding: G.variable(`--framer-input-padding`),
          }),
          G(`.${$} .${Pt}[type="date"], .${$} .${Pt}[type="time"]`, {
            "-webkit-appearance": `none`,
            appearance: `none`,
          }),
          G(`.${$} .${Pt}::-webkit-date-and-time-value`, { textAlign: `start` }),
          G(`.${$} textarea`, {
            display: `flex`,
            resize: G.variable(`--framer-textarea-resize`),
            overflowY: `auto`,
            minHeight: `inherit`,
            maxHeight: `inherit`,
            whiteSpace: `break-spaces`,
          }),
          G(`.${$} textarea::-webkit-resizer`, { background: `no-repeat ${Qe(eb)}` }),
          G(`.${$}:dir(rtl) textarea::-webkit-resizer`, { background: `no-repeat ${Qe(tb)}` }),
          G(`.${$} textarea::-webkit-scrollbar`, { cursor: `pointer`, background: `transparent` }),
          G(`.${$} textarea::-webkit-scrollbar-thumb:window-inactive`, { opacity: 0 }),
          G(`.${$} textarea::-webkit-scrollbar-corner`, {
            background: `none`,
            backgroundColor: `transparent`,
            outline: `none`,
          }),
          G(`.${$} .${Pt}::-webkit-datetime-edit`, {
            height: G.variable(`--framer-input-font-line-height`),
          }),
          G(`.${$} .${Pt}.${It}::-webkit-datetime-edit`, {
            color: G.variable(`--framer-input-placeholder-color`),
            "-webkit-text-fill-color": G.variable(`--framer-input-placeholder-color`),
            overflow: `visible`,
          }),
          G(`.${$}.${Z6}::before`, {
            content: G.variable(`--framer-input-icon-content`, `none`),
            display: `block`,
            flexShrink: 0,
            width: `16px`,
            height: `16px`,
            marginRight: `8px`,
            ...Kt,
            backgroundPosition: `center`,
            maskPosition: `center`,
            maskImage: G.variable(`--framer-input-icon-mask-image`),
            backgroundImage: G.variable(`--framer-input-icon-image`),
          }),
          G(`.${$} .${Pt}[type="date"]::before, .${$} .${Pt}[type="time"]::before`, {
            ...qt,
            paddingLeft: `10px`,
            maskPosition: `10px center`,
            backgroundPosition: `10px center`,
          }),
          G(`.${$} .${Pt}[type="date"]::before`, {
            maskImage: G.variable(`--framer-input-icon-mask-image`, Qe(nb)),
            backgroundImage: G.variable(`--framer-input-icon-image`),
          }),
          G(`.${$} .${Pt}[type="time"]::before`, {
            maskImage: G.variable(`--framer-input-icon-mask-image`, Qe(rb)),
            backgroundImage: G.variable(`--framer-input-icon-image`),
          }),
          G(`.${$} .${Pt}::-webkit-calendar-picker-indicator`, {
            opacity: 0,
            position: `absolute`,
            right: 0,
            top: 0,
            bottom: 0,
            padding: G.variable(`--framer-input-padding`),
            paddingTop: 0,
            paddingBottom: 0,
            width: `16px`,
            height: `100%`,
          }),
          G(`.${$}:focus-within, .${$}.${Lt}`, {
            boxShadow: G.variable(`--framer-input-focused-box-shadow`, `--framer-input-box-shadow`),
            background: G.variable(
              `--framer-input-focused-background`,
              `--framer-input-background`
            ),
          }),
          G(`.${$}:focus-within::after, .${$}.${Lt}::after`, {
            borderColor: G.variable(
              `--framer-input-focused-border-color`,
              `--framer-input-border-color`
            ),
            borderStyle: G.variable(
              `--framer-input-focused-border-style`,
              `--framer-input-border-style`
            ),
            borderWidth: G.variable(`--framer-input-focused-border-width`, Vt),
          }),
          G(`.${$6}`, {
            display: `flex`,
            order: 2,
            alignItems: `center`,
            justifyContent: `center`,
            flexShrink: 0,
            width: `16px`,
            height: `16px`,
            marginLeft: `8px`,
            padding: 0,
            border: `none`,
            background: `transparent`,
            cursor: `pointer`,
            color: G.variable(`--framer-input-placeholder-color`),
            transition: `color 0.15s ease`,
          }),
          G(`.${$6}:hover, .${$6}:focus-visible`, {
            color: G.variable(`--framer-input-font-color`),
          }),
        ],
        `framer-lib-form-plain-text-input`
      )),
      (ab = `framer-form-boolean-input`),
      (ob = (e) => e.target.checked),
      (sb = /* @__PURE__ */ f.forwardRef(function (e, t) {
        let {
            inputName: n,
            type: r = `checkbox`,
            defaultChecked: i,
            checked: a,
            onValid: o,
            onChange: s,
            onBlur: c,
            onFocus: l,
            onInvalid: u,
            ...d
          } = e,
          p = Hu(),
          m = Wh(!p && a !== void 0),
          h = a ?? !1,
          [g, , _] = Vh(h, m, s, ob),
          v = Ki(m ? h : i),
          y = pt({ controlRef: v, onValid: o, onInvalid: u, onChange: _, onBlur: c, onFocus: l }),
          b = p ? { checked: i } : m ? { checked: g } : { defaultChecked: i },
          x = f.useCallback(
            (e) => {
              (nc(t, e), nc(v, e));
            },
            [t, v]
          );
        return /* @__PURE__ */ O(P.input, {
          ...d,
          ...b,
          ...y,
          readOnly: p,
          ref: x,
          type: r,
          name: n,
          className: gl(ab, e.className),
        });
      })),
      (cb = `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><path d="M 4 8 L 6.5 10.5 L 11.5 5.5" fill="transparent" stroke-width="2" stroke="rgb(255, 255, 255)" stroke-linecap="round" stroke-linejoin="round"></path></svg>`),
      (lb = `var(--framer-input-border-radius-top-left) var(--framer-input-border-radius-top-right) var(--framer-input-border-radius-bottom-right) var(--framer-input-border-radius-bottom-left)`),
      (ub = /* @__PURE__ */ sv(
        sb,
        [
          G(`.${ab}`, {
            "-webkit-appearance": `none`,
            alignItems: `center`,
            appearance: `none`,
            backgroundColor: `#fff`,
            background: `--framer-input-background`,
            borderRadius: lb,
            cornerShape: G.variable(`--framer-input-corner-shape`),
            boxShadow: `--framer-input-box-shadow`,
            display: `flex`,
            justifyContent: `center`,
            margin: 0,
            overflow: `hidden`,
            position: `relative`,
            transition: `--framer-input-boolean-checked-transition`,
            transitionProperty: `box-shadow, background`,
          }),
          G(`.${ab}::after`, {
            background: `transparent`,
            borderColor: G.variable(`--framer-input-border-color`, `transparent`),
            borderRadius: lb,
            cornerShape: G.variable(`--framer-input-corner-shape`),
            borderStyle: `--framer-input-border-style`,
            borderWidth: Vt,
            boxSizing: `border-box`,
            content: ``,
            display: `block`,
            inset: 0,
            position: `absolute`,
            transition: `--framer-input-boolean-checked-transition`,
            transitionProperty: `border-color, border-width, border-style`,
          }),
          G(`.${ab}::before`, {
            ...qt,
            backgroundPosition: `center`,
            backgroundSize: `contain`,
            maskPosition: `center`,
            maskSize: `contain`,
            height: `100%`,
            opacity: 0,
            transition: `--framer-input-boolean-checked-transition`,
            transitionProperty: `opacity`,
            width: `100%`,
          }),
          G(`.${ab}[type="checkbox"]::before`, {
            backgroundImage: G.variable(`--framer-input-icon-image`),
            maskImage: G.variable(`--framer-input-icon-mask-image`, `url('${cb}')`),
          }),
          G(`.${ab}[type="radio"]::before`, {
            backgroundImage: G.variable(`--framer-input-icon-image`),
            maskImage: G.variable(`--framer-input-icon-mask-image`),
          }),
          G(`.${ab}:checked, .${ab}.${Rt}`, {
            backgroundColor: G.variable(
              `--framer-input-boolean-checked-background`,
              `--framer-input-background`
            ),
            boxShadow: G.variable(
              `--framer-input-boolean-checked-box-shadow`,
              `--framer-input-box-shadow`
            ),
          }),
          G(`.${ab}:checked::before, .${ab}.${Rt}::before`, { opacity: 1 }),
          G(`.${ab}:checked::after, .${ab}.${Rt}::after`, {
            borderColor: G.variable(
              `--framer-input-boolean-checked-border-color`,
              `--framer-input-border-color`,
              `transparent`
            ),
            borderStyle: G.variable(
              `--framer-input-boolean-checked-border-style`,
              `--framer-input-border-style`,
              `solid`
            ),
            borderWidth: G.variable(`--framer-input-boolean-checked-border-width`, Vt),
          }),
          G(`.${ab}:focus, .${ab}.${Lt}`, {
            backgroundColor: G.variable(
              `--framer-input-focused-background`,
              `--framer-input-background`
            ),
            boxShadow: G.variable(`--framer-input-focused-box-shadow`, `--framer-input-box-shadow`),
          }),
          G(`.${ab}:focus-visible`, { outline: `none` }),
          G(`.${ab}:focus::after, .${ab}.${Lt}::after`, {
            borderColor: G.variable(
              `--framer-input-focused-border-color`,
              `--framer-input-border-color`,
              `transparent`
            ),
            borderStyle: G.variable(
              `--framer-input-focused-border-style`,
              `--framer-input-border-style`,
              `solid`
            ),
            borderWidth: G.variable(`--framer-input-focused-border-width`, Vt),
          }),
          G(`.${ab}:focus:checked`, {
            backgroundColor: G.variable(
              `--framer-input-focused-background`,
              `--framer-input-boolean-checked-background`,
              `--framer-input-background`
            ),
            boxShadow: G.variable(
              `--framer-input-focused-box-shadow`,
              `--framer-input-boolean-checked-box-shadow`,
              `--framer-input-box-shadow`
            ),
          }),
          G(`.${ab}:focus:checked::after`, {
            borderStyle: G.variable(
              `--framer-input-focused-border-style`,
              `--framer-input-boolean-checked-border-style`,
              `--framer-input-border-style`,
              `solid`
            ),
            borderWidth: G.variable(
              `--framer-input-focused-border-width`,
              `--framer-input-boolean-checked-border-width`,
              Vt
            ),
          }),
        ],
        `framer-lib-form-boolean-input`
      )),
      (db = {
        x: void 0,
        y: void 0,
        z: 0,
        translateX: void 0,
        translateY: void 0,
        translateZ: 0,
        rotate: void 0,
        rotateX: 0,
        rotateY: 0,
        rotateZ: void 0,
        scale: 1,
        scaleX: 1,
        scaleY: 1,
        scaleZ: 1,
        skew: 0,
        skewX: 0,
        skewY: 0,
        originX: void 0,
        originY: void 0,
        originZ: void 0,
        perspective: 0,
        transformPerspective: 0,
      }),
      (fb = { opacity: 0 }),
      (pb = { opacity: 1 }),
      (mb = /* @__PURE__ */ tg(
        /* @__PURE__ */ f.forwardRef(function (e, t) {
          let {
              background: n,
              children: r,
              alt: i,
              draggable: a,
              fitImageDimension: o,
              style: c,
              ...l
            } = e,
            d = { ...c },
            p = s(() => us(n), [n]),
            [m, h] = k();
          f.useEffect(() => {
            if (!n?.src || !o || p) return;
            let e = document.createElement(`img`);
            ((e.onload = () => {
              e.naturalWidth &&
                e.naturalHeight &&
                u(() => h({ width: e.naturalWidth, height: e.naturalHeight }));
            }),
              (e.src = n.src));
          }, [n?.src, o, p]);
          let g = p ?? m;
          (o && g && ((d[o] = `auto`), (d.aspectRatio = g.width / g.height)),
            n && delete d.background);
          let _ = ds(e.as);
          return /* @__PURE__ */ ee(_, {
            ...l,
            style: d,
            ref: t,
            draggable: a,
            children: [n && /* @__PURE__ */ O(No, { image: n, alt: i, draggable: a }), r],
          });
        })
      )),
      (hb = /* @__PURE__ */ f.memo(function ({
        trackCount: e,
        rowGap: t,
        parentIsDataRepeater: n = !1,
        itemsOrder: r,
        children: i,
      }) {
        let a = ig(i, n);
        r?.length && (a = rg(a, r));
        let o = ag(e, a),
          s = og(t);
        return o.map((e, t) => /* @__PURE__ */ O(`div`, { style: s, children: e }, sg(t)));
      })),
      (gb = (e) =>
        T(function (
          {
            columnMasonryLayoutEnabled: t,
            trackCount: n = 1,
            rowGap: r,
            parentIsDataRepeater: i,
            itemsOrder: a,
            children: o,
            style: s,
            ...c
          },
          l
        ) {
          if (!t) return /* @__PURE__ */ O(e, { ref: l, style: s, ...c, children: o });
          let u = { ...s, gridTemplateColumns: `repeat(${n}, 1fr)` },
            d = { trackCount: n, rowGap: r, parentIsDataRepeater: i, itemsOrder: a },
            p =
              typeof o == `function`
                ? (...e) => {
                    let t = o(...e),
                      n = f.isValidElement(t) && t.type === f.Fragment ? t.props.children : t;
                    return /* @__PURE__ */ O(hb, { ...d, children: n });
                  }
                : /* @__PURE__ */ O(hb, { ...d, children: o });
          return /* @__PURE__ */ O(e, { ref: l, style: u, ...c, children: p });
        })),
      (vb = !ir() && typeof Document < `u` && typeof Document.parseHTMLUnsafe == `function`),
      (yb =
        /(<([a-z]+)(?:\s+(?!href[\s=])[^=\s]+=(?:'[^']*'|"[^"]*"))*)(?:(\s+href\s*=)(?:'([^']*)'|"([^"]*)"))?((?:\s+[^=\s]+=(?:'[^']*'|"[^"]*"))*>)/gi),
      (bb = `{{ text-placeholder }}`),
      (xb = `rich-text-wrapper`),
      (Sb = /* @__PURE__ */ gs(
        /* @__PURE__ */ T(function (e, t) {
          let {
              id: n,
              name: r,
              html: i,
              htmlFromDesign: a,
              text: o,
              textFromDesign: c,
              fonts: l = [],
              width: u,
              height: d,
              left: f,
              right: p,
              top: m,
              bottom: g,
              center: _,
              className: v,
              stylesPresetsClassName: y,
              visible: b = !0,
              opacity: x,
              rotation: C = 0,
              verticalAlignment: w = `top`,
              isEditable: T = !1,
              environment: E = U.current,
              withExternalLayout: D = !1,
              positionSticky: ee,
              positionStickyTop: k,
              positionStickyRight: te,
              positionStickyBottom: ne,
              positionStickyLeft: j,
              __htmlStructure: M,
              __fromCanvasComponent: re = !1,
              _forwardedOverrideId: N,
              _forwardedOverrides: ie,
              _usesDOMRect: ae,
              children: oe,
              ...se
            } = e,
            ce = rs(),
            le = Ss(e),
            ue = A(null),
            de = t ?? ue,
            { navigate: fe, getRoute: pe } = yn(),
            me = xn();
          (Or(e.preload ?? []), Os(e, de));
          let he = S(pv),
            ge = Hu(),
            F = o,
            _e = N ?? n;
          if (_e && ie) {
            let e = ie[_e];
            typeof e == `string` && (F = e);
          }
          let ve = ``;
          if (F) {
            let e = dg(F);
            ve = M ? M.replace(bb, e) : `<p>${e}</p>`;
          } else if (i) ve = i;
          else if (c) {
            let e = dg(c);
            ve = M ? M.replace(bb, e) : `<p>${e}</p>`;
          } else a && (ve = a);
          let ye = fd(),
            be = s(() => (ge || !pe || !me ? ve : fg(ve, pe, me, ye)), [ve, pe, me, ye]);
          if (
            (h(() => {
              let e = de.current;
              if (e === null) return;
              function t(e) {
                let t = od(e.target, de.current);
                !lr(e) &&
                  fe &&
                  t &&
                  t.getAttribute(`target`) !== `_blank` &&
                  Yu(fe, t, ye) &&
                  e.preventDefault();
              }
              return (
                e.addEventListener(`click`, t),
                () => {
                  e.removeEventListener(`click`, t);
                }
              );
            }, [fe, ye]),
            hg(l, re, de),
            !b)
          )
            return null;
          let xe = T && E() === U.canvas,
            I = {
              outline: `none`,
              display: `flex`,
              flexDirection: `column`,
              justifyContent: mg(w),
              opacity: xe ? 0 : x,
              flexShrink: 0,
            },
            Se = U.hasRestrictions(),
            L = es(e, ce || 0, !1),
            Ce = ae && (u === `auto` || d === `auto`),
            we = !!e.transformTemplate || !L || !Se || re || Ce,
            Te = we ? (e.transformTemplate ?? xs(_)) : void 0;
          if (!D) {
            if (L && Se && !Ce) {
              let e = i0.getNumber(C).toFixed(4);
              ((I.transform = `translate(${L.x}px, ${L.y}px) rotate(${e}deg)`),
                (I.width = L.width),
                (I.minWidth = L.width),
                (I.height = L.height));
            } else
              ((I.left = f),
                (I.right = p),
                (I.top = m),
                (I.bottom = g),
                (I.width = u),
                (I.height = d),
                (I.rotate = C));
            ee
              ? (!ge || he) &&
                ((I.position = `sticky`),
                (I.willChange = `transform`),
                (I.top = k),
                (I.right = te),
                (I.bottom = ne),
                (I.left = j))
              : ge && (e.positionFixed || e.positionAbsolute) && (I.position = `absolute`);
          }
          return (
            ml(e, I),
            dl(e, I),
            Object.assign(I, e.style),
            /* @__PURE__ */ O(P.div, {
              id: n,
              ref: de,
              ...lg(I0(se)),
              ...vs(we ? _ : void 0, e.style),
              style: I,
              layoutId: le,
              "data-framer-name": r,
              "data-framer-component-type": `DeprecatedRichText`,
              "data-center": _,
              className: gl(v, y, xb),
              transformTemplate: Te,
              dangerouslySetInnerHTML: { __html: be },
            })
          );
        })
      )),
      (Cb = {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        skewX: 0,
        skewY: 0,
        filter: `none`,
      }),
      (wb =
        /\p{Regional_Indicator}{2}|\p{Emoji}\p{Emoji_Modifier}?\p{Variation_Selector}?(?:\u{200d}\p{Emoji}\p{Emoji_Modifier}?\p{Variation_Selector}?)*|./gu),
      (Tb = { textDecoration: `inherit` }),
      (Eb = /* @__PURE__ */ T(function (e, t) {
        return /* @__PURE__ */ O(`svg`, { ...e, ref: t, children: e.children });
      })),
      (Db = /* @__PURE__ */ P.create(Eb)),
      (Ob = /* @__PURE__ */ T(function ({ viewBoxScale: e, viewBox: t, children: n, ...r }, i) {
        return /* @__PURE__ */ O(Db, {
          ...r,
          ref: i,
          viewBox: t,
          children: /* @__PURE__ */ O(P.foreignObject, {
            width: `100%`,
            height: `100%`,
            className: `framer-fit-text`,
            transform: `scale(${e})`,
            style: { overflow: `visible`, transformOrigin: `center center` },
            children: n,
          }),
        });
      })),
      (kb = []),
      (Ab = `RichTextContainer`),
      (jb = /* @__PURE__ */ T(function (e, t) {
        let {
            __fromCanvasComponent: n = !1,
            _forwardedOverrideId: r,
            _forwardedOverrides: i,
            _usesDOMRect: a,
            anchorLinkOffsetY: o,
            as: c,
            bottom: l,
            center: u,
            children: d,
            environment: f = U.current,
            fonts: p = kb,
            height: m,
            isEditable: h = !1,
            left: g,
            name: _,
            opacity: v,
            positionSticky: y,
            positionStickyBottom: b,
            positionStickyLeft: x,
            positionStickyRight: C,
            positionStickyTop: w,
            right: T,
            rotation: E = 0,
            style: D,
            _initialStyle: ee,
            stylesPresetsClassNames: k,
            text: te,
            top: ne,
            verticalAlignment: j = `top`,
            visible: M = !0,
            width: re,
            withExternalLayout: N = !1,
            viewBox: ie,
            viewBoxScale: ae = 1,
            effect: oe,
            ...se
          } = e,
          ce = rs(),
          le = f(),
          ue = le === U.canvas,
          de = ue || le === U.export,
          fe = S(pv),
          pe = Ss(e),
          me = A(null),
          P = t ?? me;
        (Os(e, P), hg(p, n, P));
        let he = wg(oe, P),
          ge = s(() => {
            if (d) return jg(d, k, te, o, void 0, he.getTokenizer());
          }, [d, k, te, o, he]);
        if (!M) return null;
        let F = { opacity: h && ue ? 0 : v },
          _e = mg(j);
        _e !== Jt.justifyContent && (F.justifyContent = _e);
        let ve = {},
          ye = U.hasRestrictions(),
          be = es(e, ce || 0, !1),
          xe = a && (re === `auto` || m === `auto`),
          I = !!e.transformTemplate || !be || !ye || n || xe,
          Se = I ? (e.transformTemplate ?? xs(u)) : void 0;
        (N ||
          (be && ye && !xe
            ? ((ve.x = be.x + (He(D?.x) ? D.x : 0)),
              (ve.y = be.y + (He(D?.y) ? D.y : 0)),
              (ve.left = 0),
              (ve.top = 0),
              (F.rotate = i0.getNumber(E)),
              (F.width = be.width),
              (F.minWidth = be.width),
              (F.height = be.height))
            : ((F.left = g),
              (F.right = T),
              (F.top = ne),
              (F.bottom = l),
              (F.width = re),
              (F.height = m),
              (F.rotate = E)),
          y
            ? (!de || fe) &&
              ((F.position = `sticky`),
              (F.willChange = `transform`),
              (F.top = w),
              (F.right = C),
              (F.bottom = b),
              (F.left = x))
            : ue && (e.positionFixed || e.positionAbsolute) && (F.position = `absolute`)),
          ml(e, F),
          dl(e, F),
          Object.assign(F, ee, D, ve),
          pe && (se.layout = `preserve-aspect`));
        let L = ds(e.as),
          Ce = se[`data-framer-name`] ?? _,
          we = lg(I0(se)),
          Te = vs(I ? u : void 0, D);
        return R(e.viewBox)
          ? e.as === void 0
            ? /* @__PURE__ */ O(Ob, {
                ...we,
                ...Te,
                ref: P,
                style: F,
                layoutId: pe,
                viewBox: ie,
                viewBoxScale: ae,
                transformTemplate: Se,
                "data-framer-name": Ce,
                "data-framer-component-type": Ab,
                children: ge,
              })
            : /* @__PURE__ */ O(L, {
                ...we,
                ...Te,
                ref: P,
                style: F,
                layoutId: pe,
                transformTemplate: Se,
                "data-framer-name": Ce,
                "data-framer-component-type": Ab,
                children: /* @__PURE__ */ O(Ob, {
                  viewBox: ie,
                  viewBoxScale: ae,
                  style: { width: `100%`, height: `100%` },
                  children: ge,
                }),
              })
          : /* @__PURE__ */ O(L, {
              ...we,
              ...Te,
              ref: P,
              style: F,
              layoutId: pe,
              transformTemplate: Se,
              "data-framer-name": Ce,
              "data-framer-component-type": Ab,
              children: ge,
            });
      })),
      (Mb = /* @__PURE__ */ gs(
        /* @__PURE__ */ T(function ({ children: e, html: t, htmlFromDesign: n, ...r }, i) {
          let a = t || e || n;
          if (R(a)) {
            !r.stylesPresetsClassName &&
              z(r.stylesPresetsClassNames) &&
              (r.stylesPresetsClassName = Object.values(r.stylesPresetsClassNames).join(` `));
            let e = { [R(t) ? `html` : `htmlFromDesign`]: a };
            return /* @__PURE__ */ O(Sb, { ...r, ...e, ref: i });
          }
          if (!r.stylesPresetsClassNames && R(r.stylesPresetsClassName)) {
            let [e, t, n, i, a] = r.stylesPresetsClassName.split(` `);
            e === void 0 || t === void 0 || n === void 0 || i === void 0 || a === void 0
              ? console.warn(
                  `Encountered invalid stylesPresetsClassNames: ${r.stylesPresetsClassNames}`
                )
              : (r.stylesPresetsClassNames = { h1: e, h2: t, h3: n, p: i, a });
          }
          return /* @__PURE__ */ O(jb, { ...r, ref: i, children: b(a) ? a : void 0 });
        })
      )),
      (Nb = /* @__PURE__ */ ar()),
      (Pb = class {
        id;
        svg;
        innerHTML;
        viewBox;
        count;
        constructor(e, t, n, r, i = 0) {
          ((this.id = e),
            (this.svg = t),
            (this.innerHTML = n),
            (this.viewBox = r),
            (this.count = i));
        }
      }),
      (Fb = `position: absolute; overflow: hidden; bottom: 0; left: 0; width: 0; height: 0; z-index: 0; contain: strict`),
      (Ib = class {
        entries = /* @__PURE__ */ new Map();
        vectorSetItems = /* @__PURE__ */ new Map();
        debugGetEntries() {
          return this.entries;
        }
        subscribe(e, t, n, r) {
          if (!e || e === ``) return ``;
          let i = this.entries.get(e);
          if (!i) {
            n ||= `svg${String(bv(e))}_${String(e.length)}`;
            let a = e,
              o,
              s = Ig(e);
            (s &&
              (t && Lg(s, n),
              (s.id = n),
              (o = Hg(s)),
              s.removeAttribute(`xmlns`),
              s.removeAttribute(`xlink`),
              s.removeAttribute(`xmlns:xlink`),
              (a = s.outerHTML)),
              (i = this.createDOMElementFor(a, n, o, r)),
              this.entries.set(e, i));
          }
          return ((i.count += 1), i.innerHTML);
        }
        getViewBox(e) {
          if (e && e !== ``) return this.entries.get(e)?.viewBox;
        }
        unsubscribe(e) {
          if (!e || e === ``) return;
          let t = this.entries.get(e);
          t && (--t.count, t.count > 0 || setTimeout(() => this.maybeRemoveEntry(e), 5e3));
        }
        maybeRemoveEntry(e) {
          let t = this.entries.get(e);
          t && (t.count > 0 || (this.entries.delete(e), this.removeDOMElement(t)));
        }
        removeDOMElement(e) {
          Nb && document?.getElementById(e.id)?.remove();
        }
        getOrCreateTemplateContainer() {
          let e = document.getElementById(`svg-templates`);
          if (e) return e;
          let t = document.createElement(`div`);
          return (
            (t.id = `svg-templates`),
            (t.ariaHidden = `true`),
            (t.style.cssText = Fb),
            document.body.appendChild(t),
            t
          );
        }
        maybeAppendTemplate(e, t) {
          if (document.getElementById(e)) return;
          let n = document.createElement(`div`);
          n.innerHTML = t;
          let r = n.firstElementChild;
          r && ((r.id = e), this.getOrCreateTemplateContainer().appendChild(r));
        }
        createDOMElementFor(e, t, n, r) {
          Nb && this.maybeAppendTemplate(t, e);
          let i = n ? `0 0 ${n.width} ${n.height}` : void 0,
            a = i ? ` viewBox="${i}"` : ``;
          return new Pb(
            t,
            e,
            `<svg style="width:100%;height:100%;${r ? `overflow: visible;` : ``}"${a}><use href="#${t}"/></svg>`,
            i
          );
        }
        template(e, t) {
          return (
            this.vectorSetItems.get(e) ||
              (this.vectorSetItems.set(e, { svg: t, count: 0 }), !Nb) ||
              this.maybeAppendTemplate(e, t),
            `#${e}`
          );
        }
        subscribeToTemplate(e) {
          let t = this.vectorSetItems.get(e);
          if (t)
            return (
              t.count++,
              () => {
                let t = this.vectorSetItems.get(e);
                t &&
                  (t.count--,
                  t.count > 0 ||
                    setTimeout(() => {
                      this.vectorSetItems.get(e)?.count ||
                        (this.vectorSetItems.delete(e),
                        Nb && document?.getElementById(e)?.remove());
                    }, 5e3));
              }
            );
        }
        clear() {
          this.entries.clear();
        }
        generateTemplates() {
          let e = [];
          return (
            e.push(`<div id="svg-templates" style="${Fb}" aria-hidden="true">`),
            this.entries.forEach((t) => e.push(t.svg)),
            this.vectorSetItems.forEach((t, n) => {
              let r = t.svg;
              e.push(r.includes(`id="${n}"`) ? r : r.replace(/^<svg/u, `<svg id="${n}"`));
            }),
            e.push(`</div>`),
            e.join(`
`)
          );
        }
      }),
      (Lb = /* @__PURE__ */ new Ib()),
      (Rb = {
        cm: 96 / 2.54,
        mm: 96 / 2.54 / 10,
        Q: 96 / 2.54 / 40,
        in: 96,
        pc: 16,
        pt: 96 / 72,
        px: 1,
        em: 16,
        ex: 8,
        ch: 8,
        rem: 16,
      }),
      (zb = 1e3),
      (Bb = `Variable`),
      (Vb = `explicitInter`),
      (Ne.prototype.addChild = function ({ transformer: e = (e) => e }) {
        let t = N(e(this.get()));
        return (this.onChange((n) => t.set(e(n))), t);
      }));
  }))();
}
export {
  da as $,
  i_ as A,
  U as At,
  ih as B,
  Mb as C,
  Ih as Ct,
  lv as D,
  Ol as Dt,
  ol as E,
  Bh as Et,
  ov as F,
  Yt as Ft,
  rn as G,
  oa as H,
  th as I,
  Zi as J,
  l_ as K,
  Gg as L,
  Ny as M,
  Jt as Mt,
  Fy as N,
  Zt as Nt,
  gl as O,
  e_ as Ot,
  Py as P,
  nt as Pt,
  gh as Q,
  Kg as R,
  s3 as S,
  sv as St,
  Wg as T,
  s2 as Tt,
  en as U,
  M_ as V,
  Hb as W,
  Sa as X,
  B2 as Y,
  B6 as Z,
  Mr as _,
  bh as _t,
  T2 as a,
  qi as at,
  ky as b,
  Fg as bt,
  ub as c,
  xn as ct,
  wy as d,
  fc as dt,
  n_ as et,
  q2 as f,
  Hu as ft,
  Q1 as g,
  Ca as gt,
  d4 as h,
  Tr as ht,
  u2 as i,
  Lb as it,
  Iy as j,
  G as jt,
  W0 as k,
  r1 as kt,
  j4 as l,
  zu as lt,
  y_ as m,
  Er as mt,
  sd as n,
  id as nt,
  ly as o,
  ch as ot,
  mb as p,
  Co as pt,
  ms as q,
  nu as r,
  m2 as rt,
  bo as s,
  ru as st,
  rd as t,
  t_ as tt,
  ib as u,
  fh as ut,
  vp as v,
  rh as vt,
  E2 as w,
  gb as wt,
  z6 as x,
  Fh as xt,
  X2 as y,
  yn as yt,
  Ug as z,
};
//# sourceMappingURL=framer.qSYtVn4T.mjs.map
