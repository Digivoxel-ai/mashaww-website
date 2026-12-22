import { j as D } from "chunk-FQETWL26.mjs";
import { re as T } from "chunk-N4P4AHA5.mjs";
import { pb as P } from "chunk-Z5S2ICRW.mjs";
import { Hl as I } from "chunk-QQ7ZD33I.mjs";
import { rk as L } from "chunk-XAKG44N2.mjs";
import { a as C, b as R } from "chunk-E7PR4ZSL.mjs";
import { a as H } from "chunk-PLZKQ22A.mjs";
import { a as B } from "chunk-T734EZSO.mjs";
import { b as x } from "chunk-R4EK2ZR6.mjs";
import { b as K } from "chunk-MCCTKWMM.mjs";
import { a as k } from "chunk-DM7M2GK3.mjs";
import { e as v } from "chunk-XYSTJFVA.mjs";
import { h as M } from "chunk-TQFBGWTJ.mjs";
import { b as A } from "chunk-UF2F6AK6.mjs";
import { c as p } from "chunk-AYNVEX5D.mjs";
import { a as m } from "chunk-2FCXHKEL.mjs";
import { a as b } from "chunk-SWYZG2NI.mjs";
import { e as i } from "chunk-WLHSDIGQ.mjs";
var u = i(m());
function Q(e) {
  return (0, u.jsxs)("svg", {
    role: "presentation",
    xmlns: "http://www.w3.org/2000/svg",
    width: "12",
    height: "12",
    fill: "none",
    ...e,
    children: [
      (0, u.jsx)("path", {
        d: "M 1.5 1.5 C 1.5 0.948 1.948 0.5 2.5 0.5 C 4.231 0.5 7.769 0.5 9.5 0.5 C 10.052 0.5 10.5 0.948 10.5 1.5 C 10.5 2.749 10.5 4.969 10.5 7 C 10.5 9.485 8.485 11.5 6 11.5 C 6 11.5 6 11.5 5.999 11.5 C 3.514 11.5 1.5 9.486 1.5 7.001 C 1.5 4.969 1.5 2.749 1.5 1.5 Z",
        fill: "transparent",
        stroke: "currentColor",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
      (0, u.jsx)("path", { d: "M 2 3 L 10 3", fill: "transparent", stroke: "currentColor" }),
    ],
  });
}
var w = i(m());
function Y() {
  return (0, w.jsx)("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "12",
    height: "12",
    fill: "none",
    "aria-hidden": "true",
    children: (0, w.jsx)("path", {
      d: "M 5.25 0 C 6.7 0 8.012 0.588 8.962 1.538 C 9.912 2.488 10.5 3.8 10.5 5.25 C 10.5 6.7 9.912 8.012 8.962 8.962 C 8.012 9.912 6.7 10.5 5.25 10.5 C 3.8 10.5 2.488 9.912 1.538 8.962 C 0.588 8.012 0 6.7 0 5.25 C 0 3.8 0.588 2.488 1.538 1.538 C 2.013 1.063 2.578 0.678 3.206 0.413 C 3.835 0.147 4.525 0 5.25 0 Z",
      transform: "translate(0.75 0.75) rotate(-18 5.25 5.25)",
      fill: "transparent",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeDasharray: "3.3, 3.3",
    }),
  });
}
var a = i(b(), 1);
var f = [],
  c = [];
function oe(e) {
  (0, a.useEffect)(
    () => (
      (f = [e, ...f]),
      () => {
        f = f.filter((r) => r !== e);
      }
    ),
    [e]
  );
}
function se(e) {
  (0, a.useEffect)(
    () => (
      (c = [e, ...c]),
      () => {
        c = c.filter((r) => r !== e);
      }
    ),
    [e]
  );
}
function ie({ globalKeyBindings: e }) {
  let r = (0, a.useCallback)(
      (t) => {
        if (!(t instanceof KeyboardEvent)) return;
        let s = e.get(t);
        s && (M("keyboard_shortcut", { shortcut: K(t) }), s.action(t));
      },
      [e]
    ),
    n = (0, a.useCallback)(async (t) => {
      if (!x(t) && t.clipboardData) {
        for (let s of c) if ((await s(t), t.defaultPrevented)) return;
        v(t.type, { event: t });
      }
    }, []),
    o = (0, a.useCallback)(async (t) => {
      if (!t.defaultPrevented) {
        for (let s of f) if ((await s(t), t.defaultPrevented)) return;
        v(t.type, { event: t });
      }
    }, []);
  (0, a.useEffect)(
    () => (
      window.addEventListener("keydown", r),
      window.addEventListener("copy", n, !0),
      window.addEventListener("cut", n, !0),
      window.addEventListener("paste", o, !0),
      window.addEventListener("wheel", O, { passive: !1 }),
      window.addEventListener("touchmove", N, { passive: !1 }),
      () => {
        (window.removeEventListener("keydown", r),
          window.removeEventListener("copy", n, !0),
          window.removeEventListener("cut", n, !0),
          window.removeEventListener("paste", o, !0),
          window.removeEventListener("wheel", O),
          window.removeEventListener("touchmove", N));
      }
    ),
    [r, o, n]
  );
}
function N(e) {
  e.touches.length > 1 && (e.preventDefault(), e.stopPropagation());
}
function O(e) {
  !e.defaultPrevented && e.ctrlKey && e.preventDefault();
}
var g = i(b());
var l = i(m()),
  V = 10 ** 7,
  fe = g.default.memo(
    g.default.forwardRef(function (
      { value: r, onChange: n, min: o, max: t, step: s = 1, enabled: G = !0, large: W = !1, ...Z },
      j
    ) {
      let y = !0,
        h = !0,
        { smallNudgeIncrement: z, largeNudgeIncrement: F } = g.default.useContext(k),
        E = s === "nudge" ? z : s,
        U = s === "nudge" ? F : E * 10,
        S = (_, q) => {
          let J = q.shiftKey ? U : E,
            d = p(r) ? r + _ * (J || 1) : 0;
          (p(o) && (d = Math.max(d, o)),
            p(t) && (d = Math.min(d, t)),
            (d = Math.round(d * V) / V),
            n(d));
        };
      return (
        p(r) && (p(o) && (y = r > o), p(t) && (h = r < t)),
        (0, l.jsxs)(R, {
          ...Z,
          large: W,
          enabled: G,
          ref: j,
          children: [
            (0, l.jsx)(C, {
              identifier: -1,
              title: "Decrease",
              selected: !1,
              onSelect: S,
              enabled: y,
              children: (0, l.jsx)(B, {}),
            }),
            (0, l.jsx)(C, {
              identifier: 1,
              title: "Increase",
              selected: !1,
              onSelect: S,
              enabled: h,
              children: (0, l.jsx)(H, {}),
            }),
          ],
        })
      );
    })
  );
function Se(e, r = L) {
  let n = A();
  return D(["Tree", "ActiveBundle"], () => P(I(n.stores.treeStore), n.componentLoader, e, r), [
    e,
    r,
  ]);
}
function Le(e, r = "small") {
  let n = T();
  if (!n) return e;
  let o = n(e, { preferredSize: r });
  return o || e;
}
export { Q as a, Y as b, Le as c, oe as d, se as e, ie as f, fe as g, Se as h };
//# sourceMappingURL=chunk-JZUP636Z.mjs.map
