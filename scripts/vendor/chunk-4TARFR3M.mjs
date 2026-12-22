import { a as A, b as f, c as d, f as c, l as y, v as D, w as g } from "chunk-4COKSSTX.mjs";
import { b as S } from "chunk-PBRF42YU.mjs";
import { c as L } from "chunk-LSLC6PWZ.mjs";
import { b as s } from "chunk-4JY5UMT2.mjs";
var w = ((i) => (
    (i[(i.Unknown = 0)] = "Unknown"),
    (i[(i.User = 1)] = "User"),
    (i[(i.Agent = 2)] = "Agent"),
    (i[(i.Plugin = 3)] = "Plugin"),
    (i[(i.System = 4)] = "System"),
    (i[(i.Mixed = 5)] = "Mixed"),
    i
  ))(w || {}),
  u = 27,
  _ = 2 ** u - 1,
  l = 1,
  T = 23,
  x = 2 ** T - 1,
  E = 1,
  Y = 3,
  P = 2 ** Y - 1,
  N = 2 ** u,
  p = 2 ** T,
  B = 2 ** (u + T);
function $({ batchNo: t, rowCount: e, origin: o = 0 }) {
  return (
    s(e >= l && e <= _, () => `rowCount out of range: ${e}`),
    s(t >= E && t <= x, () => `batchNo out of range: ${t}`),
    s(o >= 0 && o <= P, () => `origin out of range: ${o}`),
    s(Number.isSafeInteger(t), () => `batchNo is not a safe integer: ${t}`),
    s(Number.isSafeInteger(e), () => `rowCount is not a safe integer: ${e}`),
    s(Number.isSafeInteger(o), () => `origin is not a safe integer: ${o}`),
    (o * p + t) * N + e
  );
}
function ue(t) {
  if (!Number.isSafeInteger(t) || t < 0) return !1;
  let e = h(t),
    o = Math.floor(e / p),
    r = e % p,
    n = t - e * N;
  return o <= P && r >= E && r <= x && n >= l && n <= _;
}
function h(t) {
  return (
    s(Number.isSafeInteger(t), () => `batchId not safe integer: ${t}`),
    s(t >= 0, () => `batchId is negative: ${t}`),
    Math.floor(t / N)
  );
}
function _e(t) {
  return h(t) % p;
}
function Te(t) {
  let e = h(t);
  return { rowCount: t - e * N, batchNo: e % p, origin: G(t) };
}
function G(t) {
  let e = Math.floor(t / B);
  return e <= 5 ? e : 0;
}
var xe = {
  ROW_COUNT_MIN: l,
  ROW_COUNT_MAX: _,
  BATCH_NO_MIN: E,
  BATCH_NO_MAX: x,
  MIN_BATCH_ID: $({ batchNo: E, rowCount: l }),
};
function Re(t, e = 0) {
  if (t.length === 0) return e;
  for (let o = 0, r = t.length; o < r; o++) {
    let n = t.charCodeAt(o);
    e = ((e << 5) - e + n) | 0;
  }
  return e;
}
var R = "__$$framerCrdtNativeField$$__",
  K = new Map([...y].map(([t, e]) => [e, t]));
function j(t) {
  return typeof t == "object" && t !== null && R in t;
}
function Le(t) {
  return { [R]: y.get(t) };
}
function z(t) {
  return K.get(t[R]);
}
function Ae(t) {
  return j(t) ? z(t) : t;
}
var X = ["blockquote", "table", "tableRow", "bulletedList", "numberedList"],
  V = new Set(X);
function C(t) {
  return t === "richText";
}
function W(t) {
  return C(t.type);
}
function He(t) {
  s(W(t), "Only rich-text documents can be packed");
  let e = (o) => {
    if (!Array.isArray(o.childNodes)) return o;
    let r;
    for (let n = 0; n < o.childNodes.length; n++) {
      let a = o.childNodes[n];
      if (!S(a) || a instanceof D) continue;
      let i = V.has(a.type) ? e(a) : new g(a);
      i !== a && ((r ??= o.childNodes.slice()), (r[n] = i));
    }
    return r ? { ...o, childNodes: r } : o;
  };
  return e(t);
}
var Z = "abTestsEntityRoot",
  q = "agentSkills",
  J = "analyticsScope",
  Q = "assetsEntityRoot",
  ee = "colorStyles",
  te = "contentManagementEntityRoot",
  oe = "contentManagement",
  re = "customCodeScope",
  ne = "databases",
  ie = "designPageEntityRoot",
  se = "errors",
  ae = "externalModules",
  de = "funnelsEntityRoot",
  ce = "localModules",
  pe = "localizationGlossary",
  Ie = "presets",
  fe = "routeSegmentRoot",
  Se = "routes",
  le = "sharedEnums",
  ke = {
    [Z]: "AbTestsEntityTypeRootNode",
    [q]: "AgentSkillsListNode",
    [J]: "AnalyticsScopeNode",
    [Q]: "AssetsEntityTypeRootNode",
    [L]: "BranchesNode",
    [ee]: "ColorStyleTokenListNode",
    [te]: "ContentManagementEntityTypeRootNode",
    [oe]: "ContentManagementNode",
    [re]: "CustomCodeScopeNode",
    [ne]: "DatabaseListNode",
    [ie]: "DesignPageEntityTypeRootNode",
    [se]: "ErrorListNode",
    [ae]: "ExternalModulesListNode",
    [de]: "FunnelsEntityTypeRootNode",
    [ce]: "LocalModulesListNode",
    [pe]: "LocalizationGlossaryNode",
    [Ie]: "PresetsListNode",
    [fe]: "RouteSegmentRootNode",
    [Se]: "RoutesNode",
    [le]: "SharedEnumListNode",
  },
  ve = ["LayoutTemplateNode", "SmartComponentNode", "VectorSetNode"],
  Ue = "CollectionNode",
  Ee = "CollectionItemNode",
  we = ["CodeComponentNode", "WebPageNode"],
  Ye = "CustomCodeNode",
  Ne = "EntityFolderNode",
  Be = [Ne, "EntityReferenceNode"],
  $e = "EntityTypeRootNode",
  Ge = ["CanvasPageNode", "DesignPageNode", "WebPageNode"],
  Ke = ["WebPageNode", Ee],
  je = "RichTextNode",
  ze = ["sorting", "sortingRules"],
  Xe = "$control__",
  Ve = ["string", "richtext", "image"],
  We = "object",
  Ze = "array",
  b = "Localized",
  H = "localeConfig",
  M = "pageEffects",
  qe = "htmlContent",
  Je = [
    "stylePresetHeading1",
    "stylePresetHeading2",
    "stylePresetHeading3",
    "stylePresetHeading4",
    "stylePresetHeading5",
    "stylePresetHeading6",
    "stylePresetParagraph",
    "stylePresetLink",
    "stylePresetAnchorLink",
    "stylePresetBlockquote",
    "stylePresetTable",
    "stylePresetInlineCode",
    "stylePresetImage",
  ];
function me(t, e) {
  return (
    C(t) && (e === "collectionControlProp" || (typeof e == "string" && e.endsWith("Localized")))
  );
}
function rt(t) {
  return S(t) && me(t.type, t.variant);
}
function nt(t) {
  return t.endsWith(b) || t === H || t === M;
}
var F = class {
  map;
  constructor(e) {
    this.map = f(e?.map);
  }
  iterateMasterIds() {
    return this.map.keys();
  }
  *iterateReplicaOwners(e) {
    let o = this.map.get(e);
    o && (yield* o);
  }
  has(e, o) {
    return this.map.get(e)?.has(o) ?? !1;
  }
  syncChangedField(e, o, r, n, a, i) {
    if (o === "replicaInfoMaster") {
      if (i) {
        (r && this.map.reset(r, e), n && this.map.reset(n, e));
        return;
      }
      r !== n && (r && this.map.deleteOwn(r, e), n && this.map.add(n, e, !0));
    }
  }
};
var I = "@";
function pt(t) {
  return t !== void 0 && t !== d && t !== c;
}
function It(t) {
  if (t === d || t === c) return !0;
  if (typeof t != "string") return !1;
  let e = t.lastIndexOf(I);
  return e > 0 && e < t.length - 1;
}
function ft(t, e) {
  return `${t}${I}${e}`;
}
function St(t) {
  (s(t !== d, "trying to get positionId of deleted child"),
    s(t !== c, "trying to get positionId of inherited child"));
  let e = t.lastIndexOf(I);
  return t.slice(e + 1);
}
function lt(t) {
  if (t === d) return d;
  if (t === c) return c;
  let e = t.lastIndexOf(I);
  return t.slice(0, e);
}
function Et(t) {
  if (typeof t != "string") return;
  let e = t.lastIndexOf(I);
  if (!(e <= 0 || e >= t.length - 1)) return t.slice(0, e);
}
function mt(t, e) {
  if (e < 0 || e >= t.length) throw new Error(`Index ${e} out of bounds`);
  let o = t[e];
  if (o === void 0) throw new Error(`Index ${e} not present`);
  return o;
}
var k = class {
  map;
  constructor(e) {
    this.map = f(e?.map);
  }
  *iterateByIdentifier(e) {
    let o = this.map.get(e);
    o && (yield* o);
  }
  has(e, o) {
    return this.map.get(e)?.has(o) ?? !1;
  }
  syncAddedNode(e, o, r) {
    o.dataIdentifier && this.map.add(o.dataIdentifier, e, r);
  }
  syncRemovedNode(e, o) {
    o.dataIdentifier && this.map.remove(o.dataIdentifier, e, !1, !0);
  }
  syncChangedField(e, o, r, n, a) {
    o === "dataIdentifier" &&
      (r && this.map.remove(r, e, !1, !0),
      n && (a.inTree ? this.map.add(n, e) : this.map.remove(n, e, !1, !0)));
  }
};
function m(t) {
  return new O(t);
}
var O = class {
  ids;
  base;
  constructor(e) {
    ((this.base = e), (this.ids = e ? new A(e) : new Set()));
  }
  get size() {
    return this.ids.size;
  }
  has(e) {
    return this.ids.has(e);
  }
  values() {
    return this.ids.values();
  }
  keys() {
    return this.ids.keys();
  }
  entries() {
    return this.ids.entries();
  }
  forEach(e, o) {
    this.ids.forEach(e, o);
  }
  [Symbol.iterator]() {
    return this.ids[Symbol.iterator]();
  }
  add(e, o = !1) {
    !o && (this.base?.has(e) ?? !1) ? this.ids.reset?.(e) : this.ids.add(e);
  }
  remove(e, o = !1) {
    if (!this.base) {
      this.ids.delete(e);
      return;
    }
    !o && (this.base?.has(e) ?? !1) ? this.ids.delete(e) : this.ids.reset?.(e);
  }
};
var v = class {
  set;
  constructor(e) {
    this.set = m(e?.set);
  }
  *iterateAll() {
    yield* this.set;
  }
  has(e) {
    return this.set.has(e);
  }
  syncAddedNode(e, o, r) {
    o.isFormContainer && this.set.add(e, r);
  }
  syncRemovedNode(e) {
    this.set.remove(e);
  }
  syncChangedField(e, o, r, n, a) {
    if (o === "isFormContainer") {
      if (!a.inTree) {
        (r || n) && this.set.remove(e);
        return;
      }
      n ? this.set.add(e) : this.set.remove(e);
    }
  }
};
var U = class {
  set;
  constructor(e) {
    this.set = m(e?.set);
  }
  *iterateAll() {
    yield* this.set;
  }
  has(e) {
    return this.set.has(e);
  }
  syncAddedNode(e, o, r) {
    o.dataIdentifier !== void 0 && this.set.add(e, r);
  }
  syncRemovedNode(e) {
    this.set.remove(e);
  }
  syncChangedField(e, o, r, n, a) {
    if (o === "dataIdentifier") {
      if (!a.inTree) {
        (r !== void 0 || n !== void 0) && this.set.remove(e);
        return;
      }
      r === void 0 && n !== void 0
        ? this.set.add(e)
        : r !== void 0 && n === void 0 && this.set.remove(e);
    }
  }
};
export {
  Re as a,
  F as b,
  pt as c,
  It as d,
  ft as e,
  St as f,
  lt as g,
  Et as h,
  mt as i,
  k as j,
  v as k,
  U as l,
  w as m,
  $ as n,
  ue as o,
  _e as p,
  Te as q,
  G as r,
  j as s,
  Le as t,
  z as u,
  Ae as v,
  Z as w,
  q as x,
  J as y,
  Q as z,
  ee as A,
  te as B,
  oe as C,
  re as D,
  ie as E,
  se as F,
  ae as G,
  de as H,
  ce as I,
  pe as J,
  Ie as K,
  fe as L,
  Se as M,
  le as N,
  ke as O,
  ve as P,
  Ue as Q,
  Ee as R,
  we as S,
  Ye as T,
  Ne as U,
  Be as V,
  $e as W,
  Ge as X,
  Ke as Y,
  je as Z,
  ze as _,
  Xe as $,
  Ve as aa,
  We as ba,
  Ze as ca,
  b as da,
  H as ea,
  qe as fa,
  Je as ga,
  X as ha,
  W as ia,
  He as ja,
  rt as ka,
  nt as la,
};
//# sourceMappingURL=chunk-4TARFR3M.mjs.map
