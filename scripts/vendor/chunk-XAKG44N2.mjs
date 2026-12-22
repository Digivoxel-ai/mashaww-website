import {
  C as Ur,
  I as ws,
  f as Ps,
  h as Rt,
  i as ve,
  p as vs,
  q as ke,
  z as zn,
} from "chunk-WMCF65Q5.mjs";
import { a as Ct, b as Cs, g as U, h as On } from "chunk-WCKYYOJP.mjs";
import { a as xs, b as ae, i as Ls, j as te } from "chunk-5W6CTXDC.mjs";
import { c as Ms, f as Nt } from "chunk-UG4USCCD.mjs";
import { a as Ds } from "chunk-2SJNZB5P.mjs";
import { a as Wn, b as Ve, c as $f } from "chunk-7YPPWLDH.mjs";
import { Ne as Ce, Ob as Ss, nf as Ns, pd as Rs, xf as et, zb as Vs } from "chunk-DPHJW6UJ.mjs";
import {
  A as We,
  b as Qe,
  c as gs,
  d as ee,
  e as Oe,
  f as En,
  g as q,
  i as Tt,
  j as bs,
  u as Ts,
  z as Vt,
} from "chunk-UZPM4XYH.mjs";
import { a as Zt, b as St } from "chunk-WRBBN7SY.mjs";
import { a as ce } from "chunk-YVT73FKN.mjs";
import { i as ks } from "chunk-NUYGXFFU.mjs";
import { a as Hn } from "chunk-MSHSIAEI.mjs";
import { a as Fn } from "chunk-UZNETSBG.mjs";
import { b as Is } from "chunk-5WL5Y35Q.mjs";
import { b as Y } from "chunk-AYNVEX5D.mjs";
import { a as oe } from "chunk-2FCXHKEL.mjs";
import { a as ne } from "chunk-SWYZG2NI.mjs";
import { o as fs } from "chunk-GOW3KLRM.mjs";
import { j as Je } from "chunk-ZXPZRVKN.mjs";
import { i as ls, k as us, m as ds, n as Ze, q as cs, t as ps } from "chunk-7TIAP3O4.mjs";
import {
  a as Q,
  b as f,
  f as N,
  g as T,
  h as ms,
  j as _,
  p as v,
  r as ys,
  s as Te,
  v as hs,
} from "chunk-ARJ7WQTJ.mjs";
import { b as S, c as z } from "chunk-4JY5UMT2.mjs";
import { c as ss, e as A } from "chunk-WLHSDIGQ.mjs";
var pf = ss((j) => {
  "use strict";
  var Ma = Symbol.for("react.element"),
    Aa = Symbol.for("react.portal"),
    br = Symbol.for("react.fragment"),
    Tr = Symbol.for("react.strict_mode"),
    Cr = Symbol.for("react.profiler"),
    Vr = Symbol.for("react.provider"),
    Sr = Symbol.for("react.context"),
    RC = Symbol.for("react.server_context"),
    Rr = Symbol.for("react.forward_ref"),
    Nr = Symbol.for("react.suspense"),
    Pr = Symbol.for("react.suspense_list"),
    vr = Symbol.for("react.memo"),
    kr = Symbol.for("react.lazy"),
    NC = Symbol.for("react.offscreen"),
    cf;
  cf = Symbol.for("react.module.reference");
  function Pe(e) {
    if (typeof e == "object" && e !== null) {
      var t = e.$$typeof;
      switch (t) {
        case Ma:
          switch (((e = e.type), e)) {
            case br:
            case Cr:
            case Tr:
            case Nr:
            case Pr:
              return e;
            default:
              switch (((e = e && e.$$typeof), e)) {
                case RC:
                case Sr:
                case Rr:
                case kr:
                case vr:
                case Vr:
                  return e;
                default:
                  return t;
              }
          }
        case Aa:
          return t;
      }
    }
  }
  j.ContextConsumer = Sr;
  j.ContextProvider = Vr;
  j.Element = Ma;
  j.ForwardRef = Rr;
  j.Fragment = br;
  j.Lazy = kr;
  j.Memo = vr;
  j.Portal = Aa;
  j.Profiler = Cr;
  j.StrictMode = Tr;
  j.Suspense = Nr;
  j.SuspenseList = Pr;
  j.isAsyncMode = function () {
    return !1;
  };
  j.isConcurrentMode = function () {
    return !1;
  };
  j.isContextConsumer = function (e) {
    return Pe(e) === Sr;
  };
  j.isContextProvider = function (e) {
    return Pe(e) === Vr;
  };
  j.isElement = function (e) {
    return typeof e == "object" && e !== null && e.$$typeof === Ma;
  };
  j.isForwardRef = function (e) {
    return Pe(e) === Rr;
  };
  j.isFragment = function (e) {
    return Pe(e) === br;
  };
  j.isLazy = function (e) {
    return Pe(e) === kr;
  };
  j.isMemo = function (e) {
    return Pe(e) === vr;
  };
  j.isPortal = function (e) {
    return Pe(e) === Aa;
  };
  j.isProfiler = function (e) {
    return Pe(e) === Cr;
  };
  j.isStrictMode = function (e) {
    return Pe(e) === Tr;
  };
  j.isSuspense = function (e) {
    return Pe(e) === Nr;
  };
  j.isSuspenseList = function (e) {
    return Pe(e) === Pr;
  };
  j.isValidElementType = function (e) {
    return (
      typeof e == "string" ||
      typeof e == "function" ||
      e === br ||
      e === Cr ||
      e === Tr ||
      e === Nr ||
      e === Pr ||
      e === NC ||
      (typeof e == "object" &&
        e !== null &&
        (e.$$typeof === kr ||
          e.$$typeof === vr ||
          e.$$typeof === Vr ||
          e.$$typeof === Sr ||
          e.$$typeof === Rr ||
          e.$$typeof === cf ||
          e.getModuleId !== void 0))
    );
  };
  j.typeOf = Pe;
});
var mf = ss((w1, ff) => {
  "use strict";
  ff.exports = pf();
});
function Qt(e, t) {
  let o = 10 ** Math.round(Math.abs(t));
  return Math.round(e * o) / o;
}
function TS(e, t) {
  let n = e.toFixed(t);
  return t === 0 ? n : `${+n}`;
}
function Kr(e, t) {
  return t === 0 ? Math.round(e) : ((t -= t | 0), t < 0 && (t = 1 - t), Math.round(e - t) + t);
}
function As(e) {
  return Math.round(e * 2) / 2;
}
function Me(e, t) {
  return { x: e, y: t };
}
((R) => {
  ((R.isQuadrilateralPoints = (y) => y?.length === 4),
    (R.add = (...y) => y.reduce((g, V) => ({ x: g.x + V.x, y: g.y + V.y }), { x: 0, y: 0 })),
    (R.subtract = (y, g) => ({ x: y.x - g.x, y: y.y - g.y })),
    (R.multiply = (y, g) => ({ x: y.x * g, y: y.y * g })),
    (R.divide = (y, g) => ({ x: y.x / g, y: y.y / g })),
    (R.absolute = (y) => ({ x: Math.abs(y.x), y: Math.abs(y.y) })),
    (R.reverse = (y) => ({ x: y.x * -1, y: y.y * -1 })),
    (R.pixelAligned = (y, g = { x: 0, y: 0 }) => ({ x: Kr(y.x, g.x), y: Kr(y.y, g.y) })),
    (R.distance = (y, g) => {
      let V = Math.abs(y.x - g.x),
        W = Math.abs(y.y - g.y);
      return Math.sqrt(V * V + W * W);
    }),
    (R.angle = (y, g) => (Math.atan2(g.y - y.y, g.x - y.x) * 180) / Math.PI - 90),
    (R.angleFromX = (y, g) => (Math.atan2(g.y - y.y, g.x - y.x) * 180) / Math.PI),
    (R.isEqual = (y, g) => y.x === g.x && y.y === g.y),
    (R.rotationNormalizer = () => {
      let y;
      return (g) => {
        typeof y != "number" && (y = g);
        let V = y - g,
          W = Math.abs(V) + 180,
          G = Math.floor(W / 360);
        return (V < 180 && (g -= G * 360), V > 180 && (g += G * 360), (y = g), g);
      };
    }));
  function x(y, g) {
    return { x: (y.x + g.x) / 2, y: (y.y + g.y) / 2 };
  }
  R.center = x;
  function h(y) {
    let g = 0,
      V = 0;
    y.forEach((Ye) => {
      ((g += Ye.x), (V += Ye.y));
    });
    let W = g / y.length,
      G = V / y.length;
    return { x: W, y: G };
  }
  R.centroid = h;
  function b(y) {
    let g = R.centroid(y),
      V = new Map();
    for (let W = 0; W < y.length; W++) {
      let G = y[W];
      G && V.set(G, Math.atan2(G.y - g.y, G.x - g.x));
    }
    return y.sort((W, G) => (V.get(W) ?? 0) - (V.get(G) ?? 0));
  }
  R.sortClockwise = b;
})((Me ||= {}));
function Bs(e) {
  return e * (Math.PI / 180);
}
var rt = (() => {
  function e(t, n) {
    return { a: t, b: n };
  }
  return (
    (e.offset = (t, n) => {
      let o = Me.angleFromX(t.a, t.b),
        r = Bs(o),
        i = n * Math.sin(r),
        a = n * Math.cos(r);
      return e({ x: t.a.x + i, y: t.a.y - a }, { x: t.b.x + i, y: t.b.y - a });
    }),
    (e.intersection = (t, n, o) => {
      let r = t.a.x,
        i = t.a.y,
        a = t.b.x,
        s = t.b.y,
        l = n.a.x,
        u = n.a.y,
        c = n.b.x,
        m = n.b.y,
        p = (c - l) * (u - i) - (m - u) * (l - r),
        x = (c - l) * (s - i) - (m - u) * (a - r),
        h = (a - r) * (u - i) - (s - i) * (l - r);
      if ((p === 0 && x === 0) || x === 0) return null;
      let b = p / x,
        R = h / x;
      return o && (b < 0 || b > 1 || R < 0 || R > 1)
        ? null
        : { x: r + b * (a - r), y: i + b * (s - i) };
    }),
    (e.intersectionAngle = (t, n) => {
      let o = t.b.x - t.a.x,
        r = t.b.y - t.a.y,
        i = n.b.x - n.a.x,
        a = n.b.y - n.a.y;
      return Math.atan2(o * a - r * i, o * i + r * a) * (180 / Math.PI);
    }),
    (e.isOrthogonal = (t) => t.a.x === t.b.x || t.a.y === t.b.y),
    (e.perpendicular = (t, n) => {
      let o = t.a.x - t.b.x,
        r = t.a.y - t.b.y,
        i = Me(n.x - r, n.y + o);
      return e(i, n);
    }),
    (e.projectPoint = (t, n) => {
      let o = e.perpendicular(t, n);
      return e.intersection(t, o);
    }),
    (e.pointAtPercentDistance = (t, n) => {
      let o = e.distance(t),
        r = (n * o) / o;
      return { x: r * t.b.x + (1 - r) * t.a.x, y: r * t.b.y + (1 - r) * t.a.y };
    }),
    (e.distance = (t) => Me.distance(t.a, t.b)),
    e
  );
})();
var P = {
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
    fromRect: (e) => ({ x: e.left, y: e.top, width: e.right - e.left, height: e.bottom - e.top }),
    multiply: (e, t) => ({ x: e.x * t, y: e.y * t, width: e.width * t, height: e.height * t }),
    divide: (e, t) => P.multiply(e, 1 / t),
    offset: (e, t) => {
      let n = typeof t.x == "number" ? t.x : 0,
        o = typeof t.y == "number" ? t.y : 0;
      return { ...e, x: e.x + n, y: e.y + o };
    },
    inflate: (e, t) => {
      if (t === 0) return e;
      let n = 2 * t;
      return { x: e.x - t, y: e.y - t, width: e.width + n, height: e.height + n };
    },
    pixelAligned: (e) => {
      let t = Math.round(e.x),
        n = Math.round(e.y),
        o = Math.round(e.x + e.width),
        r = Math.round(e.y + e.height),
        i = Math.max(o - t, 0),
        a = Math.max(r - n, 0);
      return { x: t, y: n, width: i, height: a };
    },
    halfPixelAligned: (e) => {
      let t = Math.round(e.x * 2) / 2,
        n = Math.round(e.y * 2) / 2,
        o = Math.round((e.x + e.width) * 2) / 2,
        r = Math.round((e.y + e.height) * 2) / 2,
        i = Math.max(o - t, 1),
        a = Math.max(r - n, 1);
      return { x: t, y: n, width: i, height: a };
    },
    round: (e, t = 0) => {
      let n = Qt(e.x, t),
        o = Qt(e.y, t),
        r = Qt(e.width, t),
        i = Qt(e.height, t);
      return { x: n, y: o, width: r, height: i };
    },
    roundToOutside: (e) => {
      let t = Math.floor(e.x),
        n = Math.floor(e.y),
        o = Math.ceil(e.x + e.width),
        r = Math.ceil(e.y + e.height),
        i = Math.max(o - t, 0),
        a = Math.max(r - n, 0);
      return { x: t, y: n, width: i, height: a };
    },
    minX: (e) => e.x,
    maxX: (e) => e.x + e.width,
    minY: (e) => e.y,
    maxY: (e) => e.y + e.height,
    positions: (e) => ({
      minX: e.x,
      midX: e.x + e.width / 2,
      maxX: P.maxX(e),
      minY: e.y,
      midY: e.y + e.height / 2,
      maxY: P.maxY(e),
    }),
    center: (e) => ({ x: e.x + e.width / 2, y: e.y + e.height / 2 }),
    boundingRectFromPoints: (e) => {
      let t = 1 / 0,
        n = -1 / 0,
        o = 1 / 0,
        r = -1 / 0;
      for (let i = 0; i < e.length; i++) {
        let a = e[i];
        ((t = Math.min(t, a.x)),
          (n = Math.max(n, a.x)),
          (o = Math.min(o, a.y)),
          (r = Math.max(r, a.y)));
      }
      return { x: t, y: o, width: n - t, height: r - o };
    },
    fromPoints: (e) => {
      let [t, n, o, r] = e,
        { x: i, y: a } = t,
        s = Me.distance(t, n),
        l = Me.distance(t, r);
      return { x: i, y: a, width: s, height: l };
    },
    merge: (...e) => {
      let t = { x: Math.min(...e.map(P.minX)), y: Math.min(...e.map(P.minY)) },
        n = { x: Math.max(...e.map(P.maxX)), y: Math.max(...e.map(P.maxY)) };
      return P.fromTwoPoints(t, n);
    },
    intersection: (e, t) => {
      let n = Math.max(e.x, t.x),
        o = Math.min(e.x + e.width, t.x + t.width),
        r = Math.max(e.y, t.y),
        i = Math.min(e.y + e.height, t.y + t.height);
      return { x: n, y: r, width: o - n, height: i - r };
    },
    points: (e) => [
      { x: P.minX(e), y: P.minY(e) },
      { x: P.minX(e), y: P.maxY(e) },
      { x: P.maxX(e), y: P.minY(e) },
      { x: P.maxX(e), y: P.maxY(e) },
    ],
    pointsAtOrigin: (e) => [
      { x: 0, y: 0 },
      { x: e.width, y: 0 },
      { x: e.width, y: e.height },
      { x: 0, y: e.height },
    ],
    transform: (e, t) => {
      let { x: n, y: o } = t.transformPoint({ x: e.x, y: e.y }),
        { x: r, y: i } = t.transformPoint({ x: e.x + e.width, y: e.y }),
        { x: a, y: s } = t.transformPoint({ x: e.x + e.width, y: e.y + e.height }),
        { x: l, y: u } = t.transformPoint({ x: e.x, y: e.y + e.height }),
        c = Math.min(n, r, a, l),
        m = Math.max(n, r, a, l) - c,
        p = Math.min(o, i, s, u),
        x = Math.max(o, i, s, u) - p;
      return { x: c, y: p, width: m, height: x };
    },
    containsPoint: (e, t) =>
      !(
        t.x < P.minX(e) ||
        t.x > P.maxX(e) ||
        t.y < P.minY(e) ||
        t.y > P.maxY(e) ||
        Number.isNaN(e.x) ||
        Number.isNaN(e.y)
      ),
    containsRect: (e, t) => {
      for (let n of P.points(t)) if (!P.containsPoint(e, n)) return !1;
      return !0;
    },
    toCSS: (e) => ({
      display: "block",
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
      !(t.x >= P.maxX(e) || P.maxX(t) <= e.x || t.y >= P.maxY(e) || P.maxY(t) <= e.y),
    overlapHorizontally: (e, t) => {
      let n = P.maxX(e),
        o = P.maxX(t);
      return n > t.x && o > e.x;
    },
    overlapVertically: (e, t) => {
      let n = P.maxY(e),
        o = P.maxY(t);
      return n > t.y && o > e.y;
    },
    doesNotIntersect: (e, t) => !t.some((n) => P.intersects(n, e)),
    isEqual: (e, t) => P.equals(e, t),
    cornerPoints: (e) => {
      let t = e.x,
        n = e.x + e.width,
        o = e.y,
        r = e.y + e.height;
      return [
        { x: t, y: o },
        { x: n, y: o },
        { x: n, y: r },
        { x: t, y: r },
      ];
    },
    midPoints: (e) => {
      let t = e.x,
        n = e.x + e.width / 2,
        o = e.x + e.width,
        r = e.y,
        i = e.y + e.height / 2,
        a = e.y + e.height;
      return [
        { x: n, y: r },
        { x: o, y: i },
        { x: n, y: a },
        { x: t, y: i },
      ];
    },
    pointDistance: (e, t) => {
      let n = 0,
        o = 0;
      return (
        t.x < e.x ? (n = e.x - t.x) : t.x > P.maxX(e) && (n = t.x - P.maxX(e)),
        t.y < e.y ? (o = e.y - t.y) : t.y > P.maxY(e) && (o = t.y - P.maxY(e)),
        Me.distance({ x: n, y: o }, { x: 0, y: 0 })
      );
    },
    delta: (e, t) => {
      let n = { x: P.minX(e), y: P.minY(e) },
        o = { x: P.minX(t), y: P.minY(t) };
      return { x: n.x - o.x, y: n.y - o.y };
    },
    withMinSize: (e, t) => {
      let { width: n, height: o } = t,
        r = e.width - n,
        i = e.height - o;
      return {
        width: Math.max(e.width, n),
        height: Math.max(e.height, o),
        x: e.width < n ? e.x + r / 2 : e.x,
        y: e.height < o ? e.y + i / 2 : e.y,
      };
    },
    anyPointsOutsideRect: (e, t) => {
      let n = P.minX(e),
        o = P.minY(e),
        r = P.maxX(e),
        i = P.maxY(e);
      for (let a of t) if (a.x < n || a.x > r || a.y < o || a.y > i) return !0;
      return !1;
    },
    edges: (e) => {
      let [t, n, o, r] = P.cornerPoints(e);
      return [rt(t, n), rt(n, o), rt(o, r), rt(r, t)];
    },
    rebaseRectOnto: (e, t, n, o) => {
      let r = { ...e };
      switch (n) {
        case "bottom":
        case "top":
          switch (o) {
            case "start":
              r.x = t.x;
              break;
            case "center":
              r.x = t.x + t.width / 2 - e.width / 2;
              break;
            case "end":
              r.x = t.x + t.width - e.width;
              break;
            default:
              We(o);
          }
          break;
        case "left":
          r.x = t.x - e.width;
          break;
        case "right":
          r.x = t.x + t.width;
          break;
        default:
          We(n);
      }
      switch (n) {
        case "left":
        case "right":
          switch (o) {
            case "start":
              r.y = t.y;
              break;
            case "center":
              r.y = t.y + t.height / 2 - e.height / 2;
              break;
            case "end":
              r.y = t.y + t.height - e.height;
              break;
            default:
              We(o);
          }
          break;
        case "top":
          r.y = t.y - e.height;
          break;
        case "bottom":
          r.y = t.y + t.height;
          break;
        default:
          We(n);
      }
      return r;
    },
    constrain: (e, t) => {
      if (!t) return e;
      let n = Math.max(e.y, t.y);
      n = Math.min(n, t.y + t.height - e.height);
      let o = Math.max(e.x, t.x);
      return (
        (o = Math.min(o, t.x + t.width - e.width)),
        { x: o, y: n, width: e.width, height: e.height }
      );
    },
    closestEdge: (e, t) => {
      let n = P.center(e),
        o = rt(t, n),
        r = P.edges(e);
      for (let i = 0; i < r.length; i++) {
        let a = r[i];
        if (a && rt.intersection(o, a, !0)) {
          let s = Es[i];
          return (Vt(s, () => `Invalid edge name: ${JSON.stringify(Es)}`), { edge: a, name: s });
        }
      }
    },
    closestRect: (e, t) => {
      let n = 0,
        o = e[0];
      Vt(o, "Rect array is empty");
      let r = P.pointDistance(o, t);
      for (let i = 1; i < e.length; i += 1) {
        let a = e[i];
        Vt(a);
        let s = P.pointDistance(a, t);
        if ((s < r && ((n = i), (o = a), (r = s)), r === 0)) break;
      }
      return { rect: o, index: n };
    },
  },
  Es = ["top", "right", "bottom", "left"];
function Fs(e, t, n) {
  let o = n ? `, use ${n} instead` : "",
    r = `Deprecation warning: ${e} will be removed in version ${t}${o}.`;
  xs(r);
}
var Gn = class {
  observers = new Set();
  transactions = {};
  add(t) {
    this.observers.add(t);
    let n = !1;
    return () => {
      n || ((n = !0), this.remove(t));
    };
  }
  remove(t) {
    this.observers.delete(t);
  }
  notify(t, n) {
    if (n) {
      let o = this.transactions[n] || t;
      ((o.value = t.value), (this.transactions[n] = o));
    } else this.callObservers(t);
  }
  finishTransaction(t) {
    let n = this.transactions[t];
    return (delete this.transactions[t], this.callObservers(n, t));
  }
  callObservers(t, n) {
    let o = [];
    return (
      new Set(this.observers).forEach((r) => {
        typeof r == "function" ? r(t, n) : (r.update(t, n), o.push(r.finish));
      }),
      o
    );
  }
};
var re = (() => {
    function e(t) {
      return (
        Fs(
          "Animatable()",
          "2.0.0",
          "the new animation API (https://www.framer.com/api/animation/)"
        ),
        Ae(t) ? t : new $r(t)
      );
    }
    return (
      (e.transaction = (t) => {
        let n = Math.random(),
          o = new Set();
        t((a, s) => {
          (a.set(s, n), o.add(a));
        }, n);
        let i = [];
        (o.forEach((a) => {
          i.push(...a.finishTransaction(n));
        }),
          i.forEach((a) => {
            a(n);
          }));
      }),
      (e.getNumber = (t, n = 0) => e.get(t, n)),
      (e.get = (t, n) => (t == null ? n : Ae(t) ? t.get() : t)),
      (e.objectToValues = (t) => {
        if (!t) return t;
        let n = {};
        for (let o in t) {
          let r = t[o];
          Ae(r) ? (n[o] = r.get()) : (n[o] = r);
        }
        return n;
      }),
      e
    );
  })(),
  Os = "onUpdate",
  Ws = "finishTransaction";
function Ae(e) {
  return (
    e !== null &&
    typeof e == "object" &&
    Os in e &&
    e[Os] instanceof Function &&
    Ws in e &&
    e[Ws] instanceof Function
  );
}
function qf(e, t) {
  return {
    interpolate(n, o) {
      let r = n.get(),
        i = o.get(),
        a = re(r);
      return (s) => {
        let l = t.interpolate(r, i)(s);
        return (a.set(l), a);
      };
    },
    difference(n, o) {
      let r = n.get();
      return t.difference(r, o.get());
    },
  };
}
var $r = class {
  constructor(t) {
    this.value = t;
  }
  value;
  observers = new Gn();
  static interpolationFor(t, n) {
    if (Ae(t)) return qf(t, n);
  }
  get() {
    return this.value;
  }
  set(t, n) {
    let o = this.value;
    (Ae(t) && (t = t.get()), (this.value = t));
    let r = { value: t, oldValue: o };
    this.observers.notify(r, n);
  }
  finishTransaction(t) {
    return this.observers.finishTransaction(t);
  }
  onUpdate(t) {
    return this.observers.add(t);
  }
};
function Xf(e) {
  return !e || (!Object.keys(e).length && e.constructor === Object);
}
function jn(e) {
  return typeof e != "string" && typeof e != "number";
}
function _n(e) {
  return e !== null && typeof e < "u" && typeof e != "boolean" && !Xf(e);
}
function k(e) {
  return Number.isFinite(e);
}
function zS(e) {
  return k(e) ? e : void 0;
}
var qS = {
    left: null,
    right: null,
    top: null,
    bottom: null,
    centerX: "50%",
    centerY: "50%",
    aspectRatio: null,
    parentSize: null,
    width: 100,
    height: 100,
  },
  Kn = ((a) => (
    (a[(a.FixedNumber = 0)] = "FixedNumber"),
    (a[(a.Percentage = 1)] = "Percentage"),
    (a[(a.Auto = 2)] = "Auto"),
    (a[(a.FractionOfFreeSpace = 3)] = "FractionOfFreeSpace"),
    (a[(a.Viewport = 4)] = "Viewport"),
    (a[(a.FitImage = 5)] = "FitImage"),
    a
  ))(Kn || {});
function Pt(e) {
  return Tt(e) ? !1 : e === 2 || e === 5;
}
function XS(e) {
  return !(!_n(e) || !jn(e));
}
var qr = {
  quickfix: (e) => (
    (Pt(e.widthType) || Pt(e.heightType)) && (e.aspectRatio = null),
    k(e.aspectRatio) &&
      (e.left && e.right && (e.widthType = 0),
      e.top && e.bottom && (e.heightType = 0),
      e.left && e.right && e.top && e.bottom && (e.bottom = !1),
      e.widthType !== 0 && e.heightType !== 0 && (e.heightType = 0)),
    e.left &&
      e.right &&
      ((e.fixedSize || Pt(e.widthType) || k(e.maxWidth)) && (e.right = !1), (e.widthType = 0)),
    e.top &&
      e.bottom &&
      ((e.fixedSize || Pt(e.heightType) || k(e.maxHeight)) && (e.bottom = !1), (e.heightType = 0)),
    e
  ),
};
function en(e) {
  if (typeof e == "string") {
    let t = e.trim();
    if (t === "auto") return 2;
    if (t.endsWith("fr")) return 3;
    if (t.endsWith("%")) return 1;
    if (t.endsWith("vw") || t.endsWith("vh")) return 4;
  }
  return 0;
}
var Xr = {
    fromProperties: (e) => {
      let {
          left: t,
          right: n,
          top: o,
          bottom: r,
          width: i,
          height: a,
          centerX: s,
          centerY: l,
          aspectRatio: u,
          autoSize: c,
        } = e,
        m = qr.quickfix({
          left: k(t) || Ae(t),
          right: k(n) || Ae(n),
          top: k(o) || Ae(o),
          bottom: k(r) || Ae(r),
          widthType: en(i),
          heightType: en(a),
          aspectRatio: u || null,
          fixedSize: c === !0,
        }),
        p = null,
        x = null,
        h = 0,
        b = 0;
      if (m.widthType !== 0 && typeof i == "string") {
        let g = parseFloat(i);
        i.endsWith("fr") ? ((h = 3), (p = g)) : i === "auto" ? (h = 2) : ((h = 1), (p = g / 100));
      } else i !== void 0 && typeof i != "string" && (p = re.getNumber(i));
      if (m.heightType !== 0 && typeof a == "string") {
        let g = parseFloat(a);
        a.endsWith("fr")
          ? ((b = 3), (x = g))
          : a === "auto"
            ? (b = 2)
            : ((b = 1), (x = parseFloat(a) / 100));
      } else a !== void 0 && typeof a != "string" && (x = re.getNumber(a));
      let R = 0.5,
        y = 0.5;
      return (
        s && (R = parseFloat(s) / 100),
        l && (y = parseFloat(l) / 100),
        {
          left: m.left ? re.getNumber(t) : null,
          right: m.right ? re.getNumber(n) : null,
          top: m.top ? re.getNumber(o) : null,
          bottom: m.bottom ? re.getNumber(r) : null,
          widthType: h,
          heightType: b,
          width: p,
          height: x,
          aspectRatio: m.aspectRatio || null,
          centerAnchorX: R,
          centerAnchorY: y,
        }
      );
    },
    toSize: (e, t, n, o) => {
      let r = null,
        i = null,
        a = t?.sizing ? re.getNumber(t?.sizing.width) : null,
        s = t?.sizing ? re.getNumber(t?.sizing.height) : null,
        l = zs(e.left, e.right);
      if (a && k(l)) r = a - l;
      else if (n && Pt(e.widthType)) r = n.width;
      else if (k(e.width))
        switch (e.widthType) {
          case 0:
            r = e.width;
            break;
          case 3:
            r = o ? (o.freeSpaceInParent.width / o.freeSpaceUnitDivisor.width) * e.width : null;
            break;
          case 1:
          case 4:
            a && (r = a * e.width);
            break;
          case 2:
          case 5:
            break;
          default:
            We(e.widthType);
        }
      let u = zs(e.top, e.bottom);
      if (s && k(u)) i = s - u;
      else if (n && Pt(e.heightType)) i = n.height;
      else if (k(e.height))
        switch (e.heightType) {
          case 0:
            i = e.height;
            break;
          case 3:
            i = o ? (o.freeSpaceInParent.height / o.freeSpaceUnitDivisor.height) * e.height : null;
            break;
          case 1:
          case 4:
            s && (i = s * e.height);
            break;
          case 2:
          case 5:
            break;
          default:
            We(e.heightType);
        }
      return tm(r, i, e, { height: s ?? 0, width: a ?? 0 }, t?.viewport);
    },
    toRect: (e, t = null, n = null, o = !1, r = null) => {
      let i = e.left || 0,
        a = e.top || 0,
        { width: s, height: l } = Xr.toSize(e, t, n, r),
        u = t?.positioning ?? null,
        c = u ? re.getNumber(u.width) : null,
        m = u ? re.getNumber(u.height) : null;
      (e.left !== null
        ? (i = e.left)
        : c && e.right !== null
          ? (i = c - e.right - s)
          : c && (i = e.centerAnchorX * c - s / 2),
        e.top !== null
          ? (a = e.top)
          : m && e.bottom !== null
            ? (a = m - e.bottom - l)
            : m && (a = e.centerAnchorY * m - l / 2));
      let p = { x: i, y: a, width: s, height: l };
      return o ? P.pixelAligned(p) : p;
    },
  },
  Yf = 200,
  Jf = 200;
function Un(e, t, n, o) {
  if (typeof t == "string") {
    if (t.endsWith("%") && n)
      switch (e) {
        case "maxWidth":
        case "minWidth":
          return (parseFloat(t) / 100) * n.width;
        case "maxHeight":
        case "minHeight":
          return (parseFloat(t) / 100) * n.height;
        default:
          break;
      }
    if (t.endsWith("vh")) {
      if (!o) return Zf(e);
      switch (e) {
        case "maxWidth":
        case "minWidth":
          return (parseFloat(t) / 100) * o.width;
        case "maxHeight":
        case "minHeight":
          return (parseFloat(t) / 100) * o.height;
        default:
          break;
      }
    }
    return parseFloat(t);
  }
  return t;
}
function Zf(e) {
  switch (e) {
    case "minWidth":
    case "minHeight":
      return Number.NEGATIVE_INFINITY;
    case "maxWidth":
    case "maxHeight":
      return Number.POSITIVE_INFINITY;
    default:
      We(e, "unknown constraint key");
  }
}
function Qf(e, t, n, o) {
  return (
    t.minHeight && (e = Math.max(Un("minHeight", t.minHeight, n, o), e)),
    t.maxHeight && (e = Math.min(Un("maxHeight", t.maxHeight, n, o), e)),
    e
  );
}
function em(e, t, n, o) {
  return (
    t.minWidth && (e = Math.max(Un("minWidth", t.minWidth, n, o), e)),
    t.maxWidth && (e = Math.min(Un("maxWidth", t.maxWidth, n, o), e)),
    e
  );
}
function tm(e, t, n, o, r) {
  let i = em(k(e) ? e : Yf, n, o, r),
    a = Qf(k(t) ? t : Jf, n, o, r);
  return (
    k(n.aspectRatio) &&
      n.aspectRatio > 0 &&
      (k(n.left) && k(n.right)
        ? (a = i / n.aspectRatio)
        : k(n.top) && k(n.bottom)
          ? (i = a * n.aspectRatio)
          : n.widthType !== 0
            ? (a = i / n.aspectRatio)
            : (i = a * n.aspectRatio)),
    { width: i, height: a }
  );
}
function zs(e, t) {
  return !k(e) || !k(t) ? null : e + t;
}
var O = ((D) => (
    (D.Boolean = "boolean"),
    (D.Number = "number"),
    (D.MotionValue = "motionvalue"),
    (D.Dimension = "dimension"),
    (D.String = "string"),
    (D.RichText = "richtext"),
    (D.FusedNumber = "fusednumber"),
    (D.Enum = "enum"),
    (D.SegmentedEnum = "segmentedenum"),
    (D.Color = "color"),
    (D.Image = "image"),
    (D.ResponsiveImage = "responsiveimage"),
    (D.File = "file"),
    (D.ComponentInstance = "componentinstance"),
    (D.Slot = "slot"),
    (D.Array = "array"),
    (D.EventHandler = "eventhandler"),
    (D.ChangeHandler = "changehandler"),
    (D.Transition = "transition"),
    (D.BoxShadow = "boxshadow"),
    (D.Link = "link"),
    (D.Date = "date"),
    (D.Object = "object"),
    (D.Font = "font"),
    (D.PageScope = "pagescope"),
    (D.ScrollSectionRef = "scrollsectionref"),
    (D.Ref = "ref"),
    (D.CustomCursor = "customcursor"),
    (D.Border = "border"),
    (D.Cursor = "cursor"),
    (D.Padding = "padding"),
    (D.BorderRadius = "borderradius"),
    (D.Gap = "gap"),
    (D.CollectionReference = "collectionreference"),
    (D.MultiCollectionReference = "multicollectionreference"),
    (D.TrackingId = "trackingid"),
    (D.VectorSetItem = "vectorsetitem"),
    (D.LinkRelValues = "linkrelvalues"),
    (D.Location = "location"),
    (D.SharedType = "sharedtype"),
    D
  ))(O || {}),
  nm = {
    number: !0,
    enum: !0,
    boolean: !0,
    string: !0,
    richtext: !0,
    color: !0,
    image: !0,
    responsiveimage: !0,
    file: !0,
    transition: !0,
    boxshadow: !0,
    link: !0,
    date: !0,
    array: !0,
    object: !0,
    fusednumber: !0,
    font: !0,
    pagescope: !0,
    scrollsectionref: !0,
    segmentedenum: !0,
    customcursor: !0,
    border: !0,
    cursor: !0,
    gap: !0,
    padding: !0,
    borderradius: !0,
    collectionreference: !0,
    multicollectionreference: !0,
    trackingid: !0,
    location: !0,
    vectorsetitem: !0,
    eventhandler: !0,
  };
function JS(e) {
  return e.type in nm;
}
var vt = ((d) => (
  (d.AbTestsEntityTypeRootNode = "AbTestsEntityTypeRootNode"),
  (d.AgentDragSelectTool = "AgentDragSelectTool"),
  (d.AgentPanelTool = "AgentPanelTool"),
  (d.AgentSelectTool = "AgentSelectTool"),
  (d.AgentSkillNode = "AgentSkillNode"),
  (d.AgentSkillsListNode = "AgentSkillsListNode"),
  (d.AnalyticsScopeNode = "AnalyticsScopeNode"),
  (d.AssetsEntityTypeRootNode = "AssetsEntityTypeRootNode"),
  (d.BlockquoteStylePresetNode = "BlockquoteStylePresetNode"),
  (d.BooleanShapeNode = "BooleanShapeNode"),
  (d.BoxShadow = "BoxShadow"),
  (d.BranchNode = "BranchNode"),
  (d.BranchesNode = "BranchesNode"),
  (d.CanvasNode = "CanvasNode"),
  (d.CanvasPageNode = "CanvasPageNode"),
  (d.CanvasScopeNode = "CanvasScopeNode"),
  (d.ChatTool = "ChatTool"),
  (d.CodeComponentNode = "CodeComponentNode"),
  (d.CollectionReferenceVariableEditTool = "CollectionReferenceVariableEditTool"),
  (d.CollectionItemNode = "CollectionItemNode"),
  (d.CollectionNode = "CollectionNode"),
  (d.Color = "Color"),
  (d.ColorStyleTokenListNode = "ColorStyleTokenListNode"),
  (d.ColorStyleTokenNode = "ColorStyleTokenNode"),
  (d.ComponentPresetNode = "ComponentPresetNode"),
  (d.ConicGradient = "ConicGradient"),
  (d.ContentManagementNode = "ContentManagementNode"),
  (d.ContentManagementEntityTypeRootNode = "ContentManagementEntityTypeRootNode"),
  (d.CreateCodeComponentBaseTool = "CreateCodeComponentBaseTool"),
  (d.CreateFrameBaseTool = "CreateFrameBaseTool"),
  (d.CreateShapeBaseTool = "CreateShapeBaseTool"),
  (d.CreateTextTool = "CreateTextTool"),
  (d.CustomCodeScopeNode = "CustomCodeScopeNode"),
  (d.CustomCodeNode = "CustomCodeNode"),
  (d.DatabaseListNode = "DatabaseListNode"),
  (d.DatabaseNode = "DatabaseNode"),
  (d.DatabaseTableNode = "DatabaseTableNode"),
  (d.DateVariableEditTool = "DateVariableEditTool"),
  (d.DesignPageNode = "DesignPageNode"),
  (d.DesignPageEntityTypeRootNode = "DesignPageEntityTypeRootNode"),
  (d.EntityFolderNode = "EntityFolderNode"),
  (d.EntityReferenceNode = "EntityReferenceNode"),
  (d.EnumVariableEditTool = "EnumVariableEditTool"),
  (d.ErrorListNode = "ErrorListNode"),
  (d.ErrorNode = "ErrorNode"),
  (d.ExportOptions = "ExportOptions"),
  (d.ExternalModuleNode = "ExternalModuleNode"),
  (d.ExternalModulesListNode = "ExternalModulesListNode"),
  (d.FeedbackTool = "FeedbackTool"),
  (d.FormBooleanInputNode = "FormBooleanInputNode"),
  (d.FormPlainTextInputNode = "FormPlainTextInputNode"),
  (d.FormSelectNode = "FormSelectNode"),
  (d.FrameNode = "FrameNode"),
  (d.FunnelNode = "FunnelNode"),
  (d.FunnelsEntityTypeRootNode = "FunnelsEntityTypeRootNode"),
  (d.FunnelStepActionNode = "FunnelStepActionNode"),
  (d.FunnelStepNode = "FunnelStepNode"),
  (d.GapTool = "GapTool"),
  (d.GradientColorStop = "GradientColorStop"),
  (d.GradientToolManagerTool = "GradientToolManagerTool"),
  (d.GuideMoveTool = "GuideMoveTool"),
  (d.HeaderRouteNode = "HeaderRouteNode"),
  (d.FirewallRouteNode = "FirewallRouteNode"),
  (d.AuthRouteNode = "AuthRouteNode"),
  (d.HighlightStackItemTool = "HighlightStackItemTool"),
  (d.HighlightTool = "HighlightTool"),
  (d.ImageStylePresetNode = "ImageStylePresetNode"),
  (d.InitialTool = "InitialTool"),
  (d.InlineCodeStylePresetNode = "InlineCodeStylePresetNode"),
  (d.LayoutTemplateNode = "LayoutTemplateNode"),
  (d.LineAnchorMoveTool = "LineAnchorMoveTool"),
  (d.LinearGradient = "LinearGradient"),
  (d.LinkStylePresetNode = "LinkStylePresetNode"),
  (d.LinkTool = "LinkTool"),
  (d.LoadingShieldTool = "LoadingShieldTool"),
  (d.LocalizationGlossaryNode = "LocalizationGlossaryNode"),
  (d.LocalizationGlossaryItemNode = "LocalizationGlossaryItemNode"),
  (d.LocalModuleNode = "LocalModuleNode"),
  (d.LocalModulesListNode = "LocalModulesListNode"),
  (d.MoveTool = "MoveTool"),
  (d.MutableNode = "MutableNode"),
  (d.OvalShapeNode = "OvalShapeNode"),
  (d.OverlayNode = "OverlayNode"),
  (d.PaddingTool = "PaddingTool"),
  (d.PageLinkTool = "PageLinkTool"),
  (d.PanTool = "PanTool"),
  (d.PathCurveBendTool = "PathCurveBendTool"),
  (d.PathDefaultTool = "PathDefaultTool"),
  (d.PathNode = "PathNode"),
  (d.PathSegment = "PathSegment"),
  (d.PathSegmentAdditionTool = "PathSegmentAdditionTool"),
  (d.PathSegmentHandleMoveTool = "PathSegmentHandleMoveTool"),
  (d.PathSegmentMoveTool = "PathSegmentMoveTool"),
  (d.PathSegmentSelectTool = "PathSegmentSelectTool"),
  (d.PolygonShapeNode = "PolygonShapeNode"),
  (d.PresetsListNode = "PresetsListNode"),
  (d.PreviewSettings = "PreviewSettings"),
  (d.ProxyRouteNode = "ProxyRouteNode"),
  (d.RadialGradient = "RadialGradient"),
  (d.RadiusTool = "RadiusTool"),
  (d.RecoveryTool = "RecoveryTool"),
  (d.RectangleShapeNode = "RectangleShapeNode"),
  (d.RedirectRouteNode = "RedirectRouteNode"),
  (d.ResizeTool = "ResizeTool"),
  (d.RewriteRouteNode = "RewriteRouteNode"),
  (d.RichTextEditTool = "RichTextEditTool"),
  (d.RichTextNode = "RichTextNode"),
  (d.RichTextVariableEditTool = "RichTextVariableEditTool"),
  (d.RootNode = "RootNode"),
  (d.RotateTool = "RotateTool"),
  (d.RouteNode = "RouteNode"),
  (d.RouteLocaleNode = "RouteLocaleNode"),
  (d.RouteSegmentNode = "RouteSegmentNode"),
  (d.RouteSegmentRootNode = "RouteSegmentRootNode"),
  (d.RoutesNode = "RoutesNode"),
  (d.SampleColorTool = "SampleColorTool"),
  (d.ScaleTool = "ScaleTool"),
  (d.ScopeNode = "ScopeNode"),
  (d.SelectTool = "SelectTool"),
  (d.ShaderNode = "ShaderNode"),
  (d.Shadow = "Shadow"),
  (d.ShapeContainerNode = "ShapeContainerNode"),
  (d.ShapeGroupNode = "ShapeGroupNode"),
  (d.SharedEnumListNode = "SharedEnumListNode"),
  (d.SharedEnumNode = "SharedEnumNode"),
  (d.SlotConnectTool = "SlotConnectTool"),
  (d.SlotNode = "SlotNode"),
  (d.SlotPropertyNode = "SlotPropertyNode"),
  (d.SmartComponentNode = "SmartComponentNode"),
  (d.StarShapeNode = "StarShapeNode"),
  (d.StringVariableEditTool = "StringVariableEditTool"),
  (d.StyledTextDraft = "StyledTextDraft"),
  (d.SVGNode = "SVGNode"),
  (d.TableStylePresetNode = "TableStylePresetNode"),
  (d.TestTool = "TestTool"),
  (d.TextEditTool = "TextEditTool"),
  (d.TextNode = "TextNode"),
  (d.TextStylePresetNode = "TextStylePresetNode"),
  (d.VectorSetNode = "VectorSetNode"),
  (d.VekterGradientTool = "VekterGradientTool"),
  (d.VekterPathEngine = "VekterPathEngine"),
  (d.VekterTool = "VekterTool"),
  (d.ViewportResizeTool = "ViewportResizeTool"),
  (d.WebPageNode = "WebPageNode"),
  (d.ZoomSelectTool = "ZoomSelectTool"),
  (d.ZoomTool = "ZoomTool"),
  d
))(vt || {});
function QS(e, t = class {}) {
  class n extends t {
    __class = vt[e];
    static displayName = `WithClassDiscriminatorMixin(${e})`;
  }
  return ((n.prototype.__class = e), n);
}
function eR(e, t) {
  ((e.prototype.__class = t), (e.displayName = `WithClassDiscriminatorMixin(${t})`));
}
var om = new Set(Object.keys(vt));
function Hs(e) {
  return om.has(e);
}
function Gs(e) {
  if (!Hs(e)) return !1;
  switch (e) {
    case "AnalyticsScopeNode":
    case "CanvasPageNode":
    case "CanvasScopeNode":
    case "ContentManagementNode":
    case "CustomCodeScopeNode":
    case "DesignPageNode":
    case "ErrorListNode":
    case "LayoutTemplateNode":
    case "LocalizationGlossaryNode":
    case "RoutesNode":
    case "ScopeNode":
    case "SmartComponentNode":
    case "VectorSetNode":
    case "WebPageNode":
      return !0;
    case "AbTestsEntityTypeRootNode":
    case "AgentDragSelectTool":
    case "AgentPanelTool":
    case "AgentSelectTool":
    case "AgentSkillNode":
    case "AgentSkillsListNode":
    case "BlockquoteStylePresetNode":
    case "BooleanShapeNode":
    case "BoxShadow":
    case "BranchNode":
    case "BranchesNode":
    case "CanvasNode":
    case "ChatTool":
    case "CodeComponentNode":
    case "CollectionReferenceVariableEditTool":
    case "CollectionItemNode":
    case "CollectionNode":
    case "Color":
    case "ColorStyleTokenListNode":
    case "ColorStyleTokenNode":
    case "ComponentPresetNode":
    case "ConicGradient":
    case "ContentManagementEntityTypeRootNode":
    case "CreateCodeComponentBaseTool":
    case "CreateFrameBaseTool":
    case "CreateShapeBaseTool":
    case "CreateTextTool":
    case "CustomCodeNode":
    case "DatabaseListNode":
    case "DatabaseNode":
    case "DatabaseTableNode":
    case "DateVariableEditTool":
    case "DesignPageEntityTypeRootNode":
    case "EntityFolderNode":
    case "EntityReferenceNode":
    case "AssetsEntityTypeRootNode":
    case "EnumVariableEditTool":
    case "ErrorNode":
    case "ExportOptions":
    case "ExternalModuleNode":
    case "ExternalModulesListNode":
    case "FeedbackTool":
    case "AuthRouteNode":
    case "FirewallRouteNode":
    case "FormBooleanInputNode":
    case "FormPlainTextInputNode":
    case "FormSelectNode":
    case "FrameNode":
    case "FunnelNode":
    case "FunnelsEntityTypeRootNode":
    case "FunnelStepActionNode":
    case "FunnelStepNode":
    case "GapTool":
    case "GradientColorStop":
    case "GradientToolManagerTool":
    case "GuideMoveTool":
    case "HeaderRouteNode":
    case "HighlightStackItemTool":
    case "HighlightTool":
    case "ImageStylePresetNode":
    case "InitialTool":
    case "InlineCodeStylePresetNode":
    case "LineAnchorMoveTool":
    case "LinearGradient":
    case "LinkStylePresetNode":
    case "LinkTool":
    case "LoadingShieldTool":
    case "LocalizationGlossaryItemNode":
    case "LocalModuleNode":
    case "LocalModulesListNode":
    case "MoveTool":
    case "MutableNode":
    case "OvalShapeNode":
    case "OverlayNode":
    case "PaddingTool":
    case "PageLinkTool":
    case "PanTool":
    case "PathCurveBendTool":
    case "PathDefaultTool":
    case "PathNode":
    case "PathSegment":
    case "PathSegmentAdditionTool":
    case "PathSegmentHandleMoveTool":
    case "PathSegmentMoveTool":
    case "PathSegmentSelectTool":
    case "PolygonShapeNode":
    case "PresetsListNode":
    case "PreviewSettings":
    case "ProxyRouteNode":
    case "RadialGradient":
    case "RadiusTool":
    case "RecoveryTool":
    case "RectangleShapeNode":
    case "RedirectRouteNode":
    case "ResizeTool":
    case "RewriteRouteNode":
    case "RichTextEditTool":
    case "RichTextNode":
    case "RichTextVariableEditTool":
    case "RootNode":
    case "RotateTool":
    case "RouteNode":
    case "RouteLocaleNode":
    case "RouteSegmentNode":
    case "RouteSegmentRootNode":
    case "SampleColorTool":
    case "ScaleTool":
    case "SelectTool":
    case "ShaderNode":
    case "Shadow":
    case "ShapeContainerNode":
    case "ShapeGroupNode":
    case "SharedEnumListNode":
    case "SharedEnumNode":
    case "SlotConnectTool":
    case "SlotNode":
    case "SlotPropertyNode":
    case "StarShapeNode":
    case "StringVariableEditTool":
    case "StyledTextDraft":
    case "SVGNode":
    case "TableStylePresetNode":
    case "TestTool":
    case "TextEditTool":
    case "TextNode":
    case "TextStylePresetNode":
    case "VekterGradientTool":
    case "VekterPathEngine":
    case "VekterTool":
    case "ViewportResizeTool":
    case "ZoomSelectTool":
    case "ZoomTool":
      return !1;
    default:
      return z(e);
  }
}
function js(e) {
  return e ? (e === "RootNode" ? !0 : Yr(e)) : !1;
}
function Yr(e) {
  return e
    ? !!(rm(e) || Jr(e) || e === "OverlayNode" || e === "SlotNode" || e === "SlotPropertyNode")
    : !1;
}
function rm(e) {
  if (!e) return !1;
  switch (e) {
    case "CodeComponentNode":
    case "FormBooleanInputNode":
    case "FormPlainTextInputNode":
    case "FormSelectNode":
    case "FrameNode":
    case "RichTextNode":
    case "ShapeContainerNode":
    case "SVGNode":
    case "TextNode":
    case "PathNode":
    case "BooleanShapeNode":
    case "ShaderNode":
    case "ShapeGroupNode":
    case "RectangleShapeNode":
    case "OvalShapeNode":
    case "StarShapeNode":
    case "PolygonShapeNode":
      return !0;
    default:
      return !1;
  }
}
function Jr(e) {
  switch (e) {
    case "PathNode":
    case "BooleanShapeNode":
    case "ShapeGroupNode":
    case "RectangleShapeNode":
    case "OvalShapeNode":
    case "StarShapeNode":
    case "PolygonShapeNode":
      return !0;
    default:
      return !1;
  }
}
function _s(e) {
  switch (e) {
    case "CollectionNode":
    case "CollectionItemNode":
    case "ContentManagementNode":
      return !0;
    default:
      return !1;
  }
}
function lR(e) {
  switch (e) {
    case "CanvasPageNode":
    case "CanvasScopeNode":
    case "DesignPageNode":
    case "LayoutTemplateNode":
    case "SmartComponentNode":
    case "VectorSetNode":
    case "WebPageNode":
      return !0;
    default:
      return !1;
  }
}
function uR(e) {
  return e ? Gs(e) : !1;
}
function dR(e) {
  switch (e) {
    case "BlockquoteStylePresetNode":
    case "ImageStylePresetNode":
    case "InlineCodeStylePresetNode":
    case "LinkStylePresetNode":
    case "TableStylePresetNode":
    case "TextStylePresetNode":
      return !0;
    default:
      return !1;
  }
}
function cR(e) {
  switch (e) {
    case "AbTestsEntityTypeRootNode":
    case "AssetsEntityTypeRootNode":
    case "ContentManagementEntityTypeRootNode":
    case "DesignPageEntityTypeRootNode":
    case "FunnelsEntityTypeRootNode":
      return !0;
    default:
      return !1;
  }
}
function I(e, t) {
  return e?.__class === t;
}
function yR(e) {
  return I(e, "RootNode");
}
function hR(e) {
  return I(e, "AgentSkillNode");
}
function xR(e) {
  return I(e, "AgentSkillsListNode");
}
function gR(e) {
  return I(e, "DatabaseListNode");
}
function Zr(e) {
  return I(e, "FrameNode");
}
function Us(e) {
  return Zr(e) && e.layout === "stack";
}
function Ks(e) {
  return Zr(e) && e.layout === "grid";
}
function bR(e) {
  return Zr(e) && e.layout !== void 0;
}
function Qr(e) {
  return !e || (!Us(e) && !Ks(e)) ? !1 : !!e.dataIdentifier;
}
function im(e) {
  return !e || (!Us(e) && !Ks(e)) || e.dataIdentifier ? !1 : !!e.dataRepeaterArray;
}
function Be(e) {
  return e ? Qr(e) || im(e) : !1;
}
function kt(e) {
  return I(e, "SmartComponentNode");
}
function It(e) {
  return e?.__class === "LayoutTemplateNode";
}
function $s(e) {
  return e?.__class === "VectorSetNode";
}
function ze(e) {
  return I(e, "WebPageNode");
}
function TR(e) {
  return e?.__class === "DesignPageNode";
}
function qs(e) {
  return e?.__class === "CanvasPageNode";
}
function CR(e) {
  return I(e, "ContentManagementNode");
}
function VR(e) {
  return e?.__class === "TextNode";
}
function Dt(e) {
  return I(e, "RichTextNode");
}
function am(e) {
  return I(e, "CodeComponentNode");
}
function SR(e) {
  return I(e, "ShaderNode");
}
function RR(e) {
  return I(e, "OverlayNode");
}
function Xs(e) {
  return I(e, "SVGNode");
}
function $n(e) {
  return I(e, "CollectionNode");
}
function Ys(e) {
  return I(e, "CollectionItemNode");
}
function NR(e) {
  return e?.__class === "BranchNode";
}
function PR(e) {
  return I(e, "BranchesNode");
}
function qn(e) {
  return I(e, "ShapeContainerNode");
}
function sm(e) {
  return e?.__class === "BooleanShapeNode";
}
function lm(e) {
  return e?.__class === "ShapeGroupNode";
}
function um(e) {
  return e?.__class === "PathNode";
}
function dm(e) {
  return e?.__class === "RectangleShapeNode";
}
function cm(e) {
  return e?.__class === "StarShapeNode";
}
function pm(e) {
  return e?.__class === "OvalShapeNode";
}
function fm(e) {
  return e?.__class === "PolygonShapeNode";
}
function vR(e) {
  return lm(e) || sm(e) || um(e) || dm(e) || pm(e) || fm(e) || cm(e);
}
function kR(e) {
  return I(e, "RoutesNode");
}
function IR(e) {
  return I(e, "RedirectRouteNode");
}
function DR(e) {
  return I(e, "ProxyRouteNode");
}
function LR(e) {
  return I(e, "RewriteRouteNode");
}
function wR(e) {
  return I(e, "HeaderRouteNode");
}
function MR(e) {
  return I(e, "FirewallRouteNode");
}
function AR(e) {
  return I(e, "AuthRouteNode");
}
function BR(e) {
  return I(e, "ColorStyleTokenNode");
}
function ER(e) {
  return I(e, "ColorStyleTokenListNode");
}
function FR(e) {
  return I(e, "SharedEnumListNode");
}
function Js(e) {
  return I(e, "SharedEnumNode");
}
function OR(e) {
  return I(e, "ErrorListNode");
}
function WR(e) {
  return e?.__class === "ErrorNode";
}
function zR(e) {
  return e?.__class === "FormPlainTextInputNode";
}
function mm(e) {
  return e?.__class === "FormBooleanInputNode";
}
function HR(e) {
  return mm(e) && e.formBooleanInputType === "radio";
}
function GR(e) {
  return e?.__class === "FormSelectNode";
}
function jR(e) {
  return I(e, "ComponentPresetNode");
}
function _R(e) {
  return I(e, "PresetsListNode");
}
function ei(e) {
  return e?.__class === "TextStylePresetNode";
}
function UR(e) {
  return ei(e) && !e.replicaInfo;
}
function KR(e) {
  return ei(e) && !!e.replicaInfo;
}
function $R(e) {
  return e?.__class === "LinkStylePresetNode";
}
function Zs(e) {
  return e?.__class === "BlockquoteStylePresetNode";
}
function qR(e) {
  return e?.__class === "TableStylePresetNode";
}
function XR(e) {
  return Zs(e) && !e.replicaInfo;
}
function YR(e) {
  return !!e?.replicaInfo && (ei(e) || Zs(e));
}
function JR(e) {
  return e?.__class === "ImageStylePresetNode";
}
function ZR(e) {
  return e?.__class === "InlineCodeStylePresetNode";
}
function tn(e) {
  return I(e, "RouteSegmentNode");
}
function QR(e) {
  return I(e, "RouteSegmentRootNode");
}
function Qs(e) {
  return I(e, "SlotNode");
}
function Xn(e) {
  return I(e, "SlotPropertyNode");
}
function eN(e) {
  return I(e, "EntityFolderNode");
}
function tN(e) {
  return I(e, "EntityReferenceNode");
}
function nN(e) {
  return I(e, "ExternalModulesListNode");
}
function oN(e) {
  return e?.__class === "ExternalModuleNode";
}
function rN(e) {
  return I(e, "AnalyticsScopeNode");
}
function iN(e) {
  return e?.__class === "LocalizationGlossaryNode";
}
function aN(e) {
  return e?.__class === "LocalizationGlossaryItemNode";
}
function sN(e) {
  return I(e, "FunnelNode");
}
function lN(e) {
  return I(e, "FunnelStepNode");
}
function uN(e) {
  return I(e, "FunnelStepActionNode");
}
function ym(e) {
  return e ? am(e) && e.isVectorInstance : !1;
}
function dN(e) {
  if (!ym(e)) return !1;
  let t = e.dynamicVectorSetIdentifier;
  return t?.type === "variableReference" || t?.type === "computedValue";
}
function cN(e) {
  return e?.__class === "CustomCodeScopeNode";
}
function pN(e) {
  return e?.__class === "CustomCodeNode";
}
var el = "hidden master",
  mN = { isMaster: !1, isExternalMaster: null, replicaInfo: null },
  hm = "isMaster";
function nn(e) {
  return hm in e;
}
function Lt(e) {
  return nn(e) && e.isMaster;
}
function yN(e) {
  return nn(e) && !!e.isExternalMaster;
}
function hN(e) {
  let t = nn(e) ? e.isExternalMaster : null;
  return !!t && t !== el;
}
function xN(e) {
  return nn(e) ? e.isExternalMaster === el : !1;
}
function on(e) {
  return e ? nn(e) && !!e.replicaInfo : !1;
}
function gN(e) {
  return e ? !on(e) : !1;
}
function tl(e) {
  return on(e) && !!e.replicaInfo.inheritsFrom;
}
function wt(e) {
  return e ? !!e.originalid && !on(e) : !1;
}
function bN(e) {
  return !!e.originalid;
}
function nl(e) {
  for (let t of e.ancestors()) if (Lt(t)) return !0;
  return !1;
}
function TN(e) {
  return Lt(e) || nl(e);
}
function CN(e, { includeSelf: t } = { includeSelf: !0 }) {
  if (t && Lt(e)) return e;
  for (let n of e.ancestors()) if (Lt(n)) return n;
  return null;
}
function VN(e) {
  return wt(e) || nl(e);
}
function Mt(e) {
  return _(e) && e.length === 4 && e.every(N);
}
function ol(e) {
  return Mt(e) ? [Math.min(Math.max(e[0], 0), 1), e[1], Math.min(Math.max(e[2], 0), 1), e[3]] : e;
}
function Yn(e) {
  for (let t of Reflect.ownKeys(e)) {
    let n = e[t];
    !n || (typeof n != "object" && !ys(n)) || Yn(n);
  }
  return Object.freeze(e);
}
var xm = {
  type: "spring",
  ease: [0.44, 0, 0.56, 1],
  duration: 0.4,
  delay: 0,
  stiffness: 400,
  damping: 30,
  mass: 1,
  durationBasedSpring: !0,
  bounce: 0.2,
  stagger: 0,
};
Yn(xm);
var it = {
  type: "spring",
  ease: [0.44, 0, 0.56, 1],
  duration: 0.3,
  delay: 0,
  stiffness: 500,
  damping: 60,
  mass: 1,
  stagger: 0,
};
Yn(it);
var At = "type",
  Jn = "durationBasedSpring",
  Qn = "ease",
  gm = "duration",
  bm = "delay",
  rl = "stiffness",
  il = "damping",
  Tm = "mass",
  ri = [gm, bm, rl, il, Tm],
  ti = "bounce",
  Zn = "stagger";
function rn(e) {
  return e === "spring" || e === "tween" || e === "inertia" || e === !1;
}
function ii(e) {
  return !T(e) || !rn(e[At]) || !Mt(e[Qn]) ? !1 : ri.every((t) => N(e[t]));
}
function eo(e) {
  return T(e) ? (rn(e[At]) || Mt(e[Qn]) ? !0 : ri.some((t) => N(e[t]))) : !1;
}
function al(e) {
  switch (e.type) {
    case "spring":
      return { type: "spring", ...vm(e), delay: e.delay };
    case "tween":
      return { type: "tween", duration: e.duration, ease: ol(e.ease), delay: e.delay };
    case "inertia":
      return {
        type: "inertia",
        bounceStiffness: e.stiffness,
        bounceDamping: e.damping,
        delay: e.delay,
      };
    case !1:
      return { type: "tween", duration: 0 };
    default:
      z(e.type);
  }
}
var Cm = ["stiffness", "damping", "mass"],
  Vm = ["duration", "bounce"],
  Sm = ["ease"];
function Rm(e) {
  return "type" in e
    ? e.type === !1
      ? !0
      : e.type !== "tween" || Sm.some((t) => t in e)
        ? !1
        : e.duration === 0
    : !1;
}
function Nm(e) {
  return e.type !== "spring" || Cm.some((t) => t in e) ? !1 : Vm.some((t) => t in e);
}
var ni = "bounceStiffness",
  oi = "bounceDamping",
  Pm = (e) => {
    let t = { ...it },
      n = e[At];
    rn(n) && (t[At] = Rm(e) ? !1 : n);
    let o = e[Qn];
    Mt(o) && (t[Qn] = o);
    for (let r of ri) {
      let i = e[r];
      N(i) && (t[r] = i);
    }
    return (
      ni in e && N(e[ni]) && (t[rl] = e[ni]),
      oi in e && N(e[oi]) && (t[il] = e[oi]),
      Zn in e && N(e[Zn]) && (t[Zn] = e[Zn]),
      Jn in e ? (t[Jn] = e[Jn]) : Nm(e) && (t[Jn] = !0),
      ti in e && (t[ti] = e[ti]),
      t
    );
  };
function sl(e) {
  return eo(e) && !rn(e[At]);
}
function BN(e, t = it) {
  return T(e) && rn(e[At]) ? e : eo(e) ? Pm(e) : t;
}
function EN(e) {
  return ii(e) && e.type === "tween";
}
function FN(e) {
  return `all ${e.duration}s cubic-bezier(${e.ease.join(",")}) ${e.delay}s`;
}
function vm(e) {
  return e.type === "spring" && e.durationBasedSpring
    ? { duration: Math.min(e.duration, 10), bounce: e.bounce ?? 0 }
    : { stiffness: e.stiffness, damping: e.damping, mass: e.mass };
}
var ON = (e) => e * 1e3;
var km = /^(?![\p{L}\p{M}\d-]*-$)(?!-)[\p{L}\p{M}\d-]+$/u,
  ll = /^(?:[\p{L}\p{M}\d](?:[\p{L}\p{M}\d-]*[\p{L}\p{M}\d])?\.)+[\p{L}\p{M}]+$/u;
function zN(e, t) {
  return e
    ? t && e === "www"
      ? "InvalidPhrase"
      : (t ? km : ll).exec(e)
        ? null
        : "InvalidCharacter"
    : "Empty";
}
function ai(e, t = !1) {
  try {
    let n = new URL(e);
    return n.protocol === "http:" || n.protocol === "https:"
      ? n.hostname === "localhost"
        ? !0
        : ll.test(n.hostname)
      : !t;
  } catch {
    return !1;
  }
}
function HN(e) {
  let t = e.split(/#|\?/u)[0];
  if (!t) return !1;
  let [n, o = ""] = t.split("/", 2),
    r = "/" + o,
    i = new URL("https://example.com");
  return (
    (i.host = n),
    (i.pathname = r),
    !!i.hostname.match(/.+\..+/) && i.href === `https://${n}/${o}`
  );
}
function si(e) {
  return (
    (e = e.trim()),
    e
      ? ai(e, !0)
        ? { result: "ok", normalizedValue: e }
        : ai(`https://${e}`)
          ? { result: "ok", normalizedValue: `https://${e}` }
          : { result: "error", message: "Please enter a valid URL" }
      : { result: "error", message: "Please enter a valid URL" }
  );
}
var ul = ":([a-z]\\w*)",
  UN = new RegExp(ul, "i"),
  li = new RegExp(ul, "gi");
var dl = "type",
  Im = "fetchDataValue";
function to(e) {
  return T(e) && dl in e && e[dl] === Im;
}
function QN(e) {
  return si(e.url).result !== "error";
}
function eP(e) {
  return e.controlProp
    ? e
    : {
        cacheDuration: e.cacheDuration,
        resultKeyPath: e.resultKeyPath,
        type: "fetchDataValue",
        url: e.url,
        variables: e.variables,
        controlProp: { type: e.resultOutputType, value: e.fallbackValue },
        errorControlProp: void 0,
      };
}
function tP(e) {
  if (e.controlProp) return e.controlProp.value;
  let t = e.fallbackValue;
  return (S(!v(t), "fallbackValue must be defined"), t);
}
function nP(e) {
  return {
    type: "fetchDataValue",
    url: "",
    credentials: "same-origin",
    resultKeyPath: "",
    controlProp: e,
    errorControlProp: e.type === "string" ? { type: "string", value: "Error" } : void 0,
    variables: {},
    cacheDuration: 0,
  };
}
function pl(e, t) {
  if (
    !to(t) ||
    e.url !== t.url ||
    e.resultKeyPath !== t.resultKeyPath ||
    e.cacheDuration !== t.cacheDuration ||
    e.fallbackValue !== t.fallbackValue
  )
    return !1;
  let n = cl(e.url),
    o = cl(t.url);
  if (n.length !== o.length) return !1;
  for (let r in e.variables) if (!ce(e.variables[r], t.variables[r])) return !1;
  return !0;
}
function oP(e, t) {
  let n = si(e.url);
  return n.result !== "ok"
    ? e.url
    : n.normalizedValue.replaceAll(li, (i, a) => {
        let s = e.variables[a];
        return s ? (f(s) ? s : t(s)) : "";
      });
}
function cl(e) {
  let t = e.matchAll(li),
    n = new Set();
  for (let o of t) {
    let r = o[1];
    r && r.length !== 0 && n.add(r);
  }
  return Array.from(n);
}
var rP = [
  "https://api.fetch.tools/weather?city=:city",
  "https://api.fetch.tools/views",
  "https://api.fetch.tools/location",
  "https://api.fetch.tools/emoji",
];
var fl = {
    motionvalue: !0,
    array: !0,
    boolean: !0,
    color: !0,
    eventhandler: !0,
    image: !0,
    number: !0,
    object: !0,
    dimension: !0,
    string: !0,
    richtext: !0,
    link: !0,
    linkrelvalues: !0,
    date: !0,
    enum: !0,
    file: !0,
    scrollsectionref: !0,
    ref: !0,
    customcursor: !0,
    cursor: !0,
    transition: !0,
    border: !0,
    boxshadow: !0,
    gap: !0,
    padding: !0,
    borderradius: !0,
    collectionreference: !0,
    location: !0,
    multicollectionreference: !0,
    trackingid: !0,
    vectorsetitem: !0,
    sharedtype: !0,
    controlReference: !0,
    nodePropertyControlReference: !0,
    slug: !0,
  },
  Dm = {
    image: !0,
    boolean: !0,
    number: !0,
    color: !0,
    string: !0,
    richtext: !0,
    link: !0,
    date: !0,
    file: !0,
    vectorsetitem: !0,
  };
function no(e) {
  return f(e) && Object.hasOwn(fl, e);
}
function an(e) {
  return f(e) && Object.hasOwn(Dm, e);
}
var uP = an,
  Lm = { boolean: !0, number: !0, string: !0, color: !0, date: !0, link: !0, image: !0 };
function dP(e) {
  return f(e) && Object.hasOwn(Lm, e);
}
function cP(e) {
  return Fn(fl).filter(e);
}
var wm = { responsiveimage: !0 };
function CP(e) {
  return no(e) ? !0 : f(e) && e in wm;
}
var Mm = "type",
  Am = "valueTransform",
  Bm = [
    "contains",
    "containsAny",
    "containsAll",
    "startsWith",
    "endsWith",
    "equals",
    "isSet",
    "greaterThan",
    "lessThan",
    "negate",
    "toBoolean",
    "isBefore",
    "isAfter",
    "isBetweenDates",
    "isIncludedIn",
    "convertFromEnum",
    "convertFromString",
  ],
  Em = new Set(Bm),
  Fm = {
    isSet: !0,
    equals: !0,
    startsWith: !0,
    endsWith: !0,
    contains: !0,
    containsAny: !0,
    containsAll: !0,
    greaterThan: !0,
    lessThan: !0,
    negate: !0,
    numberToPixelString: !0,
    radiusForCorner: !0,
    percentageToCornerShape: !0,
    isBefore: !0,
    isAfter: !0,
    isBetweenDates: !0,
    toString: !0,
    numberToString: !0,
    extractDateSegment: !0,
    toNumber: !0,
    toBoolean: !0,
    reverseArray: !0,
    offsetArray: !0,
    limitArray: !0,
    offsetAndLimitArray: !0,
    arrayLength: !0,
    prefix: !0,
    suffix: !0,
    toResponsiveImage: !0,
    toImageSrc: !0,
    toZIndex: !0,
    toAxisOverflow: !0,
    toOverflowWithClipFallback: !0,
    jsonStringify: !0,
    htmlEscape: !0,
    htmlUnescape: !0,
    addImageAlt: !0,
    isIncludedIn: !0,
    isEven: !0,
    isOdd: !0,
    getGridColumnCSSValue: !0,
    getGridRowCSSValue: !0,
    getNumericColumnGap: !0,
    toggleInList: !0,
  };
function Om(e) {
  return Em.has(e);
}
function Wm(e) {
  return Object.hasOwn(Fm, e);
}
var zm = {
  enumToDisplayName: !0,
  convertFromEnum: !0,
  convertFromBoolean: !0,
  convertFromString: !0,
  arrayToArray: !0,
  toDateString: !0,
};
function Hm(e) {
  return Object.hasOwn(zm, e);
}
var Gm = {
    isSet: !0,
    convertFromEnum: !0,
    convertFromBoolean: !0,
    convertFromString: !0,
    enumToDisplayName: !0,
    equals: !0,
    startsWith: !0,
    endsWith: !0,
    contains: !0,
    containsAny: !0,
    containsAll: !0,
    greaterThan: !0,
    lessThan: !0,
    isEven: !0,
    isOdd: !0,
    negate: !0,
    numberToPixelString: !0,
    radiusForCorner: !0,
    percentageToCornerShape: !0,
    isBefore: !0,
    isAfter: !0,
    isBetweenDates: !0,
    toString: !0,
    numberToString: !0,
    toDateString: !0,
    toNumber: !0,
    toBoolean: !0,
    limitArray: !0,
    offsetArray: !0,
    reverseArray: !0,
    offsetAndLimitArray: !0,
    arrayLength: !0,
    prefix: !0,
    suffix: !0,
    toResponsiveImage: !0,
    toImageSrc: !0,
    toZIndex: !0,
    toAxisOverflow: !0,
    toOverflowWithClipFallback: !0,
    jsonStringify: !0,
    htmlEscape: !0,
    htmlUnescape: !0,
    addImageAlt: !0,
    isIncludedIn: !0,
    arrayToArray: !0,
    getGridColumnCSSValue: !0,
    getGridRowCSSValue: !0,
    getNumericColumnGap: !0,
    extractDateSegment: !0,
    toggleInList: !0,
  },
  ro = Ds(Gm);
function VP() {
  return ro;
}
function jm(e) {
  let t = ui[e];
  return !(Te(t) || v(t));
}
function SP(e) {
  return jm(e.name);
}
function RP(e) {
  return Om(e.name) && yl(e.name) !== null;
}
function _m(e) {
  return Wm(e) || Hm(e);
}
var ml = [
  "enum",
  "boolean",
  "number",
  "string",
  "image",
  "date",
  "responsiveimage",
  "link",
  "file",
  "richtext",
  "array",
  "object",
  "collectionreference",
  "multicollectionreference",
];
function NP(e) {
  return ml.includes(e);
}
var ui = {
    contains: ["string", "multicollectionreference"],
    containsAny: ["multicollectionreference"],
    containsAll: ["multicollectionreference"],
    endsWith: ["string"],
    startsWith: ["string"],
    prefix: ["string"],
    suffix: ["string"],
    equals: ["string", "boolean", "number", "enum", "date", "collectionreference"],
    isSet: ml,
    greaterThan: ["number"],
    lessThan: ["number"],
    negate: ["boolean"],
    isBefore: ["date"],
    isAfter: ["date"],
    isBetweenDates: ["date"],
    toDateString: ["date"],
    toString: ["number"],
    numberToString: ["number"],
    isEven: ["number"],
    isOdd: ["number"],
    enumToDisplayName: ["enum"],
    convertFromEnum: ["enum"],
    convertFromBoolean: ["boolean"],
    isIncludedIn: ["collectionreference"],
    convertFromString: ["string"],
    arrayLength: ["array"],
    reverseArray: ["array"],
    offsetArray: ["array"],
    limitArray: ["array"],
    arrayToArray: ["array"],
    extractDateSegment: ["date"],
    toggleInList: ["multicollectionreference"],
    offsetAndLimitArray: null,
    toBoolean: null,
    toNumber: null,
    toResponsiveImage: null,
    toImageSrc: null,
    toZIndex: null,
    toAxisOverflow: null,
    toOverflowWithClipFallback: null,
    jsonStringify: null,
    htmlEscape: null,
    htmlUnescape: null,
    addImageAlt: null,
    numberToPixelString: null,
    radiusForCorner: null,
    percentageToCornerShape: null,
    getGridColumnCSSValue: null,
    getGridRowCSSValue: null,
    getNumericColumnGap: null,
  },
  Um = (() => {
    let e = null;
    return () => {
      if (e) return e;
      e = new Map();
      for (let t of ro) {
        let n = ui[t];
        if (n)
          for (let o of n) {
            let r = e.get(o);
            r ? r.push(t) : e.set(o, [t]);
          }
      }
      return e;
    };
  })();
function Km(e) {
  return Um().get(e);
}
function PP(e) {
  let t = Km(e);
  return !!(t && t.length > 0);
}
function yl(e) {
  return ui[e];
}
var $m = {
  contains: { value: ["string", "collectionreference"] },
  containsAny: { value: ["multicollectionreference"] },
  containsAll: { value: ["multicollectionreference"] },
  endsWith: { value: ["string"] },
  startsWith: { value: ["string"] },
  equals: { value: ["string", "boolean", "number", "enum", "date", "collectionreference"] },
  greaterThan: { value: ["number"] },
  lessThan: { value: ["number"] },
  isBefore: { value: ["date"] },
  isAfter: { value: ["date"] },
  isBetweenDates: { start: ["date"], end: ["date"] },
  isIncludedIn: { value: ["multicollectionreference"] },
};
function vP(e) {
  return $m[e];
}
var di = {
    contains: ["boolean"],
    containsAny: ["boolean"],
    containsAll: ["boolean"],
    endsWith: ["boolean"],
    equals: ["boolean"],
    startsWith: ["boolean"],
    isSet: ["boolean"],
    greaterThan: ["boolean"],
    lessThan: ["boolean"],
    negate: ["boolean"],
    isBefore: ["boolean"],
    isAfter: ["boolean"],
    isBetweenDates: ["boolean"],
    toString: ["string"],
    toDateString: ["string"],
    numberToString: ["string"],
    prefix: ["string"],
    suffix: ["string"],
    toNumber: ["number"],
    toBoolean: ["boolean"],
    reverseArray: ["array"],
    offsetArray: ["array"],
    limitArray: ["array"],
    offsetAndLimitArray: ["array"],
    arrayToArray: ["array"],
    arrayLength: ["number"],
    isEven: ["boolean"],
    isOdd: ["boolean"],
    toResponsiveImage: ["responsiveimage"],
    toImageSrc: ["image"],
    toZIndex: ["number"],
    toAxisOverflow: ["string"],
    toOverflowWithClipFallback: ["string"],
    jsonStringify: ["string"],
    htmlEscape: ["string"],
    htmlUnescape: ["string"],
    enumToDisplayName: ["string"],
    convertFromEnum: [
      "string",
      "boolean",
      "enum",
      "number",
      "gap",
      "padding",
      "borderradius",
      "color",
      "link",
      "file",
    ],
    convertFromBoolean: [
      "string",
      "enum",
      "number",
      "gap",
      "padding",
      "borderradius",
      "color",
      "link",
      "file",
    ],
    convertFromString: [
      "string",
      "boolean",
      "enum",
      "number",
      "gap",
      "padding",
      "borderradius",
      "color",
      "link",
      "file",
    ],
    addImageAlt: ["responsiveimage"],
    numberToPixelString: ["string"],
    radiusForCorner: ["string"],
    percentageToCornerShape: ["number"],
    isIncludedIn: ["boolean"],
    getGridColumnCSSValue: ["string"],
    getGridRowCSSValue: ["string"],
    getNumericColumnGap: ["number"],
    extractDateSegment: ["number"],
    toggleInList: ["multicollectionreference"],
  },
  qm = (() => {
    let e = null;
    return () => {
      if (e) return e;
      e = new Map();
      for (let t of ro) {
        let n = di[t];
        for (let o of n) {
          let r = e.get(o);
          r ? r.push(t) : e.set(o, [t]);
        }
      }
      return e;
    };
  })();
function kP(e) {
  return qm().get(e);
}
function hl(e) {
  return di[e];
}
function IP(e, t) {
  return _m(e.name) ? di[e.name].includes(t) : !1;
}
function DP(e) {
  switch (e.name) {
    case "convertFromEnum":
    case "convertFromBoolean":
    case "convertFromString":
      return e.outputType;
    default: {
      let t = hl(e.name);
      S(t.length === 1);
      let n = t[0];
      return (S(n, "Value transform output type must be defined"), n);
    }
  }
}
var LP = new Set(["convertFromBoolean", "equals", "isSet"]),
  xl = {
    isSet: "Isn\u2019t set",
    equals: "Doesn\u2019t equal",
    startsWith: "Doesn\u2019t start with",
    endsWith: "Doesn\u2019t end with",
    contains: "Doesn\u2019t contain",
    greaterThan: "Less than or equal",
    lessThan: "Greater than or equal",
    isIncludedIn: "Isn\u2019t included in",
  };
function gl(e) {
  return Object.hasOwn(xl, e);
}
function wP(e, t) {
  if (t) return (S(gl(e)), xl[e]);
  switch (e) {
    case "negate":
      return "Invert";
    case "toDateString":
      return "Format";
    case "extractDateSegment":
      return "Extract";
    case "toString":
      return "As plain text";
    case "numberToString":
      return "Format number";
    case "reverseArray":
      return "Reverse";
    case "offsetArray":
      return "Offset";
    case "limitArray":
      return "Limit";
    case "arrayToArray":
      return "Map";
    case "arrayLength":
      return "Count";
    case "enumToDisplayName":
      return "Display option";
    case "convertFromEnum":
    case "convertFromBoolean":
    case "convertFromString":
      return "Convert";
    default:
      return Ve(e);
  }
}
var Xm = new Set(["prefix", "suffix"]);
function Ym(e) {
  return Xm.has(e);
}
var oo;
function Jm(e) {
  return (
    oo ||
      (oo = new Set(
        ro.filter((t) => {
          let n = yl(t);
          if (n?.length !== 1 || n[0] !== "array") return !1;
          let o = hl(t);
          return o.length !== 1 ? !1 : o[0] === "array";
        })
      )),
    oo.has(e)
  );
}
function MP(e) {
  return Jm(e) || Ym(e);
}
function AP(e, t) {
  let n = e.findIndex((i) => i.id === t),
    o = e[n];
  if (!o) return null;
  let r = 1;
  if (gl(o.name)) for (let i = n + 1, a = e.length; i < a && e[i]?.name === "negate"; i++) r++;
  return { start: n, length: r };
}
function Zm(e) {
  return T(e) && e[Mm] === Am;
}
function bl(e, t) {
  if (!Zm(t) || e.name !== t.name) return !1;
  for (let n of Fn(e)) if (n !== "id" && e[n] !== t[n]) return !1;
  return !0;
}
var BP = ["standard", "compact"],
  EP = ["short", "long"],
  FP = ["decimal", "currency", "unit"],
  OP = ["symbol", "narrowSymbol", "code", "name"],
  WP = ["short", "narrow", "long"],
  zP = ["year", "month", "day", "hour12", "hour24", "minute"];
var Tl = "type",
  sn = "variableReference";
function M(e) {
  return T(e) && Tl in e && e[Tl] === sn;
}
function Cl(e, t) {
  return { type: sn, id: e, providerId: t };
}
function ci(e, t) {
  return { type: sn, id: e, providerId: t };
}
function io(e, t) {
  return M(t) ? e.id === t.id && e.providerId === t.providerId : !1;
}
var Vl = "transform";
function jP(e) {
  return M(e) && e.providerId === Vl;
}
function _P(e) {
  return { type: sn, id: e, providerId: Vl };
}
var Sl = "payload",
  Rl = ".";
function UP(e) {
  return M(e) && e.providerId === Sl;
}
function KP(e) {
  return { type: sn, id: e.join(Rl), providerId: Sl };
}
function $P(e) {
  let t = Qm(e.id);
  if (!t.some((n) => n.length === 0)) return t;
}
function Qm(e) {
  return e.split(Rl);
}
var Nl = "type",
  pi = "computedValue",
  ey = {
    array: !0,
    boolean: !0,
    number: !0,
    string: !0,
    enum: !0,
    color: !0,
    link: !0,
    gap: !0,
    padding: !0,
    borderradius: !0,
    image: !0,
    file: !0,
    multicollectionreference: !0,
  };
function ev(e) {
  return f(e) && Object.hasOwn(ey, e);
}
function ye(e) {
  return T(e) && Nl in e && e[Nl] === pi;
}
function tv(e) {
  return ye(e) && to(e.startValue);
}
function Pl(e) {
  return ye(e) && M(e.startValue);
}
function nv(e) {
  return (
    ye(e) &&
    e.transforms.length === 1 &&
    e.transforms[0]?.name === "toDateString" &&
    e.transforms[0]?.display === "relative"
  );
}
function ov(e) {
  return ye(e) && e.transforms.some((t) => t.name === "toDateString");
}
function rv(e) {
  return ye(e) && e.transforms.some((t) => t.name === "toDateString" && t.display !== "relative");
}
function vl(e, t) {
  return !ye(t) ||
    e.outputType !== t.outputType ||
    e.startValue.type !== t.startValue.type ||
    (M(e.startValue) && !io(e.startValue, t.startValue)) ||
    (to(e.startValue) && !pl(e.startValue, t.startValue)) ||
    e.transforms.length !== t.transforms.length
    ? !1
    : e.transforms.every((n, o) => bl(n, t.transforms[o]));
}
function kl(e, t, n) {
  return M(t)
    ? { type: pi, outputType: e, startValue: t, transforms: n }
    : { type: pi, outputType: e, startValue: t, transforms: n };
}
function B(e) {
  return M(e) || ye(e);
}
function Il(e, t) {
  return M(e) ? io(e, t) : vl(e, t);
}
var mv = { isVariant: void 0, isBreakpoint: void 0, gesture: void 0, variantTransition: void 0 },
  ty = "isVariant";
function ny(e) {
  return ty in e;
}
var yv = ["hover", "pressed"],
  oy = "gesture";
function Ll(e) {
  return oy in e;
}
function he(e) {
  return ny(e) && e.isVariant === !0;
}
function wl(e) {
  return he(e) && Lt(e);
}
function hv(e) {
  for (let t of e.ancestors()) if (wl(t)) return t;
  return null;
}
function xv(e) {
  return he(e) ? !Ll(e) || !e.gesture : !1;
}
function Dl(e) {
  return Ml(e) && tl(e) && Ll(e) && !!e.gesture;
}
function gv(e) {
  if (Dl(e)) return !0;
  if (!wt(e)) return !1;
  for (let t of e.ancestors()) if (Dl(t)) return !0;
  return !1;
}
function bv(e) {
  switch (e) {
    case "loading":
      return "Loading";
    case "pressed":
      return "Pressed";
    case "hover":
      return "Hover";
    case "error":
      return "Error";
    default:
      z(e);
  }
}
function Tv(e) {
  return he(e) || ry(e);
}
function ry(e) {
  return e.cache.insideVariant;
}
function Ml(e) {
  return on(e) && he(e);
}
function iy(e) {
  return wt(e) && e.cache.insideVariant;
}
function Cv(e) {
  return Ml(e) || iy(e);
}
var ay = "isBreakpoint";
function sy(e) {
  return ay in e;
}
function st(e) {
  return e ? he(e) && sy(e) && e.isBreakpoint === !0 : !1;
}
function Vv(e) {
  return st(e) && wl(e);
}
function Sv(e) {
  return e ? he(e) && !st(e) : !1;
}
function Rv(e) {
  return he(e) ? ii(e.variantTransition) || B(e.variantTransition) || sl(e.variantTransition) : !1;
}
var ly = Je("serializeJS"),
  uy = {
    serializeSpread(e) {
      return `...${e}`;
    },
    serializeKeyValue(e, t, n) {
      let o = $(t, n);
      if (v(o)) return;
      let r = e;
      if (!/^[a-z$_][\w$]*$/i.test(r)) r = JSON.stringify(r);
      else if (r === o) return o;
      return `${r}: ${o}`;
    },
    joinObject(e) {
      return `{${e.join(", ")}}`;
    },
  },
  Al = new Intl.Collator("en", { sensitivity: "base" }).compare;
function ao(e, t, n) {
  let o = Bl(n, t),
    r = [];
  for (let [i, a] of Object.entries(t)) {
    let s = e.serializeKeyValue(i, a, o);
    s && r.push(s);
  }
  return (
    t instanceof lt
      ? (lt.isSorted(t) && r.sort(Al),
        r.unshift(...lt.spreadsAtStart(t).map(e.serializeSpread)),
        r.push(...lt.spreadsAtEnd(t).map(e.serializeSpread)))
      : r.sort(Al),
    e.joinObject(r)
  );
}
function $(e, t = new Set()) {
  if (e instanceof E) return String(e);
  if (typeof e == "number" || typeof e == "boolean" || Te(e)) return String(e);
  if (f(e))
    return JSON.stringify(e).replace(
      /[\u2028\u2029]/gu,
      (n) => `\\u${n.charCodeAt(0).toString(16)}`
    );
  if (_(e)) {
    let n = Bl(t, e),
      o = [];
    for (let r of e) {
      let i = $(r, n);
      v(i) || o.push(i);
    }
    return `[${o.join(", ")}]`;
  } else if (typeof e == "object") return ao(uy, e, t);
}
function Bl(e, t) {
  if (e.has(t))
    throw (
      ly.error("Encountered circular reference to object while serializing:", t),
      Error("Circular Reference")
    );
  let n = new Set(e);
  return (n.add(t), n);
}
var E = class e extends String {
  static fn(t, ...n) {
    let o = [];
    for (let r of n) (r || (N(r) && r === 0) || (f(r) && r === "")) && o.push($(r));
    return new e(`${t}(${o.join(", ")})`);
  }
  static optionalFn(t, ...n) {
    return new e(`${t}?.(${n.map((o) => $(o)).join(", ")})`);
  }
  static fromValue(t) {
    return new e($(t));
  }
  static absoluteURL(t) {
    return t.match(/^https?:/u) ? new e($(t)) : new e(`new URL(${$(t)}, import.meta.url).href`);
  }
  static hasMarker(t, n) {
    return t.#e === n;
  }
  static withMarker(t, n) {
    let o = new e(n);
    return ((o.#e = t), o);
  }
  static isUndefined(t) {
    return t instanceof e && $(t) === "undefined";
  }
  static isTrue(t) {
    return t instanceof e && $(t) === "true";
  }
  #e = Symbol("Safe JS");
};
((t) => {
  class e {
    #e = new globalThis.Set();
    constructor(o) {
      if (o) for (let r of o) this.add(r);
    }
    *[Symbol.iterator]() {
      for (let o of this.#e) yield new t(o);
    }
    get size() {
      return this.#e.size;
    }
    add(o) {
      this.#e.add(String(o));
    }
    delete(o) {
      this.#e.delete(String(o));
    }
    has(o) {
      return this.#e.has(String(o));
    }
    values() {
      return this.#e.values();
    }
  }
  t.Set = e;
})((E ||= {}));
function El(e) {
  return e instanceof E;
}
var lt = class e extends Object {
  #e;
  constructor(t, n = 0) {
    (super(), v(t) || e.assign(this, t), (this.#e = n));
  }
  #t = [];
  static spreadsAtEnd(t) {
    return t.#t;
  }
  #n = [];
  static spreadsAtStart(t) {
    return t.#n;
  }
  static hasSpreads(t) {
    return t.#t.length > 0 || t.#n.length > 0;
  }
  static isEmpty(t) {
    if (e.hasSpreads(t)) return !1;
    for (let n in t) if (!v(t[n])) return !1;
    return !0;
  }
  static addSpreadAtEnd(t, n) {
    t.#t.push(n);
  }
  static addSpreadAtStart(t, n) {
    t.#n.push(n);
  }
  static isSorted(t) {
    return t.#e === 0;
  }
  static assign(t, n) {
    return (n instanceof e && (t.#t.push(...n.#t), t.#n.push(...n.#n)), Object.assign(t, n));
  }
  static fromEntries(t) {
    let n = {};
    for (let [o, r] of t) {
      let i = o instanceof E ? $(o) : o;
      n[i] = r;
    }
    return new e(n);
  }
};
function Iv(e) {
  return e instanceof lt;
}
function ut(e, t = "") {
  let n = "";
  for (let o of e) o && (n && (n += t), (n += o instanceof E ? $(o) : o));
  return n;
}
((a) => {
  function e(...s) {
    return a(s, ", ");
  }
  a.list = e;
  function t(s) {
    return a(s, ", ");
  }
  a.listFrom = t;
  function n(...s) {
    return a(
      s,
      `
`
    );
  }
  a.lines = n;
  function o(s) {
    return a(
      s,
      `
`
    );
  }
  a.linesFrom = o;
  function r(...s) {
    return a(
      s,
      `

`
    );
  }
  a.sections = r;
  function i(s) {
    return a(
      s,
      `

`
    );
  }
  a.sectionsFrom = i;
})((ut ||= {}));
function so(e, ...t) {
  let n = [e[0]];
  return (
    t.forEach((o, r) => {
      n.push($(o), e[r + 1]);
    }),
    new E(n.join(""))
  );
}
((r) => {
  function e(...i) {
    return new E(
      ut(
        i,
        `
`
      )
    );
  }
  r.joinLines = e;
  function t(...i) {
    return new E(
      ut(
        i,
        `

`
      )
    );
  }
  r.joinSections = t;
  function n(i) {
    return new E(
      ut(
        i,
        `
`
      )
    );
  }
  r.linesFrom = n;
  function o(i) {
    return new E(ut(i, ", "));
  }
  r.listFrom = o;
})((so ||= {}));
var Fl = Symbol("jst template literal");
function ln(e, ...t) {
  if (t.every((o) => f(o) || N(o) || Q(o) || Te(o))) {
    let o = [e[0]];
    return (
      t.forEach((r, i) => {
        o.push(String(r), e[i + 1]);
      }),
      o.join("")
    );
  }
  let n = ["`", fi(e[0])];
  return (
    t.forEach((o, r) => {
      (f(o)
        ? n.push(fi(o))
        : typeof o == "number" || typeof o == "boolean" || Te(o)
          ? n.push(String(o))
          : o instanceof E && E.hasMarker(o, Fl)
            ? n.push(o.substring(1, o.length - 1))
            : n.push("${", $(o), "}"),
        n.push(fi(e[r + 1])));
    }),
    n.push("`"),
    E.withMarker(Fl, n.join(""))
  );
}
((n) => {
  function e(o, r) {
    let i = n`${o[0]}`;
    for (let a = 1; a < o.length; a++) i = n`${i}${r}${o[a]}`;
    return i;
  }
  n.join = e;
  function t(o, r, i) {
    let a = [],
      s = [],
      l = 0;
    for (let u of o.matchAll(r))
      (S(typeof u.index == "number", "unexpected non-number in match"),
        a.push(o.substring(l, u.index)),
        s.push(typeof i == "function" ? i(u[0], ...u.slice(1)) : i),
        (l = u.index + u[0].length));
    return (a.push(o.substring(l)), n(a, ...s));
  }
  n.replaceAll = t;
})((ln ||= {}));
var dy = /(?<char>[A-Z])/gu;
function cy(e) {
  return e.replace(dy, "-$<char>").toLowerCase();
}
var py = new Set(["viewBox", "stdDeviation"]),
  fy = {
    serializeSpread(e) {
      return `{...${e}}`;
    },
    serializeKeyValue(e, t, n) {
      if (v(t) || E.isUndefined(t)) return;
      let o = py.has(e) ? e : cy(e);
      if (t === !0 || E.isTrue(t)) return o;
      if (N(t)) return `${o}="${t}"`;
      let r = $(t, n);
      if (r !== "") return `${o}=${r}`;
    },
    joinObject(e) {
      return e.join(" ");
    },
  };
function Ol(e) {
  return e ? new E(" " + ao(fy, e, new Set())) : so``;
}
var mi = Symbol("svg tag");
function zl(e, ...t) {
  let n = [e[0]];
  return (
    t.forEach((o, r) => {
      n.push($(o), e[r + 1]);
    }),
    E.withMarker(mi, n.join(""))
  );
}
((r) => {
  function e(i, a, s) {
    return s && $(s)
      ? r`<${new E(i)}${Ol(a)}>${r.children(s)}</${new E(i)}>`
      : r`<${new E(i)}${Ol(a)}/>`;
  }
  r.tag = e;
  function t(i, a) {
    for (let s of a) i = s?.(i) ?? i;
    return i;
  }
  r.applyTransforms = t;
  function n(i) {
    return E.withMarker(mi, i);
  }
  r.fromTrustedString = n;
  function o(i) {
    return (S(E.hasMarker(i, mi), "SVG children can only be svg"), i);
  }
  r.children = o;
})((zl ||= {}));
var my = {
  serializeSpread(e) {
    return `{...${e}}`;
  },
  serializeKeyValue(e, t, n) {
    if (v(t) || E.isUndefined(t)) return;
    if (t === !0 || E.isTrue(t)) return e;
    let o = $(t, n);
    if (o !== "") return `${e}={${o}}`;
  },
  joinObject(e) {
    return e.join(" ");
  },
};
function Wl(e) {
  return e ? new E(" " + ao(my, e, new Set())) : so``;
}
var yi = Symbol("jsx tag");
function Hl(e, ...t) {
  let n = [e[0]];
  return (
    t.forEach((o, r) => {
      n.push($(o), e[r + 1]);
    }),
    E.withMarker(yi, n.join(""))
  );
}
((r) => {
  function e(i) {
    return E.hasMarker(i, yi) ? i : r`{${i}}`;
  }
  r.children = e;
  function t(i) {
    return E.withMarker(yi, i);
  }
  r.fromTrustedString = t;
  function n(i, a, s) {
    return (
      (i = El(i) ? i : new E(i)),
      s && $(s) ? r`<${i}${Wl(a)}>${r.children(s)}</${i}>` : r`<${i}${Wl(a)}/>`
    );
  }
  r.tag = n;
  function o(i, a) {
    for (let s of a) i = s?.(i) ?? i;
    return i;
  }
  r.applyTransforms = o;
})((Hl ||= {}));
function fi(e) {
  return e ? e.replace(/[`\\]|\$(?=\{)/gu, "\\$&") : "";
}
var un = {
  aliceblue: "f0f8ff",
  antiquewhite: "faebd7",
  aqua: "0ff",
  aquamarine: "7fffd4",
  azure: "f0ffff",
  beige: "f5f5dc",
  bisque: "ffe4c4",
  black: "000",
  blanchedalmond: "ffebcd",
  blue: "00f",
  blueviolet: "8a2be2",
  brown: "a52a2a",
  burlywood: "deb887",
  burntsienna: "ea7e5d",
  cadetblue: "5f9ea0",
  chartreuse: "7fff00",
  chocolate: "d2691e",
  coral: "ff7f50",
  cornflowerblue: "6495ed",
  cornsilk: "fff8dc",
  crimson: "dc143c",
  cyan: "0ff",
  darkblue: "00008b",
  darkcyan: "008b8b",
  darkgoldenrod: "b8860b",
  darkgray: "a9a9a9",
  darkgreen: "006400",
  darkgrey: "a9a9a9",
  darkkhaki: "bdb76b",
  darkmagenta: "8b008b",
  darkolivegreen: "556b2f",
  darkorange: "ff8c00",
  darkorchid: "9932cc",
  darkred: "8b0000",
  darksalmon: "e9967a",
  darkseagreen: "8fbc8f",
  darkslateblue: "483d8b",
  darkslategray: "2f4f4f",
  darkslategrey: "2f4f4f",
  darkturquoise: "00ced1",
  darkviolet: "9400d3",
  deeppink: "ff1493",
  deepskyblue: "00bfff",
  dimgray: "696969",
  dimgrey: "696969",
  dodgerblue: "1e90ff",
  firebrick: "b22222",
  floralwhite: "fffaf0",
  forestgreen: "228b22",
  fuchsia: "f0f",
  gainsboro: "dcdcdc",
  ghostwhite: "f8f8ff",
  gold: "ffd700",
  goldenrod: "daa520",
  gray: "808080",
  green: "008000",
  greenyellow: "adff2f",
  grey: "808080",
  honeydew: "f0fff0",
  hotpink: "ff69b4",
  indianred: "cd5c5c",
  indigo: "4b0082",
  ivory: "fffff0",
  khaki: "f0e68c",
  lavender: "e6e6fa",
  lavenderblush: "fff0f5",
  lawngreen: "7cfc00",
  lemonchiffon: "fffacd",
  lightblue: "add8e6",
  lightcoral: "f08080",
  lightcyan: "e0ffff",
  lightgoldenrodyellow: "fafad2",
  lightgray: "d3d3d3",
  lightgreen: "90ee90",
  lightgrey: "d3d3d3",
  lightpink: "ffb6c1",
  lightsalmon: "ffa07a",
  lightseagreen: "20b2aa",
  lightskyblue: "87cefa",
  lightslategray: "789",
  lightslategrey: "789",
  lightsteelblue: "b0c4de",
  lightyellow: "ffffe0",
  lime: "0f0",
  limegreen: "32cd32",
  linen: "faf0e6",
  magenta: "f0f",
  maroon: "800000",
  mediumaquamarine: "66cdaa",
  mediumblue: "0000cd",
  mediumorchid: "ba55d3",
  mediumpurple: "9370db",
  mediumseagreen: "3cb371",
  mediumslateblue: "7b68ee",
  mediumspringgreen: "00fa9a",
  mediumturquoise: "48d1cc",
  mediumvioletred: "c71585",
  midnightblue: "191970",
  mintcream: "f5fffa",
  mistyrose: "ffe4e1",
  moccasin: "ffe4b5",
  navajowhite: "ffdead",
  navy: "000080",
  oldlace: "fdf5e6",
  olive: "808000",
  olivedrab: "6b8e23",
  orange: "ffa500",
  orangered: "ff4500",
  orchid: "da70d6",
  palegoldenrod: "eee8aa",
  palegreen: "98fb98",
  paleturquoise: "afeeee",
  palevioletred: "db7093",
  papayawhip: "ffefd5",
  peachpuff: "ffdab9",
  peru: "cd853f",
  pink: "ffc0cb",
  plum: "dda0dd",
  powderblue: "b0e0e6",
  purple: "800080",
  rebeccapurple: "663399",
  red: "f00",
  rosybrown: "bc8f8f",
  royalblue: "4169e1",
  saddlebrown: "8b4513",
  salmon: "fa8072",
  sandybrown: "f4a460",
  seagreen: "2e8b57",
  seashell: "fff5ee",
  sienna: "a0522d",
  silver: "c0c0c0",
  skyblue: "87ceeb",
  slateblue: "6a5acd",
  slategray: "708090",
  slategrey: "708090",
  snow: "fffafa",
  springgreen: "00ff7f",
  steelblue: "4682b4",
  tan: "d2b48c",
  teal: "008080",
  thistle: "d8bfd8",
  tomato: "ff6347",
  turquoise: "40e0d0",
  violet: "ee82ee",
  wheat: "f5deb3",
  white: "fff",
  whitesmoke: "f5f5f5",
  yellow: "ff0",
  yellowgreen: "9acd32",
};
function He(e, t, n, o = !1) {
  let [r, i] = t,
    [a, s] = n,
    l = i - r;
  if (l === 0) return (s + a) / 2;
  let u = s - a;
  if (u === 0) return a;
  let c = a + ((e - r) / l) * u;
  if (o === !0)
    if (a < s) {
      if (c < a) return a;
      if (c > s) return s;
    } else {
      if (c > a) return a;
      if (c < s) return s;
    }
  return c;
}
function tt(e) {
  return !Number.isNaN(e) && Number.isFinite(e);
}
function Ge(e) {
  let t = lo(e);
  return t !== void 0 ? (e.includes("%") ? t / 100 : t) : 0;
}
function lo(e) {
  let t = /\d?\.?\d+/u.exec(e);
  if (t) return Number(t[0]);
}
var hi = ((i) => (
    (i.RGB = "rgb"),
    (i.HSL = "hsl"),
    (i.HSV = "hsv"),
    (i.HEX = "hex"),
    (i.NAME = "name"),
    i
  ))(hi || {}),
  Gl = ((i) => (
    (i.RGB = "rgb"),
    (i.RGBA = "rgba"),
    (i.HSL = "hsl"),
    (i.HSLA = "hsla"),
    (i.HUSL = "husl"),
    i
  ))(Gl || {});
var J = class e {
  constructor() {
    ((this.hex = "#000000"),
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
  static fromLinear(t) {
    return t <= 0.0031308 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055;
  }
  static toLinear(t) {
    return t > 0.04045 ? Math.pow((t + 0.055) / 1.055, 2.4) : t / 12.92;
  }
  static yToL(t) {
    return t <= e.epsilon ? (t / e.refY) * e.kappa : 116 * Math.pow(t / e.refY, 1 / 3) - 16;
  }
  static lToY(t) {
    return t <= 8 ? (e.refY * t) / e.kappa : e.refY * Math.pow((t + 16) / 116, 3);
  }
  static rgbChannelToHex(t) {
    let n = Math.round(t * 255),
      o = n % 16,
      r = ((n - o) / 16) | 0;
    return e.hexChars.charAt(r) + e.hexChars.charAt(o);
  }
  static hexToRgbChannel(t, n) {
    let o = e.hexChars.indexOf(t.charAt(n)),
      r = e.hexChars.indexOf(t.charAt(n + 1));
    return (o * 16 + r) / 255;
  }
  static distanceFromOriginAngle(t, n, o) {
    let r = n / (Math.sin(o) - t * Math.cos(o));
    return r < 0 ? 1 / 0 : r;
  }
  static distanceFromOrigin(t, n) {
    return Math.abs(n) / Math.sqrt(Math.pow(t, 2) + 1);
  }
  static min6(t, n, o, r, i, a) {
    return Math.min(t, Math.min(n, Math.min(o, Math.min(r, Math.min(i, a)))));
  }
  rgbToHex() {
    ((this.hex = "#"),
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
    ((this.rgb_r = e.fromLinear(e.m_r0 * this.xyz_x + e.m_r1 * this.xyz_y + e.m_r2 * this.xyz_z)),
      (this.rgb_g = e.fromLinear(e.m_g0 * this.xyz_x + e.m_g1 * this.xyz_y + e.m_g2 * this.xyz_z)),
      (this.rgb_b = e.fromLinear(e.m_b0 * this.xyz_x + e.m_b1 * this.xyz_y + e.m_b2 * this.xyz_z)));
  }
  rgbToXyz() {
    let t = e.toLinear(this.rgb_r),
      n = e.toLinear(this.rgb_g),
      o = e.toLinear(this.rgb_b);
    ((this.xyz_x = 0.41239079926595 * t + 0.35758433938387 * n + 0.18048078840183 * o),
      (this.xyz_y = 0.21263900587151 * t + 0.71516867876775 * n + 0.072192315360733 * o),
      (this.xyz_z = 0.019330818715591 * t + 0.11919477979462 * n + 0.95053215224966 * o));
  }
  xyzToLuv() {
    let t = this.xyz_x + 15 * this.xyz_y + 3 * this.xyz_z,
      n = 4 * this.xyz_x,
      o = 9 * this.xyz_y;
    (t !== 0 ? ((n /= t), (o /= t)) : ((n = NaN), (o = NaN)),
      (this.luv_l = e.yToL(this.xyz_y)),
      this.luv_l === 0
        ? ((this.luv_u = 0), (this.luv_v = 0))
        : ((this.luv_u = 13 * this.luv_l * (n - e.refU)),
          (this.luv_v = 13 * this.luv_l * (o - e.refV))));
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
      let t = Math.atan2(this.luv_v, this.luv_u);
      ((this.lch_h = (t * 180) / Math.PI), this.lch_h < 0 && (this.lch_h = 360 + this.lch_h));
    }
  }
  lchToLuv() {
    let t = (this.lch_h / 180) * Math.PI;
    ((this.luv_l = this.lch_l),
      (this.luv_u = Math.cos(t) * this.lch_c),
      (this.luv_v = Math.sin(t) * this.lch_c));
  }
  calculateBoundingLines(t) {
    let n = Math.pow(t + 16, 3) / 1560896,
      o = n > e.epsilon ? n : t / e.kappa,
      r = o * (284517 * e.m_r0 - 94839 * e.m_r2),
      i = o * (838422 * e.m_r2 + 769860 * e.m_r1 + 731718 * e.m_r0),
      a = o * (632260 * e.m_r2 - 126452 * e.m_r1),
      s = o * (284517 * e.m_g0 - 94839 * e.m_g2),
      l = o * (838422 * e.m_g2 + 769860 * e.m_g1 + 731718 * e.m_g0),
      u = o * (632260 * e.m_g2 - 126452 * e.m_g1),
      c = o * (284517 * e.m_b0 - 94839 * e.m_b2),
      m = o * (838422 * e.m_b2 + 769860 * e.m_b1 + 731718 * e.m_b0),
      p = o * (632260 * e.m_b2 - 126452 * e.m_b1);
    ((this.r0s = r / a),
      (this.r0i = (i * t) / a),
      (this.r1s = r / (a + 126452)),
      (this.r1i = ((i - 769860) * t) / (a + 126452)),
      (this.g0s = s / u),
      (this.g0i = (l * t) / u),
      (this.g1s = s / (u + 126452)),
      (this.g1i = ((l - 769860) * t) / (u + 126452)),
      (this.b0s = c / p),
      (this.b0i = (m * t) / p),
      (this.b1s = c / (p + 126452)),
      (this.b1i = ((m - 769860) * t) / (p + 126452)));
  }
  calcMaxChromaHpluv() {
    let t = e.distanceFromOrigin(this.r0s, this.r0i),
      n = e.distanceFromOrigin(this.r1s, this.r1i),
      o = e.distanceFromOrigin(this.g0s, this.g0i),
      r = e.distanceFromOrigin(this.g1s, this.g1i),
      i = e.distanceFromOrigin(this.b0s, this.b0i),
      a = e.distanceFromOrigin(this.b1s, this.b1i);
    return e.min6(t, n, o, r, i, a);
  }
  calcMaxChromaHsluv(t) {
    let n = (t / 360) * Math.PI * 2,
      o = e.distanceFromOriginAngle(this.r0s, this.r0i, n),
      r = e.distanceFromOriginAngle(this.r1s, this.r1i, n),
      i = e.distanceFromOriginAngle(this.g0s, this.g0i, n),
      a = e.distanceFromOriginAngle(this.g1s, this.g1i, n),
      s = e.distanceFromOriginAngle(this.b0s, this.b0i, n),
      l = e.distanceFromOriginAngle(this.b1s, this.b1i, n);
    return e.min6(o, r, i, a, s, l);
  }
  hsluvToLch() {
    if (this.hsluv_l > 99.9999999) ((this.lch_l = 100), (this.lch_c = 0));
    else if (this.hsluv_l < 1e-8) ((this.lch_l = 0), (this.lch_c = 0));
    else {
      ((this.lch_l = this.hsluv_l), this.calculateBoundingLines(this.hsluv_l));
      let t = this.calcMaxChromaHsluv(this.hsluv_h);
      this.lch_c = (t / 100) * this.hsluv_s;
    }
    this.lch_h = this.hsluv_h;
  }
  lchToHsluv() {
    if (this.lch_l > 99.9999999) ((this.hsluv_s = 0), (this.hsluv_l = 100));
    else if (this.lch_l < 1e-8) ((this.hsluv_s = 0), (this.hsluv_l = 0));
    else {
      this.calculateBoundingLines(this.lch_l);
      let t = this.calcMaxChromaHsluv(this.lch_h);
      ((this.hsluv_s = (this.lch_c / t) * 100), (this.hsluv_l = this.lch_l));
    }
    this.hsluv_h = this.lch_h;
  }
  hpluvToLch() {
    if (this.hpluv_l > 99.9999999) ((this.lch_l = 100), (this.lch_c = 0));
    else if (this.hpluv_l < 1e-8) ((this.lch_l = 0), (this.lch_c = 0));
    else {
      ((this.lch_l = this.hpluv_l), this.calculateBoundingLines(this.hpluv_l));
      let t = this.calcMaxChromaHpluv();
      this.lch_c = (t / 100) * this.hpluv_p;
    }
    this.lch_h = this.hpluv_h;
  }
  lchToHpluv() {
    if (this.lch_l > 99.9999999) ((this.hpluv_p = 0), (this.hpluv_l = 100));
    else if (this.lch_l < 1e-8) ((this.hpluv_p = 0), (this.hpluv_l = 0));
    else {
      this.calculateBoundingLines(this.lch_l);
      let t = this.calcMaxChromaHpluv();
      ((this.hpluv_p = (this.lch_c / t) * 100), (this.hpluv_l = this.lch_l));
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
};
J.hexChars = "0123456789abcdef";
J.refY = 1;
J.refU = 0.19783000664283;
J.refV = 0.46831999493879;
J.kappa = 903.2962962;
J.epsilon = 0.0088564516;
J.m_r0 = 3.240969941904521;
J.m_r1 = -1.537383177570093;
J.m_r2 = -0.498610760293;
J.m_g0 = -0.96924363628087;
J.m_g1 = 1.87596750150772;
J.m_g2 = 0.041555057407175;
J.m_b0 = 0.055630079696993;
J.m_b1 = -0.20397695888897;
J.m_b2 = 1.056971514242878;
var pe = new J();
function _l(e, t, n) {
  return (
    (pe.rgb_r = e / 255),
    (pe.rgb_g = t / 255),
    (pe.rgb_b = n / 255),
    pe.rgbToHsluv(),
    { h: pe.hsluv_h, s: pe.hsluv_s, l: pe.hsluv_l }
  );
}
function Ul(e, t, n, o = 1) {
  return (
    (pe.hsluv_h = e),
    (pe.hsluv_s = t),
    (pe.hsluv_l = n),
    pe.hsluvToRgb(),
    { r: pe.rgb_r * 255, g: pe.rgb_g * 255, b: pe.rgb_b * 255, a: o }
  );
}
function Bt(e, t, n, o) {
  let r = Math.round(e),
    i = Math.round(t * 100),
    a = Math.round(n * 100);
  return o === void 0 || o === 1
    ? "hsv(" + r + ", " + i + "%, " + a + "%)"
    : "hsva(" + r + ", " + i + "%, " + a + "%, " + o + ")";
}
function Kl(e, t, n) {
  return {
    r: tt(e) ? se(e, 255) * 255 : 0,
    g: tt(t) ? se(t, 255) * 255 : 0,
    b: tt(n) ? se(n, 255) * 255 : 0,
  };
}
function bi(e, t, n, o) {
  let r = [
    gi(Math.round(e).toString(16)),
    gi(Math.round(t).toString(16)),
    gi(Math.round(n).toString(16)),
  ];
  return o &&
    r[0].charAt(0) === r[0].charAt(1) &&
    r[1].charAt(0) === r[1].charAt(1) &&
    r[2].charAt(0) === r[2].charAt(1)
    ? r[0].charAt(0) + r[1].charAt(0) + r[2].charAt(0)
    : r.join("");
}
function Et(e, t, n) {
  let o,
    r,
    i = se(e, 255),
    a = se(t, 255),
    s = se(n, 255),
    l = Math.max(i, a, s),
    u = Math.min(i, a, s),
    c = (r = o = (l + u) / 2);
  if (l === u) c = r = 0;
  else {
    let m = l - u;
    switch (((r = o > 0.5 ? m / (2 - l - u) : m / (l + u)), l)) {
      case i:
        c = (a - s) / m + (a < s ? 6 : 0);
        break;
      case a:
        c = (s - i) / m + 2;
        break;
      case s:
        c = (i - a) / m + 4;
        break;
    }
    c /= 6;
  }
  return { h: c * 360, s: r, l: o };
}
function xi(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && (n -= 1),
    n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
  );
}
function $l(e, t, n) {
  let o, r, i;
  if (((e = se(e, 360)), (t = se(t * 100, 100)), (n = se(n * 100, 100)), t === 0)) o = r = i = n;
  else {
    let a = n < 0.5 ? n * (1 + t) : n + t - n * t,
      s = 2 * n - a;
    ((o = xi(s, a, e + 1 / 3)), (r = xi(s, a, e)), (i = xi(s, a, e - 1 / 3)));
  }
  return { r: o * 255, g: r * 255, b: i * 255 };
}
function Ti(e, t, n) {
  ((e = se(e, 255)), (t = se(t, 255)), (n = se(n, 255)));
  let o = Math.max(e, t, n),
    r = Math.min(e, t, n),
    i = o - r,
    a = 0,
    s = o === 0 ? 0 : i / o,
    l = o;
  if (o === r) a = 0;
  else {
    switch (o) {
      case e:
        a = (t - n) / i + (t < n ? 6 : 0);
        break;
      case t:
        a = (n - e) / i + 2;
        break;
      case n:
        a = (e - t) / i + 4;
        break;
    }
    a /= 6;
  }
  return { h: a, s, v: l };
}
function ql(e, t, n) {
  ((e = se(e, 360) * 6), (t = se(t * 100, 100)), (n = se(n * 100, 100)));
  let o = Math.floor(e),
    r = e - o,
    i = n * (1 - t),
    a = n * (1 - r * t),
    s = n * (1 - (1 - r) * t),
    l = o % 6,
    u = [n, a, i, i, s, n][l],
    c = [s, n, n, a, i, i][l],
    m = [i, i, s, n, n, a][l];
  return { r: u * 255, g: c * 255, b: m * 255 };
}
function se(e, t) {
  let n, o;
  if ((typeof t == "string" ? (n = parseFloat(t)) : (n = t), typeof e == "string")) {
    yy(e) && (e = "100%");
    let r = hy(e);
    ((o = Math.min(n, Math.max(0, parseFloat(e)))), r && (o = Math.floor(o * n) / 100));
  } else o = e;
  return Math.abs(o - n) < 1e-6 ? 1 : (o % n) / n;
}
function yy(e) {
  return typeof e == "string" && e.includes(".") && parseFloat(e) === 1;
}
function hy(e) {
  return typeof e == "string" && e.includes("%");
}
function gi(e) {
  return e.length === 1 ? "0" + e : "" + e;
}
var Ee = (() => {
  let n = "(?:" + "[-\\+]?\\d*\\.\\d+%?" + ")|(?:" + "[-\\+]?\\d+%?" + ")",
    o = "[\\s|\\(]+(" + n + ")[,|\\s]+(" + n + ")[,|\\s]+(" + n + ")\\s*\\)?",
    r = "[\\s|\\(]+(" + n + ")[,|\\s]+(" + n + ")[,|\\s]+(" + n + ")[,|\\s]+(" + n + ")\\s*\\)?";
  return {
    rgb: new RegExp("rgb" + o),
    rgba: new RegExp("rgba" + r),
    hsl: new RegExp("hsl" + o),
    hsla: new RegExp("hsla" + r),
    hsv: new RegExp("hsv" + o),
    hsva: new RegExp("hsva" + r),
    hex3: /^([\da-f])([\da-f])([\da-f])$/iu,
    hex6: /^([\da-f]{2})([\da-f]{2})([\da-f]{2})$/iu,
    hex4: /^#?([\da-f])([\da-f])([\da-f])([\da-f])$/iu,
    hex8: /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})([\da-f]{2})$/iu,
  };
})();
function dn(e) {
  if (e.includes("gradient(") || e.includes("var(")) return !1;
  let t = /^[\s,#]+/u,
    n = e.replace(t, "").trimEnd().toLowerCase(),
    o = un[n];
  if ((o && (n = o), n === "transparent")) return { r: 0, g: 0, b: 0, a: 0, format: "name" };
  let r;
  return (r = Ee.rgb.exec(n))
    ? {
        r: parseInt(r[1] ?? ""),
        g: parseInt(r[2] ?? ""),
        b: parseInt(r[3] ?? ""),
        a: 1,
        format: "rgb",
      }
    : (r = Ee.rgba.exec(n))
      ? {
          r: parseInt(r[1] ?? ""),
          g: parseInt(r[2] ?? ""),
          b: parseInt(r[3] ?? ""),
          a: parseFloat(r[4] ?? ""),
          format: "rgb",
        }
      : (r = Ee.hsl.exec(n))
        ? { h: parseInt(r[1] ?? ""), s: Ge(r[2] ?? ""), l: Ge(r[3] ?? ""), a: 1, format: "hsl" }
        : (r = Ee.hsla.exec(n))
          ? {
              h: parseInt(r[1] ?? ""),
              s: Ge(r[2] ?? ""),
              l: Ge(r[3] ?? ""),
              a: parseFloat(r[4] ?? ""),
              format: "hsl",
            }
          : (r = Ee.hsv.exec(n))
            ? { h: parseInt(r[1] ?? ""), s: Ge(r[2] ?? ""), v: Ge(r[3] ?? ""), a: 1, format: "hsv" }
            : (r = Ee.hsva.exec(n))
              ? {
                  h: parseInt(r[1] ?? ""),
                  s: Ge(r[2] ?? ""),
                  v: Ge(r[3] ?? ""),
                  a: parseFloat(r[4] ?? ""),
                  format: "hsv",
                }
              : (r = Ee.hex8.exec(n))
                ? {
                    r: xe(r[1] ?? ""),
                    g: xe(r[2] ?? ""),
                    b: xe(r[3] ?? ""),
                    a: jl(r[4] ?? ""),
                    format: o ? "name" : "hex",
                  }
                : (r = Ee.hex6.exec(n))
                  ? {
                      r: xe(r[1] ?? ""),
                      g: xe(r[2] ?? ""),
                      b: xe(r[3] ?? ""),
                      a: 1,
                      format: o ? "name" : "hex",
                    }
                  : (r = Ee.hex4.exec(n))
                    ? {
                        r: xe(`${r[1]}${r[1]}`),
                        g: xe(`${r[2]}${r[2]}`),
                        b: xe(`${r[3]}${r[3]}`),
                        a: jl(r[4] + "" + r[4]),
                        format: o ? "name" : "hex",
                      }
                    : (r = Ee.hex3.exec(n))
                      ? {
                          r: xe(`${r[1]}${r[1]}`),
                          g: xe(`${r[2]}${r[2]}`),
                          b: xe(`${r[3]}${r[3]}`),
                          a: 1,
                          format: o ? "name" : "hex",
                        }
                      : !1;
}
function xe(e) {
  return parseInt(e, 16);
}
function jl(e) {
  return xe(e) / 255;
}
var xy =
  /^color\(display-p3\s+(?<r>\d+\.\d+|\d+|\.\d+)\s+(?<g>\d+\.\d+|\d+|\.\d+)\s+(?<b>\d+\.\d+|\d+|\.\d+)(?:\s*\/\s*(?<a>\d+\.\d+|\d+|\.\d+))?\)$/u;
function Xl(e) {
  let t = xy.exec(e);
  if (!t) return null;
  let { r: n = "0", g: o = "0", b: r = "0", a: i } = t.groups ?? {};
  return { r: parseFloat(n), g: parseFloat(o), b: parseFloat(r), a: i ? parseFloat(i) : 1 };
}
function Ci(e = 0) {
  let t = Math.abs(e);
  return t <= 0.04045 ? e / 12.92 : (Math.sign(e) || 1) * ((t + 0.055) / 1.055) ** 2.4;
}
function Yl({ r: e, g: t, b: n, a: o }) {
  return { r: Ci(e), g: Ci(t), b: Ci(n), a: o };
}
function Vi(e = 0) {
  let t = Math.abs(e);
  return t > 0.0031308 ? (Math.sign(e) || 1) * (1.055 * t ** (1 / 2.4) - 0.055) : e * 12.92;
}
function Jl({ r: e, g: t, b: n, a: o }) {
  return { r: Vi(e), g: Vi(t), b: Vi(n), a: o };
}
var gy = (e) => {
    let { r: t, g: n, b: o, a: r } = Yl(e);
    return {
      x: 0.486570948648216 * t + 0.265667693169093 * n + 0.1982172852343625 * o,
      y: 0.2289745640697487 * t + 0.6917385218365062 * n + 0.079286914093745 * o,
      z: 0 * t + 0.0451133818589026 * n + 1.043944368900976 * o,
      a: r,
    };
  },
  by = ({ x: e = 0, y: t = 0, z: n = 0, a: o = 1 }) =>
    Jl({
      r: e * 3.2409699419045226 - t * 1.537383177570094 - 0.4986107602930034 * n,
      g: e * -0.9692436362808796 + t * 1.8759675015077204 + 0.0415550574071756 * n,
      b: e * 0.0556300796969936 - t * 0.2039769588889765 + 1.0569715142428784 * n,
      a: o,
    }),
  Ty = (e) => {
    let { r: t, g: n, b: o, a: r } = Yl(e);
    return {
      x: 0.4123907992659593 * t + 0.357584339383878 * n + 0.1804807884018343 * o,
      y: 0.2126390058715102 * t + 0.715168678767756 * n + 0.0721923153607337 * o,
      z: 0.0193308187155918 * t + 0.119194779794626 * n + 0.9505321522496607 * o,
      a: r,
    };
  },
  Cy = ({ x: e = 0, y: t = 0, z: n = 0, a: o = 1 }) =>
    Jl({
      r: e * 2.4934969119414263 - t * 0.9313836179191242 - 0.402710784450717 * n,
      g: e * -0.8294889695615749 + t * 1.7626640603183465 + 0.0236246858419436 * n,
      b: e * 0.0358458302437845 - t * 0.0761723892680418 + 0.9568845240076871 * n,
      a: o,
    });
function Zl({ r: e, g: t, b: n, a: o }) {
  let r = Math.max(e, t, n),
    i = Math.min(e, t, n),
    a = { h: 0, s: r === 0 ? 0 : 1 - i / r, v: r, a: o };
  return (
    r - i !== 0 &&
      (a.h =
        (r === e
          ? (t - n) / (r - i) + (t < n ? 6 : 0)
          : r === t
            ? (n - e) / (r - i) + 2
            : (e - t) / (r - i) + 4) * 60),
    a
  );
}
function Vy(e) {
  return (e = e % 360) < 0 ? e + 360 : e;
}
function Si({ h: e = 0, s: t = 0, v: n = 0, a: o = 1 }) {
  let r = Vy(e),
    i = Math.abs(((r / 60) % 2) - 1);
  switch (Math.floor(r / 60)) {
    case 0:
      return { r: n, g: n * (1 - t * i), b: n * (1 - t), a: o };
    case 1:
      return { r: n * (1 - t * i), g: n, b: n * (1 - t), a: o };
    case 2:
      return { r: n * (1 - t), g: n, b: n * (1 - t * i), a: o };
    case 3:
      return { r: n * (1 - t), g: n * (1 - t * i), b: n, a: o };
    case 4:
      return { r: n * (1 - t * i), g: n * (1 - t), b: n, a: o };
    case 5:
      return { r: n, g: n * (1 - t), b: n * (1 - t * i), a: o };
    default:
      return { r: n * (1 - t), g: n * (1 - t), b: n * (1 - t), a: o };
  }
}
function Ri(e) {
  return Cy(Ty(e));
}
function Ql(e) {
  return by(gy(e));
}
var uo = class e {
  format = "p3";
  r;
  g;
  b;
  a;
  constructor(t) {
    ((this.r = t.r ?? 0), (this.g = t.g ?? 0), (this.b = t.b ?? 0), (this.a = t.a ?? 1));
  }
  hsv() {
    return Zl(this);
  }
  rgb() {
    return Ql(this);
  }
  hsl() {
    return Et(this.r, this.g, this.b);
  }
  toString(t = "p3", n) {
    switch (t) {
      case "p3": {
        let o = n?.r ?? this.r,
          r = n?.g ?? this.g,
          i = n?.b ?? this.b,
          a = n?.a ?? this.a;
        return a === 1
          ? `color(display-p3 ${o} ${r} ${i})`
          : `color(display-p3 ${o} ${r} ${i} / ${a})`;
      }
      case "srgb": {
        let o = this.rgb(),
          r = Math.round(Math.max(0, Math.min(o.r, 1)) * 100) / 100,
          i = Math.round(Math.max(0, Math.min(o.g, 1)) * 100) / 100,
          a = Math.round(Math.max(0, Math.min(o.b, 1)) * 100) / 100,
          s = n?.r ?? r * 255,
          l = n?.g ?? i * 255,
          u = n?.b ?? a * 255,
          c = n?.a ?? o.a ?? 1;
        return c === 1 ? `rgb(${s}, ${l}, ${u})` : `rgba(${s}, ${l}, ${u}, ${c})`;
      }
    }
  }
  static isP3String(t) {
    return t.startsWith("color(display-p3");
  }
  static fromHSV(t, n = "p3") {
    switch (n) {
      case "p3":
        return new e(Si(t));
      case "srgb":
        return new e(Ri(Si(t)));
    }
  }
  static fromRGB(t) {
    return new e(
      Ri({
        r: Math.round((t.r / 255) * 1e4) / 1e4,
        g: Math.round((t.g / 255) * 1e4) / 1e4,
        b: Math.round((t.b / 255) * 1e4) / 1e4,
        a: t.a ?? 1,
      })
    );
  }
  static fromRGBString(t) {
    let n = C(t);
    if (n) return e.fromRGB(n);
  }
  static fromString(t) {
    if (!e.isP3String(t)) return;
    let n = Xl(t);
    if (n) return new e({ r: n.r, g: n.g, b: n.b, a: n.a });
  }
  static srgbFromValue(t) {
    if (!ee(t)) return t;
    let n = e.fromString(t);
    return n ? n.toString("srgb") : t;
  }
  static multiplyAlpha(t, n) {
    return new e({ r: t.r, g: t.g, b: t.b, a: t.a * n });
  }
};
function ek(e) {
  return uo.srgbFromValue(e);
}
var eu = new Map(),
  C = (() => {
    function e(r, i, a, s) {
      if (typeof r == "string") {
        let u = eu.get(r);
        return u || ((u = t(r)), u === void 0 ? { ...e("black"), isValid: !1 } : (eu.set(r, u), u));
      }
      let l = t(r, i, a, s);
      return l !== void 0 ? l : { ...e("black"), isValid: !1 };
    }
    function t(r, i, a, s) {
      if (r === "") return;
      let l = Sy(r, i, a, s);
      if (l) {
        let u = {
          r: l.r,
          g: l.g,
          b: l.b,
          a: l.a,
          h: l.h,
          s: l.s,
          l: l.l,
          initialValue: typeof r == "string" && l.format !== "hsv" ? r : void 0,
          roundA: Math.round(100 * l.a) / 100,
          format: l.format,
          mix: e.mix,
          toValue: () => e.toRgbString(u),
        };
        return u;
      } else return;
    }
    let n = {
      isRGB(r) {
        return r === "rgb" || r === "rgba";
      },
      isHSL(r) {
        return r === "hsl" || r === "hsla";
      },
    };
    ((e.inspect = (r, i) =>
      r.format === "hsl"
        ? `<${r.constructor.name} h:${r.h} s:${r.s} l:${r.l} a:${r.a}>`
        : r.format === "hex" || r.format === "name"
          ? `<${r.constructor.name} "${i}">`
          : `<${r.constructor.name} r:${r.r} g:${r.g} b:${r.b} a:${r.a}>`),
      (e.isColor = (r) => (typeof r == "string" ? e.isColorString(r) : e.isColorObject(r))),
      (e.isColorString = (r) => (typeof r == "string" ? dn(r) !== !1 : !1)),
      (e.isColorObject = (r) =>
        q(r) &&
        typeof r.r == "number" &&
        typeof r.g == "number" &&
        typeof r.b == "number" &&
        typeof r.h == "number" &&
        typeof r.s == "number" &&
        typeof r.l == "number" &&
        typeof r.a == "number" &&
        typeof r.roundA == "number" &&
        typeof r.format == "string"),
      (e.toString = (r) => e.toRgbString(r)),
      (e.toHex = (r, i = !1) => bi(r.r, r.g, r.b, i)),
      (e.toHexString = (r, i = !1) => `#${e.toHex(r, i)}`),
      (e.isP3String = (r) => (typeof r != "string" ? !1 : uo.isP3String(r))),
      (e.toRgbString = (r) =>
        r.a === 1
          ? "rgb(" + Math.round(r.r) + ", " + Math.round(r.g) + ", " + Math.round(r.b) + ")"
          : "rgba(" +
            Math.round(r.r) +
            ", " +
            Math.round(r.g) +
            ", " +
            Math.round(r.b) +
            ", " +
            r.roundA +
            ")"),
      (e.toHusl = (r) => ({ ..._l(r.r, r.g, r.b), a: r.roundA })),
      (e.toHslString = (r) => {
        let i = e.toHsl(r),
          a = Math.round(i.h),
          s = Math.round(i.s * 100),
          l = Math.round(i.l * 100);
        return r.a === 1
          ? "hsl(" + a + ", " + s + "%, " + l + "%)"
          : "hsla(" + a + ", " + s + "%, " + l + "%, " + r.roundA + ")";
      }),
      (e.toHsv = (r) => {
        let i = Ti(r.r, r.g, r.b);
        return { h: i.h * 360, s: i.s, v: i.v, a: r.a };
      }),
      (e.toHsvString = (r) => {
        let i = Ti(r.r, r.g, r.b),
          a = Math.round(i.h * 360),
          s = Math.round(i.s * 100),
          l = Math.round(i.v * 100);
        return r.a === 1
          ? "hsv(" + a + ", " + s + "%, " + l + "%)"
          : "hsva(" + a + ", " + s + "%, " + l + "%, " + r.roundA + ")";
      }),
      (e.toName = (r) => {
        if (r.a === 0) return "transparent";
        if (r.a < 1) return !1;
        let i = bi(r.r, r.g, r.b, !0);
        for (let a of Object.keys(un)) if (un[a] === i) return a;
        return !1;
      }),
      (e.toHsl = (r) => ({ h: Math.round(r.h), s: r.s, l: r.l, a: r.a })),
      (e.toRgb = (r) => ({ r: Math.round(r.r), g: Math.round(r.g), b: Math.round(r.b), a: r.a })),
      (e.brighten = (r, i = 10) => {
        let a = e.toRgb(r);
        return (
          (a.r = Math.max(0, Math.min(255, a.r - Math.round(255 * -(i / 100))))),
          (a.g = Math.max(0, Math.min(255, a.g - Math.round(255 * -(i / 100))))),
          (a.b = Math.max(0, Math.min(255, a.b - Math.round(255 * -(i / 100))))),
          e(a)
        );
      }),
      (e.lighten = (r, i = 10) => {
        let a = e.toHsl(r);
        return ((a.l += i / 100), (a.l = Math.min(1, Math.max(0, a.l))), e(a));
      }),
      (e.darken = (r, i = 10) => {
        let a = e.toHsl(r);
        return ((a.l -= i / 100), (a.l = Math.min(1, Math.max(0, a.l))), e(a));
      }),
      (e.saturate = (r, i = 10) => {
        let a = e.toHsl(r);
        return ((a.s += i / 100), (a.s = Math.min(1, Math.max(0, a.s))), e(a));
      }),
      (e.desaturate = (r, i = 10) => {
        let a = e.toHsl(r);
        return ((a.s -= i / 100), (a.s = Math.min(1, Math.max(0, a.s))), e(a));
      }),
      (e.grayscale = (r) => e.desaturate(r, 100)),
      (e.hueRotate = (r, i) => {
        let a = e.toHsl(r);
        return ((a.h += i), (a.h = a.h > 360 ? a.h - 360 : a.h), e(a));
      }),
      (e.alpha = (r, i = 1) => e({ r: r.r, g: r.g, b: r.b, a: i })),
      (e.transparent = (r) => e.alpha(r, 0)),
      (e.multiplyAlpha = (r, i = 1) => e({ r: r.r, g: r.g, b: r.b, a: r.a * i })),
      (e.alphaComposite = (r, i) => {
        if (r.a === 1) return r;
        if (i.a < 1)
          throw new Error(
            "Bottom color must be fully opaque for alpha blending, you should check and determine your own strategy for resolving alpha bottom layers, ie. `Color.alphaComposite(bottom, Color('white'))`"
          );
        return r.a === 0
          ? i
          : e({
              r: Math.round(r.r * r.a + i.r * (1 - r.a)),
              g: Math.round(r.g * r.a + i.g * (1 - r.a)),
              b: Math.round(r.b * r.a + i.b * (1 - r.a)),
              a: 1,
            });
      }),
      (e.interpolate = (r, i, a = "rgb") => {
        if (!e.isColorObject(r) || !e.isColorObject(i))
          throw new TypeError("Both arguments for Color.interpolate must be Color objects");
        return (s) => e.mixAsColor(r, i, s, !1, a);
      }),
      (e.mix = (r, i, { model: a = "rgb" } = {}) => {
        let s = typeof r == "string" ? e(r) : r,
          l = e.interpolate(s, i, a);
        return (u) => e.toRgbString(l(u));
      }),
      (e.mixAsColor = (r, i, a = 0.5, s = !1, l = "rgb") => {
        let u = null;
        if (n.isRGB(l))
          u = e({
            r: He(a, [0, 1], [r.r, i.r], s),
            g: He(a, [0, 1], [r.g, i.g], s),
            b: He(a, [0, 1], [r.b, i.b], s),
            a: He(a, [0, 1], [r.a, i.a], s),
          });
        else {
          let c, m;
          (n.isHSL(l)
            ? ((c = e.toHsl(r)), (m = e.toHsl(i)))
            : ((c = e.toHusl(r)), (m = e.toHusl(i))),
            c.s === 0 ? (c.h = m.h) : m.s === 0 && (m.h = c.h));
          let p = c.h,
            x = m.h,
            h = x - p;
          h > 180 ? (h = x - 360 - p) : h < -180 && (h = x + 360 - p);
          let b = {
            h: He(a, [0, 1], [p, p + h], s),
            s: He(a, [0, 1], [c.s, m.s], s),
            l: He(a, [0, 1], [c.l, m.l], s),
            a: He(a, [0, 1], [r.a, i.a], s),
          };
          n.isHSL(l) ? (u = e(b)) : (u = e(Ul(b.h, b.s, b.l, b.a)));
        }
        return u;
      }),
      (e.random = (r = 1) => {
        function i() {
          return Math.floor(Math.random() * 255);
        }
        return e("rgba(" + i() + ", " + i() + ", " + i() + ", " + r + ")");
      }),
      (e.grey = (r = 0.5, i = 1) => (
        (r = Math.floor(r * 255)),
        e("rgba(" + r + ", " + r + ", " + r + ", " + i + ")")
      )),
      (e.gray = e.grey),
      (e.rgbToHsl = (r, i, a) => Et(r, i, a)),
      (e.isValidColorProperty = (r, i) =>
        !!(
          (r.toLowerCase().slice(-5) === "color" || r === "fill" || r === "stroke") &&
          typeof i == "string" &&
          e.isColorString(i)
        )),
      (e.difference = (r, i) => {
        let a = (r.r + i.r) / 2,
          s = r.r - i.r,
          l = r.g - i.g,
          u = r.b - i.b,
          c = s ** 2,
          m = l ** 2,
          p = u ** 2;
        return Math.sqrt(2 * c + 4 * m + 3 * p + (a * (c - p)) / 256);
      }),
      (e.equal = (r, i, a = 0.1) =>
        !(
          Math.abs(r.r - i.r) >= a ||
          Math.abs(r.g - i.g) >= a ||
          Math.abs(r.b - i.b) >= a ||
          Math.abs(r.a - i.a) * 256 >= a
        )));
    function o(r) {
      r /= 255;
      let i = Math.abs(r);
      return i < 0.04045 ? r / 12.92 : (Math.sign(r) || 1) * ((i + 0.055) / 1.055) ** 2.4;
    }
    return (
      (e.luminance = (r) => {
        let { r: i, g: a, b: s } = e.toRgb(r);
        return 0.2126 * o(i) + 0.7152 * o(a) + 0.0722 * o(s);
      }),
      (e.contrast = (r, i) => {
        let a = e.luminance(r),
          s = e.luminance(i);
        return (Math.max(a, s) + 0.05) / (Math.min(a, s) + 0.05);
      }),
      e
    );
  })();
function Sy(e, t, n, o = 1) {
  let r;
  return (
    typeof e == "number" &&
    !Number.isNaN(e) &&
    typeof t == "number" &&
    !Number.isNaN(t) &&
    typeof n == "number" &&
    !Number.isNaN(n)
      ? (r = Ni({ r: e, g: t, b: n, a: o }))
      : typeof e == "string"
        ? (r = Ry(e))
        : typeof e == "object" &&
          (e.hasOwnProperty("r") && e.hasOwnProperty("g") && e.hasOwnProperty("b")
            ? (r = Ni(e))
            : (r = tu(e))),
    r
  );
}
function Ry(e) {
  let t = dn(e);
  if (t) return t.format === "hsl" ? tu(t) : t.format === "hsv" ? Ny(t) : Ni(t);
}
function Ny(e) {
  let t = ql(e.h, e.s, e.v);
  return { ...Et(t.r, t.g, t.b), ...t, format: "rgb", a: e.a !== void 0 ? nu(e.a) : 1 };
}
function Ni(e) {
  let t = Kl(e.r, e.g, e.b);
  return { ...Et(t.r, t.g, t.b), ...t, format: "rgb", a: e.a !== void 0 ? nu(e.a) : 1 };
}
function tu(e) {
  let t,
    n,
    o,
    r = { r: 0, g: 0, b: 0 },
    i = { h: 0, s: 0, l: 0 };
  return (
    (t = tt(e.h) ? e.h : 0),
    (t = (t + 360) % 360),
    (n = tt(e.s) ? e.s : 1),
    typeof e.s == "string" && (n = lo(e.s)),
    (o = tt(e.l) ? e.l : 0.5),
    typeof e.l == "string" && (o = lo(e.l)),
    (r = $l(t, n, o)),
    (i = { h: t, s: n, l: o }),
    { ...r, ...i, a: e.a === void 0 ? 1 : e.a, format: "hsl" }
  );
}
function nu(e) {
  return ((e = parseFloat(e)), e < 0 && (e = 0), (Number.isNaN(e) || e > 1) && (e = 1), e);
}
function co(e) {
  if (!ee(e) || e.charAt(e.length - 1) !== "%") return !1;
  let n = e.slice(0, -1),
    o = parseFloat(n);
  return Oe(o);
}
function ok(e) {
  let t = e.slice(0, -1),
    n = parseFloat(t);
  return Oe(n) ? n : 50;
}
function sk(e) {
  return e ? js(e.__class) : !1;
}
function lk(e) {
  return e ? Yr(e.__class) : !1;
}
function cn(e) {
  return e ? Jr(e.__class) : !1;
}
function uk(e) {
  return e ? _s(e.__class) : !1;
}
function dk(e, t) {
  let n = e.getNodeParent(t);
  return n === null || !cn(n);
}
function ck(e, t) {
  if (!cn(t)) return !1;
  let n = e.getNodeParent(t);
  return n === null ? !0 : !cn(n) && !qn(n);
}
var pn = Symbol("Not Found");
function po(e) {
  return e === pn;
}
function ou(e) {
  return e !== pn;
}
function Pi(e) {
  return ou(e) && !St(e);
}
function mk(e) {
  return ou(e) && e !== void 0;
}
function yk(e) {
  return Pi(e) && e !== void 0;
}
function Py(e, t) {
  return B(e) ? !Il(e, t) : e !== t;
}
function ru(e, t, n, o) {
  let r = t[e];
  if (St(r)) return;
  let i = n[e],
    a = o ? o(i) : i;
  po(r) ? (t[e] = a) : Py(a, r) && (t[e] = Zt);
}
var Sk = { codeComponentIdentifier: "", dynamicVectorSetIdentifier: void 0 },
  vy = "codeComponentIdentifier";
function fo(e) {
  return e.hasProp(vy);
}
function Rk(e, t) {
  !fo(e) ||
    !ve(e.codeComponentIdentifier) ||
    (t.codeComponentIdentifiers.add(e.codeComponentIdentifier),
    ru("dynamicVectorSetIdentifier", t, e));
}
var mo = ((V) => (
    (V.scroll = "framer/Scroll"),
    (V.page = "framer/Page"),
    (V.stack = "framer/Stack"),
    (V.prototype = "framer/Prototype"),
    (V.device = "__builtin/Device"),
    (V.legacyDevice = "@framer/framer.default/./Device.tsx_Device"),
    (V.legacyUnsplash = "@framer/framer.default/./Unsplash.tsx_Unsplash"),
    (V.navigationAction = "framer/useNavigate"),
    (V.openURLAction = "framer/useOpenURL"),
    (V.consoleLogAction = "framer/useLog"),
    (V.setVariantAction = "framer/useSetVariant"),
    (V.triggerEventAction = "framer/useTriggerEvent"),
    (V.showOverlayAction = "framer/useShowOverlay"),
    (V.showRelativeOverlayAction = "framer/useShowRelativeOverlay"),
    (V.loadMoreAction = "framer/useLoadMore"),
    (V.dismissOverlayAction = "framer/useDismissOverlay"),
    (V.setLocaleAction = "framer/useSetLocale"),
    (V.setVariableValueAction = "framer/useSetVariableValue"),
    (V.resetVariableValuesAction = "framer/useResetVariableValues"),
    V
  ))(mo || {}),
  ky = new Set(Object.values(mo)),
  Pk = new Set(Object.values(mo).filter((e) => e !== "framer/Prototype"));
function vk(e) {
  return ky.has(e);
}
var Iy = new Set(["framer/Stack", "framer/Page", "framer/Scroll"]);
function fn(e) {
  return Qs(e) || Xn(e) ? !1 : !fo(e) || Dy(e);
}
function wk(e) {
  return fo(e) && e.codeComponentIdentifier === "__builtin/Device";
}
function Dy(e) {
  return Iy.has(e.codeComponentIdentifier);
}
var Ly = "fillOpacity";
function Gk(e) {
  return Ly in e;
}
var jk = { fillOpacity: void 0 },
  wy = "fillType",
  My = "fillEnabled",
  Ay = "supportsGradient",
  By = "fillImageLocalized";
function Ft(e) {
  return wy in e && fn(e);
}
function vi(e) {
  return My in e && fn(e);
}
function _k(e) {
  return Ft(e) ? (vi(e) ? !!e.fillEnabled : !0) : !1;
}
function Uk(e) {
  return By in e;
}
function Ey(e) {
  return Ay in e && fn(e);
}
function iu(e) {
  return fn(e) ? (Ey(e) ? e.supportsGradient() : Ft(e)) : !1;
}
function Fy(e) {
  return Dt(e) || iu(e);
}
function Kk(e) {
  return Fy(e) && !(cn(e) || qn(e) || Xs(e));
}
function au(e) {
  return e === "linear-gradient" || e === "radial-gradient" || e === "conic-gradient";
}
function $k(e) {
  return iu(e) ? au(e.fillType) : e.getFills().filter(Boolean).length;
}
function qk(e) {
  return e.fillEnabled && e.fillType === "image" && e.fillImage !== null;
}
function Xk(e) {
  return Ft(e) && co(e.fillImagePositionX) && co(e.fillImagePositionY);
}
function su(e) {
  return vi(e) && !e.fillEnabled ? !1 : Ft(e) && e.fillType === "image";
}
function Oy(e) {
  if (!e.fillType) return !1;
  switch (e.fillType) {
    case "color": {
      let t = e.resolveValue("fillColor");
      return t ? C(t).a === 0 : !1;
    }
    case "linear-gradient":
      return e.fillLinearGradient ? e.fillLinearGradient.alpha === 0 : !1;
    case "radial-gradient":
      return e.fillRadialGradient ? e.fillRadialGradient.alpha === 0 : !1;
    case "conic-gradient":
      return e.fillConicGradient ? e.fillConicGradient.alpha === 0 : !1;
    case "image":
      return !1;
    default:
      z(e.fillType);
  }
}
function Yk(e) {
  return !Ft(e) || (vi(e) && !e.fillEnabled) ? !1 : !Oy(e);
}
function Jk(e) {
  switch (e) {
    case void 0:
    case "contain":
      return "fit";
    default:
      return "fill";
  }
}
function Wy(e) {
  return !e || !Ft(e) ? !1 : au(e.fillType);
}
function Zk(e) {
  if (Wy(e) && !v(e.fillType))
    switch (e.fillType) {
      case "image":
      case "color":
        return;
      case "linear-gradient": {
        let t = e.fillLinearGradient?.stops.length;
        if (!t) return;
        let n = e.fillLinearGradient?.angle;
        return v(n) ? void 0 : { stops: t, info: { type: e.fillType, angle: n } };
      }
      case "radial-gradient": {
        let t = e.fillRadialGradient?.stops.length;
        return t ? { stops: t, info: { type: e.fillType, angle: 0 } } : void 0;
      }
      case "conic-gradient": {
        let t = e.fillConicGradient?.stops.length;
        if (!t) return;
        let n = e.fillLinearGradient?.angle;
        return v(n) ? void 0 : { stops: t, info: { type: e.fillType, angle: n } };
      }
      default:
        z(e.fillType);
    }
}
function Qk(e, t, n) {
  let o = n === "conic-gradient" ? 360 : 100,
    r = n === "conic-gradient" ? "deg" : "%";
  return ln.join(
    Array.from({ length: e }).map((i, a) => ln`${t} ${Math.round((a / (e - 1)) * o)}${r}`),
    ", "
  );
}
var zy = ["left", "center", "right"],
  Hy = new Set(zy),
  Gy = ["top", "center", "bottom"],
  jy = new Set(Gy);
function eI(e, t) {
  return f(e)
    ? ((t === "y" || t === "fillImagePositionY") && jy.has(e)) ||
      ((t === "x" || t === "fillImagePositionX") && Hy.has(e))
      ? !0
      : co(e)
    : !1;
}
var uu = (e) => {
    let t = P.fromRect(e.getBoundingClientRect());
    return ((t.x = t.x + Ct.scrollX), (t.y = t.y + Ct.scrollY), t);
  },
  _y = (e) => P.merge(...e.map(uu)),
  Uy = (e, t) => {
    let n = du(e, t);
    return { x: n.x, y: n.y, width: e.width, height: e.height };
  },
  Ky = (e, t) => {
    let n = cu(e, t);
    return { x: n.x, y: n.y, width: e.width, height: e.height };
  },
  ki = (e) => {
    let t = e.getBoundingClientRect();
    return { x: t.left + Ct.scrollX, y: t.top + Ct.scrollY, width: t.width, height: t.height };
  },
  $y = (e) => ({ x: e.pageX, y: e.pageY }),
  qy = (e) => ({ x: e.clientX, y: e.clientY }),
  du = (e, t) => {
    let n = ki(t);
    return { x: e.x + n.x, y: e.y + n.y };
  },
  cu = (e, t) => {
    let n = ki(t);
    return { x: e.x - n.x, y: e.y - n.y };
  },
  iI = (e, t = {}) => {
    let n = new KeyboardEvent("keydown", { bubbles: !0, keyCode: e, ...t }),
      o = document.activeElement;
    o && o.dispatchEvent(n);
  },
  aI = {
    frameFromElement: uu,
    frameFromElements: _y,
    convertToPageFrame: Uy,
    convertFromPageFrame: Ky,
    getPageFrame: ki,
    fromEventForPage: $y,
    fromEventForClient: qy,
    convertToPagePoint: du,
    convertFromPagePoint: cu,
  },
  lu,
  Xy = !ds() && typeof Document < "u" && typeof Document.parseHTMLUnsafe == "function";
function pu(e, t) {
  return Xy && !t
    ? Document.parseHTMLUnsafe(e)
    : ((lu ??= new DOMParser()), lu.parseFromString(e, t ?? "text/html"));
}
function sI(e) {
  return e
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
var Yy = /&(?:[gl]t|quot|#39|amp|#6[02]|#34|apos|#38);/gu,
  Jy = {
    "&lt;": "<",
    "&gt;": ">",
    "&quot;": '"',
    "&#39;": "'",
    "&amp;": "&",
    "&#60;": "<",
    "&#62;": ">",
    "&#34;": '"',
    "&apos;": "'",
    "&#38;": "&",
  };
function lI(e) {
  return e.replace(Yy, (t) => Jy[t]);
}
var Zy = {
  "3g2": "video/3gpp2",
  "3gp": "video/3gpp",
  "3gpp": "video/3gpp",
  "3mf": "model/3mf",
  aac: "audio/aac",
  ac: "application/pkix-attr-cert",
  adp: "audio/adpcm",
  adts: "audio/aac",
  ai: "application/postscript",
  aml: "application/automationml-aml+xml",
  amlx: "application/automationml-amlx+zip",
  amr: "audio/amr",
  apng: "image/apng",
  appcache: "text/cache-manifest",
  appinstaller: "application/appinstaller",
  appx: "application/appx",
  appxbundle: "application/appxbundle",
  asc: "application/pgp-keys",
  atom: "application/atom+xml",
  atomcat: "application/atomcat+xml",
  atomdeleted: "application/atomdeleted+xml",
  atomsvc: "application/atomsvc+xml",
  au: "audio/basic",
  avci: "image/avci",
  avcs: "image/avcs",
  avif: "image/avif",
  aw: "application/applixware",
  bdoc: "application/bdoc",
  bin: "application/octet-stream",
  bmp: "image/bmp",
  bpk: "application/octet-stream",
  btf: "image/prs.btif",
  btif: "image/prs.btif",
  buffer: "application/octet-stream",
  ccxml: "application/ccxml+xml",
  cdfx: "application/cdfx+xml",
  cdmia: "application/cdmi-capability",
  cdmic: "application/cdmi-container",
  cdmid: "application/cdmi-domain",
  cdmio: "application/cdmi-object",
  cdmiq: "application/cdmi-queue",
  cer: "application/pkix-cert",
  cgm: "image/cgm",
  cjs: "application/node",
  class: "application/java-vm",
  coffee: "text/coffeescript",
  conf: "text/plain",
  cpl: "application/cpl+xml",
  cpt: "application/mac-compactpro",
  crl: "application/pkix-crl",
  css: "text/css",
  csv: "text/csv",
  cu: "application/cu-seeme",
  cwl: "application/cwl",
  cww: "application/prs.cww",
  davmount: "application/davmount+xml",
  dbk: "application/docbook+xml",
  deb: "application/octet-stream",
  def: "text/plain",
  deploy: "application/octet-stream",
  dib: "image/bmp",
  "disposition-notification": "message/disposition-notification",
  dist: "application/octet-stream",
  distz: "application/octet-stream",
  dll: "application/octet-stream",
  dmg: "application/octet-stream",
  dms: "application/octet-stream",
  doc: "application/msword",
  dot: "application/msword",
  dpx: "image/dpx",
  drle: "image/dicom-rle",
  dsc: "text/prs.lines.tag",
  dssc: "application/dssc+der",
  dtd: "application/xml-dtd",
  dump: "application/octet-stream",
  dwd: "application/atsc-dwd+xml",
  ear: "application/java-archive",
  ecma: "application/ecmascript",
  elc: "application/octet-stream",
  emf: "image/emf",
  eml: "message/rfc822",
  emma: "application/emma+xml",
  emotionml: "application/emotionml+xml",
  eps: "application/postscript",
  epub: "application/epub+zip",
  exe: "application/octet-stream",
  exi: "application/exi",
  exp: "application/express",
  exr: "image/aces",
  ez: "application/andrew-inset",
  fdf: "application/fdf",
  fdt: "application/fdt+xml",
  fits: "image/fits",
  g3: "image/g3fax",
  gbr: "application/rpki-ghostbusters",
  geojson: "application/geo+json",
  gif: "image/gif",
  glb: "model/gltf-binary",
  gltf: "model/gltf+json",
  gml: "application/gml+xml",
  gpx: "application/gpx+xml",
  gram: "application/srgs",
  grxml: "application/srgs+xml",
  gxf: "application/gxf",
  gz: "application/gzip",
  h261: "video/h261",
  h263: "video/h263",
  h264: "video/h264",
  heic: "image/heic",
  heics: "image/heic-sequence",
  heif: "image/heif",
  heifs: "image/heif-sequence",
  hej2: "image/hej2k",
  held: "application/atsc-held+xml",
  hjson: "application/hjson",
  hlp: "application/winhlp",
  hqx: "application/mac-binhex40",
  hsj2: "image/hsj2",
  htm: "text/html",
  html: "text/html",
  ics: "text/calendar",
  ief: "image/ief",
  ifb: "text/calendar",
  iges: "model/iges",
  igs: "model/iges",
  img: "application/octet-stream",
  in: "text/plain",
  ini: "text/plain",
  ink: "application/inkml+xml",
  inkml: "application/inkml+xml",
  ipfix: "application/ipfix",
  iso: "application/octet-stream",
  its: "application/its+xml",
  jade: "text/jade",
  jar: "application/java-archive",
  jhc: "image/jphc",
  jls: "image/jls",
  jp2: "image/jp2",
  jpe: "image/jpeg",
  jpeg: "image/jpeg",
  jpf: "image/jpx",
  jpg: "image/jpeg",
  jpg2: "image/jp2",
  jpgm: "image/jpm",
  jpgv: "video/jpeg",
  jph: "image/jph",
  jpm: "image/jpm",
  jpx: "image/jpx",
  js: "text/javascript",
  json: "application/json",
  json5: "application/json5",
  jsonld: "application/ld+json",
  jsonml: "application/jsonml+json",
  jsx: "text/jsx",
  jt: "model/jt",
  jxl: "image/jxl",
  jxr: "image/jxr",
  jxra: "image/jxra",
  jxrs: "image/jxrs",
  jxs: "image/jxs",
  jxsc: "image/jxsc",
  jxsi: "image/jxsi",
  jxss: "image/jxss",
  kar: "audio/midi",
  ktx: "image/ktx",
  ktx2: "image/ktx2",
  less: "text/less",
  lgr: "application/lgr+xml",
  list: "text/plain",
  litcoffee: "text/coffeescript",
  log: "text/plain",
  lostxml: "application/lost+xml",
  lrf: "application/octet-stream",
  m1v: "video/mpeg",
  m21: "application/mp21",
  m2a: "audio/mpeg",
  m2t: "video/mp2t",
  m2ts: "video/mp2t",
  m2v: "video/mpeg",
  m3a: "audio/mpeg",
  m4a: "audio/mp4",
  m4p: "application/mp4",
  m4s: "video/iso.segment",
  ma: "application/mathematica",
  mads: "application/mads+xml",
  maei: "application/mmt-aei+xml",
  man: "text/troff",
  manifest: "text/cache-manifest",
  map: "application/json",
  mar: "application/octet-stream",
  markdown: "text/markdown",
  mathml: "application/mathml+xml",
  mb: "application/mathematica",
  mbox: "application/mbox",
  md: "text/markdown",
  mdx: "text/mdx",
  me: "text/troff",
  mesh: "model/mesh",
  meta4: "application/metalink4+xml",
  metalink: "application/metalink+xml",
  mets: "application/mets+xml",
  mft: "application/rpki-manifest",
  mid: "audio/midi",
  midi: "audio/midi",
  mime: "message/rfc822",
  mj2: "video/mj2",
  mjp2: "video/mj2",
  mjs: "text/javascript",
  mml: "text/mathml",
  mods: "application/mods+xml",
  mov: "video/quicktime",
  mp2: "audio/mpeg",
  mp21: "application/mp21",
  mp2a: "audio/mpeg",
  mp3: "audio/mpeg",
  mp4: "video/mp4",
  mp4a: "audio/mp4",
  mp4s: "application/mp4",
  mp4v: "video/mp4",
  mpd: "application/dash+xml",
  mpe: "video/mpeg",
  mpeg: "video/mpeg",
  mpf: "application/media-policy-dataset+xml",
  mpg: "video/mpeg",
  mpg4: "video/mp4",
  mpga: "audio/mpeg",
  mpp: "application/dash-patch+xml",
  mrc: "application/marc",
  mrcx: "application/marcxml+xml",
  ms: "text/troff",
  mscml: "application/mediaservercontrol+xml",
  msh: "model/mesh",
  msi: "application/octet-stream",
  msix: "application/msix",
  msixbundle: "application/msixbundle",
  msm: "application/octet-stream",
  msp: "application/octet-stream",
  mtl: "model/mtl",
  mts: "video/mp2t",
  musd: "application/mmt-usd+xml",
  mxf: "application/mxf",
  mxmf: "audio/mobile-xmf",
  mxml: "application/xv+xml",
  n3: "text/n3",
  nb: "application/mathematica",
  nq: "application/n-quads",
  nt: "application/n-triples",
  obj: "model/obj",
  oda: "application/oda",
  oga: "audio/ogg",
  ogg: "audio/ogg",
  ogv: "video/ogg",
  ogx: "application/ogg",
  omdoc: "application/omdoc+xml",
  onepkg: "application/onenote",
  onetmp: "application/onenote",
  onetoc: "application/onenote",
  onetoc2: "application/onenote",
  opf: "application/oebps-package+xml",
  opus: "audio/ogg",
  otf: "font/otf",
  owl: "application/rdf+xml",
  oxps: "application/oxps",
  p10: "application/pkcs10",
  p7c: "application/pkcs7-mime",
  p7m: "application/pkcs7-mime",
  p7s: "application/pkcs7-signature",
  p8: "application/pkcs8",
  pdf: "application/pdf",
  pfr: "application/font-tdpfr",
  pgp: "application/pgp-encrypted",
  pkg: "application/octet-stream",
  pki: "application/pkixcmp",
  pkipath: "application/pkix-pkipath",
  pls: "application/pls+xml",
  png: "image/png",
  prc: "model/prc",
  prf: "application/pics-rules",
  provx: "application/provenance+xml",
  ps: "application/postscript",
  pskcxml: "application/pskc+xml",
  pti: "image/prs.pti",
  qt: "video/quicktime",
  raml: "application/raml+yaml",
  rapd: "application/route-apd+xml",
  rdf: "application/rdf+xml",
  relo: "application/p2p-overlay+xml",
  rif: "application/reginfo+xml",
  rl: "application/resource-lists+xml",
  rld: "application/resource-lists-diff+xml",
  rmi: "audio/midi",
  rnc: "application/relax-ng-compact-syntax",
  rng: "application/xml",
  roa: "application/rpki-roa",
  roff: "text/troff",
  rq: "application/sparql-query",
  rs: "application/rls-services+xml",
  rsat: "application/atsc-rsat+xml",
  rsd: "application/rsd+xml",
  rsheet: "application/urc-ressheet+xml",
  rss: "application/rss+xml",
  rtf: "text/rtf",
  rtx: "text/richtext",
  rusd: "application/route-usd+xml",
  s3m: "audio/s3m",
  sbml: "application/sbml+xml",
  scq: "application/scvp-cv-request",
  scs: "application/scvp-cv-response",
  sdp: "application/sdp",
  senmlx: "application/senml+xml",
  sensmlx: "application/sensml+xml",
  ser: "application/java-serialized-object",
  setpay: "application/set-payment-initiation",
  setreg: "application/set-registration-initiation",
  sgi: "image/sgi",
  sgm: "text/sgml",
  sgml: "text/sgml",
  shex: "text/shex",
  shf: "application/shf+xml",
  shtml: "text/html",
  sieve: "application/sieve",
  sig: "application/pgp-signature",
  sil: "audio/silk",
  silo: "model/mesh",
  siv: "application/sieve",
  slim: "text/slim",
  slm: "text/slim",
  sls: "application/route-s-tsid+xml",
  smi: "application/smil+xml",
  smil: "application/smil+xml",
  snd: "audio/basic",
  so: "application/octet-stream",
  spdx: "text/spdx",
  spp: "application/scvp-vp-response",
  spq: "application/scvp-vp-request",
  spx: "audio/ogg",
  sql: "application/sql",
  sru: "application/sru+xml",
  srx: "application/sparql-results+xml",
  ssdl: "application/ssdl+xml",
  ssml: "application/ssml+xml",
  stk: "application/hyperstudio",
  stl: "model/stl",
  stpx: "model/step+xml",
  stpxz: "model/step-xml+zip",
  stpz: "model/step+zip",
  styl: "text/stylus",
  stylus: "text/stylus",
  svg: "image/svg+xml",
  svgz: "image/svg+xml",
  swidtag: "application/swid+xml",
  t: "text/troff",
  t38: "image/t38",
  td: "application/urc-targetdesc+xml",
  tei: "application/tei+xml",
  teicorpus: "application/tei+xml",
  text: "text/plain",
  tfi: "application/thraud+xml",
  tfx: "image/tiff-fx",
  tif: "image/tiff",
  tiff: "image/tiff",
  toml: "application/toml",
  tr: "text/troff",
  trig: "application/trig",
  ts: "video/mp2t",
  tsd: "application/timestamped-data",
  tsv: "text/tab-separated-values",
  ttc: "font/collection",
  ttf: "font/ttf",
  ttl: "text/turtle",
  ttml: "application/ttml+xml",
  txt: "text/plain",
  u3d: "model/u3d",
  u8dsn: "message/global-delivery-status",
  u8hdr: "message/global-headers",
  u8mdn: "message/global-disposition-notification",
  u8msg: "message/global",
  ubj: "application/ubjson",
  uri: "text/uri-list",
  uris: "text/uri-list",
  urls: "text/uri-list",
  vcard: "text/vcard",
  vrml: "model/vrml",
  vtt: "text/vtt",
  vxml: "application/voicexml+xml",
  war: "application/java-archive",
  wasm: "application/wasm",
  wav: "audio/wav",
  weba: "audio/webm",
  webm: "video/webm",
  webmanifest: "application/manifest+json",
  webp: "image/webp",
  wgsl: "text/wgsl",
  wgt: "application/widget",
  wif: "application/watcherinfo+xml",
  wmf: "image/wmf",
  woff: "font/woff",
  woff2: "font/woff2",
  wrl: "model/vrml",
  wsdl: "application/wsdl+xml",
  wspolicy: "application/wspolicy+xml",
  x3d: "model/x3d+xml",
  x3db: "model/x3d+fastinfoset",
  x3dbz: "model/x3d+binary",
  x3dv: "model/x3d-vrml",
  x3dvz: "model/x3d+vrml",
  x3dz: "model/x3d+xml",
  xaml: "application/xaml+xml",
  xav: "application/xcap-att+xml",
  xca: "application/xcap-caps+xml",
  xcs: "application/calendar+xml",
  xdf: "application/xcap-diff+xml",
  xdssc: "application/dssc+xml",
  xel: "application/xcap-el+xml",
  xenc: "application/xenc+xml",
  xer: "application/patch-ops-error+xml",
  xfdf: "application/xfdf",
  xht: "application/xhtml+xml",
  xhtml: "application/xhtml+xml",
  xhvml: "application/xv+xml",
  xlf: "application/xliff+xml",
  xm: "audio/xm",
  xml: "text/xml",
  xns: "application/xcap-ns+xml",
  xop: "application/xop+xml",
  xpl: "application/xproc+xml",
  xsd: "application/xml",
  xsf: "application/prs.xsf+xml",
  xsl: "application/xml",
  xslt: "application/xml",
  xspf: "application/xspf+xml",
  xvm: "application/xv+xml",
  xvml: "application/xv+xml",
  yaml: "text/yaml",
  yang: "application/yang",
  yin: "application/yin+xml",
  yml: "text/yaml",
  zip: "application/zip",
};
function fu(e) {
  let t = ("" + e).trim().toLowerCase(),
    n = t.lastIndexOf(".");
  return Zy[~n ? t.substring(++n) : t];
}
var Qy = { auto: !0, lossless: !0, small: !0, medium: !0, large: !0, full: !0 };
function mu(e) {
  return Ls(e) && e in Qy;
}
var yo = "framer/asset-reference,";
function eh(e) {
  return e.startsWith(`data:${yo}`);
}
function gI(e) {
  return fu(e)?.startsWith("image/") ?? !1;
}
var yu = "originalFilename",
  hu = "packageIdentifier",
  xu = "preferredSize",
  gu = "presetName",
  bu = "width",
  Tu = "height";
function Cu(e, t = null, n = null, o = null, r = null, i = null) {
  S(e !== "", "Can\u2019t create asset reference for empty identifier");
  let a = new URL(`data:${yo}${e}`);
  return (
    n && a.searchParams.set(yu, n),
    t && a.searchParams.set(hu, t),
    o && a.searchParams.set(xu, o),
    r && a.searchParams.set(gu, r),
    i && (a.searchParams.set(bu, i.width.toString()), a.searchParams.set(Tu, i.height.toString())),
    a.href
  );
}
function bI({
  identifier: e,
  preferredSize: t,
  intrinsicSize: n,
  packageIdentifier: o,
  originalFilename: r,
  presetName: i,
}) {
  return Cu(e, o, r, t, i, n);
}
function TI(e) {
  return Cu(
    e.identifier,
    e.packageIdentifier,
    e.originalFilename,
    e.preferredSize,
    e.presetName,
    e.intrinsicSize
  );
}
function Vu(e) {
  if (eh(e))
    try {
      let t = new URL(e),
        n = t.pathname.substring(yo.length),
        o = t.searchParams.get(yu),
        r = t.searchParams.get(hu),
        i = t.searchParams.get(xu),
        a = t.searchParams.get(gu),
        s = t.searchParams.get(bu),
        l = t.searchParams.get(Tu);
      return {
        identifier: n,
        originalFilename: o,
        packageIdentifier: r,
        preferredSize: mu(i) ? i : void 0,
        presetName: a,
        fileExtension: o && th(o),
        intrinsicSize: s && l ? { width: parseInt(s), height: parseInt(l) } : void 0,
      };
    } catch {
      return;
    }
}
function th(e) {
  return e.split(".").pop() ?? "";
}
var Ii = class {
    markAsRead() {}
  },
  Di = class extends Ii {},
  ho = class extends Di {
    childIds = [];
    childById = new Map();
    constructor(t) {
      if ((super(), t)) for (let n of t) this.push(n);
    }
    get length() {
      return this.childIds.length;
    }
    at(t) {
      let n = this.childIds.at(t);
      if (n) return this.childById.get(n);
    }
    indexOf(t) {
      return this.findIndex((n) => n === t);
    }
    some(t) {
      for (let n = 0; n < this.childIds.length; n++) {
        let o = this.childIds[n],
          r = this.childById.get(o);
        if (t(r, n)) return !0;
      }
      return !1;
    }
    every(t) {
      for (let n = 0; n < this.childIds.length; n++) {
        let o = this.childIds[n],
          r = this.childById.get(o);
        if (!t(r, n)) return !1;
      }
      return !0;
    }
    forEach(t) {
      for (let n = 0; n < this.childIds.length; n++) {
        let o = this.childIds[n],
          r = this.childById.get(o);
        t(r, n);
      }
    }
    map(t) {
      let n = Array(this.childIds.length);
      for (let o = 0; o < this.childIds.length; o++) {
        let r = this.childIds[o],
          i = this.childById.get(r);
        n[o] = t(i, o);
      }
      return n;
    }
    reduce(t, n) {
      let o = n;
      for (let r = 0; r < this.childIds.length; r++) {
        let i = this.childIds[r],
          a = this.childById.get(i);
        o = t(o, a, r);
      }
      return o;
    }
    filter(t) {
      let n = [];
      for (let o = 0; o < this.childIds.length; o++) {
        let r = this.childIds[o],
          i = this.childById.get(r);
        t(i, o) && n.push(i);
      }
      return n;
    }
    sort(t) {
      let n = this.toArray().sort(t);
      for (let o = 0; o < n.length; o++) this.childIds[o] = n[o].id;
    }
    find(t) {
      let n = this.findIndex(t);
      if (n !== -1) return this.at(n);
    }
    findIndex(t) {
      for (let n = 0; n < this.childIds.length; n++) {
        let o = this.childIds[n],
          r = this.childById.get(o);
        if (t(r, n)) return n;
      }
      return -1;
    }
    findLast(t) {
      let n = this.findLastIndex(t);
      if (n !== -1) return this.at(n);
    }
    findLastIndex(t) {
      for (let n = this.childIds.length - 1; n >= 0; n--) {
        let o = this.childIds[n],
          r = this.childById.get(o);
        if (t(r, n)) return n;
      }
      return -1;
    }
    slice(t, n) {
      let o = this.childIds.slice(t, n),
        r = Array(o.length);
      for (let i = 0; i < o.length; i++) {
        let a = o[i],
          s = this.childById.get(a);
        r[i] = s;
      }
      return r;
    }
    splice(t, n = 1 / 0, ...o) {
      let r = o.map((a) => a.id),
        i = this.childIds.splice(t, n, ...r);
      for (let a of i) this.childById.delete(a);
      for (let a of o) this.childById.set(a.id, a);
    }
    push(...t) {
      for (let n of t) (this.childIds.push(n.id), this.childById.set(n.id, n));
    }
    swap(t) {
      this.childById.has(t.id) && this.childById.set(t.id, t);
    }
    toArray() {
      let t = Array(this.childIds.length);
      for (let n = 0; n < this.childIds.length; n++) {
        let o = this.childIds[n],
          r = this.childById.get(o);
        t[n] = r;
      }
      return t;
    }
    *[Symbol.iterator]() {
      for (let t = 0; t < this.childIds.length; t++) {
        let n = this.childIds[t];
        yield this.childById.get(n);
      }
    }
  };
var PI = {},
  nh = "children";
function oh(e) {
  return nh in e && e.children !== void 0;
}
var rh = new ho();
function Su(e) {
  return oh(e) ? e.children : rh;
}
var Li = "default";
function DI(e) {
  return qs(e) ? e.getGroundNodes().length === 0 : !1;
}
function LI(e) {
  if (!ze(e)) return !1;
  let t = e.getGroundNodes();
  return t.length > 1 ? !1 : t.length === 0 ? !0 : t[0]?.children?.length === 0;
}
function ih(e) {
  return e ? !e.children || e.children.length === 0 : !1;
}
function ah(e) {
  return e === "";
}
function wi(e) {
  return !!(e.webPageId && ah(e.segment));
}
function sh(e) {
  return wi(e) && ih(e);
}
function wI(e, t) {
  if (!sh(t)) return;
  let n = e.get(t.parentid);
  return tn(n) && !n.webPageId ? n.id : void 0;
}
function lh(e, t) {
  let n = t.get(e);
  if (!tn(n)) return;
  let o = t.get(n.webPageId);
  if (ze(o) || n.children.length > 0) return;
  let r = n.parentid;
  (t.remove(n.id), r && lh(r, t));
}
var Ot = "default",
  Ru = "include";
function AI(e, t) {
  return t === Ot ? Ru : (e.localeConfig?.[t]?.inclusion ?? Ru);
}
var Nu;
function Pu(e) {
  if (typeof HTMLTemplateElement > "u") return pu(`<html><body>${e}</body></html>`).body;
  Nu ??= document.createElement("template").content.ownerDocument;
  let t = Nu.createElement("body");
  return ((t.innerHTML = e), t);
}
function uh(e, t) {
  let n = new Map();
  function o(r) {
    let i = n.get(r);
    if (f(i)) return i;
    let a = e(r);
    if ((n.set(r, a), n.size > t)) {
      let s = n.keys().next().value;
      f(s) && n.delete(s);
    }
    return a;
  }
  return o;
}
var dh = 1e5,
  Mi = uh(ch, dh);
function ch(e) {
  let t = Pu(e),
    n = t.innerText;
  return fs.isTest ? (n ?? t.textContent ?? "") : (S(n !== null), n);
}
function vu(
  e,
  t = `
`
) {
  let n = e.replace(/<\/(h[1-6]|p|ul|ol)>/gu, `</$1>${t}`),
    o = Mi(n),
    r = t.length;
  return r && o.endsWith(t) ? o.slice(0, r * -1) : o;
}
function ku(e, { preserveTrailingEmptyBlockNewLine: t = !1 } = {}) {
  let n = xo(e.childNodes);
  if (n.length === 0) return "";
  let o = n.join(`
`);
  return !t || e.childNodes.some(go)
    ? o
    : o +
        `
`;
}
function Iu(e) {
  return e.replaceAll(/\n+/gu, "");
}
function xo(e) {
  return e.flatMap((t) => (t.type === "media" || t.type === "module" ? [] : [ph(t)]));
}
function ph(e) {
  switch (e.type) {
    case "textBlock":
      return e.childNodes.map(xh).join("");
    case "bulletedList":
    case "numberedList":
      return mh(e.childNodes).join(`
`);
    case "blockquote":
      return xo(e.childNodes).join(`
`);
    case "table":
      return e.childNodes.map(yh).join(`
`);
    case "media":
    case "module":
      return "";
  }
}
function fh(e) {
  return xo(e.childNodes).join(`
`);
}
function mh(e) {
  return e.flatMap((t) => {
    let n = fh(t);
    return n.length > 0 ? [n] : [];
  });
}
function yh(e) {
  return e.childNodes.map(hh).join(`
`);
}
function hh(e) {
  return xo(e.childNodes).join(`
`);
}
function xh(e) {
  switch (e.type) {
    case "text":
      return e.text;
    case "lineBreak":
      return `
`;
  }
}
function go(e) {
  switch (e.type) {
    case "textBlock":
      return e.childNodes.some(Ch);
    case "bulletedList":
    case "numberedList":
      return e.childNodes.some(gh);
    case "blockquote":
      return e.childNodes.some(go);
    case "table":
      return e.childNodes.some(bh);
    case "media":
    case "module":
      return !1;
  }
}
function gh(e) {
  return e.childNodes.some(go);
}
function bh(e) {
  return e.childNodes.some(Th);
}
function Th(e) {
  return e.childNodes.some(go);
}
function Ch(e) {
  switch (e.type) {
    case "text":
      return e.text.length > 0;
    case "lineBreak":
      return !1;
  }
}
var Ai = {};
Object.freeze(Ai);
function $I(e, t) {
  if (!e) return Ai;
  let n = e,
    o = {},
    r = !1;
  for (let i of t) {
    let a = n[i.id];
    a !== void 0 && ((o[i.id] = a), (r = !0));
  }
  return r ? o : Ai;
}
function bo(e) {
  return e?.value !== void 0 && e?.value !== null;
}
function qI(e, t) {
  let n = e?.[t];
  return bo(n) ? n.value : void 0;
}
function Vh(e, { preserveNewLines: t = !1 } = {}) {
  return f(e.value)
    ? e.type !== "rich-text"
      ? e.value
      : t
        ? vu(e.value)
        : Mi(e.value)
    : Sh(e.value, { preserveNewLines: t });
}
function XI(e, t) {
  if (e != null) {
    if (e.value === null) return null;
    if (bo(e)) return Vh(e, t);
  }
}
function Sh(e, { preserveNewLines: t }) {
  let n = ku(e);
  return t ? n : Iu(n);
}
function Du(e, t) {
  if (!t || !e || e.id === Ot) return null;
  for (; e; ) {
    let n = t[e.id];
    if (n && bo(n)) return n;
    e = e.fallback;
  }
  return null;
}
var Lu = "routeSegmentRoot";
var Rh = new Set(["/404.html", "/404", "/404/"]),
  wu = new Set(Array.from(Rh).map((e) => e.replaceAll("/", "")));
var Mu = {
    aa: "Afar",
    ab: "Abkhazian",
    ae: "Avestan",
    af: "Afrikaans",
    ak: "Akan",
    sq: "Albanian",
    am: "Amharic",
    an: "Aragonese",
    ar: "Arabic",
    hy: "Armenian",
    as: "Assamese",
    asa: "Asu",
    av: "Avaric",
    ay: "Aymara",
    az: "Azerbaijani",
    "az-Cyrl": "Azerbaijani (Cyrillic)",
    "az-Latn": "Azerbaijani (Latin)",
    bm: "Bambara",
    ba: "Bashkir",
    eu: "Basque",
    be: "Belarusian",
    bem: "Bemba",
    bez: "Bena",
    bn: "Bengali",
    bi: "Bislama",
    bs: "Bosnian",
    br: "Breton",
    bg: "Bulgarian",
    my: "Burmese",
    "yue-Hant": "Cantonese (Traditional)",
    ca: "Catalan",
    tzm: "Central Morocco Tamazight",
    "tzm-Latn": "Central Morocco Tamazight (Latin)",
    chr: "Cherokee",
    ch: "Chamorro",
    ce: "Chechen",
    ny: "Chichewa, Chewa, Nyanja",
    cgg: "Chiga",
    zh: "Chinese",
    "zh-Hans": "Chinese (Simplified Han)",
    "zh-Hant": "Chinese (Traditional Han)",
    cu: "Church Slavic, Old Slavonic",
    cv: "Chuvash",
    kw: "Cornish",
    co: "Corsican",
    cr: "Cree",
    hr: "Croatian",
    cs: "Czech",
    da: "Danish",
    dv: "Divehi, Dhivehi, Maldivian",
    nl: "Dutch",
    dz: "Dzongkha",
    ebu: "Embu",
    en: "English",
    eo: "Esperanto",
    et: "Estonian",
    ee: "Ewe",
    fo: "Faroese",
    fil: "Filipino",
    fi: "Finnish",
    fj: "Fijian",
    fr: "French",
    ff: "Fulah",
    gd: "Gaelic, Scottish Gaelic",
    gl: "Galician",
    lg: "Ganda",
    ka: "Georgian",
    de: "German",
    el: "Greek",
    gn: "Guarani",
    gu: "Gujarati",
    guz: "Gusii",
    ht: "Haitian, Haitian Creole",
    ha: "Hausa",
    "ha-Latn": "Hausa (Latin)",
    haw: "Hawaiian",
    he: "Hebrew",
    hz: "Herero",
    hi: "Hindi",
    ho: "Hiri Motu",
    hu: "Hungarian",
    is: "Icelandic",
    io: "Ido",
    ig: "Igbo",
    id: "Indonesian",
    ia: "Interlingua",
    ie: "Interlingue, Occidental",
    iu: "Inuktitut",
    ik: "Inupiaq",
    ga: "Irish",
    it: "Italian",
    ja: "Japanese",
    jv: "Javanese",
    kea: "Kabuverdianu",
    kab: "Kabyle",
    kl: "Kalaallisut",
    kln: "Kalenjin",
    kam: "Kamba",
    kn: "Kannada",
    kr: "Kanuri",
    ks: "Kashmiri",
    kk: "Kazakh",
    "kk-Cyrl": "Kazakh (Cyrillic)",
    km: "Khmer",
    ki: "Kikuyu",
    rw: "Kinyarwanda",
    ky: "Kirghiz, Kyrgyz",
    kv: "Komi",
    kg: "Kongo",
    kok: "Konkani",
    ko: "Korean",
    khq: "Koyra Chiini",
    ses: "Koyraboro Senni",
    kj: "Kuanyama, Kwanyama",
    ku: "Kurdish",
    lag: "Langi",
    lo: "Lao",
    la: "Latin",
    lv: "Latvian",
    li: "Limburgan, Limburger, Limburgish",
    ln: "Lingala",
    lt: "Lithuanian",
    lu: "Luba-Katanga",
    luo: "Luo",
    lb: "Luxembourgish, Letzeburgesch",
    luy: "Luyia",
    mk: "Macedonian",
    jmc: "Machame",
    kde: "Makonde",
    mg: "Malagasy",
    ms: "Malay",
    ml: "Malayalam",
    mt: "Maltese",
    gv: "Manx",
    mi: "Maori",
    na: "Nauru",
    mr: "Marathi",
    mh: "Marshallese",
    mas: "Masai",
    nv: "Navajo, Navaho",
    mer: "Meru",
    mn: "Mongolian",
    cnr: "Montenegrin",
    mfe: "Morisyen",
    naq: "Nama",
    ne: "Nepali",
    ng: "Ndonga",
    se: "Northern Sami",
    nd: "North Ndebele",
    nb: "Norwegian Bokm\xE5l",
    nn: "Norwegian Nynorsk",
    no: "Norwegian",
    nyn: "Nyankole",
    oc: "Occitan",
    oj: "Ojibwa",
    or: "Oriya",
    om: "Oromo",
    os: "Ossetian, Ossetic",
    pi: "Pali",
    ps: "Pashto",
    fa: "Persian",
    pl: "Polish",
    pt: "Portuguese",
    pa: "Punjabi",
    "pa-Arab": "Punjabi (Arabic)",
    "pa-Guru": "Punjabi (Gurmukhi)",
    qu: "Quechua",
    ro: "Romanian",
    rm: "Romansh",
    rof: "Rombo",
    rn: "Rundi",
    ru: "Russian",
    rwk: "Rwa",
    sm: "Samoan",
    saq: "Samburu",
    sg: "Sango",
    sa: "Sanskrit",
    sc: "Sardinian",
    seh: "Sena",
    sr: "Serbian",
    "sr-Cyrl": "Serbian (Cyrillic)",
    "sr-Latn": "Serbian (Latin)",
    sn: "Shona",
    ii: "Sichuan Yi",
    sd: "Sindhi",
    si: "Sinhala",
    sk: "Slovak",
    sl: "Slovenian",
    xog: "Soga",
    so: "Somali",
    st: "Southern Sotho",
    nr: "South Ndebele",
    es: "Spanish",
    su: "Sundanese",
    sw: "Swahili",
    ss: "Swati",
    sv: "Swedish",
    gsw: "Swiss German",
    shi: "Tachelhit",
    "shi-Latn": "Tachelhit (Latin)",
    "shi-Tfng": "Tachelhit (Tifinagh)",
    tl: "Tagalog",
    ty: "Tahitian",
    dav: "Taita",
    tg: "Tajik",
    ta: "Tamil",
    tt: "Tatar",
    te: "Telugu",
    teo: "Teso",
    th: "Thai",
    bo: "Tibetan",
    ti: "Tigrinya",
    to: "Tonga",
    ts: "Tsonga",
    tn: "Tswana",
    tr: "Turkish",
    tk: "Turkmen",
    tw: "Twi",
    ug: "Uighur, Uyghur",
    uk: "Ukrainian",
    ur: "Urdu",
    uz: "Uzbek",
    "uz-Arab": "Uzbek (Arabic)",
    "uz-Cyrl": "Uzbek (Cyrillic)",
    "uz-Latn": "Uzbek (Latin)",
    ve: "Venda",
    vi: "Vietnamese",
    vo: "Volap\xFCk",
    vun: "Vunjo",
    wa: "Walloon",
    cy: "Welsh",
    fy: "Western Frisian",
    wo: "Wolof",
    xh: "Xhosa",
    yi: "Yiddish",
    yo: "Yoruba",
    za: "Zhuang, Chuang",
    zu: "Zulu",
  },
  Au = {
    AL: "Albania",
    AS: "American Samoa",
    AR: "Argentina",
    AM: "Armenia",
    AT: "Austria",
    AU: "Australia",
    AZ: "Azerbaijan",
    BA: "Bosnia and Herzegovina",
    BD: "Bangladesh",
    BE: "Belgium",
    BF: "Burkina Faso",
    BG: "Bulgaria",
    BH: "Bahrain",
    BI: "Burundi",
    BJ: "Benin",
    BL: "Saint Barth\xE9lemy",
    BN: "Brunei",
    BO: "Bolivia",
    BR: "Brazil",
    BW: "Botswana",
    BY: "Belarus",
    BZ: "Belize",
    CA: "Canada",
    CD: "Congo - Kinshasa",
    CF: "Central African Republic",
    CG: "Congo - Brazzaville",
    CH: "Switzerland",
    CI: "C\xF4te d\u2019Ivoire",
    CL: "Chile",
    CM: "Cameroon",
    CV: "Cape Verde",
    CN: "China",
    CO: "Colombia",
    CR: "Costa Rica",
    CY: "Cyprus",
    CZ: "Czechia",
    DE: "Germany",
    DJ: "Djibouti",
    DK: "Denmark",
    DO: "Dominican Republic",
    DZ: "Algeria",
    EC: "Ecuador",
    EE: "Estonia",
    EG: "Egypt",
    ER: "Eritrea",
    ES: "Spain",
    ET: "Ethiopia",
    FI: "Finland",
    FO: "Faroe Islands",
    FR: "France",
    GA: "Gabon",
    GB: "United Kingdom",
    GE: "Georgia",
    GH: "Ghana",
    GL: "Greenland",
    GN: "Guinea",
    GP: "Guadeloupe",
    GQ: "Equatorial Guinea",
    GR: "Greece",
    GT: "Guatemala",
    GU: "Guam",
    GW: "Guinea-Bissau",
    HK: "Hong Kong SAR China",
    HN: "Honduras",
    HR: "Croatia",
    HU: "Hungary",
    ID: "Indonesia",
    IE: "Ireland",
    IL: "Israel",
    IN: "India",
    IQ: "Iraq",
    IR: "Iran",
    IS: "Iceland",
    IT: "Italy",
    JM: "Jamaica",
    JO: "Jordan",
    JP: "Japan",
    KE: "Kenya",
    KH: "Cambodia",
    KM: "Comoros",
    KR: "South Korea",
    KW: "Kuwait",
    KZ: "Kazakhstan",
    LB: "Lebanon",
    LI: "Liechtenstein",
    LK: "Sri Lanka",
    LT: "Lithuania",
    LU: "Luxembourg",
    LV: "Latvia",
    LY: "Libya",
    MA: "Morocco",
    MC: "Monaco",
    MD: "Moldova",
    ME: "Montenegro",
    MF: "Saint Martin",
    MG: "Madagascar",
    MH: "Marshall Islands",
    MK: "Macedonia",
    ML: "Mali",
    MM: "Myanmar [Burma]",
    MO: "Macau SAR China",
    MP: "Northern Mariana Islands",
    MQ: "Martinique",
    MT: "Malta",
    MU: "Mauritius",
    MX: "Mexico",
    MY: "Malaysia",
    MZ: "Mozambique",
    NA: "Namibia",
    NE: "Niger",
    NG: "Nigeria",
    NI: "Nicaragua",
    NL: "Netherlands",
    NO: "Norway",
    NP: "Nepal",
    NZ: "New Zealand",
    OM: "Oman",
    PA: "Panama",
    PE: "Peru",
    PH: "Philippines",
    PK: "Pakistan",
    PL: "Poland",
    PR: "Puerto Rico",
    PT: "Portugal",
    PY: "Paraguay",
    QA: "Qatar",
    RE: "R\xE9union",
    RO: "Romania",
    RS: "Serbia",
    RU: "Russia",
    RW: "Rwanda",
    SA: "Saudi Arabia",
    SD: "Sudan",
    SE: "Sweden",
    SG: "Singapore",
    SI: "Slovenia",
    SK: "Slovakia",
    SN: "Senegal",
    SO: "Somalia",
    SV: "El Salvador",
    SY: "Syria",
    TD: "Chad",
    TG: "Togo",
    TH: "Thailand",
    TN: "Tunisia",
    TO: "Tonga",
    TR: "Turkey",
    TT: "Trinidad and Tobago",
    TW: "Taiwan",
    TZ: "Tanzania",
    UA: "Ukraine",
    UG: "Uganda",
    UM: "U.S. Minor Outlying Islands",
    AE: "United Arab Emirates",
    US: "United States",
    UY: "Uruguay",
    AF: "Afghanistan",
    UZ: "Uzbekistan",
    VE: "Venezuela",
    VI: "U.S. Virgin Islands",
    VN: "Vietnam",
    YE: "Yemen",
    ZA: "South Africa",
    ZM: "Zambia",
    ZW: "Zimbabwe",
    419: "Latin America",
  };
function Bu(e) {
  return f(e) && e in Mu;
}
var oD = Mu;
function Nh(e) {
  return f(e) && e in Au;
}
var rD = Au;
function iD(e) {
  if (!f(e)) return !1;
  if (Bu(e)) return !0;
  let [t, n] = Eu(e);
  return !!(t && n);
}
function Eu(e) {
  if (!f(e)) return [void 0, void 0];
  let t = e.split("-"),
    n = "",
    o;
  for (let r of t) {
    if (Nh(r)) {
      o = r;
      continue;
    }
    if (!n) {
      n = r;
      continue;
    }
    n += "-" + r;
  }
  return [Bu(n) ? n : void 0, o];
}
var Ph = new Set(["ar", "dv", "fa", "he", "ks", "ps", "sd", "ug", "ur", "yi"]);
function vh(e) {
  return e.endsWith("-Arab") || e.includes("-Arab-");
}
function To(e) {
  if (vh(e)) return "rtl";
  let [t] = Eu(e);
  return t && Ph.has(t) ? "rtl" : "ltr";
}
var Fu = Symbol();
function je(e) {
  let t,
    n = Fu;
  return (...o) => {
    if (t && Ms(t, o) && n !== Fu) return n;
    t = o;
    let r = e(...o);
    return ((n = r), r);
  };
}
function Bi(e, t) {
  let n = e.root.getDefaultLocale(),
    o = e.root.locales ?? Hn();
  return t === "includeDrafts" ? kh(n, o) : Ih(n, o);
}
function fD(e, t, n = "includeDrafts") {
  let o = Bi(e, n),
    r = o[0];
  return (
    S(r, "Default locale should always exist"),
    t ? (o.find(({ id: i }) => i === t) ?? r) : r
  );
}
var kh = je((e, t) => {
    let n = [e, ...t];
    return Ei(n, { includeDrafts: !0 });
  }),
  Ih = je((e, t) => {
    let n = [e, ...t];
    return Ei(n, { includeDrafts: !1 });
  });
function Ei(e, { includeDrafts: t }) {
  let n = new Map(),
    o = new Map();
  for (let a of e) (n.set(a.id, a), a.fallback && o.set(a.id, a.fallback));
  let r = [],
    i = !t;
  for (let a of e) {
    if ((!t && a.draft) || (i && Wu(a, n))) continue;
    let s = Ou(a);
    if ((r.push(s), !a.fallback)) continue;
    let l = s,
      u = n.get(a.fallback),
      c = new Set();
    for (c.add(a.id); u && !c.has(u.id); ) {
      c.add(u.id);
      let m = Ou(u);
      ((l.fallback = m), (l = m));
      let p = o.get(u.id);
      u = p ? n.get(p) : void 0;
    }
  }
  return r;
}
function mD(e) {
  let t = new Map(e.map((n) => [n.id, n]));
  return e.filter((n) => !n.draft && Wu(n, t));
}
function Wu(e, t) {
  let n = new Set(),
    o = e;
  for (; o; ) {
    if (n.has(o.id)) return !1;
    if ((n.add(o.id), o.draft)) return !0;
    o = o.fallback ? t.get(o.fallback) : void 0;
  }
  return !1;
}
function Ou(e) {
  return { id: e.id, code: e.code, slug: e.slug, name: e.name, textDirection: To(e.code) };
}
var yD = { vekterLocalesToRouterLocales: Ei };
var Dh = "$";
function zu(e) {
  let t = e.get(Lu);
  return (
    S(t, "RouteSegmentRootNode not found"),
    S(
      t.parentid === e.root.id,
      "RouteSegmentRootNode is not under the tree root. Parent id: " + t.parentid
    ),
    t
  );
}
function RD(e, t) {
  let n = Bi(e, "excludeDrafts"),
    o = Object.fromEntries(n.map((l) => [l.id, {}])),
    r = new Map(),
    i = 0,
    a = () => `${Dh}${i++}`,
    s = new Set();
  for (let l of t.children) Hu(e, "", r, o, a, s, l, n);
  return { webPageSegmentReferencePathByWebPageId: r, localizedSegments: o };
}
function Hu(e, t, n, o, r, i, a, s) {
  S(o[Li], "dictionary should include default");
  let l = a.webPageId ? e.get(a.webPageId) : void 0,
    u = !!l && !l.isDraft && !i.has(l.id);
  u && i.add(l.id);
  let c;
  Lh(a) ? (a.segment ? ((c = r()), (t = `${t}/${c}`)) : (t = `${t}/`)) : (t = `${t}/${a.segment}`);
  let m = u;
  for (let p of a.children) m = Hu(e, t, n, o, r, i, p, s) || m;
  if (m && c) {
    o[Li][c] = a.segment;
    for (let p of s) {
      let x = Du(p, a.segmentLocalized);
      if (x?.value && x.value !== a.segment) {
        let h = p.id;
        (S(o[h], "localizedSegments should include all locales"), (o[h][c] = x.value));
      }
    }
  }
  return (u && a.webPageId && n.set(a.webPageId, t), m);
}
var Lh = (e) => !(!!e.dataIdentifier || wu.has(e.segment) || wi(e));
function Gu(e, t) {
  let o = zu(e).getRouteSegmentIdForWebPageId(t);
  return e.getNode(o);
}
function ju(e, t) {
  let n = wh(t);
  return n ? e.getNodeWithTrait(n, $n) : null;
}
function wh(e) {
  if (!e) return null;
  let t = ke(e);
  return !Rt(t) || !ve(t) || t.type !== "collection" ? null : t.localIdName;
}
var Co = A(ne(), 1);
var zi = A(oe(), 1);
function Mh(e) {
  return (
    typeof e.right == "string" ||
    typeof e.bottom == "string" ||
    (typeof e.left == "string" && (!e.center || e.center === "y")) ||
    (typeof e.top == "string" && (!e.center || e.center === "x"))
  );
}
function Wt(e) {
  return !e._constraints || Mh(e) ? !1 : e._constraints.enabled;
}
function Ah(e) {
  let { size: t } = e,
    { width: n, height: o } = e;
  return (
    k(t) && (n === void 0 && (n = t), o === void 0 && (o = t)),
    k(n) && k(o) ? { width: n, height: o } : null
  );
}
function Bh(e) {
  let t = Ah(e);
  if (t === null) return null;
  let { left: n, top: o } = e;
  return k(n) && k(o) ? { x: n, y: o, ...t } : null;
}
var Oi = ((o) => (
  (o[(o.Unknown = 0)] = "Unknown"),
  (o[(o.Disabled = 1)] = "Disabled"),
  (o[(o.DisabledForCurrentLevel = 2)] = "DisabledForCurrentLevel"),
  o
))(Oi || {});
function Eh(e, t, n = !0) {
  if (e.positionFixed || e.positionAbsolute) return null;
  let o = t === 1 || t === 2;
  if (!Wt(e) || o) return Bh(e);
  let r = Fh(e),
    i = Oh(t),
    a = i ? { sizing: i, positioning: i, viewport: null } : null;
  return Xr.toRect(r, a, null, n, null);
}
function Fh(e) {
  let { left: t, right: n, top: o, bottom: r, center: i, _constraints: a, size: s } = e,
    { width: l, height: u } = e;
  (l === void 0 && (l = s), u === void 0 && (u = s));
  let { aspectRatio: c, autoSize: m } = a,
    p = qr.quickfix({
      left: k(t),
      right: k(n),
      top: k(o),
      bottom: k(r),
      widthType: en(l),
      heightType: en(u),
      aspectRatio: c || null,
      fixedSize: m === !0,
    }),
    x = null,
    h = null,
    b = 0,
    R = 0;
  if (p.widthType !== 0 && typeof l == "string") {
    let V = parseFloat(l);
    l.endsWith("fr") ? ((b = 3), (x = V)) : l === "auto" ? (b = 2) : ((b = 1), (x = V / 100));
  } else l !== void 0 && typeof l != "string" && (x = l);
  if (p.heightType !== 0 && typeof u == "string") {
    let V = parseFloat(u);
    u.endsWith("fr")
      ? ((R = 3), (h = V))
      : u === "auto"
        ? (R = 2)
        : ((R = 1), (h = parseFloat(u) / 100));
  } else u !== void 0 && typeof u != "string" && (h = u);
  let y = 0.5,
    g = 0.5;
  return (
    (i === !0 || i === "x") && ((p.left = !1), typeof t == "string" && (y = parseFloat(t) / 100)),
    (i === !0 || i === "y") && ((p.top = !1), typeof o == "string" && (g = parseFloat(o) / 100)),
    {
      left: p.left ? t : null,
      right: p.right ? n : null,
      top: p.top ? o : null,
      bottom: p.bottom ? r : null,
      widthType: b,
      heightType: R,
      width: x,
      height: h,
      aspectRatio: p.aspectRatio || null,
      centerAnchorX: y,
      centerAnchorY: g,
      minHeight: e.minHeight,
      maxHeight: e.maxHeight,
      minWidth: e.minWidth,
      maxWidth: e.maxWidth,
    }
  );
}
var _u = Co.default.createContext({ parentSize: 0 });
function Oh(e) {
  return e === 0 || e === 1 || e === 2 ? null : e;
}
function Uu() {
  return Co.default.useContext(_u).parentSize;
}
function Ku(e) {
  return typeof e == "object";
}
var Wh = (e) => {
  let t = Uu(),
    { parentSize: n, children: o } = e,
    r = Co.default.useMemo(() => ({ parentSize: n }), [zh(n), Hh(n)]);
  return t === 1 ? o || null : (0, zi.jsx)(_u.Provider, { value: r, children: o });
};
function zh(e) {
  return Ku(e) ? e.width : e;
}
function Hh(e) {
  return Ku(e) ? e.height : e;
}
function Vo(e, t) {
  return (0, zi.jsx)(Wh, { parentSize: t, children: e });
}
function $u(e) {
  let t = Uu();
  return Eh(e, t, !0);
}
function Wi({ width: e, height: t }) {
  return e === "auto" || e === "min-content" || t === "auto" || t === "min-content";
}
var Hi = {
  isImageObject: function (e) {
    return !e || typeof e == "string" ? !1 : typeof e == "object" && "src" in e;
  },
};
function Gh(e, t) {
  let { _forwardedOverrideId: n, _forwardedOverrides: o, id: r } = t,
    i = n ?? r,
    a = o && i ? o[i] : void 0;
  return (a && typeof a == "string" && (e = { ...e, src: a }), e);
}
function qu(e) {
  let { background: t, image: n } = e;
  if (n !== void 0 && t && !Hi.isImageObject(t)) return;
  let o = null;
  if ((ee(n) ? (o = { alt: "", src: n }) : (o = re.get(t, null)), !!Hi.isImageObject(o)))
    return Gh(o, e);
}
var Gi = (e) => e instanceof Vs;
function jh(e, t) {
  if (e.size < t) return;
  let o = Math.round(Math.random());
  for (let r of e.keys()) (++o & 1) !== 1 && e.delete(r);
}
function Xu(e, t, n, o) {
  let r = t.get(n);
  if (r) return r;
  jh(t, e);
  let i = o(n);
  return (t.set(n, i), i);
}
var So = {
  hueRotate: (e, t) => C.toHslString(C.hueRotate(C(e), t)),
  setAlpha: (e, t) => C.toRgbString(C.alpha(C(e), t)),
  getAlpha: (e) => {
    let t = dn(e);
    return t ? t.a : 1;
  },
  multiplyAlpha: (e, t) => C.toRgbString(C.multiplyAlpha(C(e), t)),
  toHexValue: (e) => C.toHex(C(e)).toUpperCase(),
  toHex: (e) => C.toHexString(C(e)).toUpperCase(),
  toRgb: (e) => C.toRgb(C(e)),
  toRgbString: (e) => C.toRgbString(C(e)),
  toHSV: (e) => C.toHsv(C(e)),
  toHSL: (e) => C.toHsl(C(e)),
  toHslString: (e) => C.toHslString(C(e)),
  toHsvString: (e) => C.toHsvString(C(e)),
  hsvToHSLString: (e) => C.toHslString(C(Bt(e.h, e.s, e.v, e.a))),
  hsvToHexValue: (e) => C.toHex(C(Bt(e.h, e.s, e.v, e.a))).toUpperCase(),
  hsvToHex: (e) => C.toHexString(C(Bt(e.h, e.s, e.v, e.a))).toUpperCase(),
  hsvToRgbString: (e) => C.toRgbString(C(Bt(e.h, e.s, e.v, e.a))),
  hsvToString: (e) => Bt(e.h, e.s, e.v),
  rgbaToString: (e) => C.toRgbString(C(e)),
  rgbToHexValue: (e) => C.toHex(C(e)),
  rgbToHexString: (e) => C.toHexString(C(e)),
  hslToString: (e) => C.toHslString(C(e)),
  hslToRgbString: (e) => C.toRgbString(C(e)),
  toColorPickerSquare: (e) => C.toRgbString(C({ h: e, s: 1, l: 0.5, a: 1 })),
  isValid: (e) => C(e).isValid !== !1,
  equals: (e, t) =>
    C.isP3String(e) || C.isP3String(t)
      ? e === t
      : (typeof e == "string" && (e = C(e)), typeof t == "string" && (t = C(t)), C.equal(e, t)),
  toHexOrRgbaString: (e) => {
    let t = C(e);
    return t.a !== 1 ? C.toRgbString(t) : C.toHexString(t);
  },
  toFormatString: (e) => (C.isP3String(e) ? e : C.toRgbString(C(e))),
};
var Yu = (e) => {
  let t = 0,
    n,
    o;
  if (e.length === 0) return t;
  for (n = 0; n < e.length; n++) ((o = e.charCodeAt(n)), (t = (t << 5) - t + o), (t |= 0));
  return t;
};
var _h = /var\(.+\)/u,
  Uh = new Map();
function Kh(e, t) {
  let n = [e, t];
  return _h.test(e) ? e : Xu(1e3, Uh, n, () => So.multiplyAlpha(e, t));
}
function dt(e, t = 1) {
  let n;
  return (
    "stops" in e
      ? (n = e.stops)
      : (n = [
          { value: e.start, position: 0 },
          { value: e.end, position: 1 },
        ]),
    t === 1 ? n : n.map((o) => ({ ...o, value: Kh(o.value, t) }))
  );
}
function zt(e, t) {
  let n = 0;
  return (
    dt(e, t).forEach((o) => {
      n ^= Yu(o.value) ^ o.position;
    }),
    n
  );
}
var $h = ["stops"];
function Ht(e) {
  return $h.every((t) => t in e);
}
var qh = ["start", "end"];
function Gt(e) {
  return qh.every((t) => t in e);
}
var Xh = ["angle", "alpha"],
  Ro = {
    isLinearGradient: (e) => q(e) && Xh.every((t) => t in e) && (Gt(e) || Ht(e)),
    hash: (e) => e.angle ^ zt(e, e.alpha),
    toCSS: (e, t, n) => {
      let o = dt(e, e.alpha),
        r = t !== void 0 ? t : e.angle,
        i = Math.round(r),
        a = o.map((s) => `${n?.(s.value) ?? s.value} ${s.position * 100}%`);
      return `linear-gradient(${i}deg, ${a.join(", ")})`;
    },
  };
var Yh = ["widthFactor", "heightFactor", "centerAnchorX", "centerAnchorY", "alpha"],
  No = {
    isRadialGradient: (e) => q(e) && Yh.every((t) => t in e) && (Gt(e) || Ht(e)),
    hash: (e) =>
      e.centerAnchorX ^ e.centerAnchorY ^ e.widthFactor ^ e.heightFactor ^ zt(e, e.alpha),
    toCSS: (e, t) => {
      let { alpha: n, widthFactor: o, heightFactor: r, centerAnchorX: i, centerAnchorY: a } = e,
        s = dt(e, n),
        l = s.map((u, c) => {
          let m = s[c + 1],
            p = u.position === 1 && m?.position === 1 ? u.position - 1e-4 : u.position;
          return `${t?.(u.value) ?? u.value} ${p * 100}%`;
        });
      return `radial-gradient(${o * 100}% ${r * 100}% at ${i * 100}% ${a * 100}%, ${l.join(", ")})`;
    },
  };
var Jh = ["alpha", "angle", "centerAnchorX", "centerAnchorY"],
  Zh = {
    isConicGradient: (e) => q(e) && Jh.every((t) => t in e) && (Gt(e) || Ht(e)),
    hash: (e) => e.centerAnchorX ^ e.centerAnchorY ^ e.angle ^ zt(e, e.alpha),
    toCSS: (e, t) => {
      let { alpha: n, angle: o, centerAnchorX: r, centerAnchorY: i } = e,
        a = Math.round(o),
        l = dt(e, n)
          .map((u) => `${t?.(u.value) ?? u.value} ${u.position * 360}deg`)
          .join(", ");
      return `conic-gradient(from ${a}deg at ${r * 100}% ${i * 100}%, ${l})`;
    },
  };
var Qh = ["color", "x", "y", "blur"],
  xL = { is: (e) => e && Qh.every((t) => t in e) },
  ji = ["x", "y", "color", "inset", "blur", "spread"],
  Ju = {
    is: (e) => e && ji.every((t) => t in e),
    toCSS: (e) =>
      `${e.inset ? "inset " : ""}${e.x}px ${e.y}px ${e.blur}px ${e.spread}px ${e.color}`,
  };
var Zu = "0.000001px",
  _i = ` translateZ(${Zu})`,
  Qu = cs() || us() || ps();
function ed(e) {
  e.willChange = "transform";
  let t = U.current() === U.canvas;
  Qu && t && (e.translateZ = Zu);
}
function td(e) {
  ((e.willChange = "transform"), nd(e, !0));
}
function VL(e, t) {
  (t
    ? (e.style.willChange || "") !== "transform" && (e.style.willChange = "transform")
    : e.style.removeProperty("will-change"),
    nd(e.style, t));
}
function nd(e, t) {
  let n = U.current() === U.canvas;
  if (!Qu || !n) return;
  let o = (ee(e.transform) && e.transform) || "";
  t ? o.includes(_i) || (e.transform = o + _i) : (e.transform = o.replace(_i, ""));
}
var rd = A(ne(), 1);
var fe = (e) => e;
function od(e, t, n, o = !0) {
  if (!e) return;
  let r = fe(e.style),
    i = n || r[t],
    a = () => {
      ex(i) && (r[t] = i);
    };
  ((r[t] = null), o ? Promise.resolve().then(a) : setTimeout(a, 0));
}
function ex(e) {
  return ee(e) || Oe(e) || bs(e);
}
var Po = (() => {
  class e extends rd.Component {
    static defaultProps = {};
    static applyWillChange(n, o, r) {
      n.willChangeTransform && (r ? ed(o) : td(o));
    }
    layerElement = null;
    setLayerElement = (n) => {
      this.layerElement = n;
    };
    shouldComponentUpdate(n, o) {
      return n._needsMeasure || this.state !== o || !ce(this.props, n);
    }
    componentDidUpdate(n) {
      fe(this.props).clip &&
        fe(this.props).radius === 0 &&
        fe(n).radius !== 0 &&
        od(this.layerElement, "overflow", "hidden", !1);
    }
  }
  return e;
})();
var id = A(ne(), 1);
function Ui() {
  let e = U.current();
  return e === U.canvas || e === U.export;
}
function AL() {
  let [e] = (0, id.useState)(() => Ui());
  return e;
}
var ad = A(ne(), 1),
  sd = ad.default.createContext(void 0);
var Ki;
function ld() {
  return Ki !== void 0;
}
function FL(e) {
  Ki = e;
}
function ud(e, t) {
  Ki?.(e, t);
}
var mn = A(ne(), 1);
var pd = A(oe(), 1),
  nx = "style[data-framer-css-ssr-minified]",
  ox = (() => {
    if (!Ze()) return new Set();
    let e = document.querySelector(nx)?.getAttribute("data-framer-components");
    return e ? new Set(e.split(" ")) : new Set();
  })(),
  _L = "data-framer-css-ssr";
function dd() {
  return Cs() ? U.preview : U.current();
}
var cd = (e, t, n) => {
    if (ld() && n !== void 0 && !Qe(t)) {
      let o = Array.isArray(t)
        ? t
        : t.split(`
`);
      ud(n, o.filter(Boolean));
    }
    return mn.default.forwardRef((o, r) => {
      let { sheet: i, cache: a } = mn.default.useContext(sd) ?? {},
        s = n;
      if (!Ze()) {
        Qe(t) && (t = t(dd(), o));
        let l = Array.isArray(t)
          ? t.join(`
`)
          : t;
        rx.add(l, s);
      }
      return (
        (0, mn.useInsertionEffect)(() => {
          if (s && ox.has(s)) return;
          (Qe(t)
            ? t(dd(), o)
            : Array.isArray(t)
              ? t
              : t.split(`
`)
          ).forEach((u) => u && On(u, i, a));
        }, []),
        (0, pd.jsx)(e, { ...o, ref: r })
      );
    });
  },
  $i = class {
    styles = new Set();
    componentIds = new Set();
    add(t, n) {
      (this.styles.add(t), n && this.componentIds.add(n));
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
  },
  rx = new $i();
var ix, vo;
function ax() {
  return (ix ??= import("https://app.framerstatic.com/libraryCSSRules-MWOG5FPN.mjs").then((e) => {
    if (((vo = e.getCombinedCSSRules), Ze())) for (let t of vo()) On(t, void 0);
    return e;
  }));
}
function sx() {
  return vo ? vo() : (Ze() && ax(), []);
}
function fd(e) {
  return cd(e, sx, "framer-lib-combinedCSSRules");
}
function md(e) {
  return (t, n) =>
    e === !0
      ? `translate(-50%, -50%) ${n}`
      : e === "x"
        ? `translateX(-50%) ${n}`
        : e === "y"
          ? `translateY(-50%) ${n}`
          : n || "none";
}
var le = A(ne(), 1);
var qi = A(oe(), 1),
  jt = le.default.createContext({
    getLayoutId: (e) => null,
    persistLayoutIdCache: () => {},
    top: !1,
    enabled: !0,
  });
function JL({ children: e }) {
  if ((0, le.useContext)(jt).top) return e;
  let n = (0, le.useRef)({
      byId: {},
      byName: {},
      byLastId: {},
      byPossibleId: {},
      byLastName: {},
      byLayoutId: {},
      count: { byId: {}, byName: {} },
    }),
    o = (0, le.useRef)({
      byId: {},
      byName: {},
      byLastId: {},
      byPossibleId: {},
      byLastName: {},
      byLayoutId: {},
    }),
    r = (0, le.useRef)(new Set()),
    i = (0, le.useCallback)(({ id: l, name: u, duplicatedFrom: c }) => {
      if (!l) return null;
      let m = r.current,
        p = u ? "byName" : "byId",
        x = n.current[p][l];
      if (x) return x;
      let h = u || l;
      if (!c && !m.has(h) && (!n.current.byLayoutId[h] || n.current.byLayoutId[h] === h))
        return (
          n.current.count[p][h] === void 0 &&
            ((n.current.count[p][h] = 0), (n.current.byLayoutId[h] = h), (o.current[p][l] = h)),
          m.add(h),
          h
        );
      let b;
      if (c?.length)
        for (let ue = c.length - 1; ue >= 0; ue--) {
          let de = c[ue];
          Vt(!!de, "duplicatedId must be defined");
          let ie = n.current[p][de],
            Le = n.current.byLastId[de];
          if (Le && !b) {
            let Bn = n.current.byLayoutId[Le],
              we = !Bn || Bn === u;
            Le && !m.has(Le) && (!u || we) && (b = [Le, de]);
          }
          let _r = ie ? n.current.byLayoutId[ie] : void 0,
            ts = !_r || _r === u;
          if (ie && !m.has(ie) && (!u || ts))
            return ((o.current[p][l] = ie), (o.current.byLastId[de] = ie), m.add(ie), ie);
        }
      let R = n.current.byLastId[l];
      if (R && !m.has(R)) return (m.add(R), (o.current.byId[l] = R), R);
      if (b) {
        let [ue, de] = b;
        return ((o.current[p][l] = ue), (o.current.byLastId[de] = ue), m.add(ue), ue);
      }
      let y = n.current.byPossibleId[l];
      if (y && !m.has(y)) return (m.add(y), (o.current.byId[l] = y), y);
      let g = c?.[0],
        V = u || g || l,
        W = (n.current.count[p][V] ?? -1) + 1,
        { layoutId: G, value: Ye } = lx(V, W, m);
      if (((n.current.count[p][V] = Ye), (o.current[p][l] = G), c?.length && !u)) {
        let ue = c[c.length - 1];
        if ((ue && (o.current.byLastId[ue] = G), c.length > 1))
          for (let de = 0; de < c.length - 1; de++) {
            let ie = c[de];
            ie !== void 0 && (o.current.byPossibleId[ie] || (o.current.byPossibleId[ie] = G));
          }
      }
      return ((o.current.byLayoutId[G] = h), m.add(G), G);
    }, []),
    a = (0, le.useCallback)(() => {
      ((n.current = {
        byId: { ...n.current.byId, ...o.current.byId },
        byLastId: { ...n.current.byLastId, ...o.current.byLastId },
        byPossibleId: { ...n.current.byPossibleId, ...o.current.byPossibleId },
        byName: { ...n.current.byName, ...o.current.byName },
        byLastName: { ...n.current.byLastName, ...o.current.byLastName },
        byLayoutId: { ...n.current.byLayoutId, ...o.current.byLayoutId },
        count: { ...n.current.count, byName: {} },
      }),
        (o.current = {
          byId: {},
          byName: {},
          byLastId: {},
          byPossibleId: {},
          byLastName: {},
          byLayoutId: {},
        }),
        r.current.clear());
    }, []),
    s = (0, le.useRef)({ getLayoutId: i, persistLayoutIdCache: a, top: !0, enabled: !0 }).current;
  return (0, qi.jsx)(jt.Provider, { value: s, children: e });
}
function lx(e, t, n) {
  let o = t,
    r = o ? `${e}-${o}` : e;
  for (; n.has(r); ) (o++, (r = `${e}-${o}`));
  return { layoutId: r, value: o };
}
function ZL({ enabled: e = !0, ...t }) {
  let n = (0, le.useContext)(jt),
    o = (0, le.useMemo)(() => ({ ...n, enabled: e }), [e]);
  return (0, qi.jsx)(jt.Provider, { ...t, value: o });
}
var yd = A(ne(), 1),
  yn = yd.default.createContext(!1);
var hn = A(ne(), 1);
var Xi = A(ne(), 1);
function Yi() {
  let [e, t] = Xi.default.useState(0);
  return Xi.default.useCallback(() => t((n) => n + 1), []);
}
var ko = A(ne(), 1),
  Io = typeof document < "u" ? ko.useLayoutEffect : ko.useEffect;
var Zi = A(oe(), 1),
  hd = 200,
  Ji = class {
    sharedResizeObserver;
    callbacks = new WeakMap();
    constructor() {
      this.sharedResizeObserver = new ResizeObserver(this.updateResizedElements.bind(this));
    }
    updateResizedElements(t) {
      for (let n of t) {
        let o = this.callbacks.get(n.target);
        o && o(n.contentRect);
      }
    }
    observeElementWithCallback(t, n) {
      (this.sharedResizeObserver.observe(t), this.callbacks.set(t, n));
    }
    unobserve(t) {
      (this.sharedResizeObserver.unobserve(t), this.callbacks.delete(t));
    }
  },
  Do = Ze() ? new Ji() : void 0;
function aw(e) {
  let t = Yi();
  (0, hn.useEffect)(() => {
    let n = e?.current;
    if (n)
      return (
        Do?.observeElementWithCallback(e.current, t),
        () => {
          Do?.unobserve(n);
        }
      );
  }, [e, t]);
}
function ux(e) {
  let t = Yi(),
    n = hn.default.useRef(null);
  function o(r) {
    (r.width === 0 && r.height === 0) ||
      ((!n.current || r.height !== n.current.height || r.width !== n.current.width) &&
        ((n.current = { width: r.width, height: r.height }), t()));
  }
  return (
    Io(() => {
      if (!e.current) return;
      let { offsetWidth: r, offsetHeight: i } = e.current;
      return (
        o({ width: r, height: i }),
        Do.observeElementWithCallback(e.current, o),
        () => {
          e.current && Do.unobserve(e.current);
        }
      );
    }, []),
    n.current
  );
}
var Qi = "data-framer-size-compatibility-wrapper",
  sw = (e) => (t) => {
    let n = hn.default.useRef(null),
      o = ux(n),
      r = { [Qi]: !0 },
      i = !!o,
      a = t.width ?? hd,
      s = t.height ?? hd;
    return (0, Zi.jsx)("div", {
      style: { width: "100%", height: "100%", pointerEvents: "none" },
      ref: n,
      ...r,
      children: i && (0, Zi.jsx)(e, { ...t, width: o?.width ?? a, height: o?.height ?? s }),
    });
  };
function xd(e) {
  return [
    ...(e.firstElementChild && e.firstElementChild.hasAttribute(Qi)
      ? e.firstElementChild.children
      : e.children),
  ]
    .filter(gd)
    .map(bd);
}
function gd(e) {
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
function bd(e) {
  if (!(e instanceof HTMLElement) || e.children.length === 0 || e.style.display !== "contents")
    return e;
  let t = [...e.children].find(gd);
  return t ? bd(t) : e;
}
var Td = A(ne(), 1);
function xn(e) {
  return e.replace(/^id_/u, "").replace(/\\/gu, "");
}
function Cd(e, t, n = () => [], o = {}) {
  let { id: r, visible: i, _needsMeasure: a } = e,
    { skipHook: s = !1 } = o,
    l = (0, Td.useContext)(yn),
    u = U.current() === U.canvas;
  Io(() => {
    !u ||
      l ||
      s ||
      (t.current && r && i && a && ae.queueMeasureRequest(xn(r), t.current, n(t.current)));
  });
}
function gw(e) {
  let t = e.closest("[data-framer-component-container]");
  t && ae.queueMeasureRequest(xn(t.id), t, xd(t));
}
var Ie = A(ne(), 1);
function dx(e) {
  let t = Object.create(Object.prototype);
  return (n) => (t[n] === void 0 && (t[n] = e(n)), t[n]);
}
var cx =
    /^(?:children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|download|draggable|encType|enterKeyHint|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|[dkrxyz]|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y1|y2|yChannelSelector|zoomAndPan|for|class|autofocus|(?:[Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*)$/u,
  Vd = dx(
    (e) =>
      cx.test(e) || (e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) < 91)
  );
var Fe = A(ne(), 1);
var ct = { borderRadius: "inherit", cornerShape: "inherit" };
var _e = A(oe(), 1),
  ea = { position: "absolute", ...ct, top: 0, right: 0, bottom: 0, left: 0 };
function px() {
  return {
    backgroundRepeat: "repeat",
    backgroundPosition: "left top",
    backgroundSize: "64px auto",
    backgroundImage: Ts(ae.imagePlaceholderSvg),
  };
}
function fx(e) {
  switch (e) {
    case "fit":
      return "contain";
    case "stretch":
      return "fill";
    default:
      return "cover";
  }
}
function Sd(e, t) {
  let n = e ?? "center",
    o = t ?? "center";
  return n === "center" && o === "center" ? "center" : n + " " + o;
}
function ta(e) {
  return {
    display: "block",
    width: "100%",
    height: "100%",
    ...ct,
    objectPosition: Sd(e.positionX, e.positionY),
    objectFit: fx(e.fit),
  };
}
function mx(e) {
  let t = Fe.default.useRef(e ? "auto" : "async"),
    n = (0, Fe.useCallback)((i) => {
      ((t.current = "auto"), (i.decoding = "auto"));
    }, []),
    o = (0, Fe.useCallback)(
      (i) => {
        n(i.currentTarget);
      },
      [n]
    ),
    r = (0, Fe.useCallback)(
      (i) => {
        i?.complete && n(i);
      },
      [n]
    );
  return { decoding: t.current, onImageLoad: o, onImageMount: r };
}
function yx({
  image: e,
  containerSize: t,
  nodeId: n,
  alt: o,
  draggable: r,
  avoidAsyncDecoding: i,
}) {
  let a = ae.useImageSource(e, t, n),
    s = ta(e),
    { decoding: l, onImageLoad: u, onImageMount: c } = mx(i);
  return (0, _e.jsx)("img", {
    suppressHydrationWarning: !0,
    ref: c,
    decoding: l,
    fetchpriority: e.fetchPriority,
    loading: e.loading,
    width: e.pixelWidth,
    height: e.pixelHeight,
    sizes: e.srcSet ? e.sizes : void 0,
    srcSet: e.srcSet,
    src: a,
    onLoad: u,
    alt: o ?? e.alt ?? "",
    style: s,
    draggable: r,
  });
}
function hx({ image: e, containerSize: t, nodeId: n }) {
  let o = Fe.default.useRef(null),
    r = ae.useImageElement(e, t, n),
    i = ta(e);
  return (
    Fe.default.useLayoutEffect(() => {
      let a = o.current;
      if (a !== null)
        return (
          a.appendChild(r),
          () => {
            a.removeChild(r);
          }
        );
    }, [r]),
    Object.assign(r.style, i),
    (0, _e.jsx)("div", { ref: o, style: { display: "contents", ...ct } })
  );
}
function xx({ nodeId: e, image: t, containerSize: n }) {
  let o = Fe.default.useRef(null),
    r = ae.useImageSource(t, n, e);
  return (
    Fe.default.useLayoutEffect(() => {
      let i = o.current;
      if (i === null) return;
      let a = ta(t);
      ae.renderOptimizedCanvasImage(i, r, a, e);
    }, [e, t, r]),
    (0, _e.jsx)("div", { ref: o, style: { display: "contents", ...ct } })
  );
}
function Rd({ layoutId: e, image: t, ...n }) {
  e && (e += "-background");
  let o = null,
    r = !!e,
    i = null;
  if (ee(t.src))
    if (t.fit === "tile" && t.pixelWidth && t.pixelHeight) {
      let s = Oe(t.backgroundSize) ? t.backgroundSize : 1,
        l = { width: Math.round(s * t.pixelWidth), height: Math.round(s * t.pixelHeight) },
        u = As(s * (t.pixelWidth / 2)),
        c = ae.useImageSource(t, l);
      ((o = {
        ...ea,
        backgroundImage: `url(${c})`,
        backgroundRepeat: "repeat",
        backgroundPosition: Sd(t.positionX, t.positionY),
        opacity: void 0,
        border: 0,
        backgroundSize: `${u}px auto`,
      }),
        (i = null),
        (r = !0));
    } else
      U.current() !== U.canvas
        ? (i = (0, _e.jsx)(yx, { image: t, avoidAsyncDecoding: U.current() === U.export, ...n }))
        : ae.canRenderOptimizedCanvasImage(ae.useImageSource(t))
          ? (i = (0, _e.jsx)(xx, { image: t, ...n }))
          : (i = (0, _e.jsx)(hx, { image: t, ...n }));
  let a = i ? ea : (o ?? { ...ea, ...px() });
  return r
    ? (0, _e.jsx)(et.div, {
        layoutId: e,
        style: a,
        "data-framer-background-image-wrapper": !0,
        children: i,
      })
    : (0, _e.jsx)("div", { style: a, "data-framer-background-image-wrapper": !0, children: i });
}
var na = A(oe(), 1);
function gx(e, t, n = !0) {
  let { borderWidth: o, borderStyle: r, borderColor: i } = e;
  if (!o) return;
  let a, s, l, u;
  if (
    (typeof o == "number"
      ? (a = s = l = u = o)
      : ((a = o.top || 0), (s = o.bottom || 0), (l = o.left || 0), (u = o.right || 0)),
    !(a === 0 && s === 0 && l === 0 && u === 0))
  ) {
    if (n && a === s && a === l && a === u) {
      t.border = `${a}px ${r} ${i}`;
      return;
    }
    ((t.borderStyle = e.borderStyle),
      (t.borderColor = e.borderColor),
      (t.borderTopWidth = `${a}px`),
      (t.borderBottomWidth = `${s}px`),
      (t.borderLeftWidth = `${l}px`),
      (t.borderRightWidth = `${u}px`));
  }
}
function Nd(e) {
  let t = e.layoutId ? `${e.layoutId}-border` : void 0;
  if (!e.borderWidth) return null;
  let n = {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    ...ct,
    pointerEvents: "none",
  };
  return e.border
    ? ((n.border = e.border), (0, na.jsx)(et.div, { style: n }))
    : (gx(e, n, !1), (0, na.jsx)(et.div, { "data-frame-border": !0, style: n, layoutId: t }));
}
function Pd(e) {
  if (e) {
    if (e.pixelHeight && e.pixelWidth) return { width: e.pixelWidth, height: e.pixelHeight };
    if (e.src === void 0) return { width: 1, height: 1 };
  }
}
function vd(e) {
  return e && e !== "search" && e !== "slot" && e !== "template" ? et[e] : et.div;
}
var bx = ls();
function Tx(e, t, n) {
  ((e["data-framer-layout-hint-center-x"] = t === !0 || t === "x" ? !0 : void 0),
    (e["data-framer-layout-hint-center-y"] = t === !0 || t === "y" ? !0 : void 0),
    (e["data-framer-layout-hint-x"] = n?.x),
    (e["data-framer-layout-hint-y"] = n?.y));
}
function kd(e, t) {
  let n = {};
  return (
    U.current() !== U.canvas ||
      Tx(n, bx ? e : void 0, {
        x: typeof t?.x == "number" ? t.x : void 0,
        y: typeof t?.y == "number" ? t.y : void 0,
      }),
    n
  );
}
var Lo = A(ne(), 1);
function wo(e, t) {
  if (!t && ((t = e.children), !t)) return { props: e, children: t };
  let { _forwardedOverrides: n } = e;
  return n
    ? ((t = Lo.default.Children.map(t, (o) =>
        Lo.default.isValidElement(o) ? Lo.default.cloneElement(o, { _forwardedOverrides: n }) : o
      )),
      { props: e, children: t })
    : { props: e, children: t };
}
var Mo = A(ne(), 1);
function Ao(e, { specificLayoutId: t, postfix: n } = {}) {
  let { name: o, layoutIdKey: r, duplicatedFrom: i, __fromCodeComponentNode: a = !1, drag: s } = e,
    { getLayoutId: l, enabled: u } = (0, Mo.useContext)(jt);
  return (0, Mo.useMemo)(() => {
    if (!u) return e.layoutId;
    let c = t || e.layoutId;
    if (!c && (s || !r || a)) return;
    let m = c || l({ id: r, name: o, duplicatedFrom: i });
    if (m) return n ? `${m}-${n}` : m;
  }, [u]);
}
function Id({ background: e, backgroundColor: t }, n) {
  t
    ? typeof t == "string" || Gi(t)
      ? (n.backgroundColor = t)
      : C.isColorObject(e) && (n.backgroundColor = e.initialValue || C.toRgbString(e))
    : e &&
      ((e = re.get(e, null)),
      typeof e == "string" || Gi(e)
        ? (n.background = e)
        : Ro.isLinearGradient(e)
          ? (n.background = Ro.toCSS(e))
          : No.isRadialGradient(e)
            ? (n.background = No.toCSS(e))
            : C.isColorObject(e) && (n.backgroundColor = e.initialValue || C.toRgbString(e)));
}
function F(e, t, n, o) {
  if ((o === void 0 && (o = t), e[t] !== void 0)) {
    n[o] = e[t];
    return;
  }
}
function Dd(e) {
  return e ? e.left !== void 0 && e.right !== void 0 : !1;
}
function Ld(e) {
  return e ? e.top !== void 0 && e.bottom !== void 0 : !1;
}
function wd(e) {
  if (!e) return {};
  let t = {};
  (e.preserve3d === !0
    ? (t.transformStyle = "preserve-3d")
    : e.preserve3d === !1 && (t.transformStyle = "flat"),
    e.backfaceVisible === !0
      ? (t.backfaceVisibility = "visible")
      : e.backfaceVisible === !1 && (t.backfaceVisibility = "hidden"),
    t.backfaceVisibility && (t.WebkitBackfaceVisibility = t.backfaceVisibility),
    e.perspective !== void 0 && (t.perspective = t.WebkitPerspective = e.perspective),
    e.__fromCanvasComponent ||
      (e.center === !0
        ? ((t.left = "50%"), (t.top = "50%"))
        : e.center === "x"
          ? (t.left = "50%")
          : e.center === "y" && (t.top = "50%")));
  let { cornerShape: n } = e;
  return (
    Ss(n)
      ? (t.cornerShape = Rs(() => `superellipse(${n.get()})`))
      : n !== void 0 && (t.cornerShape = `superellipse(${n})`),
    F(e, "size", t),
    F(e, "width", t),
    F(e, "height", t),
    F(e, "minWidth", t),
    F(e, "minHeight", t),
    F(e, "top", t),
    F(e, "right", t),
    F(e, "bottom", t),
    F(e, "left", t),
    F(e, "position", t),
    F(e, "overflow", t),
    F(e, "opacity", t),
    e._border?.borderWidth || F(e, "border", t),
    F(e, "borderRadius", t),
    F(e, "radius", t, "borderRadius"),
    F(e, "color", t),
    F(e, "shadow", t, "boxShadow"),
    F(e, "x", t),
    F(e, "y", t),
    F(e, "z", t),
    F(e, "rotate", t),
    F(e, "rotateX", t),
    F(e, "rotateY", t),
    F(e, "rotateZ", t),
    F(e, "scale", t),
    F(e, "scaleX", t),
    F(e, "scaleY", t),
    F(e, "skew", t),
    F(e, "skewX", t),
    F(e, "skewY", t),
    F(e, "originX", t),
    F(e, "originY", t),
    F(e, "originZ", t),
    Id(e, t),
    t
  );
}
var Ue = A(oe(), 1);
function Cx(e) {
  for (let t in e)
    if (
      t === "drag" ||
      t.startsWith("while") ||
      (typeof fe(e)[t] == "function" && t.startsWith("on") && !t.includes("Animation"))
    )
      return !0;
  return !1;
}
var Md = [
    "onClick",
    "onDoubleClick",
    "onMouse",
    "onMouseDown",
    "onMouseUp",
    "onTapDown",
    "onTap",
    "onTapUp",
    "onPointer",
    "onPointerDown",
    "onPointerUp",
    "onTouch",
    "onTouchDown",
    "onTouchUp",
  ],
  Vx = new Set([...Md, ...Md.map((e) => `${e}Capture`)]);
function Sx(e) {
  if (e.drag) return "grab";
  for (let t in e) if (Vx.has(t)) return "pointer";
}
var oa = "overflow";
function Rx(e) {
  return Ad(e) ? !0 : e.style ? !!Ad(e.style) : !1;
}
function Ad(e) {
  return oa in e && (e[oa] === "scroll" || e[oa] === "auto");
}
function Bo(e) {
  let {
      left: t,
      top: n,
      bottom: o,
      right: r,
      width: i,
      height: a,
      center: s,
      _constraints: l,
      size: u,
      widthType: c,
      heightType: m,
      positionFixed: p,
      positionAbsolute: x,
    } = e,
    h = Ce(e.minWidth),
    b = Ce(e.minHeight),
    R = Ce(e.maxWidth),
    y = Ce(e.maxHeight);
  return {
    top: Ce(n),
    left: Ce(t),
    bottom: Ce(o),
    right: Ce(r),
    width: Ce(i),
    height: Ce(a),
    size: Ce(u),
    center: s,
    _constraints: l,
    widthType: c,
    heightType: m,
    positionFixed: p,
    positionAbsolute: x,
    minWidth: h,
    minHeight: b,
    maxWidth: R,
    maxHeight: y,
  };
}
var Bd = { x: 0, y: 0, width: 200, height: 200 };
function Nx(e) {
  let t = (0, Ie.useContext)(yn),
    { style: n, _initialStyle: o, __fromCanvasComponent: r, size: i } = e,
    a = Bo(e),
    s = $u(a),
    l = {
      display: "block",
      flex: n?.flex ?? "0 0 auto",
      userSelect: U.current() !== U.preview ? "none" : void 0,
    };
  e.__fromCanvasComponent ||
    (l.backgroundColor = e.background === void 0 ? "rgba(0, 170, 255, 0.3)" : void 0);
  let u = !Cx(e) && !e.__fromCanvasComponent && !Rx(e),
    c = e.style ? !("pointerEvents" in e.style) : !0;
  u && c && (l.pointerEvents = "none");
  let p = Ie.default.Children.count(e.children) > 0 &&
      Ie.default.Children.toArray(e.children).every(
        (y) => typeof y == "string" || typeof y == "number"
      ) && { display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" },
    x = wd(e);
  (i === void 0 && !r && (Dd(x) || (l.width = Bd.width), Ld(x) || (l.height = Bd.height)),
    a.minWidth !== void 0 && (l.minWidth = a.minWidth),
    a.minHeight !== void 0 && (l.minHeight = a.minHeight));
  let h = {};
  (Wt(a) &&
    s &&
    !Wi(e) &&
    (h = { left: s.x, top: s.y, width: s.width, height: s.height, right: void 0, bottom: void 0 }),
    Object.assign(l, p, o, x, h, n),
    Object.assign(l, {
      overflowX: l.overflowX ?? l.overflow,
      overflowY: l.overflowY ?? l.overflow,
      overflow: void 0,
    }),
    Po.applyWillChange(e, l, !0));
  let b = l;
  l.transform || (b = { x: 0, y: 0, ...l });
  let R = Ui();
  return (
    e.positionSticky
      ? (!R || ae.isOnPageCanvas || t) &&
        ((b.position = "sticky"),
        (b.willChange = "transform"),
        (b.top = e.positionStickyTop),
        (b.right = e.positionStickyRight),
        (b.bottom = e.positionStickyBottom),
        (b.left = e.positionStickyLeft))
      : R &&
        (e.positionFixed
          ? (b.position = ae.isOnPageCanvas ? "fixed" : "absolute")
          : e.positionAbsolute && (b.position = "absolute")),
    "rotate" in b && b.rotate === void 0 && delete b.rotate,
    [b, s]
  );
}
var Px = new Set([
  "width",
  "height",
  "opacity",
  "overflow",
  "radius",
  "background",
  "color",
  "x",
  "y",
  "z",
  "rotate",
  "rotateX",
  "rotateY",
  "rotateZ",
  "scale",
  "scaleX",
  "scaleY",
  "skew",
  "skewX",
  "skewY",
  "originX",
  "originY",
  "originZ",
]);
function vx(e) {
  let t = {};
  for (let n in e)
    (Ns(n) || Vd(n)) && !Px.has(n)
      ? (t[n] = fe(e)[n])
      : (n === "positionTransition" || n === "layoutTransition") &&
        ((t.layout = !0),
        typeof fe(e)[n] != "boolean" && !e.transition && (t.transition = fe(e)[n]));
  return t;
}
function kx(e) {
  return "data-framer-name" in e;
}
var Ix = (0, Ie.forwardRef)(function (t, n) {
    let { name: o, center: r, border: i, _border: a, __portal: s } = t,
      { props: l, children: u } = wo(t),
      c = vx(l),
      m = Ao(t),
      p = Sx(t),
      x = (0, Ie.useRef)(null),
      h = n ?? x,
      b = {
        "data-framer-component-type": t.componentType ?? "Frame",
        "data-framer-cursor": p,
        "data-framer-highlight": p === "pointer" ? !0 : void 0,
        "data-layoutid": m,
        "data-framer-offset-parent-id": fe(t)["data-framer-offset-parent-id"],
      };
    !kx(t) && o && (fe(b)["data-framer-name"] = o);
    let [R, y] = Nx(l),
      g = Bo(l),
      V = Wi(g),
      W = r && !(y && !V && Wt(g)) ? r : void 0;
    (W
      ? c.transformTemplate || (c.transformTemplate = md(r))
      : c.transformTemplate || (c.transformTemplate = void 0),
      Object.assign(b, kd(W, l.style)),
      Cd(t, h));
    let G = qu(t),
      Ye = (0, Ie.useContext)(yn),
      ue = Lx(l, g, y, Ye),
      de = Vo(
        (0, Ue.jsxs)(Ue.Fragment, {
          children: [
            G
              ? (0, Ue.jsx)(Rd, {
                  alt: t.alt ?? "",
                  image: G,
                  containerSize: y ?? void 0,
                  nodeId: t.id && xn(t.id),
                  layoutId: m,
                })
              : null,
            u,
            (0, Ue.jsx)(Nd, { ...a, border: i, layoutId: m }),
          ],
        }),
        ue
      ),
      ie = vd(t.as),
      Le = Pd(G);
    return (
      t.fitImageDimension &&
        Le &&
        ((R[t.fitImageDimension] = "auto"), (R.aspectRatio = Le.width / Le.height)),
      (0, Ue.jsxs)(ie, { ...b, ...c, layoutId: m, style: R, ref: h, children: [de, s] })
    );
  }),
  Dx = (0, Ie.forwardRef)(function (t, n) {
    let { visible: o = !0 } = t;
    return o ? (0, Ue.jsx)(Ix, { ...t, ref: n }) : null;
  }),
  Ed = fd(Dx);
function Lx(e, t, n, o) {
  if (o) return n ? { width: n.width, height: n.height } : 1;
  let { _usesDOMRect: r } = e,
    { widthType: i = 0, heightType: a = 0, width: s, height: l } = t;
  return n && !r
    ? n
    : i === 0 && a === 0 && typeof s == "number" && typeof l == "number"
      ? { width: s, height: l }
      : r || e.positionFixed || e.positionAbsolute
        ? 2
        : 0;
}
var wx = ["actionIdentifier", "identifier", "controls"];
function Eo(e) {
  return T(e) && wx.every((t) => t in e);
}
function kM(e) {
  return T(e) && "gamepadId" in e;
}
function IM(e, t) {
  if (!t.has(e.identifier)) return (t.add(e.identifier), e);
  let n = Is();
  return (t.add(n), { ...e, identifier: n });
}
var Mx = ["start", "center", "end"];
function AM(e) {
  return f(e) ? Mx.includes(e) : !1;
}
var Ax = ["fixed", "minmax"];
function BM(e) {
  return f(e) ? Ax.includes(e) : !1;
}
var Bx = ["fixed", "auto", "fit"];
function EM(e) {
  return f(e) ? Bx.includes(e) : !1;
}
var Ex = "columnMasonry";
var Fx = ["stack", "grid"],
  FM = {
    layout: void 0,
    gap: void 0,
    stackAlignment: void 0,
    stackDirection: void 0,
    stackDistribution: void 0,
    stackWrapEnabled: void 0,
    gridColumnCount: void 0,
    gridRowCount: void 0,
    gridAlignment: void 0,
    gridColumnWidthType: void 0,
    gridColumnWidth: void 0,
    gridColumnMinWidth: void 0,
    gridRowHeightType: void 0,
    gridRowHeight: void 0,
    gridType: void 0,
  },
  Fd = "horizontal",
  Od = "center",
  Wd = "center",
  zd = "layout";
function pt(e) {
  return zd in e;
}
function OM(e) {
  return f(e) ? Fx.includes(e) : !1;
}
var Ox = ["start", "end", "center"];
function Wx(e) {
  return v(e) ? !1 : B(e) ? !0 : ra(e) && Ox.includes(e);
}
function WM(e) {
  return !pt(e) || e.layout !== "stack" || !e.stackDistribution ? !1 : Wx(e.stackDistribution);
}
function Hd(e) {
  return pt(e) && !v(e.layout);
}
function zM(e) {
  return Hd(e) && e.layout === "stack";
}
function zx(e) {
  return Hd(e) && e.layout === "grid";
}
function HM(e) {
  return zx(e) && e.gridType === Ex;
}
function GM(e) {
  return zd in e;
}
function Hx(e) {
  if (Gd(e)) return e;
  if (f(e))
    switch (e) {
      case "row":
        return "horizontal";
      case "column":
        return "vertical";
      default:
        return;
    }
}
var Fo = ["horizontal", "vertical"];
function Gd(e) {
  return f(e) && Fo.includes(e);
}
function jM(e) {
  if (!Gd(e)) return e;
  switch (e) {
    case "horizontal":
      return "row";
    case "vertical":
      return "column";
    default:
      z(e);
  }
}
var Gx = ["flex-start", "flex-end", "center", "space-between", "space-around", "space-evenly"];
function jx(e) {
  return f(e) && Gx.includes(e);
}
var Oo = ["start", "center", "end", "space-between", "space-around", "space-evenly"];
function ra(e) {
  return f(e) && Oo.includes(e);
}
function Wo(e) {
  if (!ra(e)) return e;
  switch (e) {
    case "start":
      return "flex-start";
    case "end":
      return "flex-end";
    default:
      return e;
  }
}
function _x(e) {
  if (ra(e)) return e;
  if (jx(e))
    switch (e) {
      case "flex-start":
        return "start";
      case "flex-end":
        return "end";
      default:
        return e;
    }
}
var Ux = ["flex-start", "flex-end", "center"];
function jd(e) {
  return f(e) && Ux.includes(e);
}
var zo = ["start", "center", "end"];
function _d(e) {
  return f(e) ? zo.includes(e) : !1;
}
function Kx(e) {
  if (_d(e)) return e;
  if (jd(e))
    switch (e) {
      case "flex-start":
        return "start";
      case "flex-end":
        return "end";
      default:
        return e;
    }
}
function Ud(e) {
  if (jd(e) || !_d(e)) return e;
  switch (e) {
    case "start":
      return "flex-start";
    case "end":
      return "flex-end";
    default:
      return e;
  }
}
function _M(e, t) {
  switch (e) {
    case "stackDirection":
      return Hx(t);
    case "stackDistribution":
      return _x(t);
    case "stackAlignment":
      return Kx(t);
    default:
      return t;
  }
}
function UM(e) {
  return !e || !pt(e) ? null : (e.layout ?? null);
}
var $x = ["sticky", "fixed", "absolute"],
  qx = new Set($x);
function qM(e) {
  return f(e) && qx.has(e);
}
var XM = {
    position: void 0,
    positionStickyTop: void 0,
    positionStickyRight: void 0,
    positionStickyBottom: void 0,
    positionStickyLeft: void 0,
  },
  Xx = "position";
function gn(e) {
  return !e || e.__unsafeIsSlotPropertyChildNode() ? !1 : Xx in e;
}
var eA = {
    carouselEffectEnabled: void 0,
    carouselEffectLoop: void 0,
    carouselEffectAutoPlay: void 0,
    carouselEffectInterval: void 0,
    carouselEffectSnap: void 0,
    carouselEffectTransition: void 0,
  },
  tA = {
    carouselEffectEnabled: !0,
    carouselEffectLoop: !0,
    carouselEffectAutoPlay: !1,
    carouselEffectInterval: 1.5,
    carouselEffectSnap: !0,
    carouselEffectTransition: void 0,
  },
  nA = { ...it, stiffness: 200, damping: 40 },
  Yx = "carouselEffectEnabled";
function Jx(e) {
  return Yx in e;
}
function ia(e) {
  return Zx(e) && e.carouselEffectEnabled === !0;
}
function aa(e) {
  return gn(e) && e.position !== void 0 && e.cache.carouselAncestorId === e.parentid;
}
function Zx(e) {
  return !(
    !Jx(e) ||
    !pt(e) ||
    e.layout !== "stack" ||
    Qx(e) ||
    e.stackWrapEnabled ||
    ("tickerEffectEnabled" in e && e.tickerEffectEnabled === !0)
  );
}
function Qx(e) {
  return !!e.cache.carouselAncestorId;
}
function oA(e) {
  return !!(e.cache.carouselAncestorId && e.parentid === e.cache.carouselAncestorId && !aa(e));
}
var sa = ["default", "reverse"],
  sA = {
    tickerEffectEnabled: void 0,
    tickerEffectVelocity: void 0,
    tickerEffectHoverModifier: void 0,
    tickerEffectDirectionModifier: void 0,
    tickerEffectDraggable: void 0,
  },
  lA = {
    tickerEffectEnabled: !0,
    tickerEffectVelocity: 100,
    tickerEffectHoverModifier: 100,
    tickerEffectDirectionModifier: "default",
    tickerEffectDraggable: !1,
  },
  eg = "tickerEffectEnabled";
function tg(e) {
  return eg in e;
}
function uA(e) {
  return ng(e) && e.tickerEffectEnabled === !0;
}
function ng(e) {
  return !(
    !tg(e) ||
    !pt(e) ||
    e.layout !== "stack" ||
    og(e) ||
    e.stackWrapEnabled ||
    ("carouselEffectEnabled" in e && e.carouselEffectEnabled === !0)
  );
}
function og(e) {
  return !!e.cache.tickerAncestorId;
}
function dA(e) {
  return !!(e.cache.tickerAncestorId && e.parentid === e.cache.tickerAncestorId);
}
function cA(e) {
  return e === "default" || e === "reverse";
}
function Kd(e) {
  switch (e) {
    case "default":
      return "Default";
    case "reverse":
      return "Reverse";
  }
}
var rg = "usesDOMRect";
function $d(e) {
  return rg in e;
}
var ig = ["start", "center", "end"],
  Ho = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  la = [...Ho, "all"];
function qd(e) {
  return N(e) ? `Span ${e}` : "Span all";
}
var Xd = Ho.map(qd),
  Yd = la.map(qd);
function yA(e) {
  return e === "all" ? !0 : N(e) && e > 0;
}
function hA(e) {
  return N(e) && e > 0;
}
function xA(e) {
  return f(e) ? ig.includes(e) : !1;
}
var gA = {
    gridItemHorizontalAlignment: void 0,
    gridItemVerticalAlignment: void 0,
    gridItemColumnSpan: void 0,
    gridItemRowSpan: void 0,
  },
  ag = "gridItemHorizontalAlignment";
function bA(e) {
  return ag in e;
}
var VA = { width: 100, height: 100 },
  SA = { width: 1, height: 1 },
  sg = "width";
function Jd(e) {
  return Xn(e) ? !1 : sg in e;
}
var Qd = [
    "%",
    "px",
    "cap",
    "ch",
    "em",
    "ex",
    "ic",
    "lh",
    "rem",
    "rlh",
    "cm",
    "mm",
    "Q",
    "in",
    "pc",
    "pt",
    "ms",
    "s",
    "Hz",
    "kHz",
    "dpi",
    "dpcm",
    "dppx",
    "x",
    "deg",
    "grad",
    "rad",
    "turn",
    "fr",
    "vh",
    "svh",
    "lvh",
    "dvh",
    "vw",
    "svw",
    "lvw",
    "dvw",
    "vmin",
    "svmin",
    "lvmin",
    "dvmin",
    "vmax",
    "svmax",
    "lvmax",
    "dvmax",
    "vb",
    "svb",
    "lvb",
    "dvb",
    "vi",
    "svi",
    "lvi",
    "dvi",
  ],
  lg = new RegExp(`^([+-]?(?:\\d*\\.)?\\d+(?:e[+-]?\\d+)?)(${Qd.join("|")})?$`, "i"),
  ug = new Map(Qd.map((e) => [e.toLowerCase(), e]));
function _t(e, t) {
  let n = e.match(lg);
  if (!n) return [NaN, void 0];
  let [, o, r] = n,
    i = parseFloat(o);
  if (!Number.isFinite(i))
    return (
      Je("CSSDimension").reportWithoutLogging("Non-finite parsed CSS dimension", {
        number: String(i),
        unit: r,
      }),
      [NaN, void 0]
    );
  if (!r) return [i, t];
  let a = ug.get(r.toLowerCase());
  if (!a) throw Error(`unrecognized CSS unit ${r}`);
  return [i, a];
}
function vA(e) {
  if (!f(e)) return !1;
  let [t] = _t(e);
  return !Number.isNaN(t);
}
function Zd(e, t) {
  return `${e}${t}`;
}
function kA(e, { parentSize: t, viewportSize: n }) {
  if (v(e)) return;
  if (N(e)) return e;
  let [o, r] = _t(e);
  if (!Number.isNaN(o))
    switch (r) {
      case "px":
        return o;
      case "%":
        return t ? (o / 100) * t : void 0;
      case "vh":
      case "vw":
        return n ? (o / 100) * n : void 0;
      default:
        return;
    }
}
function IA(e) {
  if (!f(e)) return [void 0, void 0, void 0, void 0];
  let t = e.split(" ");
  if (t.length === 1) {
    let [n] = _t(t[0]),
      o = Zd(n, "px");
    return [o, o, o, o];
  }
  return t.length !== 4
    ? [void 0, void 0, void 0, void 0]
    : t.map((n) => {
        let [o] = _t(n);
        return Zd(o, "px");
      });
}
var dg = /(?<value>\d{1,5})px/gu;
function DA(e, t) {
  return e.replace(dg, (n, o) => `${t(Number(o))}px`);
}
function AA(e) {
  let t = e;
  switch (t) {
    case "any":
    case "any-prefer-fixed":
    case "auto":
    case "fixed":
      return !0;
    case "__legacy":
      return !1;
    default:
      return !1;
  }
}
function BA(e) {
  return e > 0 ? "any" : "__legacy";
}
function EA(e) {
  switch (e) {
    case "any":
    case "auto":
      return !0;
    case "any-prefer-fixed":
    case "fixed":
    case "__legacy":
      return !1;
    default:
      z(e);
  }
}
function FA(e) {
  switch (e) {
    case "any":
    case "any-prefer-fixed":
    case "auto":
      return !0;
    case "fixed":
    case "__legacy":
      return !1;
    default:
      z(e);
  }
}
function OA(e) {
  switch (e) {
    case "any":
    case "any-prefer-fixed":
    case "fixed":
    case "__legacy":
      return !0;
    case "auto":
      return !1;
    default:
      z(e);
  }
}
function WA(e) {
  let t = e.framerContractVersion;
  if (!t) return 0;
  let n = parseInt(t, 10);
  return !Number.isFinite(n) || n < 0 ? 0 : n;
}
function zA(e, t) {
  return e?.[t] !== void 0;
}
function jo(e, t) {
  if (!v(e))
    for (let n in e) {
      let o = e[n],
        r = o?.min ?? 0,
        i = o?.max ?? 1 / 0;
      if (t >= r && t <= i) return n;
    }
}
var qA = { layoutTemplateIdentifierOverride: void 0 },
  cg = "layoutTemplateIdentifier";
function tc(e) {
  return e ? cg in e : !1;
}
function nc(e, t) {
  if (!t || !st(t)) return;
  let n = e.getScopeNodeFor(t);
  if (tc(n)) return n.layoutTemplateIdentifier;
}
function XA(e) {
  return !!(tc(e) && e.layoutTemplateIdentifier);
}
function oc(e) {
  return !e || !$d(e) ? !1 : !!e.usesLayoutTemplateRectForModuleIdentifierCached();
}
function pg(e, t) {
  let n = e.framerDefaultVariant,
    o = e.framerBreakpoints;
  if (!o) return n;
  let r = JSON.parse(o);
  return jo(r, t) ?? n;
}
function YA(e, t, n) {
  let o = t.componentForIdentifier(e)?.annotations;
  if (o) return pg(o, n);
}
function tB(e, t) {
  let n = ua(e, t);
  return !Te(n);
}
function ua(e, t) {
  let n = fg(e, t);
  return n && st(n) ? n : null;
}
function fg(e, t, n = !0) {
  let o = e.get(t);
  if (!o) return null;
  if (he(o)) return o;
  if (n) {
    let i = null;
    if (
      (wt(o)
        ? (i = o.cache.replicaAncestorId)
        : o.cache.masterAncestorId && (i = o.cache.masterAncestorId),
      i)
    ) {
      let a = e.getNode(i);
      return !a || !he(a) ? null : a;
    }
  }
  let r = e.getGroundNodeFor(o);
  return !r || !he(r) ? null : r;
}
function nB(e, t) {
  return t.parentid && st(e.get(t.parentid));
}
var lB = { repeatArray: void 0, repeatArrayTransforms: void 0 },
  mg = "repeatArray";
function rc(e) {
  return !(!e || !(mg in e) || he(e) || Be(e));
}
function Ut(e) {
  return !!e && rc(e) && !!e.repeatArray;
}
function yg(e, t) {
  return e.getNodeWithTrait(t.getPrimaryId(), rc)?.repeatArray;
}
function uB(e, t) {
  let n = yg(e, t);
  if (n) return kl("array", n, t.repeatArrayTransforms ?? []);
}
var da = "element",
  ic = "collection",
  ac = "collectionItemId",
  sc = "pathVariables",
  ca = "framer/page-link,";
function _o(e) {
  return ee(e) && e.startsWith(`data:${ca}`);
}
function pB(e = null, t = {}) {
  let n = e || "none",
    o = new URL(`data:${ca}${n}`);
  return (
    t.element && o.searchParams.append(da, t.element),
    t.collectionItem &&
      (o.searchParams.append(ic, t.collectionItem.collection),
      o.searchParams.append(ac, t.collectionItem.collectionItemId),
      o.searchParams.append(sc, new URLSearchParams(t.collectionItem.pathVariables).toString())),
    o.href
  );
}
function pa(e) {
  if (_o(e))
    try {
      let t = new URL(e),
        n = t.pathname.substring(ca.length),
        o = t.searchParams,
        r = o.has(da) ? o.get(da) : void 0,
        i,
        a = o.get(ic),
        s = o.get(ac),
        l = o.get(sc);
      if (a && s && l) {
        let u = Object.fromEntries(new URLSearchParams(l).entries());
        i = { collection: a, collectionItemId: s, pathVariables: u };
      }
      return {
        target: n === "none" ? null : n,
        element: r === "none" ? void 0 : r,
        collectionItem: i,
      };
    } catch {
      return;
    }
}
function fB(e) {
  return !_o(e);
}
function mB(e, t, n) {
  let o = t.getAttribute("data-framer-page-link-target"),
    r,
    i;
  if (o) {
    r = t.getAttribute("data-framer-page-link-element") ?? void 0;
    let s = t.getAttribute("data-framer-page-link-path-variables");
    s && (i = Object.fromEntries(new URLSearchParams(s).entries()));
  } else {
    let s = t.getAttribute("href");
    if (!s) return !1;
    let l = pa(s);
    if (!l?.target) return !1;
    ((o = l.target), (r = l.element ?? void 0), (i = l.collectionItem?.pathVariables));
  }
  let a = r ? t.dataset.framerSmoothScroll !== void 0 : void 0;
  return (e(o, r, Object.assign({}, n, i), a), !0);
}
function hg(e, t = 0) {
  let n = e.indexOf("var(", t);
  if (n === -1) return null;
  let o = n + 4,
    r = 1,
    i;
  for (let a = o; a < e.length; a++)
    if (e[a] === "(") r++;
    else if (e[a] === ")") {
      if ((r--, r === 0)) return { start: n, end: a + 1, commaIndex: i };
    } else i === void 0 && e[a] === "," && (i = a);
  return null;
}
function xg(e, t) {
  if (!t) return {};
  let { start: n, end: o, commaIndex: r } = t,
    i = e.substring(o).trim();
  return r
    ? {
        customProperty: e.substring(n + 4, r),
        fallback: e.substring(r + 1, o - 1).trim(),
        metadata: i,
      }
    : { customProperty: e.substring(n + 4, o - 1), metadata: i };
}
function fa(e) {
  let t = hg(e);
  return xg(e, t);
}
var lc = "--token-";
function gg(e) {
  return e ? e.slice(lc.length) : null;
}
function bg(e) {
  let { customProperty: t } = fa(e);
  return gg(t);
}
function ma(e) {
  return typeof e != "string" ? !1 : e.trim().startsWith(`var(${lc}`);
}
function gB(e) {
  let { customProperty: t, fallback: n } = fa(e);
  if (t && n) return `var(${t}, ${n})`;
  if (t) return `var(${t})`;
}
function bB(e, t) {
  if (!ma(e)) return;
  let n = bg(e);
  if (n) return t[n];
}
var Tg = "getBreakpointValues";
function VB(e) {
  return e ? Tg in e : !1;
}
var Cg = "min",
  Vg = "max",
  Sg = "canvasClassName";
function Rg(e) {
  return T(e)
    ? Cg in e
      ? N(e.min)
      : Vg in e
        ? N(e.max)
        : Sg in e
          ? f(e.canvasClassName)
          : !1
    : !1;
}
function uc(e) {
  if (!T(e)) return !1;
  for (let t in e) {
    let n = e[t];
    if (Rg(n)) return !0;
  }
  return !1;
}
var Ng = "$control__";
function dc(e) {
  return `${Ng}${e}`;
}
var Uo = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
  De = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_";
function cc(e) {
  let t = ks(e),
    n = Uo.charAt(t % Uo.length);
  for (t = Math.floor(t / Uo.length); t > 0; )
    ((n += De.charAt(t % De.length)), (t = Math.floor(t / De.length)));
  return n;
}
function Se() {
  return Ke(Uo) + Ke(De) + Ke(De) + Ke(De) + Ke(De) + Ke(De) + Ke(De) + Ke(De) + Ke(De);
}
function Ke(e) {
  return e.charAt(Math.floor(Math.random() * e.length));
}
var nt = {
    collectionControlProp: {
      media: !0,
      embeds: !0,
      links: !0,
      styles: !1,
      variables: !1,
      blockquotes: !0,
      tables: !0,
      highlights: !0,
    },
    collectionControlPropLocalized: {
      media: !0,
      embeds: !0,
      links: !0,
      styles: !1,
      variables: !1,
      blockquotes: !0,
      tables: !0,
      highlights: !0,
    },
    controlProp: {
      media: !1,
      embeds: !1,
      links: !0,
      styles: !1,
      variables: !0,
      blockquotes: !1,
      tables: !1,
      highlights: !1,
    },
    controlPropLocalized: {
      media: !1,
      embeds: !1,
      links: !0,
      styles: !1,
      variables: !0,
      blockquotes: !1,
      tables: !1,
      highlights: !1,
    },
    richTextNode: {
      media: !1,
      embeds: !1,
      links: !0,
      styles: !0,
      variables: !0,
      blockquotes: !1,
      tables: !1,
      highlights: !1,
    },
    richTextNodeLocalized: {
      media: !1,
      embeds: !1,
      links: !0,
      styles: !0,
      variables: !0,
      blockquotes: !1,
      tables: !1,
      highlights: !1,
    },
  },
  Pg = ["blockStyles", "backgroundMask", "textStylePreset"],
  vg = ["header", "cell"];
function IB(e) {
  return f(e) && vg.some((t) => e === t);
}
var kg = {
    textBlock: !0,
    numberedList: !0,
    bulletedList: !0,
    blockquote: !0,
    media: !0,
    module: !0,
    table: !0,
  },
  Ig = ["inlineStyles", "backgroundStyles", "inlineCodeStylePreset", "linkStylePreset"],
  DB = ["openInNewTab", "smoothScroll", "clickTrackingId", "relValues", "preserveParams"];
function pc(e) {
  return f(e) && e in nt;
}
function Dg(e) {
  return pc(e) && e.endsWith("Localized");
}
function LB(e) {
  return Dg(e) ? e : `${e}Localized`;
}
var Lg = {
  collectionControlPropLocalized: "collectionControlProp",
  controlPropLocalized: "controlProp",
  richTextNodeLocalized: "richTextNode",
};
function wg(e) {
  return Lg[e];
}
function wB(e) {
  return { ...e, variant: wg(e.variant), childNodes: e.childNodes };
}
function MB(e) {
  return bn(e) && nt[e.variant].styles;
}
function AB(e) {
  return bn(e) && !nt[e.variant].styles;
}
function BB(e) {
  return Ig.some((t) => t in e);
}
function EB(e) {
  return Pg.some((t) => t in e);
}
function FB(e) {
  return bn(e) && !e.variant.endsWith("Localized");
}
function ft(e, t) {
  return nt[e][t];
}
function bn(e) {
  return (
    typeof e == "object" &&
    e !== null &&
    "type" in e &&
    e.type === "richText" &&
    "variant" in e &&
    pc(e.variant) &&
    "childNodes" in e &&
    Array.isArray(e.childNodes)
  );
}
function Mg(e) {
  return ms(e, "type") && f(e.type) && kg[e.type] === !0;
}
function Re(e, t) {
  if (!Mg(e)) return !1;
  switch (e.type) {
    case "textBlock":
      return !0;
    case "table":
      return nt[t].tables;
    case "module":
      return nt[t].embeds;
    case "media":
      return nt[t].media;
    case "blockquote":
      return nt[t].blockquotes;
    case "numberedList":
    case "bulletedList":
      return e.childNodes.every((n) => n.childNodes.every((o) => Re(o, t)));
  }
  z(e);
}
function fc(e) {
  let t = {};
  for (let n in e) {
    let o = e[n];
    v(o) || (t[n] = o);
  }
  return t;
}
function qB(e) {
  for (let t in e) {
    let n = e[t];
    if (n) return n;
  }
}
var ha = "webPage",
  Ag = "webPageId",
  xa = "url",
  Bg = "url";
function mt(e) {
  return T(e) && "type" in e && (e.type === ha || e.type === xa);
}
var XB = "/_framer/auth/saml/login",
  YB = "/_framer/auth/saml/logout";
function ya(e) {
  return mt(e) && e.type === xa;
}
function Kt(e) {
  return mt(e) && e.type === ha;
}
function Eg(e) {
  if (Bg in e) return xa;
  if (Ag in e) return ha;
  throw new Error("Link: Cannot infer Link type from link provided without a type.");
}
function mc(e) {
  return { ...fc(e), type: Eg(e) };
}
function Fg(e) {
  if (!e?.pathVariables) return;
  let t = {};
  for (let n in e.pathVariables) {
    let o = e.pathVariables[n];
    if (!o) continue;
    let r = { identifier: e.collection, collectionItemId: e.collectionItemId, key: n, value: o };
    t[n] = r;
  }
  return t;
}
function Ko(e) {
  if (B(e) || mt(e)) return e;
  if (_o(e)) {
    let t = pa(e);
    if (!t?.target) return;
    let n = t.collectionItem,
      o = t.element === "none" ? void 0 : t.element;
    return mc({ webPageId: t.target, hash: o || void 0, pathVariables: Fg(n) });
  }
  if (!(!f(e) || !e)) return mc({ url: e });
}
function Og(e, t) {
  if (e === t) return !0;
  try {
    return new URL(e).href === new URL(t).href;
  } catch {
    return !1;
  }
}
function JB(e, t, n) {
  return ya(e) && ya(t)
    ? Og(e.url, t.url)
    : !Kt(e) || !Kt(t) || e.webPageId !== t.webPageId
      ? !1
      : n?.ignoreHash
        ? ce(e.pathVariables, t.pathVariables)
        : e.hash !== t.hash
          ? !1
          : ce(e.pathVariables, t.pathVariables) && ce(e.hashVariables, t.hashVariables);
}
function ZB(e) {
  if (!Kt(e)) return (ya(e) || void 0, !1);
  if (e.pathVariables) {
    for (let t in e.pathVariables) if (M(e.pathVariables[t])) return !0;
  }
  if (e.hashVariables) {
    for (let t in e.hashVariables) if (M(e.hashVariables[t])) return !0;
  }
  return !1;
}
function QB(e, t) {
  return Kt(e) && !t?.has(e.webPageId);
}
var yc = ["nofollow", "noreferrer", "me", "ugc", "sponsored"];
var Wg = yc,
  zg = new Set(Wg),
  ga = (e) => zg.has(e),
  hc = (e) => (_(e) ? e.every(ga) : !1);
function Hg(e) {
  if (e.length >= 255) throw new TypeError("Alphabet too long");
  let t = new Uint8Array(256);
  for (let u = 0; u < t.length; u++) t[u] = 255;
  for (let u = 0; u < e.length; u++) {
    let c = e.charAt(u),
      m = c.charCodeAt(0);
    if (t[m] !== 255) throw new TypeError(c + " is ambiguous");
    t[m] = u;
  }
  let n = e.length,
    o = e.charAt(0),
    r = Math.log(n) / Math.log(256),
    i = Math.log(256) / Math.log(n);
  function a(u) {
    if (
      (u instanceof Uint8Array ||
        (ArrayBuffer.isView(u)
          ? (u = new Uint8Array(u.buffer, u.byteOffset, u.byteLength))
          : Array.isArray(u) && (u = Uint8Array.from(u))),
      !(u instanceof Uint8Array))
    )
      throw new TypeError("Expected Uint8Array");
    if (u.length === 0) return "";
    let c = 0,
      m = 0,
      p = 0,
      x = u.length;
    for (; p !== x && u[p] === 0; ) (p++, c++);
    let h = ((x - p) * i + 1) >>> 0,
      b = new Uint8Array(h);
    for (; p !== x; ) {
      let g = u[p],
        V = 0;
      for (let W = h - 1; (g !== 0 || V < m) && W !== -1; W--, V++)
        ((g += (256 * b[W]) >>> 0), (b[W] = (g % n) >>> 0), (g = (g / n) >>> 0));
      if (g !== 0) throw new Error("Non-zero carry");
      ((m = V), p++);
    }
    let R = h - m;
    for (; R !== h && b[R] === 0; ) R++;
    let y = o.repeat(c);
    for (; R < h; ++R) y += e.charAt(b[R]);
    return y;
  }
  function s(u) {
    if (typeof u != "string") throw new TypeError("Expected String");
    if (u.length === 0) return new Uint8Array();
    let c = 0,
      m = 0,
      p = 0;
    for (; u[c] === o; ) (m++, c++);
    let x = ((u.length - c) * r + 1) >>> 0,
      h = new Uint8Array(x);
    for (; c < u.length; ) {
      let g = u.charCodeAt(c);
      if (g > 255) return;
      let V = t[g];
      if (V === 255) return;
      let W = 0;
      for (let G = x - 1; (V !== 0 || W < p) && G !== -1; G--, W++)
        ((V += (n * h[G]) >>> 0), (h[G] = (V % 256) >>> 0), (V = (V / 256) >>> 0));
      if (V !== 0) throw new Error("Non-zero carry");
      ((p = W), c++);
    }
    let b = x - p;
    for (; b !== x && h[b] === 0; ) b++;
    let R = new Uint8Array(m + (x - b)),
      y = m;
    for (; b !== x; ) R[y++] = h[b++];
    return R;
  }
  function l(u) {
    let c = s(u);
    if (c) return c;
    throw new Error("Non-base" + n + " character");
  }
  return { encode: a, decodeUnsafe: s, decode: l };
}
var $o = Hg;
function xc(e) {
  return (typeof $o == "function" ? $o : $o.default)(e);
}
var gc = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
  Gg = xc(gc),
  jg = 8 / Math.log2(62),
  dE = (e) => Gg.encode(e).padStart(Math.ceil(e.length * jg), "0"),
  bc = (e = 20) => zn(gc, e);
function Tc(e) {
  let t = "hasProp";
  return !!e && typeof e == "object" && t in e && typeof e[t] == "function";
}
function ba(e, t, n) {
  if (e === void 0) return t.push("u");
  if (e === null) return t.push("n");
  let o = typeof e;
  if (o === "string") return t.push(JSON.stringify(e));
  if (o !== "object") return t.push(String(e));
  if (Array.isArray(e)) {
    for (let i = 0; i < e.length; i++) (ba(e[i], t, n), t.push(","));
    return;
  }
  let r = Tc(e) ? e.keys() : Object.keys(e);
  r.sort();
  for (let i of r) {
    let a = e[i];
    (n && ((a = n(i, a, e)), a === void 0)) || (t.push(i), t.push(":"), ba(a, t, n), t.push(","));
  }
}
function Cc(e, t) {
  let n = [];
  return (ba(e, n, t), n.join(""));
}
var Vc = Symbol("localizedOptionTitles");
function Tn(e, t) {
  e[Vc] = t;
}
function Sc(e) {
  return e[Vc] ?? null;
}
var _g = 1;
function gE(e) {
  return vs("sharedEnum", e, "default").value;
}
function Rc(e) {
  let t = ke(e);
  if (!(!Rt(t) || t.type !== "sharedEnum")) return t.localIdName;
}
function Ug(e) {
  let t = {},
    n = e.preventLocalization ? [] : e.cases;
  for (let [o, r] of n.entries())
    for (let [i, a] of Object.entries(r.nameLocalized ?? {})) {
      let s = a?.value;
      typeof s != "string" || s === "" || ((t[i] ??= e.cases.map(() => null)), (t[i][o] = s));
    }
  return {
    options: e.cases.map((o) => o.id),
    optionTitles: e.cases.map((o) => o.name),
    localizedOptionTitles: t,
  };
}
function bE(e) {
  return Cc({ version: _g, definition: Ug(e) });
}
var Ta = Symbol("fromOtherProject");
function vE(e) {
  let t = { ...e.properties },
    n = !1;
  for (let [o, r] of Object.entries(t))
    !T(r) || r.type !== "sharedtype" || ((t[o] = { ...r, [Ta]: !0 }), (n = !0));
  return n ? { ...e, properties: t } : e;
}
function Ca(e) {
  return Ta in e && e[Ta] === !0;
}
function kE(e) {
  return e?.type === "sharedtype" && "kind" in e && e.kind === "enum";
}
function vc(e, t) {
  let n = Rc(t);
  if (!n) return;
  let o = e.get(n);
  return Js(o) ? o : void 0;
}
var Nc = new WeakMap();
function Kg(e, t) {
  if (t?.type === "enum") return t;
  if (t?.type !== "sharedtype") return;
  if (t.kind !== "enum") {
    t.kind;
    return;
  }
  if (Ca(t)) return;
  let n = vc(e, t.moduleIdentifier);
  if (!n) return;
  if (n.mutable) return Pc(t, n);
  let o = Nc.get(n);
  o || ((o = new WeakMap()), Nc.set(n, o));
  let r = o.get(t);
  return (r || ((r = Pc(t, n)), o.set(t, r)), r);
}
function IE(e, t) {
  return t?.type !== "sharedtype" || !e ? t : (Kg(e, t) ?? t);
}
function Pc(e, t) {
  let n = t.cases.map((r) => r.id),
    o = {
      ...e,
      type: "enum",
      defaultValue: e.defaultValue && n.includes(e.defaultValue) ? e.defaultValue : void 0,
      options: n,
      optionTitles: t.cases.map((r) => r.name),
    };
  return (
    t.preventLocalization ||
      Tn(
        o,
        t.cases.map((r) => r.nameLocalized)
      ),
    o
  );
}
function DE(e, t) {
  return $g(t, vc(e, t.moduleIdentifier));
}
function $g(e, t) {
  let { kind: n, moduleIdentifier: o, ...r } = e;
  return (
    n !== "enum" && void 0,
    {
      ...r,
      type: "enum",
      cases: t?.cases ?? [],
      ...(t?.preventLocalization && { preventLocalization: !0 }),
    }
  );
}
function Ic(e) {
  return { collectionRepeatedItemId: e, repeatedItemId: e };
}
function Dc(e, t) {
  let n = t?.getPrimaryId();
  if (((t = e.get(n)), !Be(t))) return null;
  if (t.repeatedItemId !== void 0) return kc(e, t, t.repeatedItemId);
  let o = kc(e, t, t.collectionRepeatedItemId);
  return o || wc(t);
}
function AE(e, t) {
  let n = t.cache.repeatedAncestorRepeaterIds;
  if (n !== null) return n;
  let o = qg(e, t);
  return ((t.cache.repeatedAncestorRepeaterIds = o), o);
}
function qg(e, t) {
  let n = [],
    o = t,
    r = e.getParent(t.id);
  for (; r; ) {
    if (Ut(r)) n.push(r.id);
    else if (Be(r)) {
      let i = Dc(e, r);
      i && o.getPrimaryId() === i.id && n.push(r.id);
    }
    if (((o = r), (r = e.getParent(r.id)), r && e.isGroundNode(r))) break;
  }
  return (n.reverse(), n);
}
function BE(e, t) {
  let n = t;
  for (let o of t.ancestors()) {
    if (Be(o)) return { repeater: o, inRepeatedChild: $t(e, n, o) };
    n = o;
  }
}
function EE(e) {
  for (let t of e.ancestors()) if (Be(t)) return t;
}
function Lc(e, t) {
  return e.getNodeWithTrait(t.parentid, Be) ?? void 0;
}
function FE(e, t) {
  return e.getNodeWithTrait(t.parentid, Qr) ?? void 0;
}
function Xg(e, t) {
  if (!t) return null;
  let n = Dc(e, t);
  return n ? (t.originalid ? t.children?.find((r) => r.originalid === n.id) : n) : null;
}
function $t(e, t, n) {
  return ((n ??= Lc(e, t)), Xg(e, n)?.id === t.id);
}
function OE(e, t) {
  return $t(e, t) || Ut(t);
}
function WE(e, t, n) {
  return !!n && Be(e) && !$t(t, n, e);
}
function zE(e) {
  let t = e.children?.at(0);
  e.set(Ic(t?.id));
}
function HE(e, t) {
  let n = new Map();
  for (let o of t) {
    let r = Yg(e, o);
    r && n.set(r.repeaterId, r);
  }
  return [...n.values()];
}
function Yg(e, t) {
  let n = Lc(e, t);
  if (!n || !$t(e, t, n)) return null;
  let o = t.getPrimaryId();
  return {
    repeaterId: n.getPrimaryId(),
    disableFallback: n.repeatedItemId !== void 0,
    repeatedItemId: o,
    repeatedItemChildIds: t.children?.map((r) => r.getPrimaryId()) ?? [],
  };
}
function GE(e, t, n) {
  for (let o of t) {
    let r = e.get(o.repeaterId);
    if (!Be(r)) continue;
    let i = Jg(e, r, o, n);
    (i === r.repeatedItemId && i === r.collectionRepeatedItemId) || r.set(Ic(i));
  }
}
function Jg(e, t, n, o) {
  let r = new Set(),
    i = o?.get(n.repeatedItemId);
  (i && r.add(i), r.add(n.repeatedItemId));
  for (let a of n.repeatedItemChildIds) r.add(a);
  for (let a of r) {
    let s = Zg(e, t, a);
    if (s) return s.id;
  }
  if (!n.disableFallback) return wc(t)?.id;
}
function Zg(e, t, n) {
  let o = e.get(n);
  for (; o; ) {
    if (o.parentid === t.id) return Ut(o) ? null : o;
    if (!o.parentid) return null;
    o = e.get(o.parentid);
  }
  return null;
}
function kc(e, t, n) {
  let o = e.get(n);
  return !o || Ut(o) || o.parentid !== t.id ? null : o;
}
function wc(e) {
  let t = e.children.at(0);
  return !t || Ut(t) ? null : t;
}
var Qg = Je("RichTextNode"),
  Mc = new Set();
function XE(e, t) {
  if (yt(t)) return t;
  if (!Mc.has(e)) {
    Mc.add(e);
    let n = T(t) && t.constructor === Object ? "plain object" : typeof t;
    Qg.reportError(`RichTextNode ${e} has invalid stored html (${n})`);
  }
  return "";
}
function yt(e) {
  return typeof e == "string" || bn(e);
}
function YE(e, t) {
  S(
    typeof e == "string",
    `${t}: Rich text value is stored as JSON here, but this path still expects HTML.`
  );
}
function Ac(e, t = (n, o) => n === o) {
  let n = pn;
  for (let o of e)
    if (po(n)) n = o;
    else if (!t(o, n)) return Zt;
  return n;
}
function eF(e, t) {
  let n = e[0];
  if (n === void 0) return pn;
  let o = n[t];
  for (let [r, i] of e.entries()) {
    if (r === 0) continue;
    let a = i[t];
    if (o !== a) return Zt;
  }
  return o;
}
function tF(...e) {
  return e.find(Pi);
}
var Ec = "borderColor";
function sF(e) {
  return {
    borderWidth: e.borderPerSide
      ? { top: e.borderTop, right: e.borderRight, bottom: e.borderBottom, left: e.borderLeft }
      : e.borderWidth,
    borderColor: e.borderColor,
    borderStyle: e.borderStyle,
  };
}
function Vn(e) {
  if (!T(e)) return !1;
  let t = "borderWidth",
    n = "borderStyle",
    o = "borderPerSide",
    r = "borderTop",
    i = "borderRight",
    a = "borderBottom",
    s = "borderLeft";
  return !(
    !f(e[Ec]) ||
    !f(e[n]) ||
    !te(e[t]) ||
    !Q(e[o]) ||
    !te(e[r]) ||
    !te(e[i]) ||
    !te(e[s]) ||
    !te(e[a])
  );
}
var eb = { solid: !0, dashed: !0, dotted: !0, double: !0 };
function lF(e) {
  return f(e) && Object.hasOwn(eb, e);
}
var ot = {
  borderColor: "black",
  borderStyle: "solid",
  borderPerSide: !1,
  borderBottom: 1,
  borderLeft: 1,
  borderRight: 1,
  borderTop: 1,
  borderWidth: 1,
};
function Fc(e) {
  if (!Vn(e)) return e;
  let {
    borderColor: t,
    borderStyle: n,
    borderPerSide: o,
    borderWidth: r,
    borderTop: i,
    borderRight: a,
    borderBottom: s,
    borderLeft: l,
  } = e;
  return o
    ? {
        borderColor: t,
        borderStyle: n,
        borderTopWidth: i,
        borderRightWidth: a,
        borderBottomWidth: s,
        borderLeftWidth: l,
      }
    : { borderColor: t, borderStyle: n, borderWidth: r };
}
function uF(e) {
  let t = { ...ot };
  return (
    te(e.borderTop) && (t.borderTop = e.borderTop),
    te(e.borderRight) && (t.borderRight = e.borderRight),
    te(e.borderBottom) && (t.borderBottom = e.borderBottom),
    te(e.borderLeft) && (t.borderLeft = e.borderLeft),
    te(e.borderWidth) && (t.borderWidth = e.borderWidth),
    f(e.borderColor) && (t.borderColor = e.borderColor),
    f(e.borderStyle) && (t.borderStyle = e.borderStyle),
    Q(e.borderPerSide) && (t.borderPerSide = e.borderPerSide),
    t
  );
}
function dF(e) {
  let t = { ...ot };
  return (
    te(e.borderTop) && (t.borderTop = e.borderTop),
    te(e.borderRight) && (t.borderRight = e.borderRight),
    te(e.borderBottom) && (t.borderBottom = e.borderBottom),
    te(e.borderLeft) && (t.borderLeft = e.borderLeft),
    te(e.borderWidth) && (t.borderWidth = e.borderWidth),
    f(e.borderColor) && (t.borderColor = e.borderColor),
    f(e.borderStyle) && (t.borderStyle = e.borderStyle),
    Q(e.borderPerSide) && (t.borderPerSide = e.borderPerSide),
    t
  );
}
function cF(e) {
  if (!e) return ot;
  let t = 0,
    n = e.borderTopWidth ?? e.borderWidth ?? t,
    o = e.borderRightWidth ?? e.borderWidth ?? t,
    r = e.borderBottomWidth ?? e.borderWidth ?? t,
    i = e.borderLeftWidth ?? e.borderWidth ?? t,
    a = e.borderWidth ?? ot.borderWidth,
    s = St(Ac([n, o, r, i, a])),
    l = e.borderStyle ?? ot.borderStyle,
    u = e.borderColor ?? ot.borderColor;
  return {
    borderPerSide: s,
    borderTop: n,
    borderRight: o,
    borderBottom: r,
    borderLeft: i,
    borderColor: u,
    borderStyle: l,
    borderWidth: a,
  };
}
function Bc(e) {
  return f(e) || v(e);
}
function Cn(e) {
  return te(e) || v(e);
}
function pF(e) {
  if (!T(e)) return !1;
  let t = "borderWidth",
    n = "borderStyle",
    o = "borderTopWidth",
    r = "borderRightWidth",
    i = "borderBottomWidth",
    a = "borderLeftWidth";
  return !(
    !Bc(e[Ec]) ||
    !Bc(e[n]) ||
    !Cn(e[o]) ||
    !Cn(e[r]) ||
    !Cn(e[a]) ||
    !Cn(e[i]) ||
    !Cn(e[t])
  );
}
function Oc(e, t) {
  for (let n in e) if (e[n] === t) return !0;
  return !1;
}
function Wc(e) {
  return Oc(O, e);
}
function xF(e) {
  return e === "image" || e === "responsiveimage";
}
var tb = Je("RawControlProp"),
  zc = "type";
function $e(e) {
  if (!T(e) || !(zc in e)) return !1;
  let t = e[zc];
  return t === null
    ? (tb.reportErrorOnceEveryTenMinutes(new Error("Encountered raw control prop with null type"), {
        value: e,
      }),
      !0)
    : Wc(t);
}
function VF(e) {
  return T(e) ? Object.values(e).every((t) => t === void 0 || $e(t)) : !1;
}
var nb = [
    "default",
    "pointer",
    "progress",
    "copy",
    "no-drop",
    "context-menu",
    "grab",
    "grabbing",
    "cell",
    "crosshair",
    "alias",
    "zoom-in",
    "zoom-out",
    "help",
    "nw-resize",
    "n-resize",
    "ne-resize",
    "w-resize",
    "move",
    "e-resize",
    "sw-resize",
    "s-resize",
    "se-resize",
    "ew-resize",
    "ns-resize",
    "nwse-resize",
    "nesw-resize",
    "col-resize",
    "row-resize",
    "text",
    "vertical-text",
    "not-allowed",
    "none",
  ],
  ob = new Set(nb);
function Hc(e) {
  return f(e) && ob.has(e);
}
var PF = "--framer-custom-cursors";
var rb = "customCursorSmartComponentId";
function vF(e) {
  return T(e) && rb in e;
}
var ib = {
    customCursorSmartComponentId: void 0,
    customCursorVariant: void 0,
    customCursorFollow: void 0,
    customCursorOffsetX: void 0,
    customCursorOffsetY: void 0,
    customCursorTransitionEnabled: void 0,
    customCursorTransition: void 0,
    customCursorPlacement: void 0,
    customCursorAlignment: void 0,
  },
  kF = { ...ib, cursor: void 0, customCursorType: void 0 },
  IF = "default",
  ab = "cursor";
function Gc(e) {
  return ab in e;
}
function DF(e) {
  if (Gc(e))
    return {
      customCursorType: e.customCursorType,
      customCursorSmartComponentId: e.customCursorSmartComponentId,
      customCursorVariant: e.customCursorVariant,
      customCursorFollow: e.customCursorFollow,
      customCursorOffsetX: e.customCursorOffsetX,
      customCursorOffsetY: e.customCursorOffsetY,
      customCursorTransitionEnabled: e.customCursorTransitionEnabled,
      customCursorTransition: e.customCursorTransition,
      customCursorPlacement: e.customCursorPlacement,
      customCursorAlignment: e.customCursorAlignment,
    };
}
var LF = 20;
function sb(e) {
  return f(e.customCursorSmartComponentId);
}
function wF(e, t) {
  return !t || !Gc(t) || t.customCursorType !== "component" || !sb(t)
    ? !1
    : kt(e.get(t.customCursorSmartComponentId));
}
var lb = "single",
  ub = "fused";
function FF(e) {
  return { single: e, fused: [e, e, e, e] };
}
function Sn(e) {
  if (!T(e) || !N(e[lb])) return !1;
  let t = e[ub];
  return _(t) && t.length === 4 && t.every(N);
}
function OF(e) {
  return $e(e) && e.type === "fusednumber" && Sn(e.value);
}
var db = "isFused";
function jc(e) {
  return T(e) && Q(e[db]);
}
var cb = "id";
function pb(e) {
  return cb in e;
}
var fb = "value";
function mb(e) {
  return T(e) && pb(e) && fb in e;
}
function r0(e) {
  return e.type === "array" && Uc(e.value);
}
function i0(e) {
  return e.type === "object" && (T(e.value) || Te(e.value));
}
function _c(e) {
  return e.type !== "fusednumber" || !jc(e) ? !1 : Sn(e.value);
}
function qt(e) {
  return Y(e) && e.endsWith("px") && N(Number.parseFloat(e));
}
function yb(e) {
  if (!Y(e)) return !1;
  let [t, n] = _t(e);
  return !Number.isNaN(t) && n === "%";
}
function a0(e) {
  return T(e) && e.type === "image";
}
var hb = { string: !0, richtext: !0, image: !0, link: !0 };
function s0(e) {
  return e ? e.type in hb : !1;
}
function qo(e) {
  return T(e) && N(e.latitude) && N(e.longitude);
}
function l0(e) {
  return !(
    !T(e) ||
    !qo(e.coordinate) ||
    (e.title !== void 0 && !Y(e.title)) ||
    (e.address !== void 0 && !Y(e.address))
  );
}
function u0(e) {
  return ye(e) || Uc(e);
}
function Uc(e) {
  return _(e) && e.every(mb);
}
function d0(e) {
  return B(e) || Q(e);
}
function c0(e) {
  return B(e) || Y(e);
}
function p0(e) {
  return B(e) || Y(e) || v(e);
}
function f0(e) {
  return Y(e) || M(e);
}
function m0(e) {
  return B(e) || Y(e) || Q(e) || N(e) || v(e) || Te(e);
}
function y0(e) {
  return B(e) || _(e);
}
function h0(e) {
  return _(e) && e.every(Eo);
}
function x0(e) {
  return B(e) || Y(e) || v(e);
}
function g0(e) {
  return M(e) || hc(e);
}
function b0(e) {
  return M(e) || typeof e == "boolean" || (typeof e == "number" && Number.isFinite(e));
}
function T0(e) {
  return B(e) || N(e);
}
function C0(e) {
  return T(e);
}
function V0(e) {
  return B(e) || yt(e);
}
function S0(e) {
  return B(e) || Y(e);
}
function R0(e) {
  return B(e) || Y(e) || v(e);
}
function N0(e) {
  return Kt(e) || v(e);
}
function P0(e) {
  return T(e) || v(e);
}
function v0(e) {
  return T(e) || v(e);
}
function k0(e) {
  return M(e) || Vn(e);
}
function I0(e) {
  return M(e) || Hc(e);
}
function D0(e) {
  if (B(e)) return !0;
  if (!Y(e)) return !1;
  let t = e.split(" ");
  return t.length === 1 ? qt(t[0]) : t.length === 2 && t.every(qt);
}
function L0(e) {
  if (B(e)) return !0;
  if (!Y(e)) return !1;
  let t = e.split(" ");
  return t.length === 1 ? qt(t[0]) : t.length === 4 && t.every(qt);
}
function w0(e) {
  if (B(e)) return !0;
  if (!Y(e)) return !1;
  let t = e.split(" ");
  return t.length === 1 ? qt(t[0]) || yb(t[0]) : t.length === 4 && t.every(qt);
}
function M0(e) {
  return M(e) || Y(e) || v(e);
}
function A0(e) {
  return B(e) || (_(e) && e.every(Y)) || v(e);
}
function B0(e) {
  return (Y(e) && ve(e)) || M(e) || v(e);
}
function E0(e) {
  return M(e) || Y(e) || v(e);
}
function F0(e) {
  return _(e);
}
function O0(e) {
  return qo(e) || M(e) || v(e);
}
var xb = "positionX",
  gb = "positionY";
function Kc(e) {
  return T(e) ? xb in e || gb in e : !1;
}
function Va(e) {
  return Kc(e) ? f(e.positionX) && f(e.positionY) : !1;
}
var bb = {};
function H0(e) {
  return Kc(e) ? e : bb;
}
function q0(e, t) {
  return e === t ? !0 : e.variant !== t.variant ? !1 : Xo(e.variant, e.childNodes, t.childNodes);
}
function Xo(e, t, n) {
  if (t.length !== n.length) return !1;
  for (let o = 0; o < t.length; o++) if (!Jc(e, t[o], n[o])) return !1;
  return !0;
}
var H = (e, t, n) => Object.is(t, n),
  Rn = (e, t, n) => ce(t, n),
  $c = (e, t, n) => Sa(t, n),
  qc = { type: H, tag: H, textDirection: H, childNodes: Lb },
  Tb = { ...qc, blockStyles: Rn, backgroundMask: Rn, textStylePreset: H },
  Xc = { type: H, textDirection: H },
  Cb = { ...Xc, childNodes: Zc },
  Yc = { type: H, textDirection: H, listStyleType: H, start: H },
  Vb = { ...Yc, childNodes: Zc },
  Sb = { type: H, childNodes: Xo },
  Rb = { type: H, mediaType: H, src: H, alt: H, pixelWidth: H, pixelHeight: H, link: $c },
  Nb = { type: H, identifier: H, embedId: H, props: Rn, width: H, alignment: H },
  Pb = { type: H, childNodes: kb };
function X0(e, t) {
  return e.id !== void 0 && e.id === t.id && e.variant === t.variant;
}
function Y0(e, t, n) {
  return t === n || Jc(e, t, n);
}
function Jc(e, t, n) {
  if (t.type !== n.type) return !1;
  switch (t.type) {
    case "textBlock":
      return (S(n.type === "textBlock"), ft(e, "styles") ? Ne(e, t, n, Tb) : Ne(e, t, n, qc));
    case "bulletedList":
      return (S(n.type === "bulletedList"), Ne(e, t, n, Cb));
    case "numberedList":
      return (S(n.type === "numberedList"), Ne(e, t, n, Vb));
    case "blockquote":
      return (
        S(n.type === "blockquote"),
        S(ft(e, "blockquotes"), "Document variant does not support blockquotes"),
        Ne(e, t, n, Sb)
      );
    case "media":
      return (
        S(n.type === "media"),
        S(ft(e, "media"), "Document variant does not support media block"),
        Ne(e, t, n, Rb)
      );
    case "module":
      return (
        S(n.type === "module"),
        S(ft(e, "embeds"), "Document variant does not support embeds"),
        Ne(e, t, n, Nb)
      );
    case "table":
      return (
        S(n.type === "table"),
        S(ft(e, "tables"), "Document variant does not support tables"),
        Ne(e, t, n, Pb)
      );
    default:
      z(t);
  }
}
function J0(e, t, n) {
  if (t.type !== n.type) return !1;
  switch (t.type) {
    case "blockquote":
    case "table":
    case "tableRow":
      return !0;
    case "bulletedList":
      return (S(n.type === "bulletedList"), Ne(e, t, n, Xc));
    case "numberedList":
      return (S(n.type === "numberedList"), Ne(e, t, n, Yc));
    default:
      z(t);
  }
}
function vb(e, t, n) {
  return t === n || Xo(e, t.childNodes, n.childNodes);
}
function Zc(e, t, n) {
  if (t.length !== n.length) return !1;
  for (let o = 0; o < t.length; o++) if (!vb(e, t[o], n[o])) return !1;
  return !0;
}
function kb(e, t, n) {
  if (t.length !== n.length) return !1;
  for (let o = 0; o < t.length; o++) if (!Ib(e, t[o].childNodes, n[o].childNodes)) return !1;
  return !0;
}
function Ib(e, t, n) {
  if (t.length !== n.length) return !1;
  for (let o = 0; o < t.length; o++) if (!Db(e, t[o], n[o])) return !1;
  return !0;
}
function Db(e, t, n) {
  return t === n
    ? !0
    : t.cellType !== n.cellType || t.rowSpan !== n.rowSpan || t.columnSpan !== n.columnSpan
      ? !1
      : Xo(e, t.childNodes, n.childNodes);
}
function Lb(e, t, n) {
  if (t.length !== n.length) return !1;
  for (let o = 0; o < t.length; o++) if (!Mb(e, t[o], n[o])) return !1;
  return !0;
}
var Qc = {
    type: H,
    text: H,
    bold: H,
    italic: H,
    inlineCode: H,
    highlight: H,
    highlightStylePreset: H,
    link: $c,
  },
  wb = {
    ...Qc,
    inlineStyles: Rn,
    backgroundStyles: Rn,
    inlineCodeStylePreset: H,
    linkStylePreset: H,
  };
function Mb(e, t, n) {
  return t.type !== n.type
    ? !1
    : t.type === "lineBreak"
      ? !0
      : n.type !== "text"
        ? !1
        : ft(e, "styles")
          ? Ne(e, t, n, wb)
          : Ne(e, t, n, Qc);
}
function Sa(e, t) {
  return e === t
    ? !0
    : e === void 0 ||
        t === void 0 ||
        !Nt(e.openInNewTab, t.openInNewTab) ||
        !Nt(e.smoothScroll, t.smoothScroll) ||
        !Nt(e.clickTrackingId, t.clickTrackingId) ||
        !Nt(e.preserveParams, t.preserveParams) ||
        !Ab(e.relValues, t.relValues)
      ? !1
      : ce(e.link, t.link);
}
function Ab(e, t) {
  if (e === t) return !0;
  if (M(e) || M(t)) return Nt(e, t);
  let n = e ?? [],
    o = t ?? [];
  if (n.length !== o.length) return !1;
  for (let r = 0; r < n.length; r++) if (n[r] !== o[r]) return !1;
  return !0;
}
function Ne(e, t, n, o) {
  for (let r in o)
    if (Object.hasOwn(o, r)) {
      let i = o[r];
      if (!i(e, t[r], n[r])) return !1;
    }
  return !0;
}
function ep(e, t) {
  if (t in e) return Reflect.get(e, t);
}
function Ra(e, t, n) {
  return ep(e, n) === ep(t, n);
}
function Jo(e) {
  let t = tp(e);
  return { ...t, childNodes: Yo(t.childNodes, !1) };
}
function aO(e) {
  return tp(e);
}
function tp(e) {
  return {
    id: e.id ?? Se(),
    type: "richText",
    variant: e.variant,
    childNodes: Zo(e.variant, e.childNodes),
  };
}
function Yo(e, t) {
  return e.map((n) => {
    switch (n.type) {
      case "textBlock": {
        let o = t ? "inherit" : n.textDirection === "inherit" ? "auto" : n.textDirection;
        return o === n.textDirection ? n : { ...n, textDirection: o };
      }
      case "bulletedList":
      case "numberedList":
        return {
          ...n,
          childNodes: n.childNodes.map((o) => ({ ...o, childNodes: Yo(o.childNodes, !0) })),
        };
      case "blockquote":
        return { ...n, childNodes: Yo(n.childNodes, !1) };
      case "table":
        return {
          ...n,
          childNodes: n.childNodes.map((o) => ({
            ...o,
            childNodes: o.childNodes.map((r) => ({ ...r, childNodes: Yo(r.childNodes, !1) })),
          })),
        };
      case "media":
      case "module":
        return n;
    }
  });
}
function Zo(e, t) {
  return t.map((n) => Bb(e, n));
}
function Bb(e, t) {
  switch (t.type) {
    case "textBlock":
      return Eb(e, t);
    case "bulletedList":
      return Fb(e, t);
    case "numberedList":
      return Ob(e, t);
    case "blockquote": {
      let n = Wb(e, t);
      return (S(Re(n, e), "normalizeRichTextDocument: unexpected node: blockquote"), n);
    }
    case "table": {
      let n = zb(e, t);
      return (S(Re(n, e), "normalizeRichTextDocument: unexpected node: table"), n);
    }
    case "media":
    case "module":
      return t;
  }
}
function Eb(e, t) {
  return { ...t, childNodes: Kb(e, t.childNodes) };
}
function Fb(e, t) {
  let n = t.childNodes.map((o) => np(e, o));
  return { ...t, childNodes: n.length > 0 ? n : [op()] };
}
function Ob(e, t) {
  let n = t.childNodes.map((o) => np(e, o));
  return { ...t, childNodes: n.length > 0 ? n : [op()] };
}
function Wb(e, t) {
  let n = Zo(e, t.childNodes);
  return { ...t, childNodes: n.length > 0 ? n : [Nn()] };
}
function zb(e, t) {
  if (t.childNodes.length === 0) return { ...t, childNodes: [Zb()] };
  if (t.childNodes.every((o) => o.childNodes.length === 0))
    return { ...t, childNodes: t.childNodes.map((o) => ({ ...o, childNodes: [Na()] })) };
  let n = t.childNodes.map((o) => _b(e, o));
  return { ...t, childNodes: Hb(e, n) };
}
function Hb(e, t) {
  let { width: n, height: o, slots: r } = jb(t);
  for (
    S(n > 0, "richTextDocumentNormalization: table has no cells"),
      S(o > 0, "richTextDocumentNormalization: table has no rows");
    t.length < o;
  )
    t.push(Qb());
  for (let i = 0; i < o; i++) {
    let a = r[i],
      s = t[i];
    S(a && s, "richTextDocumentNormalization: row length mismatch");
    let l = 0;
    for (let u = 0; u < a.length; u++) {
      let c = s.childNodes[l],
        m = a[u];
      if (!m?.length) (s.childNodes.splice(l, 0, Na()), l++);
      else if (c)
        for (let p of m) {
          S(p, "richTextDocumentNormalization: slotCell is undefined");
          let x = p.cellX + p.width,
            h = p.cellY + p.height;
          (S(
            u >= p.cellX && u < x && i >= p.cellY && i < h,
            () =>
              `richTextDocumentNormalization: table cell bounds error. (${u}, ${i}) not within (${p.cellX}, ${p.cellY})...(${x}, ${h})`
          ),
            p.cell === c && l++);
        }
    }
  }
  return Gb(t);
}
function Gb(e) {
  return e.map((t, n) => ({
    ...t,
    childNodes: t.childNodes.map((o) => {
      if (o.rowSpan !== 0) return o;
      let { rowSpan: r, ...i } = o,
        a = e.length - n;
      return a === 1 ? i : { ...i, rowSpan: a };
    }),
  }));
}
function jb(e) {
  let t = [],
    n = 0,
    o = 0,
    r = 0,
    i = [];
  for (let p = 0; p < e.length; p++) a(e[p], p);
  return (
    s(),
    {
      width: n,
      height: o,
      slots: Array.from({ length: o }, (p, x) =>
        Array.from({ length: n }, (h, b) => t[x]?.[b] ?? [])
      ),
    }
  );
  function a(p, x) {
    (o === r && o++,
      S(r <= o, "richTextDocumentNormalization: table forming algorithm height error"));
    let h = 0;
    if ((l(), p.childNodes.length === 0)) {
      r++;
      return;
    }
    for (let b = 0; b < p.childNodes.length; b++) {
      let R = p.childNodes[b];
      for (; h < n && m(h, r); ) h++;
      (h === n && n++,
        S(h <= n, "richTextDocumentNormalization: table forming algorithm width error"));
      let y = Math.min(R.columnSpan || 1, 1e3),
        g = Math.min(R.rowSpan ?? 1, 65534),
        V = !1;
      (g === 0 && ((V = !0), (g = 1)), n < h + y && (n = h + y), o < r + g && (o = r + g));
      let W = { cell: R, cellX: h, cellY: r, width: y, height: g };
      (u(W), V && i.push({ cell: W, cellX: h, width: y }), (h += y));
    }
    r += 1;
  }
  function s() {
    for (; r < o; ) (l(), (r += 1));
    i = [];
  }
  function l() {
    for (let { cell: p, cellX: x, width: h } of i) (c(p, r, x, x + h), p.height++);
  }
  function u(p) {
    for (let x = p.cellX; x < p.cellX + p.width; x++)
      for (let h = p.cellY; h < p.cellY + p.height; h++) {
        let b = (t[h] ??= []);
        (b[x] ??= []).push(p);
      }
  }
  function c(p, x, h, b) {
    t[x] ??= [];
    for (let R = h; R < b; R++) (t[x][R] ??= []).push(p);
  }
  function m(p, x) {
    return !!t[x]?.[p]?.length;
  }
}
function np(e, t) {
  let n = Zo(e, t.childNodes);
  return { ...t, childNodes: n.length > 0 ? n : [Nn("inherit")] };
}
function _b(e, t) {
  return { ...t, childNodes: t.childNodes.map((n) => Ub(e, n)) };
}
function Ub(e, t) {
  let n = Zo(e, t.childNodes),
    o = { ...t, childNodes: n.length > 0 ? n : [Nn()] };
  return (
    o.columnSpan !== void 0 && (o.columnSpan = Math.max(Math.trunc(o.columnSpan), 1)),
    o.rowSpan !== void 0 && (o.rowSpan = Math.max(Math.trunc(o.rowSpan), 0)),
    o
  );
}
function Kb(e, t) {
  let o = qb(t).filter((i) => i.type === "lineBreak" || i.text.length > 0),
    r = Yb(o);
  if (r.some((i) => i.type === "text")) return r;
  for (let i of t)
    if (i.type === "text" && i.text === "" && $b(i)) {
      r.push(i);
      break;
    }
  return r;
}
function $b(e) {
  let t = e;
  return !!(t.inlineStyles || t.linkStylePreset || t.inlineCodeStylePreset);
}
function qb(e) {
  let t = [];
  for (let n of e) {
    if (
      n.type === "lineBreak" ||
      !n.text.includes(`
`)
    ) {
      t.push(n);
      continue;
    }
    Xb(n, t);
  }
  return t;
}
function Xb(e, t) {
  let n = 0,
    o = !1;
  for (; n < e.text.length; ) {
    let r = e.text.indexOf(
      `
`,
      n
    );
    if (r === -1) {
      let a = e.text.slice(n);
      a.length > 0 && t.push({ ...e, id: o ? Se() : e.id, text: a });
      return;
    }
    let i = e.text.slice(n, r);
    (i.length > 0 && (t.push({ ...e, id: o ? Se() : e.id, text: i }), (o = !0)),
      t.push({ id: Se(), type: "lineBreak" }),
      (n = r + 1));
  }
}
function Yb(e) {
  let t = [];
  for (let n of e) {
    let o = t[t.length - 1];
    if (o?.type === "text" && n.type === "text" && Jb(o, n)) {
      t[t.length - 1] = { ...o, text: o.text + n.text };
      continue;
    }
    t.push(n.type === "text" ? { ...n } : n);
  }
  return t;
}
function Jb(e, t) {
  if (
    e.bold !== t.bold ||
    e.italic !== t.italic ||
    e.inlineCode !== t.inlineCode ||
    e.highlight !== t.highlight ||
    e.highlightStylePreset !== t.highlightStylePreset
  )
    return !1;
  let n = "inlineStyles" in e ? e.inlineStyles : void 0,
    o = "inlineStyles" in t ? t.inlineStyles : void 0;
  if (!ce(n, o)) return !1;
  let r = "backgroundStyles" in e ? e.backgroundStyles : void 0,
    i = "backgroundStyles" in t ? t.backgroundStyles : void 0;
  return !ce(r, i) || !Ra(e, t, "inlineCodeStylePreset") || !Ra(e, t, "linkStylePreset")
    ? !1
    : Sa(e.link, t.link);
}
function Nn(e = "auto") {
  return { id: Se(), type: "textBlock", tag: "p", textDirection: e, childNodes: [] };
}
function op() {
  return { id: Se(), type: "listItem", childNodes: [Nn("inherit")] };
}
function Zb() {
  return { id: Se(), type: "tableRow", childNodes: [Na()] };
}
function Qb() {
  return { id: Se(), type: "tableRow", childNodes: [] };
}
function Na() {
  return { id: Se(), type: "tableCell", cellType: "cell", childNodes: [Nn()] };
}
function cO(e, t) {
  t.document?.(e);
  for (let n of e.childNodes) Qo(n, t);
}
function eT(e, t) {
  if (t.document?.(e) === !0) return e;
  for (let n of e.childNodes) {
    let o = er(n, t);
    if (o) return o;
  }
}
function pO(e) {
  return (
    eT(e, {
      text(t) {
        return t.text.length > 0;
      },
      media() {
        return !0;
      },
      module() {
        return !0;
      },
    }) !== void 0
  );
}
function sp(e, t, n = {}) {
  let o = ge(e, t.document, (r) => {
    let i = qe(r.childNodes, (a) => tr(e.variant, a, t));
    return i === r.childNodes ? r : { ...r, childNodes: i };
  });
  return o === e ? e : n.normalize === !1 ? o : Jo(o);
}
function Qo(e, t) {
  switch (e.type) {
    case "textBlock":
      t.textBlock?.(e);
      for (let n of e.childNodes) oT(n, t);
      return;
    case "bulletedList":
      t.bulletedList?.(e);
      for (let n of e.childNodes) rp(n, t);
      return;
    case "numberedList":
      t.numberedList?.(e);
      for (let n of e.childNodes) rp(n, t);
      return;
    case "blockquote":
      t.blockquote?.(e);
      for (let n of e.childNodes) Qo(n, t);
      return;
    case "media":
      t.media?.(e);
      return;
    case "module":
      t.module?.(e);
      return;
    case "table":
      t.table?.(e);
      for (let n of e.childNodes) tT(n, t);
      return;
  }
}
function rp(e, t) {
  t.listItem?.(e);
  for (let n of e.childNodes) Qo(n, t);
}
function tT(e, t) {
  t.tableRow?.(e);
  for (let n of e.childNodes) nT(n, t);
}
function nT(e, t) {
  t.tableCell?.(e);
  for (let n of e.childNodes) Qo(n, t);
}
function oT(e, t) {
  switch (e.type) {
    case "text":
      t.text?.(e);
      return;
    case "lineBreak":
      t.lineBreak?.(e);
      return;
  }
}
function er(e, t) {
  switch (e.type) {
    case "textBlock":
      if (t.textBlock?.(e) === !0) return e;
      for (let n of e.childNodes) {
        let o = aT(n, t);
        if (o) return o;
      }
      return;
    case "bulletedList":
      if (t.bulletedList?.(e) === !0) return e;
      for (let n of e.childNodes) {
        let o = ip(n, t);
        if (o) return o;
      }
      return;
    case "numberedList":
      if (t.numberedList?.(e) === !0) return e;
      for (let n of e.childNodes) {
        let o = ip(n, t);
        if (o) return o;
      }
      return;
    case "blockquote":
      if (t.blockquote?.(e) === !0) return e;
      for (let n of e.childNodes) {
        let o = er(n, t);
        if (o) return o;
      }
      return;
    case "media":
      return t.media?.(e) === !0 ? e : void 0;
    case "module":
      return t.module?.(e) === !0 ? e : void 0;
    case "table":
      if (t.table?.(e) === !0) return e;
      for (let n of e.childNodes) {
        let o = rT(n, t);
        if (o) return o;
      }
      return;
  }
}
function ip(e, t) {
  if (t.listItem?.(e) === !0) return e;
  for (let n of e.childNodes) {
    let o = er(n, t);
    if (o) return o;
  }
}
function rT(e, t) {
  if (t.tableRow?.(e) === !0) return e;
  for (let n of e.childNodes) {
    let o = iT(n, t);
    if (o) return o;
  }
}
function iT(e, t) {
  if (t.tableCell?.(e) === !0) return e;
  for (let n of e.childNodes) {
    let o = er(n, t);
    if (o) return o;
  }
}
function aT(e, t) {
  switch (e.type) {
    case "text":
      return t.text?.(e) === !0 ? e : void 0;
    case "lineBreak":
      return t.lineBreak?.(e) === !0 ? e : void 0;
  }
}
function tr(e, t, n) {
  switch (t.type) {
    case "textBlock": {
      let o = ge(t, n.textBlock, (r) => {
        let i = qe(r.childNodes, (a) => uT(e, a, n));
        return i === r.childNodes ? r : { ...r, childNodes: i };
      });
      return (
        S(
          Re(o, e),
          () => "mapRichTextBlock: mapper callback returned an invalid block for variant " + e
        ),
        o
      );
    }
    case "bulletedList": {
      let o = ge(t, n.bulletedList, (r) => {
        let i = qe(r.childNodes, (a) => ap(e, a, n));
        return i === r.childNodes ? r : { ...r, childNodes: i };
      });
      return (
        S(
          Re(o, e),
          () => "mapRichTextBlock: mapper callback returned an invalid block for variant " + e
        ),
        o
      );
    }
    case "numberedList": {
      let o = ge(t, n.numberedList, (r) => {
        let i = qe(r.childNodes, (a) => ap(e, a, n));
        return i === r.childNodes ? r : { ...r, childNodes: i };
      });
      return (
        S(
          Re(o, e),
          () => "mapRichTextBlock: mapper callback returned an invalid block for variant " + e
        ),
        o
      );
    }
    case "blockquote": {
      let o = ge(t, n.blockquote, (r) => {
        let i = qe(r.childNodes, (a) => tr(e, a, n));
        return i === r.childNodes ? r : { ...r, childNodes: i };
      });
      return (
        S(
          Re(o, e),
          () => "mapRichTextBlock: mapper callback returned an invalid block for variant " + e
        ),
        o
      );
    }
    case "media": {
      let o = ge(t, n.media, (r) => r);
      return (
        S(
          Re(o, e),
          () => "mapRichTextBlock: mapper callback returned an invalid block for variant " + e
        ),
        o
      );
    }
    case "module": {
      let o = ge(t, n.module, (r) => r);
      return (
        S(
          Re(o, e),
          () => "mapRichTextBlock: mapper callback returned an invalid block for variant " + e
        ),
        o
      );
    }
    case "table": {
      let o = ge(t, n.table, (r) => {
        let i = qe(r.childNodes, (a) => sT(e, a, n));
        return i === r.childNodes ? r : { ...r, childNodes: i };
      });
      return (
        S(
          Re(o, e),
          () => "mapRichTextBlock: mapper callback returned an invalid block for variant " + e
        ),
        o
      );
    }
  }
}
function ap(e, t, n) {
  return ge(t, n.listItem, (o) => {
    let r = qe(o.childNodes, (i) => tr(e, i, n));
    return r === o.childNodes ? o : { ...o, childNodes: r };
  });
}
function sT(e, t, n) {
  return ge(t, n.tableRow, (o) => {
    let r = qe(o.childNodes, (i) => lT(e, i, n));
    return r === o.childNodes ? o : { ...o, childNodes: r };
  });
}
function lT(e, t, n) {
  return ge(t, n.tableCell, (o) => {
    let r = qe(o.childNodes, (i) => tr(e, i, n));
    return r === o.childNodes ? o : { ...o, childNodes: r };
  });
}
function uT(e, t, n) {
  switch (t.type) {
    case "text":
      return ge(t, n.text, (o) => o);
    case "lineBreak":
      return ge(t, n.lineBreak, (o) => o);
  }
}
function ge(e, t, n) {
  let o = dT(e, t),
    r = n(o);
  return cT(r, t);
}
function dT(e, t) {
  return !t || typeof t == "function" ? e : (t.enter?.(e) ?? e);
}
function cT(e, t) {
  return t ? (typeof t == "function" ? t(e) : (t.exit?.(e) ?? e)) : e;
}
function qe(e, t) {
  let n;
  for (let o = 0; o < e.length; o++) {
    let r = e[o];
    if (!r) continue;
    let i = t(r);
    i !== r && ((n ??= Array.from(e)), (n[o] = i));
  }
  return n ?? e;
}
var lp = Symbol.for("framer.sharedEnum"),
  hO = Symbol.for("framer.sharedTypeIdentity");
function nr(e) {
  return q(e) && lp in e;
}
function xO(e) {
  let { options: t, localizedOptionTitles: n } = e,
    o = t.map((i, a) => e.optionTitles?.[a] ?? i),
    r = (i) => {
      if (typeof i != "string") return;
      let a = o.indexOf(i);
      return a === -1 ? void 0 : t[a];
    };
  return {
    [lp]: !0,
    kind: "enum",
    options: t,
    optionTitles: o,
    titleFor(i, a) {
      if (typeof i != "string") return;
      let s = t.indexOf(i);
      if (s !== -1) {
        for (let l = a; l; l = l.fallback) {
          let u = n?.[l.id]?.[s];
          if (u) return u;
        }
        return o[s];
      }
    },
    optionForTitle: r,
    getValidValue(i, a) {
      return typeof i == "string" && t.includes(i)
        ? i
        : (r(i) ?? (a !== void 0 && t.includes(a) ? a : void 0));
    },
  };
}
function pT(e) {
  return q(e) || Qe(e);
}
var up = "optional";
function fT(e) {
  return !!e && up in e && e[up] === !0;
}
function mT(e) {
  try {
    switch (e.type) {
      case "string":
      case "collectionreference":
      case "color":
      case "date":
      case "link":
      case "boxshadow":
      case "padding":
      case "borderradius":
      case "gap":
      case "dimension":
        return ee(e.defaultValue) ? e.defaultValue : void 0;
      case "sharedtype": {
        if (!("definition" in e) || !nr(e.definition)) return;
        let { definition: t } = e;
        if (t.kind === "enum")
          return ee(e.defaultValue) && t.options.includes(e.defaultValue) ? e.defaultValue : void 0;
        t.kind;
        return;
      }
      case "boolean":
        return gs(e.defaultValue) ? e.defaultValue : void 0;
      case "enum":
        return Tt(e.defaultValue)
          ? void 0
          : e.options.includes(e.defaultValue)
            ? e.defaultValue
            : void 0;
      case "fusednumber":
      case "number":
        return Oe(e.defaultValue) ? e.defaultValue : void 0;
      case "transition":
        return q(e.defaultValue) ? e.defaultValue : void 0;
      case "border":
        return q(e.defaultValue) ? e.defaultValue : void 0;
      case "font":
      case "location":
        return q(e.defaultValue) ? e.defaultValue : void 0;
      case "linkrelvalues":
        return En(e.defaultValue) ? e.defaultValue : void 0;
      case "multicollectionreference":
        return En(e.defaultValue) ? e.defaultValue : void 0;
      case "object": {
        let t = q(e.defaultValue) ? e.defaultValue : {};
        return (q(e.controls) && dp(t, e.controls), t);
      }
      case "array":
        return En(e.defaultValue) ? e.defaultValue : void 0;
      case "motionvalue":
      case "file":
      case "image":
      case "richtext":
      case "pagescope":
      case "eventhandler":
      case "changehandler":
      case "segmentedenum":
      case "responsiveimage":
      case "componentinstance":
      case "slot":
      case "ref":
      case "scrollsectionref":
      case "customcursor":
      case "cursor":
      case "trackingid":
      case "vectorsetitem":
        return;
      default:
        return;
    }
  } catch {
    return;
  }
}
function dp(e, t) {
  for (let n in t) {
    let o = t[n];
    if (!o) continue;
    let r = e[n];
    if (!Tt(r) || fT(o)) continue;
    let i = mT(o);
    Tt(i) || (e[n] = i);
  }
}
function yT(e) {
  if (q(e.defaultProps)) return e.defaultProps;
  let t = {};
  return ((e.defaultProps = t), t);
}
function cp(e, t) {
  if (!pT(e)) return;
  let n = yT(e);
  dp(n, t);
}
var pp = "outputControls";
function hT(e) {
  return (q(e) || Qe(e)) && pp in e;
}
function fp(e, t) {
  Object.assign(e, { [pp]: t });
}
function RO(e) {
  if (hT(e)) return e.outputControls;
}
function mp(e, t, n) {
  (Object.assign(e, { propertyControls: t }), xT(t), cp(e, t), n !== void 0 && fp(e, n));
}
function xT(e) {
  for (let t of Object.values(e))
    t?.type !== "sharedtype" ||
      !("definition" in t) ||
      !nr(t.definition) ||
      !Object.isExtensible(t) ||
      Object.defineProperty(t, "options", { value: t.definition.options, configurable: !0 });
}
function DO(e) {
  return e.propertyControls;
}
function or(e, t = 2) {
  let n = 0;
  if (typeof e == "number") n = e;
  else if (typeof e == "string") n = parseFloat(e);
  else return;
  if (Number.isInteger(n)) return n;
  let o = 1;
  for (; t-- > 0; ) o *= 10;
  return (n < 0 && (o *= -1), Math.round(n * o) / o);
}
function Pa(e) {
  let { paddingPerSide: t, paddingTop: n, paddingBottom: o, paddingLeft: r, paddingRight: i } = e;
  return t !== !1 && (n !== void 0 || o !== void 0 || r !== void 0 || i !== void 0);
}
function yp(e) {
  let { padding: t = 0, paddingTop: n, paddingBottom: o, paddingLeft: r, paddingRight: i } = e;
  return Pa(e)
    ? {
        top: n !== void 0 ? n : t,
        bottom: o !== void 0 ? o : t,
        left: r !== void 0 ? r : t,
        right: i !== void 0 ? i : t,
      }
    : { top: t, bottom: t, left: t, right: t };
}
function hp({ top: e, left: t, bottom: n, right: o }) {
  return e === o && o === n && n === t ? `${e}px` : `${e}px ${o}px ${n}px ${t}px`;
}
function BO(e) {
  if (e === "none") return null;
  let t = e
      .trim()
      .split(/\s+/u)
      .map((a) => or(a)),
    [n, o, r, i] = t;
  switch (t.length) {
    case 1:
      return k(n) ? { top: n, right: n, bottom: n, left: n } : null;
    case 2:
      return !k(n) || !k(o) ? null : { top: n, right: o, bottom: n, left: o };
    case 3:
      return !k(n) || !k(o) || !k(r) ? null : { top: n, right: o, bottom: r, left: o };
    case 4:
      return !k(n) || !k(o) || !k(r) || !k(i) ? null : { top: n, right: o, bottom: r, left: i };
    default:
      return null;
  }
}
var ir = A(ne(), 1);
var Tp = A(oe(), 1),
  qO = (() => {
    let e = ir.default.forwardRef(function (n, o) {
      let {
          as: r = "div",
          direction: i = "vertical",
          distribution: a = "start",
          alignment: s = "center",
          gap: l = 10,
          wrap: u = !1,
          children: c,
          style: m,
          className: p,
          willChangeTransform: x,
          __fromCodeComponentNode: h,
          parentSize: b,
          __contentWrapperStyle: R,
          ...y
        } = n,
        g = ar(i),
        V = gp(a),
        W = gp(s),
        G = Pa(y) || y.padding ? hp(yp(y)) : void 0,
        Ye = G === void 0 ? {} : { padding: G },
        {
          width: ue,
          height: de,
          minWidth: ie,
          maxWidth: Le,
          minHeight: _r,
          maxHeight: ts,
          ...Bn
        } = R ?? {},
        we = {
          ...m,
          display: "flex",
          flexDirection: g,
          flexWrap: u ? "wrap" : "nowrap",
          justifyContent: V,
          alignItems: W,
          alignContent: W,
          ...Ye,
          ...Bn,
        };
      (Po.applyWillChange({ willChangeTransform: x }, we, !0),
        h &&
          !Wt(Bo(y)) &&
          ((y.width = "100%"), (y.height = "100%"), (y._constraints = { enabled: !0 })));
      let Gf = Ao(n),
        { children: jf, props: _f } = wo(y, c),
        ns = y.widthType ?? (y.width === "auto" ? 2 : 0),
        os = y.heightType ?? (y.height === "auto" ? 2 : 0),
        Uf = gT(jf, i, ns, os),
        Kf = Vo(Uf, b ?? 1),
        rs = { "data-framer-component-type": "Stack" },
        is = y.__fromCanvasComponent;
      if ((is && (rs["data-framer-generated"] = !0), bT(l, V, u))) {
        let as = bp(V);
        ((as || i !== "horizontal") && (we.columnGap = `${l}px`),
          (as || i !== "vertical") && (we.rowGap = `${l}px`));
      }
      return (
        we.width === void 0 && ns === 2 && (we.width = "min-content"),
        we.height === void 0 && os === 2 && (we.height = "min-content"),
        (0, Tp.jsx)(Ed, {
          as: r,
          background: is ? void 0 : "none",
          ..._f,
          layoutId: Gf,
          ref: o,
          ...rs,
          style: we,
          className: p,
          layoutScroll: !0,
          children: Kf,
        })
      );
    });
    return (
      (e.defaultProps = { distribution: "start" }),
      (e.displayName = "Stack"),
      mp(e, {
        direction: {
          type: "segmentedenum",
          options: ["horizontal", "vertical"],
          title: "Direction",
          defaultValue: "vertical",
        },
        distribution: {
          type: "enum",
          options: ["start", "center", "end", "space-between", "space-around", "space-evenly"],
          optionTitles: ["Start", "Center", "End", "Space Between", "Space Around", "Space Evenly"],
          title: "Distribute",
          defaultValue: "space-around",
        },
        alignment: {
          type: "segmentedenum",
          options: ["start", "center", "end"],
          title: "Align",
          defaultValue: "center",
        },
        gap: {
          type: "number",
          min: 0,
          title: "Gap",
          hidden: (t) =>
            t.distribution !== void 0 &&
            ["space-between", "space-around", "space-evenly"].includes(t.distribution),
          defaultValue: 10,
        },
        padding: {
          type: "fusednumber",
          toggleKey: "paddingPerSide",
          toggleTitles: ["Padding", "Padding per side"],
          valueKeys: ["paddingTop", "paddingRight", "paddingBottom", "paddingLeft"],
          valueLabels: ["t", "r", "b", "l"],
          min: 0,
          title: "Padding",
          defaultValue: 0,
        },
      }),
      e
    );
  })();
function xp(e) {
  return typeof e == "string" && e.endsWith("fr");
}
function rr(e) {
  let t = parseFloat(e);
  return k(t) ? t : 0;
}
function gT(e, t, n, o) {
  return ir.default.Children.map(e, (r) => {
    if (!_n(r) || !jn(r)) return;
    let i = t === "vertical",
      a = {},
      s = !1,
      { style: l, size: u } = r.props,
      { width: c, height: m } = r.props;
    u !== void 0 && (c === void 0 && (c = u), m === void 0 && (m = u));
    let p = c,
      x = m;
    if (
      (xp(c) &&
        ((s = !0),
        (s = !0),
        i
          ? n === 2
            ? ((a.alignSelf = "stretch"), (p = "auto"))
            : (p = `${rr(c) * 100}%`)
          : ((p = 1), (a.flexGrow = rr(c)), (a.flexBasis = 0)),
        (a.width = p)),
      xp(m) &&
        ((s = !0),
        i
          ? ((x = 1), (a.flexGrow = rr(m)), (a.flexBasis = 0))
          : o === 2
            ? ((a.alignSelf = "stretch"), (x = "auto"))
            : (x = `${rr(m) * 100}%`),
        (a.height = x)),
      !s)
    )
      return r;
    let h = { ...l, ...a };
    return ir.default.cloneElement(r, { width: p, height: x, style: h });
  });
}
function bp(e) {
  return e ? !["space-between", "space-around", "space-evenly", "stretch"].includes(e) : !1;
}
function bT(e, t, n) {
  return !(!e || (!n && !bp(t)));
}
function ar(e) {
  switch (e) {
    case "vertical":
      return "column";
    case "horizontal":
      return "row";
    default:
      return e;
  }
}
function gp(e) {
  switch (e) {
    case "start":
      return "flex-start";
    case "end":
      return "flex-end";
    default:
      return e;
  }
}
var sr = ["auto", "pixelated"],
  eW = { imageRendering: void 0 },
  tW = { imageRendering: "auto" },
  TT = "imageRendering";
function nW(e) {
  return Dt(e) && !B(e.htmlContent) ? !1 : TT in e;
}
var CT = new Set(sr);
function VT(e) {
  return f(e) && CT.has(e);
}
function oW(e) {
  return VT(e) ? e : "auto";
}
function Cp(e) {
  switch (e) {
    case "auto":
      return "Smooth";
    case "pixelated":
      return "Sharp";
    default:
      return "Unknown";
  }
}
var lr = ["clip", "visible", "hidden", "auto"],
  ST = ["clip", "hidden"],
  RT = ["visible", "auto"],
  uW = { overflow: void 0, overflowX: void 0, overflowY: void 0 },
  Vp = "overflow",
  dW = [Vp, "overflowX", "overflowY"];
function Sp(e) {
  return e ? Vp in e : !1;
}
var NT = new Set(lr);
function cW(e) {
  return f(e) ? NT.has(e) : !1;
}
var PT = new Set(ST);
function pW(e) {
  return f(e) && PT.has(e);
}
var vT = new Set(RT);
function fW(e) {
  return f(e) && vT.has(e);
}
function Rp(e) {
  return e === "auto" ? "Scroll" : Wn(e);
}
function mW(e) {
  if (!Sp(e)) return !1;
  let t = e.resolveValue("overflow");
  switch (t) {
    case "hidden":
    case "auto":
      return !0;
    case "visible":
    case void 0:
      return e.resolveValue("overflowX") === "clip" && e.resolveValue("overflowY") === "clip";
    case "clip":
      return !(
        e.resolveValue("overflowX") === "visible" || e.resolveValue("overflowY") === "visible"
      );
    default:
      return !1;
  }
}
function yW(e) {
  return Sp(e) ? e.overflow === "auto" || e.overflowX === "auto" || e.overflowY === "auto" : !1;
}
function hW(e, t) {
  return v(t) && !v(e.overflowX) && !B(e.overflowX) && e.overflowX === e.overflowY;
}
var Np = { visible: "clip", clip: "visible", auto: "hidden", hidden: "auto" };
function xW(e, t, n, o = {}) {
  let r = e.resolveValue(t) || e.resolveValue(n);
  return r ? (o.preferSame ? r : Np[r]) : "clip";
}
function gW(e, t) {
  return e === t || v(t) ? !0 : (v(e) && (e = "visible"), Np[e] === t);
}
function Pp(e) {
  let t = {};
  for (let n in e) {
    let o = e[n];
    if ($e(o))
      if (o.type === "fusednumber")
        N(o.value) ? (t[n] = o.value) : _c(o) && (t[n] = o.value.single);
      else if (o.type === "object" && T(o.value)) {
        if (!T(o.value)) continue;
        t[n] = Pp(o.value);
      } else
        o.type === "array" && _(o.value)
          ? (t[n] = o.value
              .filter($e)
              .map((r) => (r.type === "object" ? (T(r.value) ? Pp(r.value) : void 0) : r.value)))
          : (t[n] = o.value);
  }
  return t;
}
function vp(e) {
  switch (e) {
    case "boolean":
      return !0;
    case "number":
      return 0;
    case "string":
    case "link":
      return "";
    case "richtext":
      return "";
    case "color":
      return "#09F";
    case "fusednumber":
      return { single: 0, fused: [0, 0, 0, 0] };
    case "transition":
      return it;
    case "border":
      return ot;
    case "object":
      return {};
    case "padding":
    case "borderradius":
      return "0px";
    case "array":
      return [];
    default:
      return;
  }
}
function MW(e) {
  switch (e.type) {
    case "slug":
      return "string";
    case "sharedtype":
      return e.kind;
    case "controlReference":
    case "nodePropertyControlReference":
      return e.expectedType === "segmentedenum" ? "enum" : e.expectedType;
    default:
      return e.type;
  }
}
var kT = {
  boolean: !0,
  date: !0,
  enum: !0,
  number: !0,
  dimension: !0,
  string: !0,
  collectionreference: !0,
  multicollectionreference: !0,
  sharedtype: !0,
  object: !0,
  controlReference: !0,
};
function kp(e) {
  if (e.type === "controlReference") {
    if (e.expectedType !== "enum") return !1;
    let t = ke(e.entityIdentifier);
    return Rt(t) && t.type === "collection";
  }
  return (
    e.type === "ref" ||
    e.type === "boolean" ||
    e.type === "string" ||
    e.type === "number" ||
    e.type === "date" ||
    e.type === "collectionreference" ||
    e.type === "multicollectionreference"
  );
}
function AW(e) {
  return e.type !== "controlReference"
    ? kp({ type: e.type })
    : e.expectedType === "segmentedenum"
      ? !1
      : kp({ type: e.type, expectedType: e.expectedType, entityIdentifier: e.entityIdentifier });
}
function IT(e) {
  return e === "WebPage" || e === "SmartComponent";
}
function DT(e, t) {
  return IT(t) ? Object.hasOwn(kT, e) : !1;
}
function LT(e, t) {
  return DT(e.type, t) ? (e.type !== "controlReference" ? !0 : e.expectedType !== "file") : !1;
}
function Z(e, t) {
  return LT(e, t) && e.optional === !0;
}
function Xt(e) {
  return !hs(e) && e.type !== "divider";
}
function BW(e) {
  return e.type === "string";
}
function EW(e) {
  return e.type === "richtext";
}
function FW(e) {
  return e.type === "slug";
}
function OW(e) {
  return e.type === "date";
}
function wT(e) {
  return e.type === "collectionreference";
}
function MT(e) {
  return e.type === "multicollectionreference";
}
function WW(e) {
  return wT(e) || MT(e);
}
function AT(e) {
  return Xt(e) && an(e.type);
}
var zW = AT;
function HW(e) {
  return e?.type === "divider";
}
function BT(e) {
  return e.type === "array";
}
function GW(e) {
  return e.type === "object";
}
function ET(e) {
  return e.type === "image";
}
function FT(e) {
  return BT(e) && e.itemVariables.length === 1 && e.itemVariables.every(ET);
}
function va(e) {
  return FT(e) && e.displayGalleryAsArray !== !0;
}
var OT = { string: !0, richtext: !0, enum: !0 };
function WT(e) {
  return Xt(e) ? e.type in OT : !1;
}
function Dp(e) {
  return WT(e) && e.preventLocalization === !0;
}
function jW(e) {
  return e.fallbackValue === "associatedVariable" && !!e.associatedStringVariable;
}
var zT = {
  string: !0,
  richtext: !0,
  image: !0,
  file: !0,
  link: !0,
  linkrelvalues: !0,
  collectionreference: !0,
  multicollectionreference: !0,
  array: !0,
  date: !0,
};
function Lp(e) {
  return Object.hasOwn(zT, e.type);
}
var HT = {
  boolean: !0,
  date: !0,
  string: !0,
  number: !0,
  collectionreference: !0,
  multicollectionreference: !0,
  controlReference: !0,
};
function $W(e) {
  return Xt(e) ? Object.hasOwn(HT, e.type) : !1;
}
function wp(e, t) {
  let n = { type: e.type, title: t, description: e.description };
  switch (e.valueType) {
    case "number":
      return {
        ...n,
        valueType: e.valueType,
        defaultValue: e.initialValue,
        min: e.options?.min,
        max: e.options?.max,
        step: e.options?.step,
        displayStepper: e.options?.displayStepper,
      };
    case "boolean":
      return { ...n, valueType: e.valueType, defaultValue: e.initialValue };
    default:
      z(e);
  }
}
var GT = { color: "rgba(0,0,0,0.25)", x: 0, y: 2, blur: 5 },
  jT = {
    type: "box",
    color: "rgba(0,0,0,0.25)",
    x: 0,
    y: 2,
    inset: !1,
    blur: 5,
    spread: 0,
    diffusion: 0.5,
    focus: 0.5,
  };
function Mp(e, t) {
  let n = { ...t, ...e };
  return (n.id || (n.id = Ur()), n);
}
function _T(e) {
  if (!T(e) || !("id" in e)) return !1;
  for (let n of ji) if (!(n in e)) return !1;
  return !0;
}
function ur(e) {
  return _(e) && e.every(_T);
}
function tz(e) {
  return Mp(e, GT);
}
function dr(e) {
  return Mp(e, jT);
}
function nz(e) {
  return { ...e, id: Ur() };
}
function oz(e, t) {
  return { ...e, ...t };
}
var UT = /,(?![^(]*\))/u,
  KT = /\s(?![^(]*\))/u,
  $T = /(?:#|0x)(?:[a-f\d]{3}|[a-f\d]{6})\b|(?:rgb|hsl)a?\([^)]*\)/u,
  Ap = (e, t) => {
    let n = e.trim().toLowerCase().split(KT),
      o = n.includes("inset"),
      r = [],
      i = n.find((c) => $T.test(c)) ?? n[n.length - 1];
    for (let c of n) c !== "inset" && c !== i && r.push(or(c));
    let [a, s, l = 0, u = 0] = r;
    return dr({
      type: "box",
      inset: o,
      x: a,
      y: s,
      blur: l,
      spread: u,
      color: i,
      id: `box-shadow-${t}`,
    });
  };
function lz(e, t) {
  let n = Ap(e, 0);
  if (
    n.color === "transparent" ||
    n.color === "rgba(0, 0, 0, 0)" ||
    (n.x === 0 && n.y === 0 && n.spread === 0 && n.blur === 0)
  )
    return;
  let o = C(n.color);
  if (!(!o || o.a <= 0)) return { ...n, id: t };
}
function ka(e) {
  return e
    .split(UT)
    .map(Ap)
    .filter((t) => {
      if (
        t.color === "transparent" ||
        t.color === "rgba(0, 0, 0, 0)" ||
        (t.x === 0 && t.y === 0 && t.spread === 0 && t.blur === 0)
      )
        return !1;
      let n = C(t.color);
      return n ? n.a > 0 : !1;
    });
}
function uz(e) {
  let t = e.boxShadow;
  if (!(!t || t === "none")) return { boxShadows: ka(t) };
}
function hz(e) {
  return ur(e) || B(e) ? e : [];
}
function xz(e) {
  return f(e)
    ? ka(e)
    : _(e) && e.every(Ju.is)
      ? e.map((t, n) => dr({ ...t, id: `box-shadow-${n}` }))
      : [];
}
function Bp(e) {
  let { id: t, ...n } = e;
  return n;
}
var qT = "alt";
function Ia(e) {
  return T(e) && qT in e;
}
var Ep = "altLocalized";
function Tz(e) {
  return T(e) && Ep in e && !!e[Ep];
}
function Fp(e) {
  return e.embedId !== void 0 ? e.embedId : /-\d+$/u.test(e.id) ? cc(e.id) : e.id;
}
function Rz(e) {
  let t = new Set();
  return sp(
    e,
    {
      module(n) {
        let o = n.embedId;
        if (o === void 0) return n;
        if (!t.has(o)) return (t.add(o), n);
        let r = Se();
        return (t.add(r), { ...n, embedId: r });
      },
    },
    { normalize: !1 }
  );
}
var Yt = 16,
  vz = { rootFontSize: void 0 },
  Da = "rootFontSize";
function kz(e) {
  return Da in e;
}
function Op(e) {
  return Da in e && N(e[Da]);
}
var Wp = "--framer-root-font-size";
function Hz(e, t, n, o) {
  if (o) {
    let r = XT(t, o, n);
    if (N(r)) return r;
  }
  if (It(e)) return e.getPrimaryVariant().rootFontSize;
  if (ze(e)) {
    let r = e.layoutTemplateIdentifier;
    return r ? zp(r, n) : e.getPrimaryVariant().rootFontSize;
  }
  return JT(t.root, n);
}
function XT(e, t, n) {
  let o = ua(e, t);
  if (o) return oc(o) ? YT(e, n, o) : Op(o) ? o.rootFontSize : Yt;
}
function YT(e, t, n) {
  let o = nc(e, n);
  if (!o) return Yt;
  let r = ke(o)?.localId;
  if (!r) return Yt;
  let i = t
    .forType("layoutTemplate")
    .getByLocalId(r)
    .annotations(null, "default")?.framerBreakpoints;
  if (!i || !uc(i)) return Yt;
  S(Jd(n), "Breakpoint node must have size properties");
  let a = jo(i, n.width);
  return a && N(i[a]?.rootFontSize) ? i[a].rootFontSize : Yt;
}
function JT(e, t) {
  if (e.layoutTemplateIdentifier) return zp(e.layoutTemplateIdentifier, t);
  if (!e.homePageNodeId) return;
  let n = t.forType("screen").getByStableName(e.homePageNodeId).annotations(null, "default");
  return Hp(n);
}
function zp(e, t) {
  let n = ke(e),
    o = t.forType("layoutTemplate").getByLocalId(n.localId).annotations(null, n.exportSpecifier);
  return Hp(o);
}
function Hp(e) {
  if (!e) return;
  let t = e.framerRootFontSize;
  if (N(t)) return t;
}
var Gp = /var\(--variable-reference-(?<variableId>[^)-]*)(?:-(?<providerId>[^)]*))?/;
function Kz(e) {
  let t = new RegExp(Gp, "g"),
    n = e.matchAll(t),
    o = [];
  for (let r of n) {
    if (!r.groups) continue;
    let { variableId: i, providerId: a } = r.groups,
      s = ci(i, a);
    o.push(s);
  }
  return o;
}
function $z(e) {
  return f(e) && e.startsWith("--");
}
function qz(e) {
  let t = Gp.exec(e);
  if (t?.groups) {
    let { variableId: n, providerId: o } = t.groups;
    return ci(n, o);
  }
}
function ZT(e) {
  let t = e.providerId ? `-${e.providerId}` : "";
  return `--variable-reference-${e.id}${t}`;
}
function jp(e) {
  return `var(${ZT(e)})`;
}
function Xz(e) {
  return `calc(var(${Wp}, 1rem) * ${e})`;
}
var QT = /calc\(var\(--framer-root-font-size,\s*1rem\)\s*\*\s*(?<remValue>\d+(?:\.\d+)?)\)/u;
function Yz(e) {
  let t = QT.exec(e);
  if (t?.groups) {
    let { remValue: n } = t.groups,
      o = parseFloat(n);
    return N(o) ? [o, "rem"] : void 0;
  }
}
var eC = new Set(["img", "br"]);
function _p(e, t) {
  return X("ul", { dir: pr(e.textDirection) }, ...e.childNodes.map(t));
}
function Up(e, t) {
  return X(
    "ol",
    {
      dir: pr(e.textDirection),
      start: e.start !== 1 ? e.start : void 0,
      style: e.listStyleType !== "decimal" ? { "--list-style-type": e.listStyleType } : void 0,
    },
    ...e.childNodes.map(t)
  );
}
function Kp(e, t) {
  return X("blockquote", {}, ...e.childNodes.map(t));
}
function $p(e, t) {
  return X(
    "figure",
    { class: "framer-table-wrapper" },
    X("table", {}, X("tbody", {}, ...e.childNodes.map((n) => tC(n, t))))
  );
}
function tC(e, t) {
  return X("tr", {}, ...e.childNodes.map((n) => nC(n, t)));
}
function nC(e, t) {
  return X(
    e.cellType === "header" ? "th" : "td",
    { colspan: e.columnSpan, rowspan: e.rowSpan },
    ...e.childNodes.map(t)
  );
}
function qp(e) {
  return e.type === "lineBreak" ? X("br", {}) : oC(e);
}
function oC(e) {
  let t = iC(e.text);
  return (
    e.bold && (t = X("strong", {}, t)),
    e.italic && (t = X("em", {}, t)),
    e.inlineCode && (t = X("code", {}, t)),
    e.link && (t = X("a", cr(e.link), t)),
    e.highlight && (t = X("mark", { "data-styles-preset": e.highlightStylePreset }, t)),
    t
  );
}
function cr(e) {
  if (!e) return {};
  let {
    link: t,
    id: n,
    openInNewTab: o,
    smoothScroll: r,
    clickTrackingId: i,
    relValues: a,
    preserveParams: s,
    ...l
  } = e;
  return {
    "data-framer-link":
      t.type === "variableReference"
        ? `VariableReference:${JSON.stringify(t)}`
        : `Link:${JSON.stringify(t)}`,
    "data-framer-open-in-new-tab": o === !0 ? !0 : Pn(o),
    "data-framer-smooth-scroll": r === !0 ? !0 : Pn(r),
    "data-framer-click-tracking-id": typeof i == "string" ? i : Pn(i),
    rel: Array.isArray(a) && a.length > 0 ? a.join(" ") : void 0,
    "data-framer-rel": Pn(a),
    "data-framer-preserve-params": typeof s == "boolean" ? String(s) : Pn(s),
  };
}
function pr(e) {
  return e === "inherit" ? "auto" : e;
}
function X(e, t, ...n) {
  let o = "";
  for (let r in t) {
    let i = t[r];
    if (!(i === void 0 || i === !1)) {
      if (typeof i == "object") {
        r === "style" && (o += ` style="${rC(i)}"`);
        continue;
      }
      if (i === !0) {
        o += ` ${r}=""`;
        continue;
      }
      o += ` ${r}="${Xp(String(i))}"`;
    }
  }
  return eC.has(e) ? `<${e}${o}>` : `<${e}${o}>${n.join("")}</${e}>`;
}
function rC(e) {
  let t = "";
  for (let n in e) {
    let o = e[n];
    o !== void 0 && (t && (t += " "), (t += `${n}: ${Xp(o)};`));
  }
  return t;
}
function iC(e) {
  return e.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}
function Xp(e) {
  return e
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
function Pn(e) {
  if (M(e)) return jp(e);
}
function aC(e) {
  return Jo(e).childNodes.map(fr).join("");
}
function Jp(e) {
  return typeof e == "string" ? e : aC(e);
}
function fr(e) {
  switch (e.type) {
    case "textBlock":
      return sC(e);
    case "bulletedList":
      return _p(e, Yp);
    case "numberedList":
      return Up(e, Yp);
    case "blockquote":
      return Kp(e, fr);
    case "media":
      return lC(e);
    case "module":
      return uC(e);
    case "table":
      return $p(e, fr);
    default:
      z(e);
  }
}
function sC(e) {
  return X(e.tag, { dir: pr(e.textDirection) }, ...e.childNodes.map(qp));
}
function Yp(e) {
  let t = e.childNodes[0],
    n = t?.type === "textBlock" ? t.tag : "p";
  return X("li", { "data-preset-tag": n }, ...e.childNodes.map(fr));
}
function lC(e) {
  return e.mediaType === "video"
    ? X("video", { class: "framer-image", src: e.src, ...cr(e.link) })
    : X("img", {
        alt: e.alt,
        "data-framer-width": e.pixelWidth,
        "data-framer-height": e.pixelHeight,
        ...cr(e.link),
        src: e.src,
        class: "framer-image",
      });
}
function uC(e) {
  return X("framer-module", {
    "data-module-identifier": e.identifier,
    "data-module-embed-id": Fp(e),
    "data-module-props": JSON.stringify(e.props),
    "data-module-width": e.width,
    "data-module-alignment": e.alignment,
  });
}
var Zp = Symbol("dataIdentifier");
function vn(e, t) {
  e[Zp] = t;
}
function aH(e) {
  return e[Zp] ?? null;
}
var Qp = ["page", "step", "location", "date", "time", "true", "false"],
  lH = { ariaCurrent: void 0 },
  uH = { ariaCurrent: "page" },
  dC = "ariaCurrent";
function dH(e) {
  return dC in e;
}
var ef = ["menu", "listbox", "tree", "grid", "dialog", "true", "false"],
  pH = { ariaHaspopup: void 0 },
  fH = { ariaHaspopup: "menu" },
  cC = "ariaHaspopup";
function mH(e) {
  return cC in e;
}
var tf = ["off", "polite", "assertive"],
  hH = { ariaLive: void 0 },
  xH = { ariaLive: "polite" },
  pC = "ariaLive";
function gH(e) {
  return pC in e;
}
var nf = [
    "alert",
    "alertdialog",
    "application",
    "article",
    "banner",
    "blockquote",
    "button",
    "caption",
    "cell",
    "checkbox",
    "code",
    "columnheader",
    "combobox",
    "complementary",
    "contentinfo",
    "definition",
    "deletion",
    "dialog",
    "document",
    "emphasis",
    "feed",
    "figure",
    "form",
    "grid",
    "gridcell",
    "group",
    "heading",
    "img",
    "insertion",
    "link",
    "list",
    "listbox",
    "listitem",
    "log",
    "main",
    "mark",
    "marquee",
    "math",
    "menu",
    "menubar",
    "menuitem",
    "menuitemcheckbox",
    "menuitemradio",
    "meter",
    "navigation",
    "none",
    "note",
    "option",
    "paragraph",
    "presentation",
    "progressbar",
    "radio",
    "radiogroup",
    "region",
    "row",
    "rowgroup",
    "rowheader",
    "scrollbar",
    "search",
    "searchbox",
    "separator",
    "slider",
    "spinbutton",
    "status",
    "strong",
    "subscript",
    "superscript",
    "switch",
    "tab",
    "table",
    "tablist",
    "tabpanel",
    "term",
    "textbox",
    "time",
    "timer",
    "toolbar",
    "tooltip",
    "tree",
    "treegrid",
    "treeitem",
  ],
  TH = { ariaRole: void 0 },
  CH = { ariaRole: "button" };
function VH(e) {
  return "ariaRole" in e;
}
var mr = [
    "normal",
    "multiply",
    "screen",
    "plus-lighter",
    "overlay",
    "darken",
    "lighten",
    "color-dodge",
    "color-burn",
    "hard-light",
    "soft-light",
    "difference",
    "exclusion",
    "hue",
    "saturation",
    "color",
    "luminosity",
  ],
  NH = "multiply",
  PH = { blendingMode: void 0 },
  fC = "blendingMode";
function vH(e) {
  return fC in e;
}
var mC = new Set(mr);
function kH(e) {
  return f(e) && mC.has(e);
}
var La = ["contain", "none"],
  LH = { overscrollBehavior: void 0 },
  yC = "overscrollBehavior";
function wH(e) {
  return e ? yC in e : !1;
}
function MH(e) {
  return f(e) && (e === "contain" || e === "none");
}
var AH = { overscrollBehavior: "contain" };
var yr = ["none", "auto"],
  FH = { pointerEvents: void 0 },
  OH = { pointerEvents: "none" },
  hC = "pointerEvents";
function WH(e) {
  return hC in e;
}
var of = new Set(yr);
function zH(e) {
  return f(e.pointerEvents) && of.has(e.pointerEvents);
}
function HH(e) {
  return f(e) && of.has(e);
}
var hr = ["none", "auto"],
  _H = { userSelect: void 0 },
  UH = { userSelect: "none" },
  xC = "userSelect";
function KH(e) {
  return xC in e;
}
var rf = new Set(hr);
function $H(e) {
  return f(e.userSelect) && rf.has(e.userSelect);
}
function qH(e) {
  return f(e) && rf.has(e);
}
var wa = ["text", "textarea", "email", "number", "tel", "url", "date", "time"],
  af = {
    text: "Text",
    textarea: "Text area",
    number: "Number",
    email: "Email",
    tel: "Phone number",
    url: "URL",
    date: "Date",
    time: "Time",
  };
function gC(e) {
  return f(e) && e in af;
}
function sf(e) {
  return gC(e) ? af[e] : "Text";
}
function ZH(e) {
  return B(e) || e === "date" || e === "time";
}
function QH(e) {
  return B(e) || e === "text";
}
var bC = "formTextInputType";
function TC(e) {
  return bC in e;
}
var e1 = {
  formTextInputType: void 0,
  formTextAreaResizable: void 0,
  formTextInputMinNumber: void 0,
  formTextInputMaxNumber: void 0,
  formInputMaxLength: void 0,
};
function t1(e) {
  return TC(e) && e.formTextInputType === "textarea";
}
var lf = {
  stackDirection: {
    type: "enum",
    defaultValue: ar(Fd),
    options: Fo.map(ar),
    optionTitles: Fo.map(Ve),
    displaySegmentedControl: !0,
    optionIcons: ["direction-horizontal", "direction-vertical"],
  },
  stackDistribution: {
    type: "enum",
    defaultValue: Wo(Od),
    options: Oo.map(Wo),
    optionTitles: Oo.map(Ve),
  },
  stackAlignment: {
    type: "enum",
    defaultValue: Wo(Wd),
    options: zo.map(Ud),
    optionTitles: zo.map(Ve),
  },
  gridItemColumnSpan: { type: "enum", defaultValue: 1, options: la, optionTitles: Yd },
  gridItemRowSpan: { type: "enum", defaultValue: 1, options: Ho, optionTitles: Xd },
  userSelect: {
    type: "enum",
    defaultValue: "auto",
    options: hr.map((e) => e),
    optionTitles: hr.map(Ve),
  },
  overscrollBehavior: {
    type: "enum",
    defaultValue: "none",
    options: La.map((e) => e),
    optionTitles: La.map(Ve),
  },
  overflow: {
    type: "enum",
    defaultValue: "auto",
    options: lr.map((e) => e),
    optionTitles: lr.map(Rp),
  },
  pointerEvents: {
    type: "enum",
    defaultValue: "auto",
    options: yr.map((e) => e),
    optionTitles: yr.map(Ve),
  },
  blendingMode: {
    type: "enum",
    defaultValue: "multiply",
    options: mr.map((e) => e),
    optionTitles: mr.map(Ve),
  },
  formTextInputType: {
    type: "enum",
    defaultValue: "text",
    options: [...wa],
    optionTitles: wa.map(sf),
  },
  imageRendering: {
    type: "enum",
    defaultValue: "auto",
    displaySegmentedControl: !0,
    options: [...sr],
    optionTitles: sr.map(Cp),
  },
  opacity: { type: "number", min: 0, max: 1, step: 0.01, defaultValue: 1, displayStepper: !1 },
  gap: { type: "gap" },
  padding: { type: "padding" },
  radius: { type: "borderradius" },
  tabIndex: { type: "number", min: -1, max: 5, step: 1, defaultValue: 0, displayStepper: !0 },
  ariaExpanded: { type: "boolean", defaultValue: !1 },
  ariaAtomic: { type: "boolean", defaultValue: !1 },
  ariaPressed: { type: "boolean", defaultValue: !1 },
  ariaChecked: { type: "boolean", defaultValue: !1 },
  ariaSelected: { type: "boolean", defaultValue: !1 },
  ariaReadonly: { type: "boolean", defaultValue: !1 },
  ariaRequired: { type: "boolean", defaultValue: !1 },
  ariaBusy: { type: "boolean", defaultValue: !1 },
  ariaModal: { type: "boolean", defaultValue: !0 },
  ariaCurrent: { type: "enum", defaultValue: "page", options: [...Qp] },
  ariaHaspopup: { type: "enum", defaultValue: "menu", options: [...ef] },
  ariaHidden: { type: "boolean", defaultValue: !1 },
  ariaDisabled: { type: "boolean", defaultValue: !1 },
  ariaRoleDescription: { type: "string", defaultValue: "" },
  ariaRole: { type: "enum", defaultValue: "button", options: [...nf] },
  ariaLive: { type: "enum", defaultValue: "polite", options: [...tf] },
  ariaDescription: { type: "string", defaultValue: "" },
  tickerEffectDirectionModifier: {
    type: "enum",
    defaultValue: "default",
    displaySegmentedControl: !0,
    options: sa,
    optionTitles: sa.map(Kd),
  },
};
function C1(e) {
  return Object.hasOwn(lf, e);
}
function uf(e) {
  let t = lf[e];
  return (S(t, () => `unknown node property control: ${e}`), t);
}
var S1 = "framer/nodePropertyDefinitions",
  CC = [
    "stackDirection",
    "stackDistribution",
    "stackAlignment",
    "gridItemColumnSpan",
    "gridItemRowSpan",
    "userSelect",
    "overscrollBehavior",
    "overflow",
    "pointerEvents",
    "blendingMode",
    "formTextInputType",
    "imageRendering",
    "ariaCurrent",
    "ariaHaspopup",
    "ariaRole",
    "ariaLive",
    "tickerEffectDirectionModifier",
  ],
  VC = new Set(CC);
function df(e) {
  return typeof e == "string" && VC.has(e);
}
var SC = "src";
function xr(e) {
  return T(e) && f(e[SC]);
}
function gr(e, t) {
  switch (e.valueType) {
    case "number":
      return typeof t == "number" && Number.isFinite(t);
    case "boolean":
      return typeof t == "boolean";
    default:
      return !1;
  }
}
function I1(e, t) {
  if (gr(e, t)) return t;
  if (gr(e, e.defaultValue)) return e.defaultValue;
  switch (e.valueType) {
    case "number":
      return 0;
    case "boolean":
      return !1;
    default:
      return 0;
  }
}
var Ir = A(mf(), 1);
function Y1(e, t) {
  if (e.type === "motionvalue") return M(t) || gr(e, t);
  if (!Ba(e.type, t)) return !1;
  switch (e.type) {
    case "enum":
    case "segmentedenum":
      return M(t) || (ye(t) && t.outputType === "enum") ? !0 : e.options.some((n) => n === t);
  }
  return !0;
}
function Ba(e, t) {
  if (M(t)) return !0;
  if (ye(t)) return t.outputType === e;
  switch (e) {
    case "motionvalue":
      return Q(t) || (N(t) && Number.isFinite(t));
    case "boolean":
      return Q(t);
    case "number":
      return N(t);
    case "string":
    case "dimension":
    case "color":
    case "componentinstance":
      return f(t);
    case "slot":
      return f(t) || _(t);
    case "richtext":
      return yt(t) || (0, Ir.isElement)(t);
    case "responsiveimage":
      return xr(t);
    case "file":
    case "image":
      return f(t) || v(t);
    case "enum":
    case "segmentedenum":
      return !!(t === void 0 || t === null || Q(t) || N(t) || f(t));
    case "fusednumber":
      return Sn(t);
    case "eventhandler":
      return _(t) && t.every(Eo);
    case "transition":
      return eo(t);
    case "border":
      return Vn(t);
    case "link":
      return mt(Ko(t));
    case "linkrelvalues":
      return _(t) && t.every(ga);
    case "date":
      return t === void 0 ? !0 : f(t);
    case "object":
      return T(t);
    case "cursor":
      return f(t);
    case "boxshadow":
      return ur(t);
    case "gap":
    case "padding":
    case "borderradius":
      return f(t);
    case "collectionreference":
    case "sharedtype":
      return f(t);
    case "multicollectionreference":
      return _(t) && t.every(f);
    case "trackingid":
      return f(t);
    case "array":
      return _(t);
    case "vectorsetitem":
      return (f(t) && ve(t)) || (0, Ir.isValidElementType)(t);
    case "ref":
    case "changehandler":
      return !1;
    case "location":
      return qo(t);
    case "font":
    case "pagescope":
    case "customcursor":
    case "scrollsectionref":
    case null:
      return !1;
    default:
      z(e);
  }
}
function me(e, t) {
  return Ba(e, t) && !B(t) ? t : vp(e);
}
function L(e) {
  return e.name || "Unknown";
}
function aG(e, t) {
  switch (e.type) {
    case "boolean":
      return Ea(e, t);
    case "number":
      return Fa(e, t);
    case "color":
      return Oa(e);
    case "string":
      return Wa(e, t);
    case "image":
      return za(e);
    case "link":
      return Ha(e);
    case "date":
      return Ga(e, t);
    default:
      return z(e);
  }
}
function Ea(e, t) {
  let { enabledTitle: n, disabledTitle: o } = e.options ?? {};
  return {
    type: e.type,
    title: L(e),
    enabledTitle: n,
    disabledTitle: o,
    description: e.description,
    optional: Z(e, t) ? !0 : void 0,
  };
}
function Fa(e, t) {
  let { min: n, max: o, step: r, unit: i, displayStepper: a } = e.options ?? {};
  return {
    type: e.type,
    title: L(e),
    min: n,
    max: o,
    step: r,
    unit: i,
    displayStepper: a,
    description: e.description,
    optional: Z(e, t) ? !0 : void 0,
  };
}
function Oa(e) {
  return { type: e.type, title: L(e), description: e.description };
}
function Wa(e, t) {
  let { placeholder: n, displayTextArea: o } = e.options ?? {};
  return {
    type: e.type,
    title: L(e),
    placeholder: n,
    displayTextArea: o,
    description: e.description,
    preventLocalization: e.preventLocalization,
    optional: Z(e, t) ? !0 : void 0,
  };
}
function za(e) {
  return { type: "responsiveimage", title: L(e), description: e.description };
}
function Ha(e) {
  return { type: e.type, title: L(e), description: e.description };
}
function Ga(e, t) {
  let n = {
    type: e.type,
    title: L(e),
    description: e.description,
    optional: Z(e, t) ? !0 : void 0,
  };
  return (e.options?.displayTime && (n.displayTime = !0), n);
}
function OG(e) {
  return e === "enum" || e === "file";
}
function WG(e) {
  return e.type === "controlReference"
    ? e.expectedType === "segmentedenum"
      ? "enum"
      : e.expectedType
    : e.type;
}
var PC = {
  responsiveimage: "image",
  fusednumber: null,
  slot: null,
  changehandler: null,
  font: null,
  pagescope: null,
};
function zG(e) {
  return no(e) ? e : PC[e];
}
var vC = ["eventhandler"];
function HG(e) {
  return vC.includes(e.type);
}
function GG(e) {
  return Lp(e) ? (e.required ?? !1) : !1;
}
var kC = {
  number: !0,
  enum: !0,
  boolean: !0,
  string: !0,
  richtext: !0,
  color: !0,
  image: !0,
  responsiveimage: !0,
  file: !0,
  transition: !0,
  boxshadow: !0,
  link: !0,
  date: !0,
  array: !0,
  object: !0,
  fusednumber: !0,
  font: !0,
  pagescope: !0,
  scrollsectionref: !0,
  customcursor: !0,
  border: !0,
  cursor: !0,
  gap: !0,
  padding: !0,
  borderradius: !0,
  collectionreference: !0,
  multicollectionreference: !0,
  trackingid: !0,
  location: !0,
  vectorsetitem: !0,
  eventhandler: !0,
};
function hf(e) {
  return Object.hasOwn(kC, e.type);
}
function jG(e) {
  return e?.type === "array" && e.control.type === "object";
}
function _G(e) {
  return e.type === "array";
}
function IC(e, t, n, o) {
  let r = {},
    i = va(n);
  for (let s of n.itemVariables) {
    if (!Xt(s)) continue;
    let l = ja(e, t, s, o);
    l &&
      (S(hf(l), "Expected array item property control to be usable in an object"),
      i && l.type === "responsiveimage" ? (r[s.id] = wC(l)) : (r[s.id] = l));
  }
  let a = n.initialValue?.map((s) => {
    let l = {};
    if (!s || s.type !== "object" || !T(s.value)) return l;
    for (let u in s.value) {
      let c = s.value[u];
      if (!c) continue;
      let m = xf(c);
      v(m) || (l[u] = m);
    }
    return l;
  });
  return {
    type: n.type,
    control: { type: "object", controls: r },
    title: L(n),
    description: n.description,
    minCount: n.minCount,
    maxCount: n.maxCount,
    displayGalleryAsArray: n.displayGalleryAsArray === !0 ? !0 : void 0,
    __vekterDefault: a,
  };
}
function DC(e, t, n, o) {
  let r = {};
  for (let a of n.fieldVariables) {
    let s = ja(e, t, a, o);
    s && (S(hf(s), "Expected object field control to be usable in an object"), (r[a.id] = s));
  }
  let i = Z(n, o);
  return {
    type: n.type,
    controls: r,
    title: L(n),
    description: n.description,
    optional: i ? !0 : void 0,
    __vekterDefault: i ? void 0 : LC(n),
  };
}
function LC(e) {
  let t = {};
  for (let n of e.fieldVariables) {
    let o = xf(e.initialValue[n.id]);
    v(o) || (t[n.id] = o);
  }
  return t;
}
function wC(e) {
  let { __defaultAssetReference: t, __vekterDefault: n, ...o } = e;
  return o;
}
function xf(e) {
  if (!$e(e)) return;
  let t = e.type;
  if (an(t))
    switch (t) {
      case "image": {
        if (!f(e.value)) return;
        let n, o, r;
        return (
          Ia(e) && (n = e.alt),
          Va(e) && ((o = e.positionX), (r = e.positionY)),
          { assetReference: e.value, alt: n, positionX: o, positionY: r }
        );
      }
      case "boolean":
        return Q(e.value) ? e.value : void 0;
      case "number":
        return N(e.value) ? e.value : void 0;
      case "string":
      case "color":
      case "date":
      case "file":
        return f(e.value) ? e.value : void 0;
      case "richtext":
        return yt(e.value) ? e.value : void 0;
      case "link":
        return mt(e.value) ? e.value : void 0;
      case "vectorsetitem":
        return f(e.value) && ve(e.value) ? e.value : void 0;
      default:
        z(t);
    }
}
function UG(e, t, n) {
  if (!va(e)) return MC(t, n);
}
function MC(e, t) {
  if (!Z(e, t)) return AC(e);
}
function AC(e) {
  switch (e.type) {
    case "image":
      return f(e.initialValue) ? { type: "image", value: e.initialValue } : e.initialValue;
    case "boolean":
      return { type: "boolean", value: e.initialValue };
    case "number":
      return { type: "number", value: e.initialValue };
    case "string":
      return { type: "string", value: e.initialValue };
    case "richtext":
      return { type: "richtext", value: e.initialValue };
    case "color":
      return { type: "color", value: e.initialValue };
    case "date":
      return { type: "date", value: e.initialValue };
    case "file":
      return { type: "file", value: e.initialValue };
    case "link":
      return { type: "link", value: Ko(e.initialValue) };
    case "vectorsetitem":
      return { type: "vectorsetitem", value: e.initialValue.identifier };
    default:
      z(e);
  }
}
function BC(e, t) {
  let n = Z(e, t);
  return { ...Ea(e, t), defaultValue: n ? void 0 : me(e.type, e.initialValue) };
}
function ht(e, t) {
  let n = Z(e, t);
  return { ...Fa(e, t), defaultValue: n ? void 0 : me(e.type, e.initialValue) };
}
function EC(e) {
  let t = ma(e.initialValue) ? e.initialValue : So.toFormatString(e.initialValue);
  return { ...Oa(e), defaultValue: me(e.type, t) };
}
function FC(e, t) {
  let { min: n, max: o, step: r, units: i, literals: a } = e.options ?? {},
    s = Z(e, t);
  return {
    type: e.type,
    title: L(e),
    defaultValue: s ? void 0 : me(e.type, e.initialValue),
    min: n,
    max: o,
    step: r,
    units: i,
    literals: a,
    description: e.description,
    optional: s ? !0 : void 0,
  };
}
function OC(e, t) {
  let n = Z(e, t);
  return {
    ...Wa(e, t),
    defaultValue: n ? void 0 : me(e.type, e.initialValue),
    maxLength: e.options?.maxLength,
  };
}
function WC(e) {
  let { placeholder: t, maxLength: n } = e.options ?? {};
  return {
    type: e.type,
    title: L(e),
    defaultValue: Jp(me(e.type, e.initialValue)),
    placeholder: t,
    maxLength: n,
    description: e.description,
    preventLocalization: e.preventLocalization,
  };
}
function zC(e) {
  let t = za(e);
  if (
    (f(e.initialValue) && (t.__defaultAssetReference = e.initialValue),
    $e(e.initialValue) && f(e.initialValue.value))
  ) {
    let n = e.initialValue.value;
    t.__defaultAssetReference = n;
    let o = { assetReference: n };
    ((t.__vekterDefault = o),
      Ia(e.initialValue) && f(e.initialValue.alt) && (o.alt = e.initialValue.alt),
      Va(e.initialValue) &&
        ((o.positionX = e.initialValue.positionX), (o.positionY = e.initialValue.positionY)));
  }
  return t;
}
function HC(e) {
  let t = e.allowedFileTypes.map((r) => r.extension),
    n = new Set(t),
    o = Array.from(n).filter(Boolean);
  return {
    type: "file",
    title: L(e),
    allowedFileTypes: o,
    __defaultAssetReference: me(e.type, e.initialValue),
    description: e.description,
  };
}
function GC(e, t, n, o) {
  let r = UC(e, t, n, o);
  return r ? { type: n.type, title: L(n), payload: r } : { type: n.type, title: L(n) };
}
var jC = {
  boolean: !0,
  number: !0,
  string: !0,
  color: !0,
  date: !0,
  link: !0,
  image: !0,
  responsiveimage: !0,
};
function _C(e) {
  return Object.hasOwn(jC, e.type);
}
function UC(e, t, n, o) {
  if (!n.payload) return;
  let r = {};
  for (let i of n.payload) {
    let a = ja(e, t, i, o);
    a && _C(a) && (r[i.id] = a);
  }
  return ws(r) ? void 0 : r;
}
function KC(e) {
  return { type: e.type, title: L(e), description: e.description };
}
function $C(e) {
  return { type: e.type, title: L(e), description: e.description };
}
function qC(e) {
  return { type: e.type, title: L(e), description: e.description, defaultValue: e.initialValue };
}
function XC(e) {
  let t = me(e.type, e.initialValue);
  return {
    type: e.type,
    title: L(e),
    defaultValue: t ? al(t) : void 0,
    description: e.description,
  };
}
function YC(e) {
  return { type: e.type, title: L(e), defaultValue: e.initialValue, description: e.description };
}
function JC(e) {
  let t = me(e.type, e.initialValue),
    n = t ? Fc(t) : void 0;
  return { type: e.type, title: L(e), description: e.description, defaultValue: n };
}
function ZC(e) {
  return {
    type: e.type,
    title: L(e),
    defaultValue: e.initialValue.map(Bp),
    description: e.description,
  };
}
function QC(e) {
  return { type: e.type, title: L(e), description: e.description, defaultValue: e.initialValue };
}
function eV(e) {
  return { type: e.type, title: L(e), description: e.description, defaultValue: e.initialValue };
}
function tV(e) {
  return { type: e.type, title: L(e), description: e.description, defaultValue: e.initialValue };
}
function nV(e, t) {
  let n = Z(e, t);
  return {
    type: e.type,
    title: L(e),
    description: e.description,
    dataIdentifier: e.dataIdentifier,
    defaultValue: n ? void 0 : e.initialValue,
    optional: n ? !0 : void 0,
  };
}
function oV(e, t) {
  let n = Z(e, t);
  return {
    type: e.type,
    title: L(e),
    description: e.description,
    dataIdentifier: e.dataIdentifier,
    defaultValue: n ? void 0 : e.initialValue,
    optional: n ? !0 : void 0,
  };
}
function rV(e) {
  return { type: e.type, title: L(e), description: e.description };
}
function iV(e) {
  return {
    type: e.type,
    title: L(e),
    description: e.description,
    setModuleId: e.setModuleId,
    defaultValue: e.initialValue,
  };
}
function aV(e) {
  return Ha(e);
}
function sV(e) {
  return { type: e.type, title: L(e), description: e.description, defaultValue: e.initialValue };
}
function lV(e, t) {
  let n = Z(e, t);
  return { ...Ga(e, t), defaultValue: n ? void 0 : me(e.type, e.initialValue) };
}
function uV(e, t) {
  let n = Z(e, t),
    o,
    r = [],
    i = [],
    a = [];
  e.cases.forEach((l) => {
    (r.push(l.id),
      i.push(l.name),
      a.push(l.nameLocalized),
      !n && e.initialValue === l.id && (o = l.id));
  });
  let s = {
    type: e.type,
    title: L(e),
    defaultValue: o,
    options: r,
    optionTitles: i,
    description: e.description,
    optional: n ? !0 : void 0,
  };
  return (Dp(e) || Tn(s, a), s);
}
function yf(e, t) {
  switch (e) {
    case "enum":
    case "sharedtype":
      return t === "enum" || t === "segmentedenum";
    default:
      return e === t;
  }
}
function dV(e, t) {
  let n = ke(t);
  if (Ps(n)) {
    let o = e.getNode(n.moduleId);
    if (o) return o.codeComponentIdentifier;
  }
  return t;
}
function cV(e, t, n) {
  if (n.type === "nodePropertyControlReference") {
    if (!df(n.controlKey)) return null;
    let a = uf(n.controlKey);
    return (
      S(
        a && yf(a.type, n.expectedType),
        () => `incompatible node property control: ${n.controlKey} ${n.expectedType}`
      ),
      a
    );
  }
  let o = dV(e, n.entityIdentifier),
    r = t.componentForIdentifier(o);
  if (!r?.properties || (r.type !== "component" && r.type !== "data")) return null;
  let i = r.properties[n.controlKey];
  return !i || !yf(i.type, n.expectedType) ? null : i;
}
function pV(e, t) {
  let n = Z(e, t);
  return {
    type: e.type,
    kind: e.kind,
    moduleIdentifier: e.moduleIdentifier,
    title: L(e),
    description: e.description,
    defaultValue: n ? void 0 : e.initialValue,
    optional: n ? !0 : void 0,
  };
}
function fV(e, t, n, o) {
  let r = cV(e, t, n);
  if (!r) return null;
  let i = n.type === "controlReference" && Z(n, o);
  switch (n.expectedType) {
    case "enum":
    case "segmentedenum": {
      if (r.type === "sharedtype") {
        if (Ca(r)) return null;
        let s = {
          type: "sharedtype",
          kind: r.kind,
          moduleIdentifier: r.moduleIdentifier,
          title: L(n),
          defaultValue: i || !f(n.initialValue) ? void 0 : n.initialValue,
          description: n.description,
          optional: i ? !0 : void 0,
        };
        return (
          n.type === "controlReference" &&
            vn(s, { dataIdentifier: n.entityIdentifier, enumFieldKey: n.controlKey }),
          s
        );
      }
      if (r.type !== "enum") return null;
      let a = {
        type: "enum",
        title: L(n),
        options: r.options,
        optionTitles: r.optionTitles,
        displaySegmentedControl: r.displaySegmentedControl,
        defaultValue: i ? void 0 : me(n.expectedType, n.initialValue),
        optionIcons: r.optionIcons,
        description: n.description,
        optional: i ? !0 : void 0,
      };
      if (n.type === "controlReference") {
        let s = mV(e, t, n, r.options);
        s && Tn(a, s);
      }
      return a;
    }
    case "file":
      return r.type !== "file"
        ? null
        : {
            type: "file",
            title: L(n),
            allowedFileTypes: r.allowedFileTypes,
            description: n.description,
            __defaultAssetReference: f(n.initialValue) ? n.initialValue : void 0,
          };
    default:
      throw Error("Unsupported control reference type");
  }
}
function mV(e, t, n, o) {
  if (!ve(n.entityIdentifier)) return null;
  let i = ju(e, n.entityIdentifier)?.getPropertyControls(e, t)[n.controlKey];
  if (i?.type !== "enum") return null;
  let a = Sc(i);
  return a ? o.map((s) => a[i.options.indexOf(s)]) : null;
}
function yV(e, t) {
  return {
    type: "string",
    title: L(t),
    description: t.description,
    preventLocalization: e.root.translatePagePaths === "no",
  };
}
var hV = { string: !0, richtext: !0 };
function KG(e) {
  return e.type in hV;
}
function ja(e, t, n, o) {
  switch (n.type) {
    case "array":
      return IC(e, t, n, o);
    case "object":
      return DC(e, t, n, o);
    case "boolean":
      return BC(n, o);
    case "number":
      return ht(n, o);
    case "motionvalue":
      return wp(n, L(n));
    case "dimension":
      return FC(n, o);
    case "color":
      return EC(n);
    case "string":
      return OC(n, o);
    case "richtext":
      return WC(n);
    case "image":
      return zC(n);
    case "eventhandler":
      return GC(e, t, n, o);
    case "link":
      return aV(n);
    case "linkrelvalues":
      return sV(n);
    case "date":
      return lV(n, o);
    case "enum":
      return uV(n, o);
    case "file":
      return HC(n);
    case "ref":
      return { type: n.type, title: L(n), description: n.description };
    case "scrollsectionref":
      return KC(n);
    case "customcursor":
      return $C(n);
    case "cursor":
      return qC(n);
    case "transition":
      return XC(n);
    case "border":
      return JC(n);
    case "location":
      return YC(n);
    case "boxshadow":
      return ZC(n);
    case "gap":
      return QC(n);
    case "padding":
      return eV(n);
    case "borderradius":
      return tV(n);
    case "collectionreference":
      return nV(n, o);
    case "multicollectionreference":
      return oV(n, o);
    case "trackingid":
      return rV(n);
    case "vectorsetitem":
      return iV(n);
    case "sharedtype":
      return pV(n, o);
    case "nodePropertyControlReference":
    case "controlReference":
      return fV(e, t, n, o);
    case "slug":
      return yV(e, n);
    default:
      z(n);
  }
}
function $G(e) {
  switch (e) {
    case "motionvalue":
      return "Motion Value";
    case "array":
      return "Array";
    case "object":
      return "Object";
    case "boolean":
      return "Featured";
    case "color":
      return "Tint";
    case "image":
      return "Image";
    case "number":
      return "Count";
    case "dimension":
      return "Size";
    case "string":
      return "Name";
    case "richtext":
      return "Content";
    case "link":
      return "Link";
    case "linkrelvalues":
      return "Link Rel";
    case "date":
      return "Date";
    case "sharedtype":
    case "enum":
      return "Option";
    case "file":
      return "File";
    case "gap":
      return "Gap";
    case "padding":
      return "Padding";
    case "borderradius":
      return "Radius";
    case "collectionreference":
      return "Reference";
    case "location":
      return "Location";
    case "multicollectionreference":
      return "Multi-Reference";
    case "trackingid":
      return "Tracking";
    case "vectorsetitem":
      return "Icon";
    case "eventhandler":
      return "Click";
    case "ref":
      return "Ref";
    case "scrollsectionref":
      return "Scroll Section";
    case "customcursor":
    case "cursor":
      return "Cursor";
    case "transition":
      return "Transition";
    case "border":
      return "Border";
    case "boxshadow":
      return "Shadow";
    case "nodePropertyControlReference":
    case "controlReference":
      return "Control Reference";
    case "slug":
      return "Slug";
  }
}
function qG(e) {
  return e ? kt(e) || It(e) || $s(e) || ze(e) : !1;
}
var K = class extends Map {};
var gf = A($f(), 1),
  xt = "previousItemId";
function ej(e) {
  return Dr(xt, "Previous", e.instanceIdentifier);
}
function tj({ name: e, dataIdentifier: t }) {
  return [
    {
      id: "id",
      name: e ? (0, gf.singular)(e) : "Unknown",
      type: "collectionreference",
      dataIdentifier: t,
      initialValue: void 0,
      exposeInProps: !0,
    },
    bV(),
    CV(),
    Dr(xt, "Previous", t),
    Dr(gt, "Next", t),
  ];
}
function Dr(e, t, n) {
  return {
    type: "collectionreference",
    name: t,
    id: e,
    dataIdentifier: n,
    initialValue: void 0,
    exposeInProps: !0,
  };
}
var gt = "nextItemId";
function nj(e) {
  return Dr(gt, "Next", e.instanceIdentifier);
}
function oj(e) {
  return e === xt || e === gt;
}
var gV = "createdAt";
function bV() {
  return { type: "date", name: "Created", id: gV, initialValue: void 0, exposeInProps: !0 };
}
var TV = "updatedAt";
function CV() {
  return { type: "date", name: "Updated", id: TV, initialValue: void 0, exposeInProps: !0 };
}
function bf(e, t, n) {
  let o = e.get(t);
  if (o !== void 0) return o;
  let r = n();
  return (e.set(t, r), r);
}
var dj = { hooks: void 0 },
  VV = "hooks";
function SV(e) {
  return !!(e && VV in e);
}
function In(e) {
  return SV(e) && e.hasHooks();
}
var RV = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
function NV(e) {
  return { id: zn(RV, 1) + bc(7), identifier: e };
}
function Dn(e, t) {
  return e?.find((n) => n.id === t);
}
function Tf(e, t) {
  return e?.find((n) => n.identifier === t);
}
function cj(e, t) {
  let n = new Set();
  for (let o of e) {
    if (!In(o)) continue;
    let r = Tf(o.hooks, t);
    r && n.add(r.id);
  }
  return [...n];
}
function pj(e, t) {
  return e && Tf(e, t) ? e : [...(e ?? []), NV(t)];
}
function PV(e, t) {
  let n = e?.filter((o) => o.id !== t);
  return n && n.length > 0 ? n : void 0;
}
function fj(e, t) {
  let n = PV(e.hooks, t),
    o = { hooks: n };
  for (let r in e.getRawControlProps()) vV(r, n) && (o[dc(r)] = void 0);
  e.set(o);
}
function mj(e, t) {
  let n = _a(e)?.hookId;
  return n !== void 0 && Dn(t, n) !== void 0;
}
function vV(e, t) {
  let n = _a(e)?.hookId;
  return n !== void 0 && !Dn(t, n);
}
var kn = "hook:";
function kV(e, t) {
  return `${kn}${e}:${t}`;
}
function _a(e) {
  if (!e.startsWith(kn)) return;
  let t = e.indexOf(":", kn.length);
  if (!(t <= kn.length)) return { hookId: e.slice(kn.length, t), inputKey: e.slice(t + 1) };
}
function yj(e, t) {
  return e.cache.getHookCache().getInputControls(e.hooks, t);
}
function hj(e, t) {
  let n = {};
  for (let [o, r] of e.entries()) {
    let i = t(r, o);
    for (let a in i) {
      let s = i[a];
      s && (n[kV(r.id, a)] = s);
    }
  }
  return n;
}
function xj(e) {
  let t = new Map();
  for (let n in e) {
    let o = _a(n);
    o && (bf(t, o.hookId, () => ({}))[o.inputKey] = e[n]);
  }
  return t;
}
var bt = ".";
function Pj(e, t, n) {
  return e === xt || e === gt ? n.length === 0 : !n.includes(t);
}
function IV(e, t) {
  return e === t || DV(e, t);
}
function DV(e, t) {
  return e.endsWith(t) && e[e.length - t.length - 1] === bt;
}
function Cf(e, t) {
  return e.startsWith(t) && e[t.length] === bt;
}
function vj(e) {
  return Cf(e, xt) || Cf(e, gt);
}
function Jt(e) {
  return e.includes(bt);
}
function kj(e) {
  return Jt(e.id);
}
function Lr(e, t) {
  return e ? e + bt + t : t;
}
function Ij(e) {
  let t = e.lastIndexOf(bt);
  if (!(t < 0)) return e.slice(0, t);
}
function Dj(e, t, n) {
  let o = Lr(e, t);
  return Cl(o, n);
}
function LV(e) {
  return e === "id";
}
function Lj(e) {
  return IV(e, "id");
}
function wj(e) {
  let t = Object.entries(e.properties);
  for (let [n, o] of t)
    if (!LV(n) && (o?.type === "collectionreference" || o?.type === "multicollectionreference"))
      return !0;
  return !1;
}
function wV(e) {
  return e.split(bt);
}
function MV(e) {
  return e.join(bt);
}
function Mj(e) {
  if (su(e) && M(e.fillImage) && Jt(e.fillImage.id)) return e.fillImage;
  if (Dt(e)) {
    if (Pl(e.textContent) && Jt(e.textContent.startValue.id)) return e.textContent.startValue;
    if (M(e.htmlContent) && Jt(e.htmlContent.id)) return e.htmlContent;
    if (M(e.textContent) && Jt(e.textContent.id)) return e.textContent;
  }
}
function Aj(e, t, n, o, r) {
  if (!Jt(n)) return { collectionItemNode: o, collectionNode: r, variableId: n };
  let i = Vf(e, t, n, o, r);
  if (i.length === 0) return;
  let a;
  i.length === 1 ? (a = i[0]) : i.length > 1 && (a = i[i.length - 2]);
  let { collectionItemNode: s, variableId: l } = a ?? {};
  if (!s || !l) return;
  let u = e.getNodeWithTrait(s.parentid, $n);
  if (u) return { collectionItemNode: s, collectionNode: u, variableId: l };
}
function Vf(e, t, n, o, r) {
  let i = wV(n),
    a = i[0] === gt,
    s = i[0] === xt;
  if (a || s) {
    let c = a ? 1 : -1,
      m = r.getSortedChildren("public-only", "group-drafts"),
      p = m.findIndex((h) => h.id === o.id);
    if (p === -1) return [];
    let x = m[p + c];
    return x ? Vf(e, t, MV(i.slice(1)), x, r) : [];
  }
  let l = [{ collectionItemNode: o, variableId: i[0] }],
    u = o;
  for (let c = 0; c < i.length; c++) {
    let m = i[c];
    if (!m) break;
    let p = u.getControlProp(m);
    if (p?.type !== "collectionreference") break;
    S(!M(p.value), "Collections don't support variables");
    let x = e.getNodeWithTrait(p.value, Ys);
    if (!x) break;
    u = x;
    let h = i[c + 1];
    if (!h) break;
    l.push({ collectionItemNode: u, variableId: h });
  }
  return l;
}
function AV(e) {
  return e.title
    ? e.title
    : Ve(e.name.replace(new RegExp("^use(?=\\p{Uppercase_Letter})", "u"), ""));
}
function jj(e) {
  let t = e?.annotations?.framerRole?.trim();
  if (t) return t;
}
function _j(e) {
  return e.replace(/^\.\/(.*)\.(?:tsx|ts|js)$/u, "$1");
}
function Uj(e) {
  let t = new K();
  for (let n in e) {
    let o = e[n];
    if (o && (t.set(n, o), o.type === "object"))
      for (let r in o.controls) {
        let i = o.controls[r];
        i && t.set(Lr(n, r), { ...i, title: i.title ?? Wn(r) });
      }
  }
  return t;
}
function Kj(e, t) {
  let n = new K();
  for (let o in e) {
    let r = e[o];
    if (!r) continue;
    let i = "defaultValue" in r ? r.defaultValue : void 0,
      a = t ? t[o] : i;
    if ((n.set(o, a), r.type === "object"))
      for (let s in r.controls) {
        let l = r.controls[s];
        if (!l) continue;
        let u = "defaultValue" in l ? l.defaultValue : void 0,
          c = T(a) ? a[s] : void 0;
        n.set(Lr(o, s), t ? c : (c ?? u));
      }
  }
  return n;
}
var Ua = "_hook";
function Sf(e, t) {
  return `${e}_${t}${Ua}`;
}
function BV(e) {
  return !!e?.endsWith(Ua);
}
function wr(e) {
  if (!e || !BV(e)) return;
  let t = e.slice(0, -Ua.length),
    n = t.lastIndexOf("_");
  if (!(n <= 0)) return { nodeId: t.slice(0, n), hookId: t.slice(n + 1) };
}
function $j(e) {
  return wr(e)?.nodeId;
}
function qj(e, t) {
  let n = wr(e);
  if (!n) return;
  let o = t.get(n.nodeId);
  if (o) return Sf(o, n.hookId);
}
function EV(e, t) {
  if (e.getPrimaryId() === t) return e;
  for (let n of e.ancestors()) if (n.getPrimaryId() === t) return n;
}
function Rf(e, t) {
  let n = wr(t);
  if (!n) return;
  let o = EV(e, n.nodeId);
  if (!In(o)) return;
  let r = Dn(o.hooks, n.hookId);
  if (r) return { provider: o, hook: r };
}
function Xj(e, t) {
  return Rf(e, t)?.hook.identifier;
}
function Yj(e, t, n, o) {
  if (!t) return;
  let r = Rf(e, t);
  if (!r) return;
  let i = r.provider.cache.getHookCache().getMaps(r.hook, n);
  if (!i) return;
  let a = o?.get(t);
  return a ? { ...i, valueMap: a } : i;
}
function Nf(e, t, n) {
  if (!In(e)) return [];
  let o = [];
  for (let r of e.hooks) {
    let i = e.cache.getHookCache().getMaps(r, t);
    if (!i) continue;
    let a = Sf(e.getPrimaryId(), r.id),
      s = n?.get(a) ?? i.valueMap;
    o.push({
      providerId: a,
      sourceIdentifier: r.identifier,
      variableMap: i.variableMap,
      controlMap: i.controlMap,
      valueMap: s,
    });
  }
  return o;
}
function Jj(e, t, n) {
  let o = wr(n);
  if (!o) return;
  let r = e.get(o.nodeId);
  if (!In(r)) return;
  let i = Dn(r.hooks, o.hookId);
  if (!i) return;
  let a = t.hookForIdentifier(i.identifier);
  if (a) return AV(a);
}
var Pf = "carousel_source_identifier",
  Mr = "carousel_provider_id",
  w = {
    activeItemIndex: "carousel_active_item_index",
    totalItems: "carousel_total_items",
    hasNext: "carousel_has_next",
    hasPrevious: "carousel_has_previous",
    dots: "carousel_dots",
    nextPage: "carouselNextPage",
    previousPage: "carouselPreviousPage",
    goToPage: "carouselGoToPage",
  },
  $a = "page",
  Ar = {
    id: w.activeItemIndex,
    name: "Active Index",
    type: "number",
    initialValue: 1,
    options: { min: 1, step: 1 },
  },
  Br = {
    id: w.totalItems,
    name: "Total Items",
    type: "number",
    initialValue: 0,
    options: { min: 0, step: 1 },
  },
  Ln = { id: w.hasNext, name: "Has Next", type: "boolean", initialValue: !1 },
  wn = { id: w.hasPrevious, name: "Has Previous", type: "boolean", initialValue: !1 },
  Er = { id: w.dots, name: "Pagination", type: "array", initialValue: [], itemVariables: [] },
  Fr = { id: w.nextPage, name: "Next", type: "eventhandler", initialValue: void 0 },
  Or = { id: w.previousPage, name: "Previous", type: "eventhandler", initialValue: void 0 },
  FV = { id: $a, name: "Page", type: "number", initialValue: 1, options: { min: 1, step: 1 } },
  Wr = { id: w.goToPage, name: "Go to", type: "eventhandler", initialValue: void 0, payload: [FV] },
  Ka = {
    [w.activeItemIndex]: Ar,
    [w.totalItems]: Br,
    [w.hasNext]: Ln,
    [w.hasPrevious]: wn,
    [w.dots]: Er,
    [w.nextPage]: Fr,
    [w.previousPage]: Or,
    [w.goToPage]: Wr,
  };
function e_(e) {
  if (e in Ka) return Ka[e];
}
function t_(e) {
  return e in Ka;
}
var OV = "getProvidedVariableMap";
function o_(e) {
  return !!e && OV in e;
}
function vf(e) {
  let t = Vu(e);
  if (t) return t.intrinsicSize;
  let n = e.split("?")[1];
  if (!n) return;
  let o = new URLSearchParams(n),
    r = parseInt(o.get("width") ?? "", 10),
    i = parseInt(o.get("height") ?? "", 10);
  if (!(!N(r) || !N(i))) return { width: r, height: i };
}
function qa(e) {
  return e.root.getDefaultLocaleName("Default locale");
}
function kf(e, t) {
  return !t || !e ? "ltr" : To(e.code);
}
var Xa = "global_locale",
  If = "global_layout_direction",
  zr = "locale_provider_id",
  Df = "locale_source_identifier",
  WV = "Left to Right",
  zV = "Right to Left";
function T_(e) {
  return e.id === Xa;
}
function C_(e) {
  return ze(e) || kt(e) || It(e);
}
var Ya = (() => {
    let e, t, n;
    return (o) => {
      let r = o.root.locales;
      if (!r || r.length === 0) return null;
      let i = qa(o);
      return (
        (n && i === e && r === t) ||
          ((e = i),
          (t = r),
          (n = {
            id: Xa,
            type: "enum",
            name: "Locale",
            initialValue: void 0,
            cases: [{ id: Ot, name: qa(o) }, ...r.map((a) => ({ id: a.id, name: a.name }))],
          })),
        n
      );
    };
  })(),
  HV = {
    id: If,
    type: "enum",
    name: "Layout Direction",
    initialValue: void 0,
    cases: [
      { id: "ltr", name: WV },
      { id: "rtl", name: zV },
    ],
  };
function Ja(e) {
  let t = e.root.locales;
  return !t || t.length === 0 ? null : HV;
}
var V_ = je((e) => (e ? Lf(e) : null)),
  GV = je((e, t) => {
    if (!e && !t) return;
    let n = new K();
    return (e && n.set(e.id, e), t && n.set(t.id, t), n);
  });
function S_(e) {
  let t = Ya(e),
    n = Ja(e);
  return GV(t, n);
}
function Lf(e) {
  let t = [],
    n = [];
  for (let r of e.cases) (t.push(r.id), n.push(r.name));
  let o = { type: "enum", title: "Locale", options: t, optionTitles: n };
  return (vn(o, { dataIdentifier: Df, enumFieldKey: Xa }), o);
}
function jV(e) {
  let t = [],
    n = [];
  for (let r of e.cases) (t.push(r.id), n.push(r.name));
  let o = { type: "enum", title: "Layout Direction", options: t, optionTitles: n };
  return (vn(o, { dataIdentifier: Df, enumFieldKey: If }), o);
}
var _V = je((e, t) => {
  if (!e && !t) return;
  let n = new K();
  return (e && n.set(e.id, Lf(e)), t && n.set(t.id, jV(t)), n);
});
function UV(e) {
  let t = Ya(e),
    n = Ja(e);
  return _V(t, n);
}
var KV = je((e) => {
  if (!e) return;
  let t = new Map();
  return (t.set(zr, e), t);
});
function R_(e) {
  let t = UV(e);
  return KV(t);
}
var $V = je((e, t, n, o) => {
  if (!e && !t) return;
  let r = new K();
  (e && r.set(e.id, n?.id ?? Ot), t && r.set(t.id, kf(n, o)));
  let i = new Map();
  return (i.set(zr, r), i);
});
function N_(e, t) {
  let n = Ya(e),
    o = Ja(e);
  return $V(n, o, t, e.root.adaptLayoutToTextDirection);
}
var wf = "default",
  Mn = class {
    has(t) {
      return !1;
    }
    get(t) {}
    *[Symbol.iterator]() {}
  },
  v_ = new Mn(),
  k_ = new Mn(),
  I_ = new Mn();
var qV = "type",
  XV = "webPageId";
function Mf(e, t) {
  return e.type !== "link" || !T(t) || qV in t ? !1 : XV in t;
}
function YV(e, t) {
  let n = t;
  for (; tn(n); ) {
    if (n.dataIdentifier) return n.dataIdentifier;
    n = e.getParent(n.id);
  }
}
function JV(e, t) {
  if (t.unresolvedPathSlugs)
    for (let n in t.unresolvedPathSlugs) {
      let o = t.unresolvedPathSlugs[n];
      if (!T(o)) continue;
      let r = o.collectionItemId;
      if (!f(r)) continue;
      let i = Gu(e, t.webPageId);
      if (!i) return;
      let a = YV(e, i);
      if (!a) return;
      let s = { identifier: a, collectionItemId: r, key: n, value: "" };
      return { [n]: s };
    }
}
function Af(e, t) {
  return { type: "webPage", webPageId: t.webPageId, pathVariables: JV(e, t) };
}
function Hr(e, t, n) {
  if (Mf(t, n)) return Af(e, n);
  let o = me(t.type, n);
  if (t.type === "array") {
    if (!_(o)) return o;
    let r = t.control;
    return r ? o.map((i) => Hr(e, r, i)) : o;
  }
  if (t.type === "object") {
    if (!T(o)) return o;
    let r = {};
    for (let i in o) {
      let a = t.controls[i];
      ((r[i] = o[i]), a && (r[i] = Hr(e, a, o[i])));
    }
    return r;
  }
  if (t.type === "responsiveimage" && xr(o)) {
    let r = vf(o.src);
    return r ? { ...o, pixelWidth: r.width, pixelHeight: r.height } : o;
  }
  return o;
}
var Gr = class {
  constructor(t, n, o) {
    this.tree = t;
    this.controlMap = n;
    this.data = o;
  }
  tree;
  controlMap;
  data;
  cache = new Map();
  has(t) {
    return this.controlMap.has(t);
  }
  get(t) {
    if (this.cache.has(t)) return this.cache.get(t);
    let n = this.controlMap.get(t);
    if (!n) return;
    let o = this.data?.[t],
      r = Hr(this.tree, n, o);
    return (this.cache.set(t, r), r);
  }
  *[Symbol.iterator]() {
    for (let [t] of this.controlMap) {
      let n = this.get(t);
      yield [t, n];
    }
  }
};
var Xe = class {
  constructor(t, n) {
    this.leftMap = t;
    this.rightMap = n;
  }
  leftMap;
  rightMap;
  has(t) {
    return !!(this.rightMap.has(t) || this.leftMap.has(t));
  }
  get(t) {
    if (this.rightMap.has(t)) return this.rightMap.get(t);
    if (this.leftMap.has(t)) return this.leftMap.get(t);
  }
  *[Symbol.iterator]() {
    for (let t of this.leftMap) {
      let n = t[0];
      this.rightMap.has(n) || (yield t);
    }
    yield* this.rightMap;
  }
};
var An = "repeater_item_index",
  be = "repeater_item_count";
function Z_(e, t, n, o, r) {
  let i = new Gr(e, t, n);
  return new Za(i, o, r);
}
var Qa = {
    id: An,
    name: "Item Index",
    type: "number",
    initialValue: 1,
    options: { min: 1, step: 1 },
  },
  ZV = ht(Qa, "WebPage"),
  jr = {
    id: be,
    name: "Visible Items",
    type: "number",
    initialValue: 0,
    options: { min: 0, step: 1 },
  },
  Q_ = [Qa, jr],
  es = ht(jr, "WebPage");
function e2(e) {
  return e === An || e === be;
}
function t2(e) {
  return e === be;
}
var Bf = class extends Xe {
    constructor(t) {
      let n = new K();
      (n.set(be, jr), super(t, n));
    }
  },
  Ef = class extends Xe {
    constructor(t, n) {
      let o = new K();
      (o.set(be, n), super(t, o));
    }
  },
  Ff = class extends Xe {
    constructor(t) {
      let n = new K();
      (n.set(be, es), super(t, n));
    }
  },
  Of = class extends Xe {
    constructor(t) {
      let n = new K();
      (n.set(An, Qa), n.set(be, jr), super(t, n));
    }
  },
  Za = class extends Xe {
    constructor(t, n, o) {
      let r = new K();
      (r.set(An, n + 1), r.set(be, o), super(t, r));
    }
  },
  Wf = class extends Xe {
    constructor(t) {
      let n = new K();
      (n.set(An, ZV), n.set(be, es), super(t, n));
    }
  };
function n2(e, t, n, o) {
  let r = new Map(e),
    i = new Map(t),
    a = new K(),
    s = new K();
  return (
    a.set(be, es),
    s.set(be, o),
    r.set(n, a),
    i.set(n, s),
    { nonRepeatedChildCombinedControlMap: r, nonRepeatedChildCombinedValueMap: i }
  );
}
function y2(e) {
  let t = e;
  for (let n of e.ancestors()) {
    if (ia(n)) return aa(t);
    t = n;
  }
  return !1;
}
var QV = ht(Ar, "WebPage"),
  eS = ht(Br, "WebPage"),
  tS = { type: "boolean", title: Ln.name, defaultValue: Ln.initialValue },
  nS = { type: "boolean", title: wn.name, defaultValue: wn.initialValue },
  oS = { type: "array", title: Er.name, control: { type: "object", controls: {} } },
  rS = { type: "number", title: "Page", defaultValue: 1, min: 1, step: 1, displayStepper: !0 },
  iS = { type: "eventhandler", title: Fr.name },
  aS = { type: "eventhandler", title: Or.name },
  sS = { type: "eventhandler", title: Wr.name, payload: { [$a]: rS } },
  lS = dS(),
  uS = cS();
function dS() {
  let e = new K();
  return (
    e.set(w.activeItemIndex, Ar),
    e.set(w.totalItems, Br),
    e.set(w.hasNext, Ln),
    e.set(w.hasPrevious, wn),
    e.set(w.dots, Er),
    e.set(w.nextPage, Fr),
    e.set(w.previousPage, Or),
    e.set(w.goToPage, Wr),
    e
  );
}
function cS() {
  let e = new K();
  return (
    e.set(w.activeItemIndex, QV),
    e.set(w.totalItems, eS),
    e.set(w.hasNext, tS),
    e.set(w.hasPrevious, nS),
    e.set(w.dots, oS),
    e.set(w.nextPage, iS),
    e.set(w.previousPage, aS),
    e.set(w.goToPage, sS),
    e
  );
}
function pS(e) {
  return Array.from({ length: e }, (t, n) => ({ id: String(n + 1) }));
}
function fS(e) {
  let t = new K();
  return (
    t.set(w.activeItemIndex, 1),
    t.set(w.totalItems, e),
    t.set(w.hasNext, e > 1),
    t.set(w.hasPrevious, !1),
    t.set(w.dots, pS(e)),
    t
  );
}
function mS() {
  return lS;
}
function yS() {
  return uS;
}
function hS(e, t) {
  let n = t?.get(be),
    o = N(n) ? e.tree() : void 0,
    r = 0;
  for (let i of Su(e))
    if (!(gn(i) && i.position !== void 0)) {
      if (N(n) && o && $t(o, i)) {
        r += n;
        continue;
      }
      r++;
    }
  return r;
}
function h2(e, t) {
  let n = e.cache.carouselAncestorId;
  if (!n) return;
  let o = e.tree();
  if (!o) return;
  let r = o.get(n);
  if (r) return zf(e, r, t);
}
function zf(e, t, n) {
  let o = hS(t, n?.get(t.getPrimaryId())),
    r = e.cache.carouselValueMap;
  if (r?.itemCount === o) return r.valueMap;
  let i = fS(o);
  return ((e.cache.carouselValueMap = { itemCount: o, valueMap: i }), i);
}
function Hf(e, t) {
  if (!gn(e) || e.position === void 0) return;
  let n = e.tree()?.get(e.parentid);
  if (!(!n || !ia(n)))
    return {
      providerId: Mr,
      sourceIdentifier: Pf,
      variableMap: mS(),
      controlMap: yS(),
      valueMap: zf(e, n, t),
    };
}
var xS = Hn();
function R2(e, t, n) {
  let o = [],
    r = Hf(e, t);
  r && o.push(r);
  for (let i of Nf(e, n, t)) o.push(i);
  return o.length > 0 ? o : xS;
}
function N2(e) {
  return e === zr || e === Mr;
}
function P2(e, t, n, o, r) {
  if (!t && n.length === 0) return e;
  let i;
  e
    ? ((i = new Map(e)), t && i.set(r, t))
    : t
      ? (i = new Map([
          [r, t],
          [wf, t],
        ]))
      : (i = new Map());
  for (let a of n) i.set(a.providerId, o(a));
  return i;
}
function v2(e) {
  return e.map(gS);
}
function k2(e) {
  return e.map(bS);
}
function gS(e) {
  return e.valueMap;
}
function bS(e) {
  return e.controlMap;
}
function I2(e, t) {
  if (t.length === 0) return e;
  let n = new Map(e ?? []);
  for (let o of t) n.set(o.providerId, o.valueMap);
  return n;
}
export {
  Qt as a,
  TS as b,
  Kr as c,
  As as d,
  Me as e,
  Fs as f,
  Gn as g,
  re as h,
  Ae as i,
  Bs as j,
  rt as k,
  P as l,
  k as m,
  zS as n,
  fe as o,
  jn as p,
  _n as q,
  qS as r,
  Kn as s,
  Pt as t,
  XS as u,
  qr as v,
  en as w,
  Xr as x,
  Wt as y,
  Oi as z,
  Eh as A,
  _u as B,
  Oh as C,
  Uu as D,
  Wh as E,
  $u as F,
  Wi as G,
  Nd as H,
  Hi as I,
  qu as J,
  Gi as K,
  He as L,
  hi as M,
  Gl as N,
  dn as O,
  uo as P,
  ek as Q,
  C as R,
  Xu as S,
  Yu as T,
  So as U,
  dt as V,
  Zh as W,
  Ro as X,
  No as Y,
  Id as Z,
  Qh as _,
  xL as $,
  Ju as aa,
  td as ba,
  VL as ca,
  od as da,
  Po as ea,
  Ui as fa,
  AL as ga,
  Vd as ha,
  Rd as ia,
  Pd as ja,
  vd as ka,
  sd as la,
  FL as ma,
  _L as na,
  cd as oa,
  rx as pa,
  ax as qa,
  fd as ra,
  Tx as sa,
  kd as ta,
  md as ua,
  jt as va,
  JL as wa,
  ZL as xa,
  Ao as ya,
  Io as za,
  yn as Aa,
  Yi as Ba,
  aw as Ca,
  sw as Da,
  xd as Ea,
  Cd as Fa,
  gw as Ga,
  Nx as Ha,
  Ed as Ia,
  O as Ja,
  JS as Ka,
  QS as La,
  eR as Ma,
  Hs as Na,
  Gs as Oa,
  Yr as Pa,
  rm as Qa,
  Jr as Ra,
  _s as Sa,
  lR as Ta,
  uR as Ua,
  dR as Va,
  cR as Wa,
  I as Xa,
  yR as Ya,
  hR as Za,
  xR as _a,
  gR as $a,
  Zr as ab,
  Us as bb,
  Ks as cb,
  bR as db,
  Qr as eb,
  im as fb,
  Be as gb,
  kt as hb,
  It as ib,
  $s as jb,
  ze as kb,
  TR as lb,
  qs as mb,
  CR as nb,
  VR as ob,
  Dt as pb,
  am as qb,
  SR as rb,
  RR as sb,
  Xs as tb,
  $n as ub,
  Ys as vb,
  NR as wb,
  PR as xb,
  qn as yb,
  sm as zb,
  lm as Ab,
  um as Bb,
  dm as Cb,
  cm as Db,
  pm as Eb,
  fm as Fb,
  vR as Gb,
  kR as Hb,
  IR as Ib,
  DR as Jb,
  LR as Kb,
  wR as Lb,
  MR as Mb,
  AR as Nb,
  BR as Ob,
  ER as Pb,
  FR as Qb,
  Js as Rb,
  OR as Sb,
  WR as Tb,
  zR as Ub,
  mm as Vb,
  HR as Wb,
  GR as Xb,
  jR as Yb,
  _R as Zb,
  ei as _b,
  UR as $b,
  KR as ac,
  $R as bc,
  Zs as cc,
  qR as dc,
  XR as ec,
  YR as fc,
  JR as gc,
  ZR as hc,
  tn as ic,
  QR as jc,
  Qs as kc,
  Xn as lc,
  eN as mc,
  tN as nc,
  nN as oc,
  oN as pc,
  rN as qc,
  iN as rc,
  aN as sc,
  sN as tc,
  lN as uc,
  uN as vc,
  ym as wc,
  dN as xc,
  cN as yc,
  pN as zc,
  Eo as Ac,
  kM as Bc,
  IM as Cc,
  ky as Dc,
  Pk as Ec,
  vk as Fc,
  Mt as Gc,
  ol as Hc,
  Yn as Ic,
  xm as Jc,
  it as Kc,
  Qn as Lc,
  gm as Mc,
  bm as Nc,
  rl as Oc,
  il as Pc,
  Tm as Qc,
  ti as Rc,
  ii as Sc,
  eo as Tc,
  al as Uc,
  Pm as Vc,
  BN as Wc,
  EN as Xc,
  FN as Yc,
  vm as Zc,
  ON as _c,
  zN as $c,
  ai as ad,
  HN as bd,
  si as cd,
  ul as dd,
  UN as ed,
  li as fd,
  to as gd,
  QN as hd,
  eP as id,
  tP as jd,
  nP as kd,
  oP as ld,
  cl as md,
  rP as nd,
  no as od,
  an as pd,
  uP as qd,
  dP as rd,
  cP as sd,
  CP as td,
  Em as ud,
  Om as vd,
  Wm as wd,
  Hm as xd,
  VP as yd,
  jm as zd,
  SP as Ad,
  RP as Bd,
  _m as Cd,
  NP as Dd,
  Km as Ed,
  PP as Fd,
  yl as Gd,
  vP as Hd,
  di as Id,
  kP as Jd,
  hl as Kd,
  IP as Ld,
  DP as Md,
  LP as Nd,
  gl as Od,
  wP as Pd,
  Ym as Qd,
  Jm as Rd,
  MP as Sd,
  AP as Td,
  Zm as Ud,
  BP as Vd,
  EP as Wd,
  FP as Xd,
  OP as Yd,
  WP as Zd,
  zP as _d,
  M as $d,
  Cl as ae,
  ci as be,
  io as ce,
  Vl as de,
  jP as ee,
  _P as fe,
  Sl as ge,
  UP as he,
  KP as ie,
  $P as je,
  Qm as ke,
  ev as le,
  ye as me,
  tv as ne,
  Pl as oe,
  nv as pe,
  ov as qe,
  rv as re,
  kl as se,
  B as te,
  Il as ue,
  AM as ve,
  BM as we,
  EM as xe,
  Ex as ye,
  Fx as ze,
  FM as Ae,
  Fd as Be,
  Od as Ce,
  Wd as De,
  pt as Ee,
  OM as Fe,
  Wx as Ge,
  WM as He,
  Hd as Ie,
  zM as Je,
  zx as Ke,
  HM as Le,
  GM as Me,
  Hx as Ne,
  Fo as Oe,
  Gd as Pe,
  jM as Qe,
  Oo as Re,
  ra as Se,
  Wo as Te,
  _x as Ue,
  zo as Ve,
  _d as We,
  Ud as Xe,
  _M as Ye,
  UM as Ze,
  $x as _e,
  qM as $e,
  XM as af,
  gn as bf,
  eA as cf,
  tA as df,
  nA as ef,
  Jx as ff,
  ia as gf,
  aa as hf,
  Qx as if,
  oA as jf,
  sA as kf,
  lA as lf,
  tg as mf,
  uA as nf,
  og as of,
  dA as pf,
  cA as qf,
  el as rf,
  mN as sf,
  nn as tf,
  Lt as uf,
  yN as vf,
  hN as wf,
  xN as xf,
  on as yf,
  gN as zf,
  tl as Af,
  wt as Bf,
  bN as Cf,
  nl as Df,
  TN as Ef,
  CN as Ff,
  VN as Gf,
  mv as Hf,
  ny as If,
  yv as Jf,
  Ll as Kf,
  he as Lf,
  wl as Mf,
  hv as Nf,
  xv as Of,
  Dl as Pf,
  gv as Qf,
  bv as Rf,
  Tv as Sf,
  Ml as Tf,
  iy as Uf,
  Cv as Vf,
  sy as Wf,
  st as Xf,
  Vv as Yf,
  Sv as Zf,
  Rv as _f,
  $d as $f,
  ig as ag,
  Ho as bg,
  la as cg,
  qd as dg,
  yA as eg,
  hA as fg,
  xA as gg,
  gA as hg,
  bA as ig,
  VA as jg,
  SA as kg,
  Jd as lg,
  _t as mg,
  vA as ng,
  Zd as og,
  kA as pg,
  IA as qg,
  DA as rg,
  AA as sg,
  BA as tg,
  EA as ug,
  FA as vg,
  OA as wg,
  WA as xg,
  zA as yg,
  jo as zg,
  qA as Ag,
  tc as Bg,
  nc as Cg,
  XA as Dg,
  oc as Eg,
  YA as Fg,
  $ as Gg,
  E as Hg,
  El as Ig,
  lt as Jg,
  Iv as Kg,
  ut as Lg,
  so as Mg,
  ln as Ng,
  zl as Og,
  Hl as Pg,
  co as Qg,
  ok as Rg,
  sk as Sg,
  lk as Tg,
  cn as Ug,
  uk as Vg,
  dk as Wg,
  ck as Xg,
  pn as Yg,
  po as Zg,
  ou as _g,
  Pi as $g,
  mk as ah,
  yk as bh,
  Py as ch,
  ru as dh,
  Sk as eh,
  fo as fh,
  Rk as gh,
  Iy as hh,
  fn as ih,
  wk as jh,
  Gk as kh,
  jk as lh,
  Ft as mh,
  vi as nh,
  _k as oh,
  Uk as ph,
  iu as qh,
  Fy as rh,
  Kk as sh,
  au as th,
  $k as uh,
  qk as vh,
  Xk as wh,
  su as xh,
  Oy as yh,
  Yk as zh,
  Jk as Ah,
  Zk as Bh,
  Qk as Ch,
  zy as Dh,
  Gy as Eh,
  eI as Fh,
  tB as Gh,
  ua as Hh,
  fg as Ih,
  nB as Jh,
  lB as Kh,
  rc as Lh,
  Ut as Mh,
  yg as Nh,
  uB as Oh,
  Yt as Ph,
  vz as Qh,
  kz as Rh,
  Op as Sh,
  _o as Th,
  pB as Uh,
  pa as Vh,
  fB as Wh,
  mB as Xh,
  uu as Yh,
  _y as Zh,
  iI as _h,
  aI as $h,
  pu as ai,
  sI as bi,
  lI as ci,
  or as di,
  hg as ei,
  fa as fi,
  lc as gi,
  gg as hi,
  bg as ii,
  ma as ji,
  gB as ki,
  bB as li,
  VB as mi,
  uc as ni,
  Wp as oi,
  Hz as pi,
  Kz as qi,
  $z as ri,
  qz as si,
  ZT as ti,
  jp as ui,
  Xz as vi,
  Yz as wi,
  Ng as xi,
  dc as yi,
  Se as zi,
  Pg as Ai,
  vg as Bi,
  IB as Ci,
  Ig as Di,
  DB as Ei,
  Dg as Fi,
  LB as Gi,
  wB as Hi,
  MB as Ii,
  AB as Ji,
  BB as Ki,
  EB as Li,
  FB as Mi,
  ft as Ni,
  bn as Oi,
  Re as Pi,
  fc as Qi,
  fu as Ri,
  eh as Si,
  gI as Ti,
  Cu as Ui,
  bI as Vi,
  TI as Wi,
  Vu as Xi,
  _p as Yi,
  Up as Zi,
  Kp as _i,
  $p as $i,
  qp as aj,
  cr as bj,
  pr as cj,
  X as dj,
  qB as ej,
  mt as fj,
  XB as gj,
  YB as hj,
  ya as ij,
  Kt as jj,
  mc as kj,
  Ko as lj,
  JB as mj,
  ZB as nj,
  QB as oj,
  Wg as pj,
  ga as qj,
  hc as rj,
  xc as sj,
  dE as tj,
  bc as uj,
  bf as vj,
  dj as wj,
  SV as xj,
  In as yj,
  NV as zj,
  Dn as Aj,
  Tf as Bj,
  cj as Cj,
  pj as Dj,
  fj as Ej,
  mj as Fj,
  vV as Gj,
  kV as Hj,
  _a as Ij,
  yj as Jj,
  hj as Kj,
  xj as Lj,
  Ii as Mj,
  Di as Nj,
  ho as Oj,
  PI as Pj,
  oh as Qj,
  Su as Rj,
  nb as Sj,
  Hc as Tj,
  PF as Uj,
  vF as Vj,
  ib as Wj,
  kF as Xj,
  IF as Yj,
  Gc as Zj,
  DF as _j,
  LF as $j,
  sb as ak,
  wF as bk,
  Sc as ck,
  Tc as dk,
  Cc as ek,
  gE as fk,
  Rc as gk,
  Ug as hk,
  bE as ik,
  vE as jk,
  Ca as kk,
  kE as lk,
  vc as mk,
  Kg as nk,
  IE as ok,
  DE as pk,
  $g as qk,
  Ot as rk,
  Ru as sk,
  AI as tk,
  Pu as uk,
  Mi as vk,
  vu as wk,
  ku as xk,
  Iu as yk,
  Ai as zk,
  $I as Ak,
  bo as Bk,
  qI as Ck,
  XI as Dk,
  Du as Ek,
  Ic as Fk,
  Dc as Gk,
  AE as Hk,
  qg as Ik,
  BE as Jk,
  EE as Kk,
  Lc as Lk,
  FE as Mk,
  Xg as Nk,
  $t as Ok,
  OE as Pk,
  WE as Qk,
  zE as Rk,
  HE as Sk,
  GE as Tk,
  Li as Uk,
  DI as Vk,
  LI as Wk,
  ih as Xk,
  wi as Yk,
  sh as Zk,
  wI as _k,
  lh as $k,
  Lu as al,
  Rh as bl,
  wu as cl,
  Bu as dl,
  oD as el,
  Nh as fl,
  rD as gl,
  iD as hl,
  Eu as il,
  To as jl,
  je as kl,
  Bi as ll,
  fD as ml,
  mD as nl,
  yD as ol,
  zu as pl,
  RD as ql,
  Lh as rl,
  Gu as sl,
  ju as tl,
  wh as ul,
  xr as vl,
  XE as wl,
  yt as xl,
  YE as yl,
  Ac as zl,
  eF as Al,
  tF as Bl,
  Ec as Cl,
  sF as Dl,
  Vn as El,
  lF as Fl,
  ot as Gl,
  Fc as Hl,
  uF as Il,
  dF as Jl,
  cF as Kl,
  pF as Ll,
  Oc as Ml,
  Wc as Nl,
  xF as Ol,
  $e as Pl,
  VF as Ql,
  FF as Rl,
  Sn as Sl,
  OF as Tl,
  jc as Ul,
  pb as Vl,
  mb as Wl,
  r0 as Xl,
  i0 as Yl,
  a0 as Zl,
  s0 as _l,
  qo as $l,
  l0 as am,
  u0 as bm,
  Uc as cm,
  d0 as dm,
  c0 as em,
  p0 as fm,
  f0 as gm,
  m0 as hm,
  y0 as im,
  h0 as jm,
  x0 as km,
  g0 as lm,
  b0 as mm,
  T0 as nm,
  C0 as om,
  V0 as pm,
  S0 as qm,
  R0 as rm,
  N0 as sm,
  P0 as tm,
  v0 as um,
  k0 as vm,
  I0 as wm,
  D0 as xm,
  L0 as ym,
  w0 as zm,
  M0 as Am,
  A0 as Bm,
  B0 as Cm,
  E0 as Dm,
  F0 as Em,
  O0 as Fm,
  Va as Gm,
  H0 as Hm,
  gr as Im,
  I1 as Jm,
  _T as Km,
  ur as Lm,
  tz as Mm,
  dr as Nm,
  nz as Om,
  oz as Pm,
  mf as Qm,
  Y1 as Rm,
  Ba as Sm,
  lz as Tm,
  ka as Um,
  uz as Vm,
  hz as Wm,
  xz as Xm,
  Bp as Ym,
  Ia as Zm,
  Tz as _m,
  wp as $m,
  q0 as an,
  X0 as bn,
  Y0 as cn,
  J0 as dn,
  vb as en,
  Db as fn,
  Sa as gn,
  Jo as hn,
  aO as in,
  jb as jn,
  cO as kn,
  eT as ln,
  pO as mn,
  sp as nn,
  Fp as on,
  Rz as pn,
  aC as qn,
  Jp as rn,
  vn as sn,
  aH as tn,
  hO as un,
  nr as vn,
  xO as wn,
  RO as xn,
  mp as yn,
  DO as zn,
  yp as An,
  hp as Bn,
  BO as Cn,
  qO as Dn,
  xp as En,
  rr as Fn,
  bT as Gn,
  ar as Hn,
  gp as In,
  Qp as Jn,
  lH as Kn,
  uH as Ln,
  dH as Mn,
  ef as Nn,
  pH as On,
  fH as Pn,
  mH as Qn,
  tf as Rn,
  hH as Sn,
  xH as Tn,
  gH as Un,
  nf as Vn,
  TH as Wn,
  CH as Xn,
  VH as Yn,
  mr as Zn,
  NH as _n,
  PH as $n,
  vH as ao,
  kH as bo,
  sr as co,
  eW as do,
  tW as eo,
  nW as fo,
  VT as go,
  oW as ho,
  Cp as io,
  lr as jo,
  uW as ko,
  dW as lo,
  Sp as mo,
  cW as no,
  pW as oo,
  fW as po,
  Rp as qo,
  mW as ro,
  yW as so,
  hW as to,
  Np as uo,
  xW as vo,
  gW as wo,
  La as xo,
  LH as yo,
  wH as zo,
  MH as Ao,
  AH as Bo,
  yr as Co,
  FH as Do,
  OH as Eo,
  WH as Fo,
  zH as Go,
  HH as Ho,
  hr as Io,
  _H as Jo,
  UH as Ko,
  KH as Lo,
  $H as Mo,
  qH as No,
  wa as Oo,
  gC as Po,
  sf as Qo,
  ZH as Ro,
  QH as So,
  TC as To,
  e1 as Uo,
  t1 as Vo,
  C1 as Wo,
  uf as Xo,
  S1 as Yo,
  df as Zo,
  Pp as _o,
  vp as $o,
  me as ap,
  MW as bp,
  kp as cp,
  AW as dp,
  DT as ep,
  LT as fp,
  Z as gp,
  Xt as hp,
  BW as ip,
  EW as jp,
  FW as kp,
  OW as lp,
  wT as mp,
  MT as np,
  WW as op,
  AT as pp,
  zW as qp,
  HW as rp,
  BT as sp,
  GW as tp,
  FT as up,
  va as vp,
  WT as wp,
  Dp as xp,
  jW as yp,
  aG as zp,
  Lp as Ap,
  $W as Bp,
  OG as Cp,
  WG as Dp,
  zG as Ep,
  HG as Fp,
  GG as Gp,
  jG as Hp,
  _G as Ip,
  UG as Jp,
  MC as Kp,
  AC as Lp,
  ZC as Mp,
  dV as Np,
  cV as Op,
  KG as Pp,
  ja as Qp,
  $G as Rp,
  qG as Sp,
  K as Tp,
  xt as Up,
  ej as Vp,
  tj as Wp,
  gt as Xp,
  nj as Yp,
  oj as Zp,
  gV as _p,
  bV as $p,
  TV as aq,
  CV as bq,
  bt as cq,
  Pj as dq,
  IV as eq,
  Cf as fq,
  vj as gq,
  Jt as hq,
  kj as iq,
  Lr as jq,
  Ij as kq,
  Dj as lq,
  LV as mq,
  Lj as nq,
  wj as oq,
  wV as pq,
  MV as qq,
  Mj as rq,
  Aj as sq,
  AV as tq,
  jj as uq,
  _j as vq,
  Uj as wq,
  Kj as xq,
  Sf as yq,
  BV as zq,
  wr as Aq,
  $j as Bq,
  qj as Cq,
  Xj as Dq,
  Yj as Eq,
  Jj as Fq,
  o_ as Gq,
  vf as Hq,
  qa as Iq,
  kf as Jq,
  Xa as Kq,
  If as Lq,
  zr as Mq,
  Df as Nq,
  WV as Oq,
  zV as Pq,
  T_ as Qq,
  C_ as Rq,
  Ya as Sq,
  HV as Tq,
  Ja as Uq,
  V_ as Vq,
  S_ as Wq,
  UV as Xq,
  R_ as Yq,
  N_ as Zq,
  wf as _q,
  v_ as $q,
  k_ as ar,
  I_ as br,
  Pf as cr,
  Mr as dr,
  w as er,
  $a as fr,
  FV as gr,
  e_ as hr,
  t_ as ir,
  Gr as jr,
  Xe as kr,
  An as lr,
  be as mr,
  Z_ as nr,
  Q_ as or,
  e2 as pr,
  t2 as qr,
  Bf as rr,
  Ef as sr,
  Ff as tr,
  Of as ur,
  Za as vr,
  Wf as wr,
  n2 as xr,
  y2 as yr,
  rS as zr,
  yS as Ar,
  h2 as Br,
  R2 as Cr,
  N2 as Dr,
  P2 as Er,
  v2 as Fr,
  k2 as Gr,
  gS as Hr,
  bS as Ir,
  I2 as Jr,
};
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
/*! Bundled license information:

react-is/cjs/react-is.production.min.js:
  (**
   * @license React
   * react-is.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
//# sourceMappingURL=chunk-XAKG44N2.mjs.map
