import { t as e } from "./rolldown-runtime.CsN_8e7u.mjs";
import { applyWorkOverrides as __applyWorkOverrides } from "./cms-overrides.mjs";
import { hasActiveUpcomingEvents as __hasUpcomingEvents, hasLiveNowEvent as __hasLiveNowEvent } from "../events-data.mjs";
import {
  A as t,
  C as n,
  F as r,
  L as i,
  M as a,
  R as o,
  T as s,
  b as c,
  c as l,
  j as u,
  k as d,
  l as f,
  m as p,
  s as m,
  u as h,
  v as g,
  w as _,
  x as v,
} from "./react.CH8lQWY-.mjs";
import {
  A as y,
  At as b,
  C as x,
  Ct as S,
  Dt as C,
  E as w,
  Et as ee,
  L as T,
  O as E,
  R as D,
  S as O,
  St as k,
  T as A,
  Tt as te,
  W as j,
  Z as M,
  a as N,
  b as P,
  d as F,
  dt as ne,
  et as I,
  ft as re,
  gt as L,
  h as R,
  ht as ie,
  i as z,
  lt as B,
  n as V,
  o as H,
  ot as ae,
  st as U,
  ut as oe,
  vt as se,
  w as ce,
  xt as le,
  y as ue,
  yt as de,
} from "./framer.qSYtVn4T.mjs";
import { P as fe, S as W, a as pe, b as me, r as he, t as G } from "./motion.BX11JWkk.mjs";
import {
  _ as ge,
  b as _e,
  c as ve,
  l as ye,
  s as be,
  u as xe,
  v as Se,
  y as Ce,
} from "./toplevel-deps.mUirbRft.mjs";
import { n as we, r as Te, t as Ee } from "./ExdtsnyRn.CFQAhONZ.mjs";
import {
  c as De,
  d as Oe,
  f as ke,
  i as Ae,
  l as je,
  n as Me,
  o as Ne,
  p as Pe,
  r as Fe,
  s as Ie,
  t as Le,
  u as Re,
} from "./WalkTheHall.NVzvNtHh.mjs";
import { a as ze, n as Be, o as Ve } from "./XiNQ2iofv.B0GoI6gE.mjs";
import { n as He, r as Ue } from "./Nx03CcVnU.DYDZl4Zh.mjs";
var We, Ge;
function Ke() {
  return (Ke = e(() => {
    (j(),
      (We = {
        position: `relative`,
        width: `100%`,
        height: `100%`,
        display: `flex`,
        justifyContent: `center`,
        alignItems: `center`,
      }),
      { ...We },
      (Ge = {
        onClick: { type: H.EventHandler },
        onMouseEnter: { type: H.EventHandler },
        onMouseLeave: { type: H.EventHandler },
      }),
      H.Number,
      H.Boolean,
      H.String,
      H.Enum);
  }))();
}
function qe(e, t) {
  return Ye(!0, e, t);
}
function Je(e, t) {
  return Ye(!1, e, t);
}
function Ye(e, t, n = !0) {
  let r = ne();
  c(() => {
    n && r === e && t();
  }, [r]);
}
function Xe() {
  return (Xe = e(() => {
    (j(), s());
  }))();
}
function Ze() {
  return (Ze = e(() => {
    s();
  }))();
}
function Qe() {
  return (Qe = e(() => {
    j();
  }))();
}
function K() {
  return (K = e(() => {
    j();
  }))();
}
function $e() {
  return ($e = e(() => {
    s();
  }))();
}
function et() {
  return (et = e(() => {
    j();
  }))();
}
var tt, nt;
function rt() {
  return (rt = e(() => {
    (i(),
      s(),
      (tt = () => {
        if (o !== void 0) {
          let e = o.userAgent.toLowerCase();
          return (
            (e.indexOf(`safari`) > -1 ||
              e.indexOf(`framermobile`) > -1 ||
              e.indexOf(`framerx`) > -1) &&
            e.indexOf(`chrome`) < 0
          );
        }
        return !1;
      }),
      (nt = () => a(() => tt(), [])));
  }))();
}
function it() {
  return (it = e(() => {
    (s(), K());
  }))();
}
function at() {
  return (at = e(() => {
    (s(), j(), K(), Ze());
  }))();
}
function ot() {
  return (ot = e(() => {
    (j(), s(), Ke());
  }))();
}
function st() {
  return a(() => b.current(), []);
}
function ct() {
  return a(() => b.current() === b.canvas, []);
}
function lt() {
  return (lt = e(() => {
    (s(), j());
  }))();
}
function ut() {
  return (ut = e(() => {
    s();
  }))();
}
function dt(e) {
  let {
    borderRadius: t,
    isMixedBorderRadius: n,
    topLeftRadius: r,
    topRightRadius: i,
    bottomRightRadius: o,
    bottomLeftRadius: s,
  } = e;
  return a(() => (n ? `${r}px ${i}px ${o}px ${s}px` : `${t}px`), [t, n, r, i, o, s]);
}
var ft;
function pt() {
  return (pt = e(() => {
    (s(),
      j(),
      (ft = {
        borderRadius: {
          title: `Radius`,
          type: H.FusedNumber,
          toggleKey: `isMixedBorderRadius`,
          toggleTitles: [`Radius`, `Radius per corner`],
          valueKeys: [`topLeftRadius`, `topRightRadius`, `bottomRightRadius`, `bottomLeftRadius`],
          valueLabels: [`TL`, `TR`, `BR`, `BL`],
          min: 0,
        },
      }),
      H.FusedNumber);
  }))();
}
function mt() {
  return (mt = e(() => {
    (Ke(), Xe(), Ze(), Qe(), K(), $e(), et(), rt(), it(), at(), ot(), lt(), ut(), pt());
  }))();
}
function ht(e) {
  let {
    width: t,
    height: n,
    topLeft: r,
    topRight: i,
    bottomRight: a,
    bottomLeft: o,
    id: s,
    children: c,
    ...l
  } = e;
  return l;
}
function q(e) {
  let t = ht(e);
  return /*#__PURE__*/ m(Ct, { ...t });
}
function gt(e) {
  let t = ne(),
    n = v(!1),
    r = v(!1),
    i = d((t) => {
      if (!e.current) return;
      let n = (t === 1 ? 0.999 : t) * e.current.duration,
        r = Math.abs(e.current.currentTime - n) < 0.1;
      e.current.duration > 0 && !r && (e.current.currentTime = n);
    }, []);
  return {
    play: d(() => {
      let i = e.current;
      i &&
        ((i.preload = `auto`),
        !(
          i.currentTime > 0 &&
          i.onplaying &&
          !i.paused &&
          !i.ended &&
          i.readyState >= i.HAVE_CURRENT_DATA
        ) &&
          i &&
          !n.current &&
          t &&
          ((n.current = !0),
          (r.current = !0),
          i
            .play()
            .catch((e) => {})
            .finally(() => (n.current = !1))));
    }, []),
    pause: d(() => {
      e.current && !n.current && (e.current.pause(), (r.current = !1));
    }, []),
    setProgress: i,
    isPlaying: r,
  };
}
function _t({ playingProp: e, muted: t, loop: n, playsinline: r, controls: i }) {
  let [a] = g(e),
    [o, s] = g(!1);
  return (
    e !== a && !o && s(!0),
    a && t && n && r && !i && !o ? `on-viewport` : a ? `on-mount` : `no-autoplay`
  );
}
function vt(e) {
  return e.charAt(0).toUpperCase() + e.slice(1);
}
function yt(e) {
  return (e.match(/[A-Z]{2,}|[A-Z][a-z]+|[a-z]+|[A-Z]|\d+/gu) || []).map(vt).join(` `);
}
var bt, xt, St, Ct, wt;
function Tt() {
  return (Tt = e(() => {
    (l(),
      j(),
      G(),
      mt(),
      s(),
      (function (e) {
        ((e.Fill = `fill`),
          (e.Contain = `contain`),
          (e.Cover = `cover`),
          (e.None = `none`),
          (e.ScaleDown = `scale-down`));
      })((bt ||= {})),
      (function (e) {
        ((e.Video = `Upload`), (e.Url = `URL`));
      })((xt ||= {})),
      (St = `https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4`),
      (Ct = /*#__PURE__*/ n(function (e) {
        let {
            srcType: t = `URL`,
            srcUrl: n,
            srcFile: r = ``,
            posterEnabled: i = !1,
            controls: o = !1,
            playing: s = !0,
            loop: l = !0,
            muted: u = !0,
            playsinline: d = !0,
            restartOnEnter: f = !1,
            objectFit: p = `cover`,
            backgroundColor: h = `rgba(0,0,0,0)`,
            radius: g = 0,
            volume: _ = 25,
            startTime: y = 0,
            poster: x,
            playing: S,
            progress: C,
            onSeeked: w,
            onPause: ee,
            onPlay: T,
            onEnd: E,
            onClick: D,
            onMouseEnter: O,
            onMouseLeave: k,
            onMouseDown: A,
            onMouseUp: te,
          } = e,
          j = v(),
          M = nt(),
          N = v(null),
          P = v(null),
          F = ct(),
          ne = st(),
          I = F || ne === b.export,
          re = dt(e),
          L = I
            ? `no-autoplay`
            : _t({ playingProp: S, muted: u, loop: l, playsinline: d, controls: o }),
          R = I ? !0 : fe(j),
          ie = !I && fe(j, { margin: `10%`, once: !0 }),
          z = y === 100 ? 99.9 : y,
          { play: B, pause: V, setProgress: H, isPlaying: ae } = gt(j);
        (c(() => {
          I || (L !== `on-viewport` && (S ? B() : V()));
        }, [L, S]),
          c(() => {
            I || (R && S && L !== `no-autoplay` && B(), L === `on-viewport` && V());
          }, [L, R, S]),
          c(() => {
            !F || x || i || z || !j.current || (j.current.currentTime = 0.01);
          }, [i, x, z]));
        let U = v(!1);
        (c(() => {
          if (!U.current) {
            U.current = !0;
            return;
          }
          let e = me(C) ? C.get() : (C ?? 0) * 0.01;
          H((e ?? 0) || (z ?? 0) / 100);
        }, [z, r, n, C]),
          c(() => {
            if (me(C)) return C.on(`change`, (e) => H(e));
          }, [C]),
          qe(() => {
            N.current !== null && j.current && ((!P && l) || !N.current) && B();
          }),
          Je(() => {
            j.current && ((P.current = j.current.ended), (N.current = j.current.paused), V());
          }));
        let oe = a(() => {
          if (t === `URL`) return n + ``;
          if (t === `Upload`) return r + ``;
        }, [t, r, n, z]);
        return (
          c(() => {
            M && j.current && L === `on-mount` && setTimeout(() => B(), 50);
          }, []),
          c(() => {
            j.current && !u && (j.current.volume = (_ ?? 0) / 100);
          }, [_]),
          /*#__PURE__*/ m(`video`, {
            onClick: D,
            onMouseEnter: O,
            onMouseLeave: k,
            onMouseDown: A,
            onMouseUp: te,
            src: oe,
            loop: l,
            ref: j,
            onSeeked: (e) => w?.(e),
            onPause: (e) => ee?.(e),
            onPlay: (e) => T?.(e),
            onEnded: (e) => E?.(e),
            autoPlay: ae.current || L === `on-mount` || (S && L === `on-viewport` && R),
            preload: ae.current
              ? `auto`
              : I && !x
                ? `metadata`
                : L !== `on-mount` && !ie
                  ? `none`
                  : `metadata`,
            poster:
              i && !r && n === St
                ? `https://framerusercontent.com/images/5ILRvlYXf72kHSVHqpa3snGzjU.jpg`
                : i && x
                  ? x
                  : void 0,
            onLoadedData: () => {
              let e = j.current;
              e &&
                (e.currentTime < 0.3 && z > 0 && H((z ?? 0) * 0.01),
                (ae.current || L === `on-mount` || (S && L === `on-viewport` && R)) && B());
            },
            controls: o,
            muted: I ? !0 : u,
            playsInline: d,
            style: {
              cursor: D ? `pointer` : `auto`,
              width: `100%`,
              height: `100%`,
              borderRadius: re,
              display: `block`,
              objectFit: p,
              backgroundColor: h,
              objectPosition: `50% 50%`,
            },
          })
        );
      })),
      (q.displayName = `Video`),
      (wt = [`cover`, `fill`, `contain`, `scale-down`, `none`]),
      w(q, {
        srcType: {
          type: H.Enum,
          displaySegmentedControl: !0,
          title: `Source`,
          options: [`URL`, `Upload`],
        },
        srcUrl: {
          type: H.String,
          title: `URL`,
          defaultValue: `https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4`,
          hidden(e) {
            return e.srcType === `Upload`;
          },
        },
        srcFile: {
          type: H.File,
          title: `File`,
          allowedFileTypes: [`mp4`, `webm`],
          hidden(e) {
            return e.srcType === `URL`;
          },
        },
        ...ft,
        loop: { type: H.Boolean, title: `Loop`, enabledTitle: `Yes`, disabledTitle: `No` },
        posterEnabled: {
          type: H.Boolean,
          title: `Poster`,
          enabledTitle: `Yes`,
          disabledTitle: `No`,
          hiddenWhenUnset: !0,
          defaultValue: !0,
        },
        poster: {
          type: H.Image,
          title: `Image`,
          hidden: ({ posterEnabled: e }) => !e,
          description: `We recommend adding a poster. [Learn more](https://www.framer.com/help/articles/how-are-videos-optimized-in-framer/).`,
        },
        controls: {
          type: H.Boolean,
          title: `Controls`,
          enabledTitle: `Show`,
          disabledTitle: `Hide`,
          defaultValue: !1,
          hiddenWhenUnset: !0,
        },
        muted: {
          type: H.Boolean,
          title: `Muted`,
          enabledTitle: `Yes`,
          disabledTitle: `No`,
          hiddenWhenUnset: !0,
        },
        objectFit: {
          type: H.Enum,
          title: `Fit`,
          options: wt,
          optionTitles: wt.map(yt),
          hiddenWhenUnset: !0,
        },
        playing: {
          type: H.Boolean,
          title: `Playing`,
          enabledTitle: `Yes`,
          disabledTitle: `No`,
          hiddenWhenUnset: !0,
        },
        backgroundColor: { type: H.Color, title: `Background`, defaultValue: `rgba(0,0,0,0)` },
        startTime: {
          title: `Start Time`,
          type: H.Number,
          min: 0,
          max: 100,
          step: 0.1,
          unit: `%`,
          hiddenWhenUnset: !0,
        },
        volume: {
          type: H.Number,
          max: 100,
          min: 0,
          unit: `%`,
          hidden: ({ muted: e }) => e,
          defaultValue: 25,
          hiddenWhenUnset: !0,
        },
        onEnd: { type: H.EventHandler },
        onSeeked: { type: H.EventHandler },
        onPause: { type: H.EventHandler },
        onPlay: { type: H.EventHandler },
        ...Ge,
      }));
  }))();
}
var Et, Dt, Ot;
function kt() {
  return (kt = e(() => {
    (l(),
      s(),
      (Et = {
        width: `100%`,
        height: `100%`,
        display: `flex`,
        justifyContent: `center`,
        alignItems: `center`,
      }),
      (Dt = {
        ...Et,
        borderRadius: 6,
        background: `rgba(149, 149, 149, 0.1)`,
        border: `1px dashed rgba(149, 149, 149, 0.15)`,
        color: `#a5a5a5`,
        flexDirection: `column`,
      }),
      (Ot = /*#__PURE__*/ p((e, t) => /*#__PURE__*/ m(`div`, { style: Dt, ref: t }))));
  }))();
}
function At() {
  return (At = e(() => {
    kt();
  }))();
}
var jt, Mt;
function Nt() {
  return (Nt = e(() => {
    Mt = (e) => {
      if (!jt) {
        let t = /* @__PURE__ */ new Map([
            [
              `bold`,
              /* @__PURE__ */ e.createElement(
                e.Fragment,
                null,
                /* @__PURE__ */ e.createElement(`path`, {
                  d: `M221.56,100.85,141.61,25.38l-.16-.15a19.93,19.93,0,0,0-26.91,0l-.17.15L34.44,100.85A20.07,20.07,0,0,0,28,115.55V208a20,20,0,0,0,20,20H96a20,20,0,0,0,20-20V164h24v44a20,20,0,0,0,20,20h48a20,20,0,0,0,20-20V115.55A20.07,20.07,0,0,0,221.56,100.85ZM204,204H164V160a20,20,0,0,0-20-20H112a20,20,0,0,0-20,20v44H52V117.28l76-71.75,76,71.75Z`,
                })
              ),
            ],
            [
              `duotone`,
              /* @__PURE__ */ e.createElement(
                e.Fragment,
                null,
                /* @__PURE__ */ e.createElement(`path`, {
                  d: `M216,115.54V208a8,8,0,0,1-8,8H160a8,8,0,0,1-8-8V160a8,8,0,0,0-8-8H112a8,8,0,0,0-8,8v48a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V115.54a8,8,0,0,1,2.62-5.92l80-75.54a8,8,0,0,1,10.77,0l80,75.54A8,8,0,0,1,216,115.54Z`,
                  opacity: `0.2`,
                }),
                /* @__PURE__ */ e.createElement(`path`, {
                  d: `M218.83,103.77l-80-75.48a1.14,1.14,0,0,1-.11-.11,16,16,0,0,0-21.53,0l-.11.11L37.17,103.77A16,16,0,0,0,32,115.55V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V160h32v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V115.55A16,16,0,0,0,218.83,103.77ZM208,208H160V160a16,16,0,0,0-16-16H112a16,16,0,0,0-16,16v48H48V115.55l.11-.1L128,40l79.9,75.43.11.1Z`,
                })
              ),
            ],
            [
              `fill`,
              /* @__PURE__ */ e.createElement(
                e.Fragment,
                null,
                /* @__PURE__ */ e.createElement(`path`, {
                  d: `M224,115.55V208a16,16,0,0,1-16,16H168a16,16,0,0,1-16-16V168a8,8,0,0,0-8-8H112a8,8,0,0,0-8,8v40a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V115.55a16,16,0,0,1,5.17-11.78l80-75.48.11-.11a16,16,0,0,1,21.53,0,1.14,1.14,0,0,0,.11.11l80,75.48A16,16,0,0,1,224,115.55Z`,
                })
              ),
            ],
            [
              `light`,
              /* @__PURE__ */ e.createElement(
                e.Fragment,
                null,
                /* @__PURE__ */ e.createElement(`path`, {
                  d: `M217.47,105.24l-80-75.5-.09-.08a13.94,13.94,0,0,0-18.83,0l-.09.08-80,75.5A14,14,0,0,0,34,115.55V208a14,14,0,0,0,14,14H96a14,14,0,0,0,14-14V160a2,2,0,0,1,2-2h32a2,2,0,0,1,2,2v48a14,14,0,0,0,14,14h48a14,14,0,0,0,14-14V115.55A14,14,0,0,0,217.47,105.24ZM210,208a2,2,0,0,1-2,2H160a2,2,0,0,1-2-2V160a14,14,0,0,0-14-14H112a14,14,0,0,0-14,14v48a2,2,0,0,1-2,2H48a2,2,0,0,1-2-2V115.55a2,2,0,0,1,.65-1.48l.09-.08,79.94-75.48a2,2,0,0,1,2.63,0L209.26,114l.08.08a2,2,0,0,1,.66,1.48Z`,
                })
              ),
            ],
            [
              `regular`,
              /* @__PURE__ */ e.createElement(
                e.Fragment,
                null,
                /* @__PURE__ */ e.createElement(`path`, {
                  d: `M218.83,103.77l-80-75.48a1.14,1.14,0,0,1-.11-.11,16,16,0,0,0-21.53,0l-.11.11L37.17,103.77A16,16,0,0,0,32,115.55V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V160h32v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V115.55A16,16,0,0,0,218.83,103.77ZM208,208H160V160a16,16,0,0,0-16-16H112a16,16,0,0,0-16,16v48H48V115.55l.11-.1L128,40l79.9,75.43.11.1Z`,
                })
              ),
            ],
            [
              `thin`,
              /* @__PURE__ */ e.createElement(
                e.Fragment,
                null,
                /* @__PURE__ */ e.createElement(`path`, {
                  d: `M216.13,106.72,136.07,31.13a12,12,0,0,0-16.2.05L39.93,106.67A12,12,0,0,0,36,115.54V208a12,12,0,0,0,12,12H96a12,12,0,0,0,12-12V160a4,4,0,0,1,4-4h32a4,4,0,0,1,4,4v48a12,12,0,0,0,12,12h48a12,12,0,0,0,12-12V115.54A12,12,0,0,0,216.13,106.72ZM212,208a4,4,0,0,1-4,4H160a4,4,0,0,1-4-4V160a12,12,0,0,0-12-12H112a12,12,0,0,0-12,12v48a4,4,0,0,1-4,4H48a4,4,0,0,1-4-4V115.54a4.09,4.09,0,0,1,1.36-3L125.3,37.05a4,4,0,0,1,5.33,0l80.06,75.58a4,4,0,0,1,1.31,3Z`,
                })
              ),
            ],
          ]),
          n = e.forwardRef((n, r) =>
            /* @__PURE__ */ e.createElement(`g`, { ref: r, ...n }, t.get(n.weight))
          );
        ((n.displayName = `House`), (jt = n));
      }
      return jt;
    };
  }))();
}
function Pt(e, t, n = ``, r, i) {
  let o = a(() => {
    if (n == null || n?.length === 0) return null;
    let t = n.toLowerCase().replace(/-|\s/g, ``);
    return i[t] ?? It(e, t);
  }, [r, n]);
  return t ? r : o;
}
var Ft, It;
function Lt() {
  return (Lt = e(() => {
    (s(),
      j(),
      (Ft = {
        onClick: { type: H.EventHandler },
        onMouseDown: { type: H.EventHandler },
        onMouseUp: { type: H.EventHandler },
        onMouseEnter: { type: H.EventHandler },
        onMouseLeave: { type: H.EventHandler },
      }),
      (It = (e, t) => e.find((e) => e.toLowerCase().includes(t))));
  }))();
}
function J(e) {
  let {
      color: n,
      selectByList: r,
      iconSearch: i,
      iconSelection: a,
      onClick: o,
      onMouseDown: s,
      onMouseUp: l,
      onMouseEnter: u,
      onMouseLeave: d,
      weight: f,
      mirrored: p,
    } = e,
    h = v(!1),
    _ = Pt(Y, r, i, a, Bt),
    [y, x] = g(_ === `Home` ? Mt(t) : null);
  async function S() {
    try {
      let e = await import(
        /* webpackIgnore: true */
        `${Rt}${_}.js@0.0.53`
      );
      h.current && x(e.default(t));
    } catch {
      h.current && x(null);
    }
  }
  c(
    () => (
      (h.current = !0),
      S(),
      () => {
        h.current = !1;
      }
    ),
    [_]
  );
  let C = b.current() === b.canvas ? /*#__PURE__*/ m(Ot, {}) : null;
  return /*#__PURE__*/ m(W.div, {
    style: { display: `contents` },
    onClick: o,
    onMouseEnter: u,
    onMouseLeave: d,
    onMouseDown: s,
    onMouseUp: l,
    children: y
      ? /*#__PURE__*/ m(`svg`, {
          xmlns: `http://www.w3.org/2000/svg`,
          viewBox: `0 0 256 256`,
          style: {
            userSelect: `none`,
            width: `100%`,
            height: `100%`,
            display: `inline-block`,
            fill: n,
            color: n,
            flexShrink: 0,
            transform: p ? `scale(-1, 1)` : void 0,
          },
          focusable: `false`,
          color: n,
          children: /*#__PURE__*/ m(y, { color: n, weight: f }),
        })
      : C,
  });
}
var Y, Rt, zt, Bt;
function Vt() {
  return (Vt = e(() => {
    (l(),
      s(),
      j(),
      G(),
      At(),
      Nt(),
      Lt(),
      (Y =
        /* @__PURE__ */ `AddressBook.AirTrafficControl.Airplane.AirplaneInFlight.AirplaneLanding.AirplaneTakeoff.AirplaneTilt.Airplay.Alarm.Alien.AlignBottom.AlignBottomSimple.AlignCenterVertical.AlignLeft.AlignLeftSimple.AlignRight.AlignRightSimple.AlignTop.AlignTopSimple.AmazonLogo.Anchor.AnchorSimple.AndroidLogo.AngularLogo.Aperture.AppStoreLogo.AppWindow.AppleLogo.ApplePodcastsLogo.Archive.ArchiveBox.ArchiveTray.Armchair.ArrowArcLeft.ArrowArcRight.ArrowBendDownLeft.ArrowBendDownRight.ArrowBendLeftDown.ArrowBendLeftUp.ArrowBendRightDown.ArrowBendRightUp.ArrowBendUpLeft.ArrowBendUpRight.ArrowCircleDown.ArrowCircleDownLeft.ArrowCircleDownRight.ArrowCircleLeft.ArrowCircleRight.ArrowCircleUp.ArrowCircleUpLeft.ArrowCircleUpRight.ArrowClockwise.ArrowDown.ArrowDownLeft.ArrowDownRight.ArrowElbowDownLeft.ArrowElbowDownRight.ArrowElbowLeft.ArrowElbowLeftDown.ArrowElbowLeftUp.ArrowElbowRight.ArrowElbowRightDown.ArrowElbowRightUp.ArrowElbowUpLeft.ArrowElbowUpRight.ArrowFatDown.ArrowFatLeft.ArrowFatLineDown.ArrowFatLineLeft.ArrowFatLineRight.ArrowFatLineUp.ArrowFatLinesDown.ArrowFatLinesLeft.ArrowFatLinesRight.ArrowFatLinesUp.ArrowFatRight.ArrowFatUp.ArrowLeft.ArrowLineDown.ArrowLineDownLeft.ArrowLineDownRight.ArrowLineLeft.ArrowLineRight.ArrowLineUp.ArrowLineUpLeft.ArrowLineUpRight.ArrowRight.ArrowSquareDown.ArrowSquareDownLeft.ArrowSquareDownRight.ArrowSquareIn.ArrowSquareLeft.ArrowSquareOut.ArrowSquareRight.ArrowSquareUp.ArrowSquareUpLeft.ArrowSquareUpRight.ArrowUDownLeft.ArrowUDownRight.ArrowULeftDown.ArrowULeftUp.ArrowURightDown.ArrowURightUp.ArrowUUpLeft.ArrowUUpRight.ArrowUp.ArrowUpLeft.ArrowUpRight.ArrowsClockwise.ArrowsDownUp.ArrowsHorizontal.ArrowsIn.ArrowsInCardinal.ArrowsInLineVertical.ArrowsInSimple.ArrowsLeftRight.ArrowsMerge.ArrowsOut.ArrowsOutCardinal.ArrowsOutSimple.ArrowsSplit.ArrowsVertical.Article.ArticleMedium.ArticleNyTimes.Asterisk.AsteriskSimple.At.Atom.Baby.Backpack.Backspace.Bag.BagSimple.Balloon.Bandaids.Bank.Barbell.Barcode.Barricade.Baseball.BaseballCap.Basket.Basketball.Bathtub.BatteryCharging.BatteryEmpty.BatteryFull.BatteryHigh.BatteryLow.BatteryMedium.BatteryPlus.BatteryPlusVertical.BatteryVerticalEmpty.BatteryVerticalFull.BatteryVerticalHigh.BatteryVerticalLow.BatteryWarning.Bed.BeerBottle.BeerStein.BehanceLogo.Bell.BellRinging.BellSimple.BellSimpleRinging.BellSimpleSlash.BellSimpleZ.BellSlash.BellZ.BezierCurve.Bicycle.Binoculars.Bird.Bluetooth.BluetoothConnected.BluetoothSlash.BluetoothX.Boat.Bone.Book.BookBookmark.BookOpen.BookOpenText.Bookmark.BookmarkSimple.Bookmarks.BookmarksSimple.Books.Boot.BoundingBox.BowlFood.BracketsAngle.BracketsCurly.BracketsRound.BracketsSquare.Brain.Brandy.Bridge.Briefcase.BriefcaseMetal.Broadcast.Broom.Browser.Browsers.Bug.BugBeetle.BugDroid.Buildings.Bus.Butterfly.Cactus.Cake.Calculator.Calendar.CalendarBlank.CalendarCheck.CalendarPlus.CalendarX.CallBell.Camera.CameraPlus.CameraRotate.CameraSlash.Campfire.Car.CarProfile.CarSimple.Cardholder.Cards.CaretCircleDoubleUp.CaretCircleDown.CaretCircleLeft.CaretCircleRight.CaretCircleUp.CaretCircleUpDown.CaretDoubleDown.CaretDoubleLeft.CaretDoubleRight.CaretDoubleUp.CaretDown.CaretLeft.CaretRight.CaretUp.CaretUpDown.Carrot.CassetteTape.CastleTurret.Cat.CellSignalFull.CellSignalHigh.CellSignalLow.CellSignalMedium.CellSignalNone.CellSignalSlash.CellSignalX.Certificate.Chair.Chalkboard.ChalkboardSimple.ChalkboardTeacher.Champagne.ChargingStation.ChartBar.ChartBarHorizontal.ChartDonut.ChartLine.ChartLineDown.ChartLineUp.ChartPie.ChartPieSlice.ChartPolar.ChartScatter.Chat.ChatCentered.ChatCenteredDots.ChatCenteredText.ChatCircle.ChatCircleDots.ChatCircleText.ChatDots.ChatTeardrop.ChatTeardropDots.ChatTeardropText.ChatText.Chats.ChatsCircle.ChatsTeardrop.Check.CheckCircle.CheckFat.CheckSquare.CheckSquareOffset.Checks.Church.Circle.CircleDashed.CircleHalf.CircleHalfTilt.CircleNotch.CirclesFour.CirclesThree.CirclesThreePlus.Circuitry.Clipboard.ClipboardText.Clock.ClockAfternoon.ClockClockwise.ClockCounterClockwise.ClockCountdown.ClosedCaptioning.Cloud.CloudArrowDown.CloudArrowUp.CloudCheck.CloudFog.CloudLightning.CloudMoon.CloudRain.CloudSlash.CloudSnow.CloudSun.CloudWarning.CloudX.Club.CoatHanger.CodaLogo.Code.CodeBlock.CodeSimple.CodepenLogo.CodesandboxLogo.Coffee.Coin.CoinVertical.Coins.Columns.Command.Compass.CompassTool.ComputerTower.Confetti.ContactlessPayment.Control.Cookie.CookingPot.Copy.CopySimple.Copyleft.Copyright.CornersIn.CornersOut.Couch.Cpu.CreditCard.Crop.Cross.Crosshair.CrosshairSimple.Crown.CrownSimple.Cube.CubeFocus.CubeTransparent.CurrencyBtc.CurrencyCircleDollar.CurrencyCny.CurrencyDollar.CurrencyDollarSimple.CurrencyEth.CurrencyEur.CurrencyGbp.CurrencyInr.CurrencyJpy.CurrencyKrw.CurrencyKzt.CurrencyNgn.CurrencyRub.Cursor.CursorClick.CursorText.Cylinder.Database.Desktop.DesktopTower.Detective.DevToLogo.DeviceMobile.DeviceMobileCamera.DeviceMobileSpeaker.DeviceTablet.DeviceTabletCamera.DeviceTabletSpeaker.Devices.Diamond.DiamondsFour.DiceFive.DiceFour.DiceOne.DiceSix.DiceThree.DiceTwo.Disc.DiscordLogo.Divide.Dna.Dog.Door.DoorOpen.Dot.DotOutline.DotsNine.DotsSix.DotsSixVertical.DotsThree.DotsThreeCircle.DotsThreeOutline.DotsThreeVertical.Download.DownloadSimple.Dress.DribbbleLogo.Drop.DropHalf.DropHalfBottom.DropboxLogo.Ear.EarSlash.Egg.EggCrack.Eject.EjectSimple.Elevator.Engine.Envelope.EnvelopeOpen.EnvelopeSimple.EnvelopeSimpleOpen.Equalizer.Equals.Eraser.EscalatorDown.EscalatorUp.Exam.Exclude.ExcludeSquare.Export.Eye.EyeClosed.EyeSlash.Eyedropper.EyedropperSample.Eyeglasses.FaceMask.FacebookLogo.Factory.Faders.FadersHorizontal.Fan.FastForward.FastForwardCircle.Feather.FigmaLogo.File.FileArchive.FileArrowDown.FileArrowUp.FileAudio.FileCloud.FileCode.FileCss.FileCsv.FileDashed.FileDoc.FileHtml.FileImage.FileJpg.FileJs.FileJsx.FileLock.FileMagnifyingGlass.FileMinus.FilePdf.FilePlus.FilePng.FilePpt.FileRs.FileSql.FileSvg.FileText.FileTs.FileTsx.FileVideo.FileVue.FileX.FileXls.FileZip.Files.FilmReel.FilmScript.FilmSlate.FilmStrip.Fingerprint.FingerprintSimple.FinnTheHuman.Fire.FireExtinguisher.FireSimple.FirstAid.FirstAidKit.Fish.FishSimple.Flag.FlagBanner.FlagCheckered.FlagPennant.Flame.Flashlight.Flask.FloppyDisk.FloppyDiskBack.FlowArrow.Flower.FlowerLotus.FlowerTulip.FlyingSaucer.Folder.FolderDashed.FolderLock.FolderMinus.FolderNotch.FolderNotchMinus.FolderNotchOpen.FolderNotchPlus.FolderOpen.FolderPlus.FolderSimple.FolderSimpleDashed.FolderSimpleLock.FolderSimpleMinus.FolderSimplePlus.FolderSimpleStar.FolderSimpleUser.FolderStar.FolderUser.Folders.Football.Footprints.ForkKnife.FrameCorners.FramerLogo.Function.Funnel.FunnelSimple.GameController.Garage.GasCan.GasPump.Gauge.Gavel.Gear.GearFine.GearSix.GenderFemale.GenderIntersex.GenderMale.GenderNeuter.GenderNonbinary.GenderTransgender.Ghost.Gif.Gift.GitBranch.GitCommit.GitDiff.GitFork.GitMerge.GitPullRequest.GithubLogo.GitlabLogo.GitlabLogoSimple.Globe.GlobeHemisphereEast.GlobeHemisphereWest.GlobeSimple.GlobeStand.Goggles.GoodreadsLogo.GoogleCardboardLogo.GoogleChromeLogo.GoogleDriveLogo.GoogleLogo.GooglePhotosLogo.GooglePlayLogo.GooglePodcastsLogo.Gradient.GraduationCap.Grains.GrainsSlash.Graph.GridFour.GridNine.Guitar.Hamburger.Hammer.Hand.HandCoins.HandEye.HandFist.HandGrabbing.HandHeart.HandPalm.HandPointing.HandSoap.HandSwipeLeft.HandSwipeRight.HandTap.HandWaving.Handbag.HandbagSimple.HandsClapping.HandsPraying.Handshake.HardDrive.HardDrives.Hash.HashStraight.Headlights.Headphones.Headset.Heart.HeartBreak.HeartHalf.HeartStraight.HeartStraightBreak.Heartbeat.Hexagon.HighHeel.HighlighterCircle.Hoodie.Horse.Hourglass.HourglassHigh.HourglassLow.HourglassMedium.HourglassSimple.HourglassSimpleHigh.HourglassSimpleLow.House.HouseLine.HouseSimple.IceCream.IdentificationBadge.IdentificationCard.Image.ImageSquare.Images.ImagesSquare.Infinity.Info.InstagramLogo.Intersect.IntersectSquare.IntersectThree.Jeep.Kanban.Key.KeyReturn.Keyboard.Keyhole.Knife.Ladder.LadderSimple.Lamp.Laptop.Layout.Leaf.Lifebuoy.Lightbulb.LightbulbFilament.Lighthouse.Lightning.LightningA.LightningSlash.LineSegment.LineSegments.Link.LinkBreak.LinkSimple.LinkSimpleBreak.LinkSimpleHorizontal.LinkedinLogo.LinuxLogo.List.ListBullets.ListChecks.ListDashes.ListMagnifyingGlass.ListNumbers.ListPlus.Lock.LockKey.LockKeyOpen.LockLaminated.LockLaminatedOpen.LockOpen.LockSimple.LockSimpleOpen.Lockers.MagicWand.Magnet.MagnetStraight.MagnifyingGlass.MagnifyingGlassMinus.MagnifyingGlassPlus.MapPin.MapPinLine.MapTrifold.MarkerCircle.Martini.MaskHappy.MaskSad.MathOperations.Medal.MedalMilitary.MediumLogo.Megaphone.MegaphoneSimple.MessengerLogo.MetaLogo.Metronome.Microphone.MicrophoneSlash.MicrophoneStage.MicrosoftExcelLogo.MicrosoftOutlookLogo.MicrosoftTeamsLogo.MicrosoftWordLogo.Minus.MinusCircle.MinusSquare.Money.Monitor.MonitorPlay.Moon.MoonStars.Moped.MopedFront.Mosque.Motorcycle.Mountains.Mouse.MouseSimple.MusicNote.MusicNoteSimple.MusicNotes.MusicNotesPlus.MusicNotesSimple.NavigationArrow.Needle.Newspaper.NewspaperClipping.Notches.Note.NoteBlank.NotePencil.Notebook.Notepad.Notification.NotionLogo.NumberCircleEight.NumberCircleFive.NumberCircleFour.NumberCircleNine.NumberCircleOne.NumberCircleSeven.NumberCircleSix.NumberCircleThree.NumberCircleTwo.NumberCircleZero.NumberEight.NumberFive.NumberFour.NumberNine.NumberOne.NumberSeven.NumberSix.NumberSquareEight.NumberSquareFive.NumberSquareFour.NumberSquareNine.NumberSquareOne.NumberSquareSeven.NumberSquareSix.NumberSquareThree.NumberSquareTwo.NumberSquareZero.NumberThree.NumberTwo.NumberZero.Nut.NyTimesLogo.Octagon.OfficeChair.Option.OrangeSlice.Package.PaintBrush.PaintBrushBroad.PaintBrushHousehold.PaintBucket.PaintRoller.Palette.Pants.PaperPlane.PaperPlaneRight.PaperPlaneTilt.Paperclip.PaperclipHorizontal.Parachute.Paragraph.Parallelogram.Park.Password.Path.PatreonLogo.Pause.PauseCircle.PawPrint.PaypalLogo.Peace.Pen.PenNib.PenNibStraight.Pencil.PencilCircle.PencilLine.PencilSimple.PencilSimpleLine.PencilSimpleSlash.PencilSlash.Pentagram.Pepper.Percent.Person.PersonArmsSpread.PersonSimple.PersonSimpleBike.PersonSimpleRun.PersonSimpleThrow.PersonSimpleWalk.Perspective.Phone.PhoneCall.PhoneDisconnect.PhoneIncoming.PhoneOutgoing.PhonePlus.PhoneSlash.PhoneX.PhosphorLogo.Pi.PianoKeys.PictureInPicture.PiggyBank.Pill.PinterestLogo.Pinwheel.Pizza.Placeholder.Planet.Plant.Play.PlayCircle.PlayPause.Playlist.Plug.PlugCharging.Plugs.PlugsConnected.Plus.PlusCircle.PlusMinus.PlusSquare.PokerChip.PoliceCar.Polygon.Popcorn.PottedPlant.Power.Prescription.Presentation.PresentationChart.Printer.Prohibit.ProhibitInset.ProjectorScreen.ProjectorScreenChart.Pulse.PushPin.PushPinSimple.PushPinSimpleSlash.PushPinSlash.PuzzlePiece.QrCode.Question.Queue.Quotes.Radical.Radio.RadioButton.Radioactive.Rainbow.RainbowCloud.ReadCvLogo.Receipt.ReceiptX.Record.Rectangle.Recycle.RedditLogo.Repeat.RepeatOnce.Rewind.RewindCircle.RoadHorizon.Robot.Rocket.RocketLaunch.Rows.Rss.RssSimple.Rug.Ruler.Scales.Scan.Scissors.Scooter.Screencast.ScribbleLoop.Scroll.Seal.SealCheck.SealQuestion.SealWarning.Selection.SelectionAll.SelectionBackground.SelectionForeground.SelectionInverse.SelectionPlus.SelectionSlash.Shapes.Share.ShareFat.ShareNetwork.Shield.ShieldCheck.ShieldCheckered.ShieldChevron.ShieldPlus.ShieldSlash.ShieldStar.ShieldWarning.ShirtFolded.ShootingStar.ShoppingBag.ShoppingBagOpen.ShoppingCart.ShoppingCartSimple.Shower.Shrimp.Shuffle.ShuffleAngular.ShuffleSimple.Sidebar.SidebarSimple.Sigma.SignIn.SignOut.Signature.Signpost.SimCard.Siren.SketchLogo.SkipBack.SkipBackCircle.SkipForward.SkipForwardCircle.Skull.SlackLogo.Sliders.SlidersHorizontal.Slideshow.Smiley.SmileyAngry.SmileyBlank.SmileyMeh.SmileyNervous.SmileySad.SmileySticker.SmileyWink.SmileyXEyes.SnapchatLogo.Sneaker.SneakerMove.Snowflake.SoccerBall.SortAscending.SortDescending.SoundcloudLogo.Spade.Sparkle.SpeakerHifi.SpeakerHigh.SpeakerLow.SpeakerNone.SpeakerSimpleHigh.SpeakerSimpleLow.SpeakerSimpleNone.SpeakerSimpleSlash.SpeakerSimpleX.SpeakerSlash.SpeakerX.Spinner.SpinnerGap.Spiral.SplitHorizontal.SplitVertical.SpotifyLogo.Square.SquareHalf.SquareHalfBottom.SquareLogo.SquareSplitVertical.SquaresFour.Stack.StackOverflowLogo.StackSimple.Stairs.Stamp.Star.StarAndCrescent.StarFour.StarHalf.StarOfDavid.SteeringWheel.Steps.Stethoscope.Sticker.Stool.Stop.StopCircle.Storefront.Strategy.StripeLogo.Student.Subtitles.Subtract.SubtractSquare.Suitcase.SuitcaseRolling.SuitcaseSimple.Sun.SunDim.SunHorizon.Sunglasses.Swap.Swatches.SwimmingPool.Sword.Synagogue.Syringe.TShirt.Table.Tabs.Tag.TagChevron.TagSimple.Target.Taxi.TelegramLogo.Television.TelevisionSimple.TennisBall.Tent.Terminal.TerminalWindow.TestTube.TextAUnderline.TextAa.TextAlignCenter.TextAlignJustify.TextAlignLeft.TextAlignRight.TextB.TextColumns.TextH.TextHFive.TextHFour.TextHOne.TextHSix.TextHThree.TextHTwo.TextIndent.TextItalic.TextOutdent.TextStrikethrough.TextT.TextUnderline.Textbox.Thermometer.ThermometerCold.ThermometerHot.ThermometerSimple.ThumbsDown.ThumbsUp.Ticket.TidalLogo.TiktokLogo.Timer.Tipi.ToggleLeft.ToggleRight.Toilet.ToiletPaper.Toolbox.Tooth.Tote.ToteSimple.Trademark.TrademarkRegistered.TrafficCone.TrafficSign.TrafficSignal.Train.TrainRegional.TrainSimple.Tram.Translate.Trash.TrashSimple.Tray.Tree.TreeEvergreen.TreePalm.TreeStructure.TrendDown.TrendUp.Triangle.Trophy.Truck.TwitchLogo.TwitterLogo.Umbrella.UmbrellaSimple.Unite.UniteSquare.Upload.UploadSimple.Usb.User.UserCircle.UserCircleGear.UserCircleMinus.UserCirclePlus.UserFocus.UserGear.UserList.UserMinus.UserPlus.UserRectangle.UserSquare.UserSwitch.Users.UsersFour.UsersThree.Van.Vault.Vibrate.Video.VideoCamera.VideoCameraSlash.Vignette.VinylRecord.VirtualReality.Virus.Voicemail.Volleyball.Wall.Wallet.Warehouse.Warning.WarningCircle.WarningDiamond.WarningOctagon.Watch.WaveSawtooth.WaveSine.WaveSquare.WaveTriangle.Waveform.Waves.Webcam.WebcamSlash.WebhooksLogo.WechatLogo.WhatsappLogo.Wheelchair.WheelchairMotion.WifiHigh.WifiLow.WifiMedium.WifiNone.WifiSlash.WifiX.Wind.WindowsLogo.Wine.Wrench.X.XCircle.XSquare.YinYang.YoutubeLogo`.split(
          `.`
        )),
      (Rt = `https://framer.com/m/phosphor-icons/`),
      (zt = [`thin`, `light`, `regular`, `bold`, `fill`, `duotone`]),
      (Bt = Y.reduce((e, t) => ((e[t.toLowerCase()] = t), e), {})),
      (J.displayName = `Phosphor`),
      (J.defaultProps = {
        width: 24,
        height: 24,
        iconSelection: `House`,
        iconSearch: `House`,
        color: `#66F`,
        selectByList: !0,
        weight: `regular`,
        mirrored: !1,
      }),
      w(J, {
        selectByList: {
          type: H.Boolean,
          title: `Select`,
          enabledTitle: `List`,
          disabledTitle: `Search`,
          defaultValue: J.defaultProps.selectByList,
        },
        iconSelection: {
          type: H.Enum,
          options: Y,
          defaultValue: J.defaultProps.iconSelection,
          title: `Name`,
          hidden: ({ selectByList: e }) => !e,
          description: `Find every icon name on the [Phosphor site](https://phosphoricons.com/)`,
        },
        iconSearch: {
          type: H.String,
          title: `Name`,
          placeholder: `Menu, Wifi, Box…`,
          hidden: ({ selectByList: e }) => e,
        },
        color: { type: H.Color, title: `Color`, defaultValue: J.defaultProps.color },
        weight: {
          type: H.Enum,
          title: `Weight`,
          optionTitles: zt.map((e) => e.charAt(0).toUpperCase() + e.slice(1)),
          options: zt,
          defaultValue: J.defaultProps.weight,
        },
        mirrored: {
          type: H.Boolean,
          enabledTitle: `Yes`,
          disabledTitle: `No`,
          defaultValue: J.defaultProps.mirrored,
        },
        ...Ft,
      }));
  }))();
}
var Ht, Ut, Wt, Gt;
function Kt() {
  return (Kt = e(() => {
    ((Wt = (e) => (
      Ht ||
        ((Ht = /* @__PURE__ */ new Map([
          [
            `bold`,
            /* @__PURE__ */ e.createElement(
              e.Fragment,
              null,
              /* @__PURE__ */ e.createElement(`path`, {
                d: `M222.14,105.85l-80-80a20,20,0,0,0-28.28,0l-80,80A19.86,19.86,0,0,0,28,120v96a12,12,0,0,0,12,12h64a12,12,0,0,0,12-12V164h24v52a12,12,0,0,0,12,12h64a12,12,0,0,0,12-12V120A19.86,19.86,0,0,0,222.14,105.85ZM204,204H164V152a12,12,0,0,0-12-12H104a12,12,0,0,0-12,12v52H52V121.65l76-76,76,76Z`,
              })
            ),
          ],
          [
            `duotone`,
            /* @__PURE__ */ e.createElement(
              e.Fragment,
              null,
              /* @__PURE__ */ e.createElement(`path`, {
                d: `M216,120v96H152V152H104v64H40V120a8,8,0,0,1,2.34-5.66l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,216,120Z`,
                opacity: `0.2`,
              }),
              /* @__PURE__ */ e.createElement(`path`, {
                d: `M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z`,
              })
            ),
          ],
          [
            `fill`,
            /* @__PURE__ */ e.createElement(
              e.Fragment,
              null,
              /* @__PURE__ */ e.createElement(`path`, {
                d: `M224,120v96a8,8,0,0,1-8,8H160a8,8,0,0,1-8-8V164a4,4,0,0,0-4-4H108a4,4,0,0,0-4,4v52a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V120a16,16,0,0,1,4.69-11.31l80-80a16,16,0,0,1,22.62,0l80,80A16,16,0,0,1,224,120Z`,
              })
            ),
          ],
          [
            `light`,
            /* @__PURE__ */ e.createElement(
              e.Fragment,
              null,
              /* @__PURE__ */ e.createElement(`path`, {
                d: `M217.9,110.1l-80-80a14,14,0,0,0-19.8,0l-80,80A13.92,13.92,0,0,0,34,120v96a6,6,0,0,0,6,6h64a6,6,0,0,0,6-6V158h36v58a6,6,0,0,0,6,6h64a6,6,0,0,0,6-6V120A13.92,13.92,0,0,0,217.9,110.1ZM210,210H158V152a6,6,0,0,0-6-6H104a6,6,0,0,0-6,6v58H46V120a2,2,0,0,1,.58-1.42l80-80a2,2,0,0,1,2.84,0l80,80A2,2,0,0,1,210,120Z`,
              })
            ),
          ],
          [
            `regular`,
            /* @__PURE__ */ e.createElement(
              e.Fragment,
              null,
              /* @__PURE__ */ e.createElement(`path`, {
                d: `M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z`,
              })
            ),
          ],
          [
            `thin`,
            /* @__PURE__ */ e.createElement(
              e.Fragment,
              null,
              /* @__PURE__ */ e.createElement(`path`, {
                d: `M216.49,111.51l-80-80a12,12,0,0,0-17,0l-80,80A12,12,0,0,0,36,120v96a4,4,0,0,0,4,4h64a4,4,0,0,0,4-4V156h40v60a4,4,0,0,0,4,4h64a4,4,0,0,0,4-4V120A12,12,0,0,0,216.49,111.51ZM212,212H156V152a4,4,0,0,0-4-4H104a4,4,0,0,0-4,4v60H44V120a4,4,0,0,1,1.17-2.83l80-80a4,4,0,0,1,5.66,0l80,80A4,4,0,0,1,212,120Z`,
              })
            ),
          ],
        ])),
        (Ut = e.forwardRef((t, n) =>
          /* @__PURE__ */ e.createElement(`g`, { ref: n, ...t }, Ht.get(t.weight))
        ))),
      Ut
    )),
      (Gt = Wt));
  }))();
}
function X(e) {
  let {
      color: n,
      selectByList: r,
      iconSearch: i,
      iconSelection: a,
      onClick: o,
      onMouseDown: s,
      onMouseUp: l,
      onMouseEnter: u,
      onMouseLeave: d,
      weight: f,
      mirrored: p,
    } = e,
    h = v(!1),
    _ = Pt(Z, r, i, a, Yt),
    [y, x] = g(_ === `Home` ? Gt(t) : null);
  async function S() {
    try {
      let e = await import(
        /* webpackIgnore: true */
        `${qt}${_}.js@0.0.57`
      );
      h.current && x(e.default(t));
    } catch {
      h.current && x(null);
    }
  }
  c(
    () => (
      (h.current = !0),
      S(),
      () => {
        h.current = !1;
      }
    ),
    [_]
  );
  let C = b.current() === b.canvas ? /*#__PURE__*/ m(Ot, {}) : null;
  return /*#__PURE__*/ m(W.div, {
    style: { display: `contents` },
    onClick: o,
    onMouseEnter: u,
    onMouseLeave: d,
    onMouseDown: s,
    onMouseUp: l,
    children: y
      ? /*#__PURE__*/ m(`svg`, {
          xmlns: `http://www.w3.org/2000/svg`,
          viewBox: `0 0 256 256`,
          style: {
            userSelect: `none`,
            width: `100%`,
            height: `100%`,
            display: `inline-block`,
            fill: n,
            color: n,
            flexShrink: 0,
            transform: p ? `scale(-1, 1)` : void 0,
          },
          focusable: `false`,
          color: n,
          children: /*#__PURE__*/ m(y, { color: n, weight: f }),
        })
      : C,
  });
}
var Z, qt, Jt, Yt;
function Xt() {
  return (Xt = e(() => {
    (l(),
      s(),
      j(),
      G(),
      At(),
      Kt(),
      Lt(),
      (Z =
        /* @__PURE__ */ `Acorn.AddressBook.AddressBookTabs.AirTrafficControl.Airplane.AirplaneInFlight.AirplaneLanding.AirplaneTakeoff.AirplaneTaxiing.AirplaneTilt.Airplay.Alarm.Alien.AlignBottom.AlignBottomSimple.AlignCenterVertical.AlignLeft.AlignLeftSimple.AlignRight.AlignRightSimple.AlignTop.AlignTopSimple.AmazonLogo.Ambulance.Anchor.AnchorSimple.AndroidLogo.Angle.AngularLogo.Aperture.AppStoreLogo.AppWindow.AppleLogo.ApplePodcastsLogo.ApproximateEquals.Archive.ArchiveBox.ArchiveTray.Armchair.ArrowArcLeft.ArrowArcRight.ArrowBendDownLeft.ArrowBendDownRight.ArrowBendLeftDown.ArrowBendLeftUp.ArrowBendRightDown.ArrowBendRightUp.ArrowBendUpLeft.ArrowBendUpRight.ArrowCircleDown.ArrowCircleDownLeft.ArrowCircleDownRight.ArrowCircleLeft.ArrowCircleRight.ArrowCircleUp.ArrowCircleUpLeft.ArrowCircleUpRight.ArrowClockwise.ArrowDown.ArrowDownLeft.ArrowDownRight.ArrowElbowDownLeft.ArrowElbowDownRight.ArrowElbowLeft.ArrowElbowLeftDown.ArrowElbowLeftUp.ArrowElbowRight.ArrowElbowRightDown.ArrowElbowRightUp.ArrowElbowUpLeft.ArrowElbowUpRight.ArrowFatDown.ArrowFatLeft.ArrowFatLineDown.ArrowFatLineLeft.ArrowFatLineRight.ArrowFatLineUp.ArrowFatLinesDown.ArrowFatLinesLeft.ArrowFatLinesRight.ArrowFatLinesUp.ArrowFatRight.ArrowFatUp.ArrowLeft.ArrowLineDown.ArrowLineDownLeft.ArrowLineDownRight.ArrowLineLeft.ArrowLineRight.ArrowLineUp.ArrowLineUpLeft.ArrowLineUpRight.ArrowRight.ArrowSquareDown.ArrowSquareDownLeft.ArrowSquareDownRight.ArrowSquareIn.ArrowSquareLeft.ArrowSquareOut.ArrowSquareRight.ArrowSquareUp.ArrowSquareUpLeft.ArrowSquareUpRight.ArrowUDownLeft.ArrowUDownRight.ArrowULeftDown.ArrowULeftUp.ArrowURightDown.ArrowURightUp.ArrowUUpLeft.ArrowUUpRight.ArrowUp.ArrowUpLeft.ArrowUpRight.ArrowsClockwise.ArrowsDownUp.ArrowsHorizontal.ArrowsIn.ArrowsInCardinal.ArrowsInLineVertical.ArrowsInSimple.ArrowsLeftRight.ArrowsMerge.ArrowsOut.ArrowsOutCardinal.ArrowsOutSimple.ArrowsSplit.ArrowsVertical.Article.ArticleMedium.ArticleNyTimes.Asclepius.Asterisk.AsteriskSimple.At.Atom.Avocado.Axe.Baby.BabyCarriage.Backpack.Backspace.Bag.BagSimple.Balloon.Bandaids.Bank.Barbell.Barcode.Barn.Barricade.Baseball.BaseballCap.BaseballHelmet.Basket.Basketball.Bathtub.BatteryCharging.BatteryEmpty.BatteryFull.BatteryHigh.BatteryLow.BatteryMedium.BatteryPlus.BatteryPlusVertical.BatteryVerticalEmpty.BatteryVerticalFull.BatteryVerticalHigh.BatteryVerticalLow.BatteryWarning.BeachBall.Beanie.Bed.BeerBottle.BeerStein.BehanceLogo.Bell.BellRinging.BellSimple.BellSimpleRinging.BellSimpleSlash.BellSimpleZ.BellSlash.BellZ.Belt.BezierCurve.Bicycle.Binary.Binoculars.Biohazard.Bird.Blueprint.Bluetooth.BluetoothConnected.BluetoothSlash.BluetoothX.Boat.Bomb.Bone.Book.BookBookmark.BookOpen.BookOpenText.BookOpenUser.BookUser.Bookmark.BookmarkSimple.Bookmarks.BookmarksSimple.Books.Boot.Boules.BoundingBox.BowlFood.BowlSteam.BowlingBall.BoxArrowDown.BoxArrowUp.BoxingGlove.BracketsAngle.BracketsCurly.BracketsRound.BracketsSquare.Brain.Brandy.Bread.Bridge.Briefcase.BriefcaseMetal.Broadcast.Broom.Browser.Browsers.Bug.BugBeetle.BugDroid.Building.BuildingApartment.BuildingOffice.Buildings.Bulldozer.Bus.Butterfly.CableCar.Cactus.Cake.Calculator.Calendar.CalendarBlank.CalendarCheck.CalendarDot.CalendarDots.CalendarHeart.CalendarMinus.CalendarPlus.CalendarSlash.CalendarStar.CalendarX.CallBell.Camera.CameraPlus.CameraRotate.CameraSlash.Campfire.Car.CarBattery.CarProfile.CarSimple.Cardholder.Cards.CardsThree.CaretCircleDoubleUp.CaretCircleDown.CaretCircleLeft.CaretCircleRight.CaretCircleUp.CaretCircleUpDown.CaretDoubleDown.CaretDoubleLeft.CaretDoubleRight.CaretDoubleUp.CaretDown.CaretLeft.CaretLineDown.CaretLineLeft.CaretLineRight.CaretLineUp.CaretRight.CaretUp.CaretUpDown.Carrot.CashRegister.CassetteTape.CastleTurret.Cat.CellSignalFull.CellSignalHigh.CellSignalLow.CellSignalMedium.CellSignalNone.CellSignalSlash.CellSignalX.CellTower.Certificate.Chair.Chalkboard.ChalkboardSimple.ChalkboardTeacher.Champagne.ChargingStation.ChartBar.ChartBarHorizontal.ChartDonut.ChartLine.ChartLineDown.ChartLineUp.ChartPie.ChartPieSlice.ChartPolar.ChartScatter.Chat.ChatCentered.ChatCenteredDots.ChatCenteredSlash.ChatCenteredText.ChatCircle.ChatCircleDots.ChatCircleSlash.ChatCircleText.ChatDots.ChatSlash.ChatTeardrop.ChatTeardropDots.ChatTeardropSlash.ChatTeardropText.ChatText.Chats.ChatsCircle.ChatsTeardrop.Check.CheckCircle.CheckFat.CheckSquare.CheckSquareOffset.Checkerboard.Checks.Cheers.Cheese.ChefHat.Cherries.Church.Cigarette.CigaretteSlash.Circle.CircleDashed.CircleHalf.CircleHalfTilt.CircleNotch.CirclesFour.CirclesThree.CirclesThreePlus.Circuitry.City.Clipboard.ClipboardText.Clock.ClockAfternoon.ClockClockwise.ClockCountdown.ClockUser.ClosedCaptioning.Cloud.CloudArrowDown.CloudArrowUp.CloudCheck.CloudFog.CloudLightning.CloudMoon.CloudRain.CloudSlash.CloudSnow.CloudSun.CloudWarning.CloudX.Clover.Club.CoatHanger.CodaLogo.Code.CodeBlock.CodeSimple.CodepenLogo.CodesandboxLogo.Coffee.CoffeeBean.Coin.CoinVertical.Coins.Columns.ColumnsPlusLeft.ColumnsPlusRight.Command.Compass.CompassRose.CompassTool.ComputerTower.Confetti.ContactlessPayment.Control.Cookie.CookingPot.Copy.CopySimple.Copyleft.Copyright.CornersIn.CornersOut.Couch.CourtBasketball.Cow.CowboyHat.Cpu.Crane.CraneTower.CreditCard.Cricket.Crop.Cross.Crosshair.CrosshairSimple.Crown.CrownCross.CrownSimple.Cube.CubeFocus.CubeTransparent.CurrencyBtc.CurrencyCircleDollar.CurrencyCny.CurrencyDollar.CurrencyDollarSimple.CurrencyEth.CurrencyEur.CurrencyGbp.CurrencyInr.CurrencyJpy.CurrencyKrw.CurrencyKzt.CurrencyNgn.CurrencyRub.Cursor.CursorClick.CursorText.Cylinder.Database.Desk.Desktop.DesktopTower.Detective.DevToLogo.DeviceMobile.DeviceMobileCamera.DeviceMobileSlash.DeviceMobileSpeaker.DeviceRotate.DeviceTablet.DeviceTabletCamera.DeviceTabletSpeaker.Devices.Diamond.DiamondsFour.DiceFive.DiceFour.DiceOne.DiceSix.DiceThree.DiceTwo.Disc.DiscoBall.DiscordLogo.Divide.Dna.Dog.Door.DoorOpen.Dot.DotOutline.DotsNine.DotsSix.DotsSixVertical.DotsThree.DotsThreeCircle.DotsThreeOutline.DotsThreeVertical.Download.DownloadSimple.Dress.Dresser.DribbbleLogo.Drone.Drop.DropHalf.DropHalfBottom.DropSimple.DropSlash.DropboxLogo.Ear.EarSlash.Egg.EggCrack.Eject.EjectSimple.Elevator.Empty.Engine.Envelope.EnvelopeOpen.EnvelopeSimple.EnvelopeSimpleOpen.Equalizer.Equals.Eraser.EscalatorDown.EscalatorUp.Exam.ExclamationMark.Exclude.ExcludeSquare.Export.Eye.EyeClosed.EyeSlash.Eyedropper.EyedropperSample.Eyeglasses.Eyes.FaceMask.FacebookLogo.Factory.Faders.FadersHorizontal.FalloutShelter.Fan.Farm.FastForward.FastForwardCircle.Feather.FediverseLogo.FigmaLogo.File.FileArchive.FileArrowDown.FileArrowUp.FileAudio.FileC.FileCloud.FileCode.FileCpp.FileCss.FileCsv.FileDashed.FileDoc.FileHtml.FileImage.FileIni.FileJpg.FileJs.FileJsx.FileLock.FileMagnifyingGlass.FileMd.FileMinus.FilePdf.FilePlus.FilePng.FilePpt.FilePy.FileRs.FileSql.FileSvg.FileText.FileTs.FileTsx.FileTxt.FileVideo.FileVue.FileX.FileXls.FileZip.Files.FilmReel.FilmScript.FilmSlate.FilmStrip.Fingerprint.FingerprintSimple.FinnTheHuman.Fire.FireExtinguisher.FireSimple.FireTruck.FirstAid.FirstAidKit.Fish.FishSimple.Flag.FlagBanner.FlagBannerFold.FlagCheckered.FlagPennant.Flame.Flashlight.Flask.FlipHorizontal.FlipVertical.FloppyDisk.FloppyDiskBack.FlowArrow.Flower.FlowerLotus.FlowerTulip.FlyingSaucer.Folder.FolderDashed.FolderLock.FolderMinus.FolderNotch.FolderNotchMinus.FolderNotchOpen.FolderNotchPlus.FolderOpen.FolderPlus.FolderSimple.FolderSimpleDashed.FolderSimpleLock.FolderSimpleMinus.FolderSimplePlus.FolderSimpleStar.FolderSimpleUser.FolderStar.FolderUser.Folders.Football.FootballHelmet.Footprints.ForkKnife.FourK.FrameCorners.FramerLogo.Function.Funnel.FunnelSimple.FunnelSimpleX.FunnelX.GameController.Garage.GasCan.GasPump.Gauge.Gavel.Gear.GearFine.GearSix.GenderFemale.GenderIntersex.GenderMale.GenderNeuter.GenderNonbinary.GenderTransgender.Ghost.Gif.Gift.GitBranch.GitCommit.GitDiff.GitFork.GitMerge.GitPullRequest.GithubLogo.GitlabLogo.GitlabLogoSimple.Globe.GlobeHemisphereEast.GlobeHemisphereWest.GlobeSimple.GlobeSimpleX.GlobeStand.GlobeX.Goggles.Golf.GoodreadsLogo.GoogleCardboardLogo.GoogleChromeLogo.GoogleDriveLogo.GoogleLogo.GooglePhotosLogo.GooglePlayLogo.GooglePodcastsLogo.Gps.GpsFix.GpsSlash.Gradient.GraduationCap.Grains.GrainsSlash.Graph.GraphicsCard.GreaterThan.GreaterThanOrEqual.GridFour.GridNine.Guitar.HairDryer.Hamburger.Hammer.Hand.HandArrowDown.HandArrowUp.HandCoins.HandDeposit.HandEye.HandFist.HandGrabbing.HandHeart.HandPalm.HandPeace.HandPointing.HandSoap.HandSwipeLeft.HandSwipeRight.HandTap.HandWaving.HandWithdraw.Handbag.HandbagSimple.HandsClapping.HandsPraying.Handshake.HardDrive.HardDrives.HardHat.Hash.HashStraight.HeadCircuit.Headlights.Headphones.Headset.Heart.HeartBreak.HeartHalf.HeartStraight.HeartStraightBreak.Heartbeat.Hexagon.HighDefinition.HighHeel.Highlighter.HighlighterCircle.Hockey.Hoodie.Horse.Hospital.Hourglass.HourglassHigh.HourglassLow.HourglassMedium.HourglassSimple.HourglassSimpleHigh.HourglassSimpleLow.House.HouseLine.HouseSimple.Hurricane.IceCream.IdentificationBadge.IdentificationCard.Image.ImageBroken.ImageSquare.Images.ImagesSquare.Infinity.Info.InstagramLogo.Intersect.IntersectSquare.IntersectThree.Intersection.Invoice.Island.Jar.JarLabel.Jeep.Joystick.Kanban.Key.KeyReturn.Keyboard.Keyhole.Knife.Ladder.LadderSimple.Lamp.LampPendant.Laptop.Lasso.LastfmLogo.Layout.Leaf.Lectern.Lego.LegoSmiley.LessThan.LessThanOrEqual.LetterCircleH.LetterCircleP.LetterCircleV.Lifebuoy.Lightbulb.LightbulbFilament.Lighthouse.Lightning.LightningA.LightningSlash.LineSegment.LineSegments.LineVertical.Link.LinkBreak.LinkSimple.LinkSimpleBreak.LinkSimpleHorizontal.LinkedinLogo.LinktreeLogo.LinuxLogo.List.ListBullets.ListChecks.ListDashes.ListHeart.ListMagnifyingGlass.ListNumbers.ListPlus.ListStar.Lock.LockKey.LockKeyOpen.LockLaminated.LockLaminatedOpen.LockOpen.LockSimple.LockSimpleOpen.Lockers.Log.MagicWand.Magnet.MagnetStraight.MagnifyingGlass.MagnifyingGlassMinus.MagnifyingGlassPlus.Mailbox.MapPin.MapPinArea.MapPinLine.MapPinPlus.MapPinSimple.MapPinSimpleArea.MapPinSimpleLine.MapTrifold.MarkdownLogo.MarkerCircle.Martini.MaskHappy.MaskSad.MastodonLogo.MathOperations.MatrixLogo.Medal.MedalMilitary.MediumLogo.Megaphone.MegaphoneSimple.MemberOf.Memory.MessengerLogo.MetaLogo.Meteor.Metronome.Microphone.MicrophoneSlash.MicrophoneStage.Microscope.MicrosoftExcelLogo.MicrosoftOutlookLogo.MicrosoftTeamsLogo.MicrosoftWordLogo.Minus.MinusCircle.MinusSquare.Money.MoneyWavy.Monitor.MonitorArrowUp.MonitorPlay.Moon.MoonStars.Moped.MopedFront.Mosque.Motorcycle.Mountains.Mouse.MouseLeftClick.MouseMiddleClick.MouseRightClick.MouseScroll.MouseSimple.MusicNote.MusicNoteSimple.MusicNotes.MusicNotesMinus.MusicNotesPlus.MusicNotesSimple.NavigationArrow.Needle.Network.NetworkSlash.NetworkX.Newspaper.NewspaperClipping.NotEquals.NotMemberOf.NotSubsetOf.NotSupersetOf.Notches.Note.NoteBlank.NotePencil.Notebook.Notepad.Notification.NotionLogo.NuclearPlant.NumberCircleEight.NumberCircleFive.NumberCircleFour.NumberCircleNine.NumberCircleOne.NumberCircleSeven.NumberCircleSix.NumberCircleThree.NumberCircleTwo.NumberCircleZero.NumberEight.NumberFive.NumberFour.NumberNine.NumberOne.NumberSeven.NumberSix.NumberSquareEight.NumberSquareFive.NumberSquareFour.NumberSquareNine.NumberSquareOne.NumberSquareSeven.NumberSquareSix.NumberSquareThree.NumberSquareTwo.NumberSquareZero.NumberThree.NumberTwo.NumberZero.Numpad.Nut.NyTimesLogo.Octagon.OfficeChair.Onigiri.OpenAiLogo.Option.Orange.OrangeSlice.Oven.Package.PaintBrush.PaintBrushBroad.PaintBrushHousehold.PaintBucket.PaintRoller.Palette.Panorama.Pants.PaperPlane.PaperPlaneRight.PaperPlaneTilt.Paperclip.PaperclipHorizontal.Parachute.Paragraph.Parallelogram.Park.Password.Path.PatreonLogo.Pause.PauseCircle.PawPrint.PaypalLogo.Peace.Pen.PenNib.PenNibStraight.Pencil.PencilCircle.PencilLine.PencilRuler.PencilSimple.PencilSimpleLine.PencilSimpleSlash.PencilSlash.Pentagon.Pentagram.Pepper.Percent.Person.PersonArmsSpread.PersonSimple.PersonSimpleBike.PersonSimpleCircle.PersonSimpleHike.PersonSimpleRun.PersonSimpleSki.PersonSimpleSwim.PersonSimpleTaiChi.PersonSimpleThrow.PersonSimpleWalk.Perspective.Phone.PhoneCall.PhoneDisconnect.PhoneIncoming.PhoneList.PhoneOutgoing.PhonePause.PhonePlus.PhoneSlash.PhoneTransfer.PhoneX.PhosphorLogo.Pi.PianoKeys.PicnicTable.PictureInPicture.PiggyBank.Pill.PingPong.PintGlass.PinterestLogo.Pinwheel.Pipe.PipeWrench.PixLogo.Pizza.Placeholder.Planet.Plant.Play.PlayCircle.PlayPause.Playlist.Plug.PlugCharging.Plugs.PlugsConnected.Plus.PlusCircle.PlusMinus.PlusSquare.PokerChip.PoliceCar.Polygon.Popcorn.Popsicle.PottedPlant.Power.Prescription.Presentation.PresentationChart.Printer.Prohibit.ProhibitInset.ProjectorScreen.ProjectorScreenChart.Pulse.PushPin.PushPinSimple.PushPinSimpleSlash.PushPinSlash.PuzzlePiece.QrCode.Question.QuestionMark.Queue.Quotes.Rabbit.Racquet.Radical.Radio.RadioButton.Radioactive.Rainbow.RainbowCloud.Ranking.ReadCvLogo.Receipt.ReceiptX.Record.Rectangle.RectangleDashed.Recycle.RedditLogo.Repeat.RepeatOnce.ReplitLogo.Resize.Rewind.RewindCircle.RoadHorizon.Robot.Rocket.RocketLaunch.Rows.RowsPlusBottom.RowsPlusTop.Rss.RssSimple.Rug.Ruler.Sailboat.Scales.Scan.ScanSmiley.Scissors.Scooter.Screencast.Screwdriver.Scribble.ScribbleLoop.Scroll.Seal.SealCheck.SealPercent.SealQuestion.SealWarning.Seat.Seatbelt.SecurityCamera.Selection.SelectionAll.SelectionBackground.SelectionForeground.SelectionInverse.SelectionPlus.SelectionSlash.Shapes.Share.ShareFat.ShareNetwork.Shield.ShieldCheck.ShieldCheckered.ShieldChevron.ShieldPlus.ShieldSlash.ShieldStar.ShieldWarning.ShippingContainer.ShirtFolded.ShootingStar.ShoppingBag.ShoppingBagOpen.ShoppingCart.ShoppingCartSimple.Shovel.Shower.Shrimp.Shuffle.ShuffleAngular.ShuffleSimple.Sidebar.SidebarSimple.Sigma.SignIn.SignOut.Signature.Signpost.SimCard.Siren.SketchLogo.SkipBack.SkipBackCircle.SkipForward.SkipForwardCircle.Skull.SkypeLogo.SlackLogo.Sliders.SlidersHorizontal.Slideshow.Smiley.SmileyAngry.SmileyBlank.SmileyMeh.SmileyMelting.SmileyNervous.SmileySad.SmileySticker.SmileyWink.SmileyXEyes.SnapchatLogo.Sneaker.SneakerMove.Snowflake.SoccerBall.Sock.SolarPanel.SolarRoof.SortAscending.SortDescending.SoundcloudLogo.Spade.Sparkle.SpeakerHifi.SpeakerHigh.SpeakerLow.SpeakerNone.SpeakerSimpleHigh.SpeakerSimpleLow.SpeakerSimpleNone.SpeakerSimpleSlash.SpeakerSimpleX.SpeakerSlash.SpeakerX.Speedometer.Sphere.Spinner.SpinnerBall.SpinnerGap.Spiral.SplitHorizontal.SplitVertical.SpotifyLogo.SprayBottle.Square.SquareHalf.SquareHalfBottom.SquareLogo.SquareSplitVertical.SquaresFour.Stack.StackMinus.StackOverflowLogo.StackPlus.StackSimple.Stairs.Stamp.StandardDefinition.Star.StarAndCrescent.StarFour.StarHalf.StarOfDavid.SteamLogo.SteeringWheel.Steps.Stethoscope.Sticker.Stool.Stop.StopCircle.Storefront.Strategy.StripeLogo.Student.SubsetOf.SubsetProperOf.Subtitles.SubtitlesSlash.Subtract.SubtractSquare.Subway.Suitcase.SuitcaseRolling.SuitcaseSimple.Sun.SunDim.SunHorizon.Sunglasses.SupersetOf.SupersetProperOf.Swap.Swatches.SwimmingPool.Sword.Synagogue.Syringe.TShirt.Table.Tabs.Tag.TagChevron.TagSimple.Target.Taxi.TeaBag.TelegramLogo.Television.TelevisionSimple.TennisBall.Tent.Terminal.TerminalWindow.TestTube.TextAUnderline.TextAa.TextAlignCenter.TextAlignJustify.TextAlignLeft.TextAlignRight.TextB.TextColumns.TextH.TextHFive.TextHFour.TextHOne.TextHSix.TextHThree.TextHTwo.TextIndent.TextItalic.TextOutdent.TextStrikethrough.TextSubscript.TextSuperscript.TextT.TextTSlash.TextUnderline.Textbox.Thermometer.ThermometerCold.ThermometerHot.ThermometerSimple.ThreadsLogo.ThreeD.ThumbsDown.ThumbsUp.Ticket.TidalLogo.TiktokLogo.Tilde.Timer.TipJar.Tipi.Tire.ToggleLeft.ToggleRight.Toilet.ToiletPaper.Toolbox.Tooth.Tornado.Tote.ToteSimple.Towel.Tractor.Trademark.TrademarkRegistered.TrafficCone.TrafficSign.TrafficSignal.Train.TrainRegional.TrainSimple.Tram.Translate.Trash.TrashSimple.Tray.TrayArrowDown.TrayArrowUp.TreasureChest.Tree.TreeEvergreen.TreePalm.TreeStructure.TreeView.TrendDown.TrendUp.Triangle.TriangleDashed.Trolley.TrolleySuitcase.Trophy.Truck.TruckTrailer.TumblrLogo.TwitchLogo.TwitterLogo.Umbrella.UmbrellaSimple.Union.Unite.UniteSquare.Upload.UploadSimple.Usb.User.UserCheck.UserCircle.UserCircleCheck.UserCircleDashed.UserCircleGear.UserCircleMinus.UserCirclePlus.UserFocus.UserGear.UserList.UserMinus.UserPlus.UserRectangle.UserSound.UserSquare.UserSwitch.Users.UsersFour.UsersThree.Van.Vault.VectorThree.VectorTwo.Vibrate.Video.VideoCamera.VideoCameraSlash.VideoConference.Vignette.VinylRecord.VirtualReality.Virus.Visor.Voicemail.Volleyball.Wall.Wallet.Warehouse.Warning.WarningCircle.WarningDiamond.WarningOctagon.WashingMachine.Watch.WaveSawtooth.WaveSine.WaveSquare.WaveTriangle.Waveform.WaveformSlash.Waves.Webcam.WebcamSlash.WebhooksLogo.WechatLogo.WhatsappLogo.Wheelchair.WheelchairMotion.WifiHigh.WifiLow.WifiMedium.WifiNone.WifiSlash.WifiX.Wind.Windmill.WindowsLogo.Wine.Wrench.X.XCircle.XLogo.XSquare.Yarn.YinYang.YoutubeLogo`.split(
          `.`
        )),
      (qt = `https://framer.com/m/phosphor-icons/`),
      (Jt = [`thin`, `light`, `regular`, `bold`, `fill`, `duotone`]),
      (Yt = Z.reduce((e, t) => ((e[t.toLowerCase()] = t), e), {})),
      (X.displayName = `Phosphor`),
      (X.defaultProps = {
        width: 24,
        height: 24,
        iconSelection: `House`,
        iconSearch: `House`,
        color: `#66F`,
        selectByList: !0,
        weight: `regular`,
        mirrored: !1,
      }),
      w(X, {
        selectByList: {
          type: H.Boolean,
          title: `Select`,
          enabledTitle: `List`,
          disabledTitle: `Search`,
          defaultValue: X.defaultProps.selectByList,
        },
        iconSelection: {
          type: H.Enum,
          options: Z,
          defaultValue: X.defaultProps.iconSelection,
          title: `Name`,
          hidden: ({ selectByList: e }) => !e,
          description: `Find every icon name on the [Phosphor site](https://phosphoricons.com/)`,
        },
        iconSearch: {
          type: H.String,
          title: `Name`,
          placeholder: `Menu, Wifi, Box…`,
          hidden: ({ selectByList: e }) => e,
        },
        color: { type: H.Color, title: `Color`, defaultValue: X.defaultProps.color },
        weight: {
          type: H.Enum,
          title: `Weight`,
          optionTitles: Jt.map((e) => e.charAt(0).toUpperCase() + e.slice(1)),
          options: Jt,
          defaultValue: X.defaultProps.weight,
        },
        mirrored: {
          type: H.Boolean,
          enabledTitle: `Yes`,
          disabledTitle: `No`,
          defaultValue: X.defaultProps.mirrored,
        },
        ...Ft,
      }));
  }))();
}
var Zt, Qt, $t, en, tn, nn, rn, an, on, sn, cn, ln, un, dn, fn, pn, Q;
function mn() {
  return (mn = e(() => {
    (l(),
      j(),
      G(),
      s(),
      Tt(),
      Vt(),
      Xt(),
      (Zt = T(X)),
      (Qt = T(q)),
      ($t = T(J)),
      (en = te(W.div)),
      (tn = C(en)),
      (nn = [`E9YCFyTYR`, `oCkj031iY`]),
      (rn = `framer-Dwmgc`),
      (an = { E9YCFyTYR: `framer-v-1kqnmjd`, oCkj031iY: `framer-v-1u9whyr` }),
      (on = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { bounce: 0.2, delay: 4, duration: 1, type: `spring` },
        x: 0,
        y: 0,
      }),
      (sn = {
        opacity: 0.001,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 0.5,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 0,
      }),
      (cn = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (ln = ({ value: e, children: t }) => {
        let n = u(pe),
          r = e ?? n.transition,
          i = a(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ m(pe.Provider, { value: i, children: t });
      }),
      (un = { "Variant 1": `E9YCFyTYR`, "Variant 2": `oCkj031iY` }),
      (dn = W.create(r)),
      (fn = ({ height: e, hover: t, id: n, width: r, ...i }) => ({
        ...i,
        Qlq6hycMg: t ?? i.Qlq6hycMg,
        variant: un[i.variant] ?? i.variant ?? `E9YCFyTYR`,
      })),
      (pn = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Q = k(
        /* @__PURE__ */ p(function (e, t) {
          let n = v(null),
            i = t ?? n,
            a = _(),
            { activeLocale: o, contentLocale: s, setLocale: c } = ie();
          U();
          let { style: l, className: u, layoutId: d, variant: f, Qlq6hycMg: p, ...g } = fn(e),
            {
              baseVariant: y,
              classNames: b,
              clearLoadingGesture: S,
              gestureHandlers: C,
              gestureVariant: w,
              isLoading: ee,
              setGestureState: T,
              setVariant: D,
              variants: O,
            } = le({
              cycleOrder: nn,
              defaultVariant: `E9YCFyTYR`,
              ref: i,
              variant: f,
              variantClassNames: an,
            }),
            k = pn(e, O),
            A = [],
            te = () => y !== `oCkj031iY`,
            j = E(rn, ...A),
            { activeVariantCallback: M, delay: N } = ae(y),
            P = M(async (...e) => {
              D(`oCkj031iY`);
            }),
            F = M(async (...e) => {
              if (p && (await p(...e)) === !1) return !1;
            });
          return /*#__PURE__*/ m(he, {
            id: d ?? a,
            children: /*#__PURE__*/ m(dn, {
              animate: O,
              initial: !1,
              children:
                te() &&
                /*#__PURE__*/ m(ln, {
                  value: cn,
                  children: /*#__PURE__*/ h(tn, {
                    ...g,
                    ...C,
                    __framer__presenceAnimate: on,
                    __framer__presenceInitial: sn,
                    __perspectiveFX: !1,
                    __smartComponentFX: !0,
                    __targetOpacity: 1,
                    className: E(j, `framer-1kqnmjd`, u, b),
                    "data-framer-appear-id": `1kqnmjd`,
                    "data-framer-name": `Variant 1`,
                    layoutDependency: k,
                    layoutId: `E9YCFyTYR`,
                    optimized: !0,
                    ref: i,
                    style: {
                      backgroundColor: `rgb(255, 255, 255)`,
                      borderBottomLeftRadius: 11,
                      borderBottomRightRadius: 11,
                      borderTopLeftRadius: 11,
                      borderTopRightRadius: 11,
                      boxShadow: `-0.4777151241141837px 0.39809593676181976px 3.109228661073759px 0px rgba(0, 0, 0, 0.02), -1.4487036858627107px 1.207253071552259px 9.428947910828345px 0px rgba(0, 0, 0, 0.05), -3.829592112890677px 3.1913267607422307px 24.925058798799245px 0px rgba(0, 0, 0, 0.13), -12px 10px 78.10249675906655px 0px rgba(0, 0, 0, 0.4)`,
                      ...l,
                    },
                    children: [
                      /*#__PURE__*/ m(W.div, {
                        className: `framer-7s1nbp`,
                        "data-highlight": !0,
                        layoutDependency: k,
                        layoutId: `oIF39RHJG`,
                        onTap: P,
                        style: {
                          backgroundColor: `#263322`,
                          borderBottomLeftRadius: 90,
                          borderBottomRightRadius: 90,
                          borderTopLeftRadius: 90,
                          borderTopRightRadius: 90,
                          boxShadow: `-5px 1px 10px 0px rgba(0, 0, 0, 0.35)`,
                        },
                        children: /*#__PURE__*/ m(z, {
                          children: /*#__PURE__*/ m(ce, {
                            className: `framer-1jg3ak-container`,
                            isAuthoredByUser: !0,
                            isModuleExternal: !0,
                            layoutDependency: k,
                            layoutId: `vGTeajKkG-container`,
                            nodeId: `vGTeajKkG`,
                            rendersWithMotion: !0,
                            scopeId: `u645Q4C_B`,
                            children: /*#__PURE__*/ m(X, {
                              color: `var(--token-7cfab920-9d1e-4f38-8c7a-a58d533b8508, rgb(255, 255, 255))`,
                              height: `100%`,
                              iconSearch: `House`,
                              iconSelection: `X`,
                              id: `vGTeajKkG`,
                              layoutId: `vGTeajKkG`,
                              mirrored: !1,
                              selectByList: !0,
                              style: { height: `100%`, width: `100%` },
                              weight: `regular`,
                              width: `100%`,
                            }),
                          }),
                        }),
                      }),
                      /*#__PURE__*/ m(R, {
                        href: `https://framer.link/06WhD2x`,
                        motionChild: !0,
                        nodeId: `p11rx5LOf`,
                        openInNewTab: !0,
                        scopeId: `u645Q4C_B`,
                        children: /*#__PURE__*/ h(W.a, {
                          className: `framer-ury2my framer-1ineuqs`,
                          layoutDependency: k,
                          layoutId: `p11rx5LOf`,
                          children: [
                            /*#__PURE__*/ m(W.div, {
                              className: `framer-1ghpymo`,
                              layoutDependency: k,
                              layoutId: `wOV2MJaF9`,
                              style: {
                                borderBottomLeftRadius: 11,
                                borderBottomRightRadius: 11,
                                borderTopLeftRadius: 11,
                                borderTopRightRadius: 11,
                              },
                              children: /*#__PURE__*/ m(z, {
                                children: /*#__PURE__*/ m(ce, {
                                  className: `framer-11p2qul-container`,
                                  isAuthoredByUser: !0,
                                  isModuleExternal: !0,
                                  layoutDependency: k,
                                  layoutId: `Qa4zbdHJ3-container`,
                                  nodeId: `Qa4zbdHJ3`,
                                  rendersWithMotion: !0,
                                  scopeId: `u645Q4C_B`,
                                  children: /*#__PURE__*/ m(q, {
                                    backgroundColor: `rgba(0, 0, 0, 0)`,
                                    borderRadius: 0,
                                    bottomLeftRadius: 0,
                                    bottomRightRadius: 0,
                                    controls: !1,
                                    height: `100%`,
                                    id: `Qa4zbdHJ3`,
                                    isMixedBorderRadius: !1,
                                    layoutId: `Qa4zbdHJ3`,
                                    loop: !0,
                                    muted: !0,
                                    objectFit: `cover`,
                                    playing: !0,
                                    posterEnabled: !0,
                                    srcFile: `../../assets/misc/U2j830Mhu8MRt4kcyHRTKTPu04o.mp4`,
                                    srcType: `Upload`,
                                    srcUrl: `https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4`,
                                    startTime: 0,
                                    style: { width: `100%` },
                                    topLeftRadius: 0,
                                    topRightRadius: 0,
                                    volume: 25,
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            }),
                            /*#__PURE__*/ m(W.div, {
                              className: `framer-1pxg9an`,
                              layoutDependency: k,
                              layoutId: `FznpyDxsg`,
                              children: /*#__PURE__*/ m(W.div, {
                                className: `framer-18y4a2i`,
                                "data-framer-name": `Text Button`,
                                "data-highlight": !0,
                                layoutDependency: k,
                                layoutId: `K6uDNFKuq`,
                                onMouseEnter: F,
                                style: {
                                  backgroundColor: `var(--token-5f40b86e-827e-4d04-a262-4a3a4dd29cb7, #526B3E)`,
                                  borderBottomLeftRadius: 10,
                                  borderBottomRightRadius: 10,
                                  borderTopLeftRadius: 10,
                                  borderTopRightRadius: 10,
                                },
                                children: /*#__PURE__*/ h(W.div, {
                                  className: `framer-vadkxp`,
                                  layoutDependency: k,
                                  layoutId: `QyQ3SSUfm`,
                                  children: [
                                    /*#__PURE__*/ m(x, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ m(r, {
                                        children: /*#__PURE__*/ m(W.p, {
                                          dir: `auto`,
                                          style: {
                                            "--font-selector": `RlI7SW50ZXJEaXNwbGF5LU1lZGl1bQ==`,
                                            "--framer-font-family": `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                            "--framer-font-size": `14px`,
                                            "--framer-font-weight": `500`,
                                            "--framer-letter-spacing": `-0.05em`,
                                            "--framer-line-height": `150%`,
                                            "--framer-text-alignment": `left`,
                                            "--framer-text-color": `var(--extracted-r6o4lv, var(--token-ff2a6766-d9d5-4a1d-a552-e969fba53510, rgb(255, 248, 237)))`,
                                          },
                                          children: `New Template`,
                                        }),
                                      }),
                                      className: `framer-lw4vhu`,
                                      fonts: [`FR;InterDisplay-Medium`],
                                      layoutDependency: k,
                                      layoutId: `W7cl4x27e`,
                                      style: {
                                        "--extracted-r6o4lv": `var(--token-ff2a6766-d9d5-4a1d-a552-e969fba53510, rgb(255, 248, 237))`,
                                        "--framer-link-text-color": `rgb(0, 153, 255)`,
                                        "--framer-link-text-decoration": `underline`,
                                      },
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ m(z, {
                                      children: /*#__PURE__*/ m(ce, {
                                        className: `framer-1t1zz5c-container`,
                                        isModuleExternal: !0,
                                        layoutDependency: k,
                                        layoutId: `JpnTgioHm-container`,
                                        nodeId: `JpnTgioHm`,
                                        rendersWithMotion: !0,
                                        scopeId: `u645Q4C_B`,
                                        children: /*#__PURE__*/ m(J, {
                                          color: `var(--token-44dd7634-948b-4475-884c-16fbad7c474d, rgb(255, 255, 242))`,
                                          height: `100%`,
                                          iconSearch: `House`,
                                          iconSelection: `CaretRight`,
                                          id: `JpnTgioHm`,
                                          layoutId: `JpnTgioHm`,
                                          mirrored: !1,
                                          selectByList: !0,
                                          style: { height: `100%`, width: `100%` },
                                          weight: `regular`,
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  ],
                                }),
                              }),
                            }),
                          ],
                        }),
                      }),
                    ],
                  }),
                }),
            }),
          });
        }),
        [
          `.framer-Dwmgc.framer-1ineuqs, .framer-Dwmgc .framer-1ineuqs { display: block; }`,
          `.framer-Dwmgc.framer-1kqnmjd { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 15px; height: min-content; justify-content: center; overflow: visible; padding: 6px; position: relative; width: 160px; }`,
          `.framer-Dwmgc .framer-7s1nbp { align-content: center; align-items: center; cursor: pointer; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 42px; justify-content: center; overflow: hidden; padding: 0px; position: absolute; right: -18px; top: -18px; width: 42px; will-change: var(--framer-will-change-override, transform); z-index: 1; }`,
          `.framer-Dwmgc .framer-1jg3ak-container { flex: none; height: 20px; position: relative; width: 20px; z-index: 1; }`,
          `.framer-Dwmgc .framer-ury2my { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 3px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; text-decoration: none; width: 1px; }`,
          `.framer-Dwmgc .framer-1ghpymo { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-Dwmgc .framer-11p2qul-container { flex: none; height: auto; position: relative; width: 100%; }`,
          `.framer-Dwmgc .framer-1pxg9an { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 9px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
          `.framer-Dwmgc .framer-18y4a2i { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: hidden; padding: 4px 0px 4px 4px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-Dwmgc .framer-vadkxp { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 2px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
          `.framer-Dwmgc .framer-lw4vhu { -webkit-user-select: none; flex: none; height: auto; position: relative; user-select: none; white-space: pre; width: auto; }`,
          `.framer-Dwmgc .framer-1t1zz5c-container { flex: none; height: 12px; position: relative; width: 11px; }`,
        ],
        `framer-Dwmgc`
      )),
      (Q.displayName = `(Delete Me) New Template`),
      (Q.defaultProps = { height: 127, width: 160 }),
      w(Q, {
        variant: {
          options: [`E9YCFyTYR`, `oCkj031iY`],
          optionTitles: [`Variant 1`, `Variant 2`],
          title: `Variant`,
          type: H.Enum,
        },
        Qlq6hycMg: { title: `Hover`, type: H.EventHandler },
      }),
      A(
        Q,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `https://framerusercontent.com/assets/ePuN3mCjzajIHnyCdvKBFiZkyY0.woff2`,
                weight: `500`,
              },
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `https://framerusercontent.com/assets/V3j1L0o5vPFKe26Sw4HcpXCfHo.woff2`,
                weight: `500`,
              },
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+1F00-1FFF`,
                url: `https://framerusercontent.com/assets/F3kdpd2N0cToWV5huaZjjgM.woff2`,
                weight: `500`,
              },
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+0370-03FF`,
                url: `https://framerusercontent.com/assets/0iDmxkizU9goZoclqIqsV5rvETU.woff2`,
                weight: `500`,
              },
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `https://framerusercontent.com/assets/r0mv3NegmA0akcQsNFotG32Las.woff2`,
                weight: `500`,
              },
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/iwWTDc49ENF2tCHbqlNARXw6Ug.woff2`,
                weight: `500`,
              },
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `https://framerusercontent.com/assets/Ii21jnSJkulBKsHHXKlapi7fv9w.woff2`,
                weight: `500`,
              },
            ],
          },
          ...Zt,
          ...Qt,
          ...$t,
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
var hn,
  gn,
  _n,
  vn,
  yn,
  bn,
  xn,
  Sn,
  Cn,
  wn,
  Tn,
  En,
  Dn,
  On,
  kn,
  An,
  jn,
  Mn,
  Nn,
  Pn,
  Fn,
  In,
  Ln,
  Rn,
  zn,
  Bn,
  Vn,
  Hn,
  Un,
  $,
  Wn;
function Gn() {
  return (Gn = e(() => {
    (l(),
      j(),
      G(),
      s(),
      mn(),
      Te(),
      Ne(),
      Ve(),
      xe(),
      _e(),
      He(),
      (hn = T(Me)),
      (gn = S(x, { nodeId: `SAv0aYUMG`, override: ke, scopeId: `Nx03CcVnU` })),
      (_n = S(W.div, { nodeId: `jqi91cz0m`, override: De, scopeId: `Nx03CcVnU` })),
      (vn = S(x, { nodeId: `FCbrOHjkD`, override: ke, scopeId: `Nx03CcVnU` })),
      (yn = S(W.div, { nodeId: `vaAyJ6htl`, override: je, scopeId: `Nx03CcVnU` })),
      (bn = T(Le)),
      (xn = T(Ae)),
      (Sn = T(we)),
      (Cn = S(we, { nodeId: `hrHgpF64E`, override: Pe, scopeId: `Nx03CcVnU` })),
      (wn = ee(Cn, Ee)),
      (Tn = S(W.div, { nodeId: `Xu70Y6IEy`, override: Re, scopeId: `Nx03CcVnU` })),
      (En = S(W.div, { nodeId: `JLveEuzUE`, override: Ie, scopeId: `Nx03CcVnU` })),
      (Dn = S(W.div, { nodeId: `ZsC_FfOL4`, override: Oe, scopeId: `Nx03CcVnU` })),
      (On = T(Fe)),
      (kn = T(Q)),
      (An = {
        iFdTGbCUw: `(min-width: 1200px)`,
        KSuiYtjgG: `(min-width: 810px) and (max-width: 1199.98px)`,
        Q4QhPLCnN: `(max-width: 809.98px)`,
      }),
      (jn = []),
      (Mn = `framer-vBlo5`),
      (Nn = {
        iFdTGbCUw: `framer-v-1op3zfg`,
        KSuiYtjgG: `framer-v-1lq6ky1`,
        Q4QhPLCnN: `framer-v-1o3v0jv`,
      }),
      (Pn = (e, t, n) => (e && t ? `position` : n)),
      (Fn = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (In = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (Ln = () => ({
        from: { alias: `VVL_X9Br_`, data: Be, type: `Collection` },
        limit: { type: `LiteralValue`, value: 5001 },
        select: [
          { collection: `VVL_X9Br_`, name: `Zq0UbQTqg`, type: `Identifier` },
          { collection: `VVL_X9Br_`, name: `DDgYeKk7U`, type: `Identifier` },
          { collection: `VVL_X9Br_`, name: `KOiwsPZn7`, type: `Identifier` },
          { collection: `VVL_X9Br_`, name: `HlX3VsPjo`, type: `Identifier` },
          { collection: `VVL_X9Br_`, name: `kbOrhagx5`, type: `Identifier` },
          { collection: `VVL_X9Br_`, name: `QG5Si_vb8`, type: `Identifier` },
          { collection: `VVL_X9Br_`, name: `KKZ6RVjyc`, type: `Identifier` },
          { collection: `VVL_X9Br_`, name: `id`, type: `Identifier` },
        ],
        where: {
          left: { collection: `VVL_X9Br_`, name: `OVILDMhHV`, type: `Identifier` },
          operator: `==`,
          right: { type: `LiteralValue`, value: !0 },
          type: `BinaryOperation`,
        },
      })),
      (Rn = ({ query: e, pageSize: t, children: n }) => n(__applyWorkOverrides(se(e)))),
      (zn = { Desktop: `iFdTGbCUw`, Phone: `Q4QhPLCnN`, Tablet: `KSuiYtjgG` }),
      (Bn = ({ value: e }) =>
        re()
          ? null
          : /*#__PURE__*/ m(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (Vn = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: zn[r.variant] ?? r.variant ?? `iFdTGbCUw`,
      })),
      (Hn = /*#__PURE__*/ p(function (e, t) {
        let n = v(null),
          i = t ?? n;
        _();
        let { activeLocale: o, contentLocale: s, setLocale: c } = ie(),
          l = U(),
          { style: d, className: p, layoutId: g, variant: y, ...b } = Vn(e),
          S = a(() => Ue({}, s), [s]);
        L(S);
        let [C, w] = oe(y, An, !1),
          ee = E(Mn, be, ge),
          T = u(F)?.isLayoutTemplate,
          D = !!u(pe)?.transition?.layout,
          k = Pn(T, D);
        return (
          de(),
          B({}),
          /*#__PURE__*/ m(F.Provider, {
            value: {
              activeVariantId: C,
              humanReadableVariantMap: zn,
              primaryVariantId: `iFdTGbCUw`,
              variantClassNames: Nn,
            },
            children: /*#__PURE__*/ h(he, {
              id: g ?? `Nx03CcVnU`,
              children: [
                /*#__PURE__*/ m(Bn, {
                  value: `html body { background: var(--token-e86be319-df32-4c2f-86ba-c8055700726a); }`,
                }),
                /*#__PURE__*/ h(W.div, {
                  ...b,
                  className: E(ee, `framer-1op3zfg`, p),
                  ref: i,
                  style: { ...d },
                  children: [
                    /*#__PURE__*/ m(W.main, {
                      className: `framer-ya3jsl`,
                      "data-framer-name": `Main`,
                      layout: k,
                      children: /*#__PURE__*/ h(`section`, {
                        className: `framer-1y90f32`,
                        "data-framer-name": `Section - Gallery`,
                        children: [
                          /*#__PURE__*/ m(O, {
                            links: [
                              { href: { webPageId: `niqSIuNN8` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `ANii2oB8a` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `niqSIuNN8` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `ANii2oB8a` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `niqSIuNN8` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `ANii2oB8a` }, implicitPathVariables: void 0 },
                            ],
                            children: (e) =>
                              /*#__PURE__*/ m(z, {
                                children: /*#__PURE__*/ m(N, {
                                  className: `framer-1bsijs5-container`,
                                  "data-code-component-plugin-id": `api`,
                                  "data-framer-name": `Gallery Wall (Featured Projects)`,
                                  isAuthoredByUser: !0,
                                  name: `Gallery Wall (Featured Projects)`,
                                  nodeId: `RIAUmBLYU`,
                                  scopeId: `Nx03CcVnU`,
                                  children: /*#__PURE__*/ m(P, {
                                    breakpoint: C,
                                    overrides: {
                                      KSuiYtjgG: {
                                        door1Link: e[2],
                                        door2Link: e[3],
                                        signFont: {
                                          fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                          fontSize: `56px`,
                                          fontStyle: `normal`,
                                          fontWeight: 600,
                                          letterSpacing: `-0.04em`,
                                          lineHeight: `1em`,
                                          textAlign: `center`,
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
                                      },
                                      Q4QhPLCnN: {
                                        door1Link: e[4],
                                        door2Link: e[5],
                                        float: 2,
                                        signFont: {
                                          fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                          fontSize: `30px`,
                                          fontStyle: `normal`,
                                          fontWeight: 600,
                                          letterSpacing: `-0.04em`,
                                          lineHeight: `1em`,
                                          textAlign: `center`,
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
                                          fontSize: `16px`,
                                          fontStyle: `normal`,
                                          fontWeight: 600,
                                          letterSpacing: `-0.01em`,
                                          lineHeight: `1.3em`,
                                          textAlign: `left`,
                                        },
                                      },
                                    },
                                    children: /*#__PURE__*/ m(Me, {
                                      accent: `var(--token-de8a898b-6e5c-428e-a93e-3e4f85ab4784)`,
                                      background: `var(--token-e86be319-df32-4c2f-86ba-c8055700726a)`,
                                      door1Label: `All work`,
                                      door1Link: e[0],
                                      door2Label: `About us`,
                                      door2Link: e[1],
                                      doorways: !0,
                                      entrance: !0,
                                      float: 6,
                                      height: `100%`,
                                      id: `RIAUmBLYU`,
                                      layoutId: `RIAUmBLYU`,
                                      light: `#F5F5F3`,
                                      name: `Gallery Wall (Featured Projects)`,
                                      neon: `#F5F5F3`,
                                      scrollToWalk: !0,
                                      signFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `64px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.04em`,
                                        lineHeight: `1em`,
                                        textAlign: `center`,
                                      },
                                      source: `cms`,
                                      strength: 1,
                                      style: { height: `100%`, width: `100%` },
                                      textColor: `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                      textFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `12px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.01em`,
                                        lineHeight: `1.3em`,
                                        textAlign: `left`,
                                      },
                                      titleFont: {
                                        fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                        fontSize: `16px`,
                                        fontStyle: `normal`,
                                        fontWeight: 600,
                                        letterSpacing: `-0.02em`,
                                        lineHeight: `1.2em`,
                                        textAlign: `left`,
                                      },
                                      wall: `#131713`,
                                      width: `100%`,
                                      works: [
                                        {
                                          id: `Dq_lKD4Pu`,
                                          line: `a name and a can for a Porto tonic`,
                                          ratio: `Large 4:3`,
                                          services: ``,
                                          title: `Client`,
                                        },
                                      ],
                                    }),
                                  }),
                                }),
                              }),
                          }),
                          /*#__PURE__*/ h(Dn, {
                            className: `framer-birynh`,
                            "data-framer-name": `Headings (Door)`,
                            children: [
                              /*#__PURE__*/ h(_n, {
                                className: `framer-l2xuq7`,
                                "data-framer-name": `Door Left`,
                                children: [
                                  /*#__PURE__*/ m(W.div, {
                                    className: `framer-1vylsz9`,
                                    "data-framer-name": `Face`,
                                    children: /*#__PURE__*/ m(W.div, {
                                      className: `framer-gxg7jp`,
                                      "data-framer-name": `Heading`,
                                      children: /*#__PURE__*/ m(gn, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ m(r, {
                                          children: /*#__PURE__*/ m(`h1`, {
                                            className: `framer-styles-preset-14ejy6b`,
                                            "data-styles-preset": `J7b0_gC1G`,
                                            dir: `auto`,
                                            style: { "--framer-text-alignment": `center` },
                                            children: `THINGS GET INTERESTING INSIDE.`,
                                          }),
                                        }),
                                        className: `framer-1ju1a1y`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ m(W.div, {
                                    className: `framer-mz2po2`,
                                    "data-framer-name": `Edge`,
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ h(yn, {
                                className: `framer-1l06lrz`,
                                "data-framer-name": `Door Right`,
                                children: [
                                  /*#__PURE__*/ m(W.div, {
                                    className: `framer-1ofzz56`,
                                    "data-framer-name": `Face`,
                                    children: /*#__PURE__*/ m(W.div, {
                                      className: `framer-wegpvv`,
                                      "data-framer-name": `Heading`,
                                      children: /*#__PURE__*/ m(vn, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ m(r, {
                                          children: /*#__PURE__*/ m(`p`, {
                                            className: `framer-styles-preset-14ejy6b`,
                                            "data-styles-preset": `J7b0_gC1G`,
                                            dir: `auto`,
                                            style: { "--framer-text-alignment": `center` },
                                            children: `THINGS GET INTERESTING INSIDE.`,
                                          }),
                                        }),
                                        className: `framer-1y052xx`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ m(W.div, {
                                    className: `framer-1ni1k8q`,
                                    "data-framer-name": `Edge`,
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ m(W.div, {
                                className: `framer-1ds770i`,
                                "data-framer-name": `Seam Row`,
                                children: /*#__PURE__*/ m(z, {
                                  children: /*#__PURE__*/ m(N, {
                                    className: `framer-7olvhu-container`,
                                    "data-code-component-plugin-id": `api`,
                                    "data-framer-name": `Door Light`,
                                    isAuthoredByUser: !0,
                                    name: `Door Light`,
                                    nodeId: `Uw31NkYkv`,
                                    rendersWithMotion: !0,
                                    scopeId: `Nx03CcVnU`,
                                    children: /*#__PURE__*/ m(Le, {
                                      color: `#8BA76A`,
                                      height: `100%`,
                                      id: `Uw31NkYkv`,
                                      layoutId: `Uw31NkYkv`,
                                      name: `Door Light`,
                                      strength: 0.72,
                                      style: { height: `100%`, width: `100%` },
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ h(En, {
                                className: `framer-1gfv43o`,
                                "data-framer-name": `Floor`,
                                children: [
                                  /*#__PURE__*/ m(z, {
                                    children: /*#__PURE__*/ m(N, {
                                      className: `framer-dgid42-container`,
                                      "data-code-component-plugin-id": `api`,
                                      isAuthoredByUser: !0,
                                      nodeId: `R9oHyFWrb`,
                                      rendersWithMotion: !0,
                                      scopeId: `Nx03CcVnU`,
                                      children: /*#__PURE__*/ m(Ae, {
                                        color: `#8BA76A`,
                                        every: 11,
                                        height: `100%`,
                                        id: `R9oHyFWrb`,
                                        layoutId: `R9oHyFWrb`,
                                        shadow: `var(--token-e86be319-df32-4c2f-86ba-c8055700726a)`,
                                        strength: 0.76,
                                        style: { height: `100%`, width: `100%` },
                                        walker: !0,
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ m(x, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ m(r, {
                                      children: /*#__PURE__*/ m(`p`, {
                                        className: `framer-styles-preset-16vyte9`,
                                        "data-styles-preset": `Ux8syKjd1`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-alignment": `center`,
                                          "--framer-text-color": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                        },
                                        children: `Crafting unforgettable live experiences.`,
                                      }),
                                    }),
                                    className: `framer-i87akg`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ m(W.div, {
                                    className: `framer-19ehy7y`,
                                    "data-framer-name": `Entry`,
                                    children: /*#__PURE__*/ m(Tn, {
                                      className: `framer-1u5w5j8`,
                                      "data-framer-name": `Slot`,
                                      children: /*#__PURE__*/ m(P, {
                                        breakpoint: C,
                                        overrides: { Q4QhPLCnN: { y: (l?.y || 0) + 745 } },
                                        children: /*#__PURE__*/ m(z, {
                                          height: 30,
                                          y: (l?.y || 0) + 785,
                                          children: /*#__PURE__*/ m(N, {
                                            className: `framer-1x6corn-container`,
                                            nodeId: `hrHgpF64E`,
                                            rendersWithMotion: !0,
                                            scopeId: `Nx03CcVnU`,
                                            children: /*#__PURE__*/ m(wn, {
                                              height: `100%`,
                                              id: `hrHgpF64E`,
                                              layoutId: `hrHgpF64E`,
                                              pTHsgWIHK: `Enter the gallery`,
                                              variant: Fn(`wu0_ZPv_a`),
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
                          /*#__PURE__*/ m(`div`, {
                            className: `framer-1009u16`,
                            "data-framer-name": `Hall Source`,
                            children: /*#__PURE__*/ m(`div`, {
                              className: `framer-gnytut`,
                              "data-framer-name": `Work List`,
                              children: /*#__PURE__*/ m(V, {
                                children: /*#__PURE__*/ m(Rn, {
                                  query: Ln(),
                                  children: (e, t, n) =>
                                    /*#__PURE__*/ m(f, {
                                      children: e?.map(
                                        (
                                          {
                                            DDgYeKk7U: e,
                                            HlX3VsPjo: t,
                                            id: n,
                                            kbOrhagx5: r,
                                            KKZ6RVjyc: i,
                                            KOiwsPZn7: a,
                                            QG5Si_vb8: o,
                                            Zq0UbQTqg: c,
                                          },
                                          l
                                        ) => (
                                          (a ??= ``),
                                          (t ??= ``),
                                          (r ??= ``),
                                          (i ??= ``),
                                          /*#__PURE__*/ m(
                                            he,
                                            {
                                              id: `VVL_X9Br_-${n}`,
                                              children: /*#__PURE__*/ m(ue.Provider, {
                                                value: { kbOrhagx5: r },
                                                children: /*#__PURE__*/ m(z, {
                                                  children: /*#__PURE__*/ m(N, {
                                                    className: `framer-149szhf-container`,
                                                    "data-code-component-plugin-id": `api`,
                                                    isAuthoredByUser: !0,
                                                    nodeId: `RXVHPtdxs`,
                                                    scopeId: `Nx03CcVnU`,
                                                    children: /*#__PURE__*/ m(Fe, {
                                                      height: `100%`,
                                                      id: `RXVHPtdxs`,
                                                      image: In(c),
                                                      layoutId: `RXVHPtdxs`,
                                                      line: t,
                                                      link: ``,
                                                      ratio: ze.QG5Si_vb8?.(o, s),
                                                      services: i,
                                                      style: {
                                                        height: `100%`,
                                                        width: `100%`,
                                                      },
                                                      title: a,
                                                      video: e,
                                                      width: `100%`,
                                                    }),
                                                  }),
                                                }),
                                              }),
                                            },
                                            n
                                          )
                                        )
                                      ),
                                    }),
                                }),
                              }),
                            }),
                          }),
                          __hasUpcomingEvents() &&
                            /*#__PURE__*/ h(`a`, {
                              className: `masshaw-home-events-chip`,
                              href: `/events`,
                              "aria-label": __hasLiveNowEvent() ? `Live now — view upcoming events` : `Upcoming events`,
                              children: [
                                /*#__PURE__*/ m(`span`, {
                                  className: `masshaw-home-events-dot`,
                                  "aria-hidden": `true`,
                                }),
                                /*#__PURE__*/ m(`span`, {
                                  children: __hasLiveNowEvent() ? `Live now` : `Upcoming events`,
                                }),
                                /*#__PURE__*/ m(`span`, {
                                  className: `masshaw-home-events-arrow`,
                                  "aria-hidden": `true`,
                                  children: `↗`,
                                }),
                              ],
                            }),
                        ],
                      }),
                    }),
                  ],
                }),
                /*#__PURE__*/ m(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (Un = [
        `.framer-vBlo5.framer-1odhk34, .framer-vBlo5 .framer-1odhk34 { display: block; }`,
        `.framer-vBlo5.framer-1op3zfg { align-content: center; align-items: center; background-color: var(--token-e86be319-df32-4c2f-86ba-c8055700726a); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1200px; }`,
        `.framer-vBlo5 .framer-ya3jsl { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-vBlo5 .framer-1y90f32 { background: radial-gradient(75% 45% at 50% 0%, rgba(82, 107, 62, 0.14), transparent 70%), linear-gradient(90deg, transparent calc(20% - 1px), rgba(7, 9, 7, 0.92) 20%, transparent calc(20% + 1px), transparent calc(80% - 1px), rgba(7, 9, 7, 0.92) 80%, transparent calc(80% + 1px)), var(--token-e86be319-df32-4c2f-86ba-c8055700726a); flex: none; height: 100vh; height: 100dvh; min-height: 560px; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 100%; }`,
        `.framer-vBlo5 .framer-1bsijs5-container, .framer-vBlo5 .framer-7olvhu-container, .framer-vBlo5 .framer-dgid42-container { flex: none; height: 100%; left: 0px; position: absolute; top: 0px; width: 100%; }`,
        `.framer-vBlo5 .framer-birynh { align-content: center; align-items: center; bottom: 0px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 36px; justify-content: center; left: 0px; padding: 0px; position: absolute; right: 0px; top: 0px; z-index: 1; }`,
        `.framer-vBlo5 .framer-l2xuq7 { background: radial-gradient(70% 38% at 100% 0%, rgba(139, 167, 106, 0.15), rgba(82, 107, 62, 0.06) 48%, transparent 82%), linear-gradient(180deg, #141914 0%, #101410 56%, #080A08 100%); box-shadow: inset 36px 0 64px rgba(7, 9, 7, 0.72), inset 0 18px 40px rgba(7, 9, 7, 0.65), inset -1px 0 0 rgba(139, 167, 106, 0.14); flex: none; height: 80%; left: 0px; overflow: var(--overflow-clip-fallback, clip); position: absolute; top: 0px; width: 50%; }`,
        ``,
        `.framer-vBlo5 .framer-1vylsz9 { align-content: center; align-items: center; bottom: 0px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 18px; justify-content: center; left: 0px; padding: 0px; position: absolute; top: 0px; width: 200%; }`,
        `.framer-vBlo5 .framer-gxg7jp, .framer-vBlo5 .framer-wegpvv { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 796px; z-index: 2; }`,
        `.framer-vBlo5 .framer-1ju1a1y, .framer-vBlo5 .framer-1y052xx { --framer-text-wrap-override: balance; flex: none; height: auto; position: relative; text-shadow: 0 2px 26px rgba(0, 0, 0, 0.48); width: 100%; }`,
        `.framer-vBlo5 .framer-mz2po2 { background-color: var(--token-02d66031-c8b0-4178-a549-ddc382c6c676); bottom: 0px; flex: none; opacity: 0.35; position: absolute; right: 0px; top: 0px; width: 1px; }`,
        `.framer-vBlo5 .framer-1l06lrz { background: radial-gradient(70% 38% at 0% 0%, rgba(139, 167, 106, 0.15), rgba(82, 107, 62, 0.06) 48%, transparent 82%), linear-gradient(180deg, #141914 0%, #101410 56%, #080A08 100%); box-shadow: inset -36px 0 64px rgba(7, 9, 7, 0.72), inset 0 18px 40px rgba(7, 9, 7, 0.65), inset 1px 0 0 rgba(139, 167, 106, 0.14); flex: none; height: 80%; overflow: var(--overflow-clip-fallback, clip); position: absolute; right: 0px; top: 0px; width: 50%; }`,
        ``,
        `.framer-vBlo5 .framer-1ofzz56 { align-content: center; align-items: center; bottom: 0px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 18px; justify-content: center; padding: 0px; position: absolute; right: 0px; top: 0px; width: 200%; }`,
        `.framer-vBlo5 .framer-1ni1k8q { background-color: var(--token-02d66031-c8b0-4178-a549-ddc382c6c676); bottom: 0px; flex: none; left: 0px; opacity: 0.35; position: absolute; top: 0px; width: 1px; }`,
        `.framer-vBlo5 .framer-1ds770i { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 80%; justify-content: center; left: 0px; padding: 0px; pointer-events: none; position: absolute; right: 0px; top: 0px; }`,
        `.framer-vBlo5 .framer-1gfv43o { align-content: center; align-items: center; background-color: var(--token-e86be319-df32-4c2f-86ba-c8055700726a); bottom: 0px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 22px; height: 20%; justify-content: flex-start; left: 0px; padding: 44px 16px 0px 16px; position: absolute; right: 0px; }`,
        `.framer-vBlo5 .framer-i87akg { --framer-text-wrap-override: balance; flex: none; height: auto; max-width: 640px; opacity: 0.82; position: relative; width: 100%; }`,
        `.framer-vBlo5 .framer-19ehy7y { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 14px; height: min-content; justify-content: flex-start; left: 0px; padding: 0px; position: absolute; right: 0px; top: -15px; z-index: 3; }`,
        `.framer-vBlo5 .framer-1u5w5j8 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; padding: 0px; position: relative; width: min-content; }`,
        `.framer-vBlo5 .framer-1x6corn-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-vBlo5 .framer-1009u16 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 1px; justify-content: flex-start; left: 0px; overflow: var(--overflow-clip-fallback, clip); padding: 0px; pointer-events: none; position: absolute; top: 0px; width: 1px; }`,
        `.framer-vBlo5 .framer-gnytut { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 200px; }`,
        `.framer-vBlo5 .framer-149szhf-container { flex: none; height: 40px; position: relative; width: 100%; }`,
        `.framer-vBlo5 .framer-1sj5u9r-container { bottom: 60px; flex: none; height: auto; position: fixed; right: 20px; width: 160px; z-index: 10; }`,
        `.framer-vBlo5 .masshaw-home-events-chip { position: fixed; right: max(clamp(20px, 2.5vw, 32px), env(safe-area-inset-right)); bottom: max(clamp(20px, 2.8vh, 30px), env(safe-area-inset-bottom)); z-index: 9; display: inline-flex; align-items: center; gap: 12px; min-height: 44px; padding: 12px 19px; border-radius: 5px; background: rgba(18, 22, 18, 0.94); border: 1px solid #454E42; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.05); color: #F5F5F3; font-family: "Inter Display", "Inter Display Placeholder", sans-serif; font-size: 13.5px; font-weight: 500; letter-spacing: -0.01em; line-height: 1; text-decoration: none; white-space: nowrap; -webkit-tap-highlight-color: transparent; -webkit-user-select: none; user-select: none; touch-action: manipulation; transition: border-color 0.22s ease, background-color 0.22s ease, color 0.22s ease; }`,
        `.framer-vBlo5 .masshaw-home-events-chip:hover, .framer-vBlo5 .masshaw-home-events-chip:focus-visible { border-color: #B2D96B; background: rgba(24, 29, 23, 0.96); color: #FFFFFF; outline: none; }`,
        `.framer-vBlo5 .masshaw-home-events-chip:focus-visible { outline: 2px solid #B2D96B; outline-offset: 3px; }`,
        `.framer-vBlo5 .masshaw-home-events-dot { position: relative; width: 12px; height: 12px; border-radius: 999px; background: #FF263B; opacity: 1; flex: none; }`,
        `.framer-vBlo5 .masshaw-home-events-dot::after { content: ""; position: absolute; inset: 0; border-radius: 999px; border: 1.5px solid #FF263B; opacity: 0; transform: scale(1); animation: masshaw-home-ev-pulse 1.9s cubic-bezier(0.22, 1, 0.36, 1) infinite; pointer-events: none; }`,
        `@keyframes masshaw-home-ev-pulse { 0% { opacity: 0.72; transform: scale(1); } 80% { opacity: 0; transform: scale(2.05); } 100% { opacity: 0; transform: scale(2.05); } }`,
        `.framer-vBlo5 .masshaw-home-events-arrow { color: #B2D96B; font-size: 13px; line-height: 1; transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1); }`,
        `.framer-vBlo5 .masshaw-home-events-chip:hover .masshaw-home-events-arrow { transform: translate(2px, -2px); }`,
        `@media (max-width: 809.98px) { .framer-vBlo5 .masshaw-home-events-chip { right: auto; left: 50%; transform: translateX(-50%); bottom: max(20px, env(safe-area-inset-bottom)); min-height: 44px; padding: 12px 17px; gap: 11px; font-size: 13px; max-width: calc(100vw - 32px - env(safe-area-inset-left) - env(safe-area-inset-right)); } .framer-vBlo5 .masshaw-home-events-dot { width: 10px; height: 10px; } .framer-vBlo5 .masshaw-home-events-arrow { font-size: 12.5px; } }`,
        `@media (prefers-reduced-motion: reduce) { .framer-vBlo5 .masshaw-home-events-dot::after { animation: none !important; opacity: 0 !important; } .framer-vBlo5 .masshaw-home-events-chip, .framer-vBlo5 .masshaw-home-events-arrow { transition: none !important; } }`,
        ...ve,
        ...Se,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-vBlo5.framer-1op3zfg { width: 810px; } .framer-vBlo5 .framer-birynh { gap: 32px; } .framer-vBlo5 .framer-gxg7jp, .framer-vBlo5 .framer-wegpvv { width: 612px; }}`,
        `@media (max-width: 809.98px) { .framer-vBlo5.framer-1op3zfg { width: 100%; } .framer-vBlo5 .framer-birynh { gap: 26px; } .framer-vBlo5 .framer-l2xuq7, .framer-vBlo5 .framer-1l06lrz, .framer-vBlo5 .framer-1ds770i { height: 76%; } .framer-vBlo5 .framer-gxg7jp, .framer-vBlo5 .framer-wegpvv { width: 342px; } .framer-vBlo5 .framer-1gfv43o { gap: 16px; height: 24%; padding: 38px 18px 0px 18px; } .framer-vBlo5 .framer-1sj5u9r-container { width: 140px; }}`,
      ]),
      ($ = k(Hn, Un, `framer-vBlo5`)),
      ($.displayName = `Home`),
      ($.defaultProps = { height: 1e3, width: 1200 }),
      A(
        $,
        [
          {
            explicitInter: !0,
            fonts: [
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
          ...hn,
          ...bn,
          ...xn,
          ...Sn,
          ...On,
          ...kn,
          ...D(ye),
          ...D(Ce),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      ($.loader = {
        load: (e, t) => {
          let n = t.locale,
            r = t.priority,
            i = M.get(Ln(), n, r);
          return I([() => i.preload(), () => y(we, {}, t), () => y(Q, {}, t)], t);
        },
      }),
      (Wn = {
        exports: {
          default: {
            type: `reactComponent`,
            name: `FramerNx03CcVnU`,
            slots: [],
            annotations: {
              framerComponentViewportWidth: `true`,
              framerIntrinsicHeight: `1000`,
              framerDisplayContentsDiv: `false`,
              framerImmutableVariables: `true`,
              framerResponsiveScreen: `true`,
              framerAutoSizeImages: `true`,
              framerScrollSections: `false`,
              framerContractVersion: `1`,
              framerLayoutTemplateFlowEffect: `true`,
              framerResolvesOwnDefaults: `true`,
              framerAcceptsLayoutTemplate: `true`,
              framerIntrinsicWidth: `1200`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"KSuiYtjgG":{"layout":["fixed","auto"]},"Q4QhPLCnN":{"layout":["fixed","auto"]}}}`,
              framerColorSyntax: `true`,
            },
          },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
Gn();
export { Wn as __FramerMetadata__, $ as default, jn as queryParamNames };
//# sourceMappingURL=5_28-1dCEwX3qAqF4JF-jNKILVOKFsrMpYcoDbL5FVs.Dd9snOZl.mjs.map
