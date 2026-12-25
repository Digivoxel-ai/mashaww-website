import { t as e } from "./rolldown-runtime.CsN_8e7u.mjs";
import { applyWorkPageOverrides as __applyWorkPageOverrides } from "./cms-overrides.mjs";
import {
  F as t,
  L as n,
  M as r,
  T as i,
  b as __useEffect,
  c as a,
  f as o,
  h as s,
  j as c,
  l,
  m as u,
  s as d,
  u as f,
  w as ee,
  x as te,
  z as p,
} from "./react.CH8lQWY-.mjs";
import {
  A as ne,
  C as m,
  Ct as re,
  E as ie,
  L as h,
  O as ae,
  R as g,
  S as oe,
  St as _,
  T as v,
  W as y,
  Z as se,
  a as ce,
  b,
  d as le,
  et as x,
  ft as ue,
  gt as de,
  h as fe,
  ht as pe,
  i as me,
  kt as he,
  lt as ge,
  n as _e,
  o as S,
  r as ve,
  st as ye,
  t as be,
  tt as xe,
  ut as Se,
  vt as Ce,
  wt as we,
  x as Te,
  y as Ee,
  yt as De,
} from "./framer.qSYtVn4T.mjs";
import { S as C, a as Oe, r as w, t as ke } from "./motion.BX11JWkk.mjs";
import { _ as Ae, b as je, v as Me, y as Ne } from "./toplevel-deps.mUirbRft.mjs";
import { n as Pe, o as Fe } from "./XiNQ2iofv.B0GoI6gE.mjs";
import { a as Ie, i as T, n as Le, r as Re, t as ze } from "./WorkCategories.ghcNWL8_.mjs";
import { i as Be, n as Ve, r as He, t as Ue } from "./nUN1LaSGc.B0nsfjl5.mjs";
import { n as We, r as Ge } from "./niqSIuNN8.DKe7YPkg.mjs";
function E(e, t, n) {
  return (
    t in e
      ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 })
      : (e[t] = n),
    e
  );
}
function Ke(e) {
  return typeof e == `function` ? e() : e;
}
function qe(e, t) {
  return L[e] > L[t];
}
function Je(e) {
  let t;
  for (let n of e) {
    let e = Ke(n);
    if (((t === void 0 || qe(e, t)) && (t = e), t === `user-blocking`)) break;
  }
  return t;
}
function Ye(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function D(e, ...t) {
  if (!e) throw Error(`Assertion Error` + (t.length > 0 ? `: ` + t.join(` `) : ``));
}
function O(e) {
  throw Error(`Unexpected value: ${e}`);
}
function k(e) {
  return typeof e == `string`;
}
function A(e) {
  return Number.isFinite(e);
}
function j(e) {
  return e === null;
}
function M(e) {
  if (j(e)) return 0;
  switch (e.type) {
    case `array`:
      return 1;
    case `boolean`:
      return 2;
    case `color`:
      return 3;
    case `date`:
      return 4;
    case `enum`:
      return 5;
    case `file`:
      return 6;
    case `responsiveimage`:
      return 10;
    case `link`:
      return 7;
    case `number`:
      return 8;
    case `object`:
      return 9;
    case `richtext`:
      return 11;
    case `string`:
      return 12;
    case `vectorsetitem`:
      return 13;
    default:
      O(e);
  }
}
function Xe(e) {
  let t = e.readUint16(),
    n = [];
  for (let r = 0; r < t; r++) {
    let t = P.read(e);
    n.push(t);
  }
  return { type: `array`, value: n };
}
function Ze(e, t) {
  for (let n of (e.writeUint16(t.value.length), t.value)) P.write(e, n);
}
function Qe(e, t, n) {
  let r = e.value.length,
    i = t.value.length;
  if (r < i) return -1;
  if (r > i) return 1;
  for (let i = 0; i < r; i++) {
    let r = e.value[i],
      a = t.value[i],
      o = P.compare(r, a, n);
    if (o !== 0) return o;
  }
  return 0;
}
function $e(e) {
  return { type: `boolean`, value: e.readUint8() !== 0 };
}
function et(e, t) {
  e.writeUint8(+!!t.value);
}
function tt(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function nt(e) {
  return { type: `color`, value: e.readString() };
}
function rt(e, t) {
  e.writeString(t.value);
}
function it(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function at(e) {
  let t = e.readInt64();
  return { type: `date`, value: new Date(t).toISOString() };
}
function ot(e, t) {
  let n = new Date(t.value).getTime();
  e.writeInt64(n);
}
function st(e, t) {
  let n = new Date(e.value),
    r = new Date(t.value);
  return n < r ? -1 : +(n > r);
}
function ct(e) {
  return { type: `enum`, value: e.readString() };
}
function lt(e, t) {
  e.writeString(t.value);
}
function ut(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function dt(e) {
  return { type: `file`, value: e.readString() };
}
function ft(e, t) {
  e.writeString(t.value);
}
function pt(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function mt(e) {
  return { type: `link`, value: e.readJson() };
}
function ht(e, t) {
  e.writeJson(t.value);
}
function gt(e, t) {
  let n = JSON.stringify(e.value),
    r = JSON.stringify(t.value);
  return n < r ? -1 : +(n > r);
}
function _t(e) {
  return { type: `number`, value: e.readFloat64() };
}
function vt(e, t) {
  e.writeFloat64(t.value);
}
function yt(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function bt(e) {
  let t = e.readUint16(),
    n = {};
  for (let r = 0; r < t; r++) {
    let t = e.readString();
    n[t] = P.read(e);
  }
  return { type: `object`, value: n };
}
function xt(e, t) {
  let n = Object.entries(t.value);
  for (let [t, r] of (e.writeUint16(n.length), n)) (e.writeString(t), P.write(e, r));
}
function St(e, t, n) {
  let r = Object.keys(e.value).sort(),
    i = Object.keys(t.value).sort();
  if (r.length < i.length) return -1;
  if (r.length > i.length) return 1;
  for (let a = 0; a < r.length; a++) {
    let o = r[a],
      s = i[a];
    if (o < s) return -1;
    if (o > s) return 1;
    let c = e.value[o] ?? null,
      l = t.value[s] ?? null,
      u = P.compare(c, l, n);
    if (u !== 0) return u;
  }
  return 0;
}
function Ct(e) {
  return { type: `responsiveimage`, value: e.readJson() };
}
function wt(e, t) {
  e.writeJson(t.value);
}
function Tt(e, t) {
  let n = JSON.stringify(e.value),
    r = JSON.stringify(t.value);
  return n < r ? -1 : +(n > r);
}
function Et(e) {
  let t = e.readInt8();
  if (t === 0) return { type: `richtext`, value: e.readUint32() };
  if (t === 1) return { type: `richtext`, value: e.readString() };
  throw Error(`Invalid rich text pointer`);
}
function Dt(e, t) {
  if (A(t.value)) (e.writeInt8(0), e.writeUint32(t.value));
  else if (k(t.value)) (e.writeInt8(1), e.writeString(t.value));
  else throw Error(`Invalid rich text pointer`);
}
function Ot(e, t) {
  let n = e.value,
    r = t.value;
  if ((A(n) && A(r)) || (k(n) && k(r))) return n < r ? -1 : +(n > r);
  throw Error(`Invalid rich text pointer`);
}
function kt(e) {
  return { type: `string`, value: e.readString() };
}
function At(e, t) {
  e.writeString(t.value);
}
function jt(e, t, n) {
  let r = e.value,
    i = t.value;
  return (
    n.type === 0 && ((r = e.value.toLowerCase()), (i = t.value.toLowerCase())),
    r < i ? -1 : +(r > i)
  );
}
function Mt(e) {
  return { type: `vectorsetitem`, value: e.readUint32() };
}
function Nt(e, t) {
  e.writeUint32(t.value);
}
function Pt(e, t) {
  let n = e.value,
    r = t.value;
  return n < r ? -1 : +(n > r);
}
async function Ft(e) {
  let t = Math.floor(Yt * (Math.random() + 1) * 2 ** (e - 1));
  await new Promise((e) => {
    setTimeout(e, t);
  });
}
async function It(e, t) {
  let n = Rt(t),
    r = [],
    i = 0;
  for (let e of n) (r.push(`${e.from}-${e.to - 1}`), (i += e.to - e.from));
  let a = new URL(e),
    o = r.join(`,`);
  a.searchParams.set(`range`, o);
  let s = await G(a);
  if (s.status !== 200) throw Error(`Request failed: ${s.status} ${s.statusText}`);
  let c = await s.arrayBuffer(),
    l = new Uint8Array(c);
  if (l.length !== i) throw Error(`Request failed: Unexpected response length`);
  let u = new Zt(),
    d = 0;
  for (let e of n) {
    let t = e.to - e.from,
      n = d + t,
      r = l.subarray(d, n);
    (u.write(e.from, r), (d = n));
  }
  return t.map((e) => u.read(e.from, e.to - e.from));
}
function Lt(e, t) {
  let n = e.length + t.length,
    r = new Uint8Array(n);
  return (r.set(e, 0), r.set(t, e.length), r);
}
function Rt(e) {
  D(e.length > 0, `Must have at least one range`);
  let t = [...e].sort((e, t) => e.from - t.from),
    n = [];
  for (let e of t) {
    let t = n.length - 1,
      r = n[t];
    r && e.from <= r.to ? (n[t] = { from: r.from, to: Math.max(r.to, e.to) }) : n.push(e);
  }
  return n;
}
function zt(e) {
  let t = {},
    n = e.readUint16();
  for (let r = 0; r < n; r++) {
    let n = e.readString();
    t[n] = P.read(e);
  }
  return t;
}
function* Bt(e) {
  for (let t of e) yield* t.prioritySources;
}
var N, P, Vt, F, Ht, I, Ut, Wt, Gt, Kt, qt, Jt, L, R, z, B, V, H, U, W, Yt, Xt, G, Zt, Qt, $t;
function en() {
  return (en = e(() => {
    (n(),
      y(),
      (Vt = Object.create),
      (F = Object.defineProperty),
      (Ht = Object.getOwnPropertyDescriptor),
      (I = Object.getOwnPropertyNames),
      (Ut = Object.getPrototypeOf),
      (Wt = Object.prototype.hasOwnProperty),
      (Gt = (e, t) =>
        function () {
          try {
            return (t || (0, e[I(e)[0]])((t = { exports: {} }).exports, t), t.exports);
          } catch (e) {
            throw ((t = 0), e);
          }
        }),
      (Kt = (e, t, n, r) => {
        if ((t && typeof t == `object`) || typeof t == `function`)
          for (let i of I(t))
            Wt.call(e, i) ||
              i === n ||
              F(e, i, { get: () => t[i], enumerable: !(r = Ht(t, i)) || r.enumerable });
        return e;
      }),
      (qt = (e, t, n) => (
        (n = e == null ? {} : Vt(Ut(e))),
        Kt(!t && e && e.__esModule ? n : F(n, `default`, { value: e, enumerable: !0 }), e)
      )),
      (Jt = qt(
        Gt({
          "../../../node_modules/dataloader/index.js"(e, t) {
            var n,
              r = /* @__PURE__ */ (function () {
                function e(e, t) {
                  if (typeof e != `function`)
                    throw TypeError(
                      `DataLoader must be constructed with a function which accepts Array<key> and returns Promise<Array<value>>, but got: ` +
                        e +
                        `.`
                    );
                  ((this._batchLoadFn = e),
                    (this._maxBatchSize = (function (e) {
                      if (e && !1 === e.batch) return 1;
                      var t = e && e.maxBatchSize;
                      if (t === void 0) return 1 / 0;
                      if (typeof t != `number` || t < 1)
                        throw TypeError(`maxBatchSize must be a positive number: ` + t);
                      return t;
                    })(t)),
                    (this._batchScheduleFn = (function (e) {
                      var t = e && e.batchScheduleFn;
                      if (t === void 0) return i;
                      if (typeof t != `function`)
                        throw TypeError(`batchScheduleFn must be a function: ` + t);
                      return t;
                    })(t)),
                    (this._cacheKeyFn = (function (e) {
                      var t = e && e.cacheKeyFn;
                      if (t === void 0)
                        return function (e) {
                          return e;
                        };
                      if (typeof t != `function`)
                        throw TypeError(`cacheKeyFn must be a function: ` + t);
                      return t;
                    })(t)),
                    (this._cacheMap = (function (e) {
                      if (e && !1 === e.cache) return null;
                      var t = e && e.cacheMap;
                      if (t === void 0) return /* @__PURE__ */ new Map();
                      if (t !== null) {
                        var n = [`get`, `set`, `delete`, `clear`].filter(function (e) {
                          return t && typeof t[e] != `function`;
                        });
                        if (n.length !== 0)
                          throw TypeError(`Custom cacheMap missing methods: ` + n.join(`, `));
                      }
                      return t;
                    })(t)),
                    (this._batch = null),
                    (this.name = t && t.name ? t.name : null));
                }
                var t = e.prototype;
                return (
                  (t.load = function (e) {
                    if (e == null)
                      throw TypeError(
                        `The loader.load() function must be called with a value, but got: ` +
                          String(e) +
                          `.`
                      );
                    var t = (function (e) {
                        var t = e._batch;
                        if (t !== null && !t.hasDispatched && t.keys.length < e._maxBatchSize)
                          return t;
                        var n = { hasDispatched: !1, keys: [], callbacks: [] };
                        return (
                          (e._batch = n),
                          e._batchScheduleFn(function () {
                            (function (e, t) {
                              var n;
                              if (((t.hasDispatched = !0), t.keys.length === 0)) o(t);
                              else {
                                try {
                                  n = e._batchLoadFn(t.keys);
                                } catch (n) {
                                  return a(
                                    e,
                                    t,
                                    TypeError(
                                      `DataLoader must be constructed with a function which accepts Array<key> and returns Promise<Array<value>>, but the function errored synchronously: ` +
                                        String(n) +
                                        `.`
                                    )
                                  );
                                }
                                if (!n || typeof n.then != `function`)
                                  return a(
                                    e,
                                    t,
                                    TypeError(
                                      `DataLoader must be constructed with a function which accepts Array<key> and returns Promise<Array<value>>, but the function did not return a Promise: ` +
                                        String(n) +
                                        `.`
                                    )
                                  );
                                n.then(function (e) {
                                  if (!s(e))
                                    throw TypeError(
                                      `DataLoader must be constructed with a function which accepts Array<key> and returns Promise<Array<value>>, but the function did not return a Promise of an Array: ` +
                                        String(e) +
                                        `.`
                                    );
                                  if (e.length !== t.keys.length)
                                    throw TypeError(
                                      `DataLoader must be constructed with a function which accepts Array<key> and returns Promise<Array<value>>, but the function did not return a Promise of an Array of the same length as the Array of keys.

Keys:
` +
                                        String(t.keys) +
                                        `

Values:
` +
                                        String(e)
                                    );
                                  o(t);
                                  for (var n = 0; n < t.callbacks.length; n++) {
                                    var r = e[n];
                                    r instanceof Error
                                      ? t.callbacks[n].reject(r)
                                      : t.callbacks[n].resolve(r);
                                  }
                                }).catch(function (n) {
                                  a(e, t, n);
                                });
                              }
                            })(e, n);
                          }),
                          n
                        );
                      })(this),
                      n = this._cacheMap,
                      r = this._cacheKeyFn(e);
                    if (n) {
                      var i = n.get(r);
                      if (i) {
                        var c = (t.cacheHits ||= []);
                        return new Promise(function (e) {
                          c.push(function () {
                            e(i);
                          });
                        });
                      }
                    }
                    t.keys.push(e);
                    var l = new Promise(function (e, n) {
                      t.callbacks.push({ resolve: e, reject: n });
                    });
                    return (n && n.set(r, l), l);
                  }),
                  (t.loadMany = function (e) {
                    if (!s(e))
                      throw TypeError(
                        `The loader.loadMany() function must be called with Array<key> but got: ` +
                          e +
                          `.`
                      );
                    for (var t = [], n = 0; n < e.length; n++)
                      t.push(
                        this.load(e[n]).catch(function (e) {
                          return e;
                        })
                      );
                    return Promise.all(t);
                  }),
                  (t.clear = function (e) {
                    var t = this._cacheMap;
                    if (t) {
                      var n = this._cacheKeyFn(e);
                      t.delete(n);
                    }
                    return this;
                  }),
                  (t.clearAll = function () {
                    var e = this._cacheMap;
                    return (e && e.clear(), this);
                  }),
                  (t.prime = function (e, t) {
                    var n = this._cacheMap;
                    if (n) {
                      var r,
                        i = this._cacheKeyFn(e);
                      n.get(i) === void 0 &&
                        (t instanceof Error
                          ? (r = Promise.reject(t)).catch(function () {})
                          : (r = Promise.resolve(t)),
                        n.set(i, r));
                    }
                    return this;
                  }),
                  e
                );
              })(),
              i =
                typeof process == `object` && typeof process.nextTick == `function`
                  ? function (e) {
                      ((n ||= Promise.resolve()),
                        n.then(function () {
                          process.nextTick(e);
                        }));
                    }
                  : typeof setImmediate == `function`
                    ? function (e) {
                        setImmediate(e);
                      }
                    : function (e) {
                        setTimeout(e);
                      };
            function a(e, t, n) {
              o(t);
              for (var r = 0; r < t.keys.length; r++)
                (e.clear(t.keys[r]), t.callbacks[r].reject(n));
            }
            function o(e) {
              if (e.cacheHits) for (var t = 0; t < e.cacheHits.length; t++) e.cacheHits[t]();
            }
            function s(e) {
              return (
                typeof e == `object` &&
                !!e &&
                typeof e.length == `number` &&
                (e.length === 0 ||
                  (e.length > 0 && Object.prototype.hasOwnProperty.call(e, e.length - 1)))
              );
            }
            t.exports = r;
          },
        })(),
        1
      )),
      (L = { background: 0, "user-visible": 1, "user-blocking": 2 }),
      (R = {
        Uint8: 1,
        Uint16: 2,
        Uint32: 4,
        BigUint64: 8,
        Int8: 1,
        Int16: 2,
        Int32: 4,
        BigInt64: 8,
        Float32: 4,
        Float64: 8,
      }),
      (z =
        ((N = class e {
          getOffset() {
            return this.offset;
          }
          ensureLength(e) {
            let t = this.bytes.length;
            if (!(this.offset + e <= t)) throw Error(`Reading out of bounds`);
          }
          readUint8() {
            let e = R.Uint8;
            this.ensureLength(e);
            let t = this.view.getUint8(this.offset);
            return ((this.offset += e), t);
          }
          readUint16() {
            let e = R.Uint16;
            this.ensureLength(e);
            let t = this.view.getUint16(this.offset);
            return ((this.offset += e), t);
          }
          readUint32() {
            let e = R.Uint32;
            this.ensureLength(e);
            let t = this.view.getUint32(this.offset);
            return ((this.offset += e), t);
          }
          readUint64() {
            let e = this.readBigUint64();
            return Number(e);
          }
          readBigUint64() {
            let e = R.BigUint64;
            this.ensureLength(e);
            let t = this.view.getBigUint64(this.offset);
            return ((this.offset += e), t);
          }
          readInt8() {
            let e = R.Int8;
            this.ensureLength(e);
            let t = this.view.getInt8(this.offset);
            return ((this.offset += e), t);
          }
          readInt16() {
            let e = R.Int16;
            this.ensureLength(e);
            let t = this.view.getInt16(this.offset);
            return ((this.offset += e), t);
          }
          readInt32() {
            let e = R.Int32;
            this.ensureLength(e);
            let t = this.view.getInt32(this.offset);
            return ((this.offset += e), t);
          }
          readInt64() {
            let e = this.readBigInt64();
            return Number(e);
          }
          readBigInt64() {
            let e = R.BigInt64;
            this.ensureLength(e);
            let t = this.view.getBigInt64(this.offset);
            return ((this.offset += e), t);
          }
          readFloat32() {
            let e = R.Float32;
            this.ensureLength(e);
            let t = this.view.getFloat32(this.offset);
            return ((this.offset += e), t);
          }
          readFloat64() {
            let e = R.Float64;
            this.ensureLength(e);
            let t = this.view.getFloat64(this.offset);
            return ((this.offset += e), t);
          }
          readBytes(e) {
            let t = this.offset,
              n = t + e,
              r = this.bytes.subarray(t, n);
            return ((this.offset = n), r);
          }
          readString() {
            let t = this.readUint32(),
              n = this.readBytes(t);
            return e.textDecoder.decode(n);
          }
          readJson() {
            let e = this.readString();
            return JSON.parse(e);
          }
          constructor(e) {
            (E(this, `bytes`, void 0),
              E(this, `offset`, 0),
              E(this, `view`, void 0),
              (this.bytes = e),
              (this.view = Ye(this.bytes)));
          }
        }),
        E(N, `textDecoder`, new TextDecoder()),
        N)),
      p !== void 0 && p.requestIdleCallback,
      (B = (e) => 2 ** e - 1),
      (V = (e) => -(2 ** (e - 1))),
      (H = (e) => 2 ** (e - 1) - 1),
      V(8),
      V(16),
      V(32),
      -(BigInt(2) ** BigInt(63)),
      B(8),
      B(16),
      B(32),
      BigInt(2) ** BigInt(64) - BigInt(1),
      H(8),
      H(16),
      H(32),
      BigInt(2) ** BigInt(63) - BigInt(1),
      (U = class e {
        static fromString(t) {
          let [n, r, i] = t.split(`/`).map(Number);
          return (
            D(A(n), `Invalid chunkId`),
            D(A(r), `Invalid offset`),
            D(A(i), `Invalid length`),
            new e(n, r, i)
          );
        }
        toString() {
          return `${this.chunkId}/${this.offset}/${this.length}`;
        }
        static read(t) {
          let n = t.readUint16(),
            r = t.readUint32(),
            i = t.readUint32();
          return new e(n, r, i);
        }
        write(e) {
          (e.writeUint16(this.chunkId), e.writeUint32(this.offset), e.writeUint32(this.length));
        }
        compare(e) {
          return this.chunkId < e.chunkId
            ? -1
            : this.chunkId > e.chunkId
              ? 1
              : this.offset < e.offset
                ? -1
                : this.offset > e.offset
                  ? 1
                  : (D(this.length === e.length), 0);
        }
        constructor(e, t, n) {
          (E(this, `chunkId`, void 0),
            E(this, `offset`, void 0),
            E(this, `length`, void 0),
            (this.chunkId = e),
            (this.offset = t),
            (this.length = n));
        }
      }),
      ((e) => {
        ((e.read = function (e) {
          let t = e.readUint8();
          switch (t) {
            case 0:
              return null;
            case 1:
              return Xe(e);
            case 2:
              return $e(e);
            case 3:
              return nt(e);
            case 4:
              return at(e);
            case 5:
              return ct(e);
            case 6:
              return dt(e);
            case 7:
              return mt(e);
            case 8:
              return _t(e);
            case 9:
              return bt(e);
            case 10:
              return Ct(e);
            case 11:
              return Et(e);
            case 12:
              return kt(e);
            case 13:
              return Mt(e);
            default:
              O(t);
          }
        }),
          (e.write = function (e, t) {
            let n = M(t);
            if ((e.writeUint8(n), !j(t)))
              switch (t.type) {
                case `array`:
                  return Ze(e, t);
                case `boolean`:
                  return et(e, t);
                case `color`:
                  return rt(e, t);
                case `date`:
                  return ot(e, t);
                case `enum`:
                  return lt(e, t);
                case `file`:
                  return ft(e, t);
                case `link`:
                  return ht(e, t);
                case `number`:
                  return vt(e, t);
                case `object`:
                  return xt(e, t);
                case `responsiveimage`:
                  return wt(e, t);
                case `richtext`:
                  return Dt(e, t);
                case `vectorsetitem`:
                  return Nt(e, t);
                case `string`:
                  return At(e, t);
                default:
                  O(t);
              }
          }),
          (e.compare = function (e, t, n) {
            let r = M(e),
              i = M(t);
            if (r < i) return -1;
            if (r > i) return 1;
            if (j(e) || j(t)) return 0;
            switch (e.type) {
              case `array`:
                return (D(t.type === `array`), Qe(e, t, n));
              case `boolean`:
                return (D(t.type === `boolean`), tt(e, t));
              case `color`:
                return (D(t.type === `color`), it(e, t));
              case `date`:
                return (D(t.type === `date`), st(e, t));
              case `enum`:
                return (D(t.type === `enum`), ut(e, t));
              case `file`:
                return (D(t.type === `file`), pt(e, t));
              case `link`:
                return (D(t.type === `link`), gt(e, t));
              case `number`:
                return (D(t.type === `number`), yt(e, t));
              case `object`:
                return (D(t.type === `object`), St(e, t, n));
              case `responsiveimage`:
                return (D(t.type === `responsiveimage`), Tt(e, t));
              case `richtext`:
                return (D(t.type === `richtext`), Ot(e, t));
              case `vectorsetitem`:
                return (D(t.type === `vectorsetitem`), Pt(e, t));
              case `string`:
                return (D(t.type === `string`), jt(e, t, n));
              default:
                O(e);
            }
          }));
      })((P ||= {})),
      (W = 3),
      (Yt = 250),
      (Xt = [408, 429, 500, 502, 503, 504]),
      (G = async (e, t) => {
        let n = 0;
        for (;;) {
          try {
            let r = await fetch(e, t);
            if (!Xt.includes(r.status) || ++n > W) return r;
          } catch (e) {
            if (t?.signal?.aborted || ++n > W) throw e;
          }
          await Ft(n);
        }
      }),
      (Zt = class {
        read(e, t) {
          for (let n of this.chunks) {
            if (e < n.start) break;
            if (e > n.end) continue;
            if (e + t > n.end) break;
            let r = e - n.start,
              i = r + t;
            return n.data.slice(r, i);
          }
          throw Error(`Missing data`);
        }
        write(e, t) {
          let n = e,
            r = n + t.length,
            i = 0,
            a = this.chunks.length;
          for (; i < a; i++) {
            let e = this.chunks[i];
            if ((D(e, `Missing chunk`), !(n > e.end))) {
              if (n > e.start) {
                let r = n - e.start;
                ((t = Lt(e.data.subarray(0, r), t)), (n = e.start));
              }
              break;
            }
          }
          for (; a > i; a--) {
            let e = this.chunks[a - 1];
            if ((D(e, `Missing chunk`), !(r < e.start))) {
              if (r < e.end) {
                let n = r - e.start,
                  i = e.data.subarray(n);
                ((t = Lt(t, i)), (r = e.end));
              }
              break;
            }
          }
          let o = { start: n, end: r, data: t },
            s = a - i;
          this.chunks.splice(i, s, o);
        }
        constructor() {
          E(this, `chunks`, []);
        }
      }),
      (Qt = class {
        scanItems(e) {
          return (
            this.itemsPromise
              ? this.isScanning && e && this.scanPrioritySources.add(e)
              : ((this.isScanning = !0),
                e && this.scanPrioritySources.add(e),
                (this.itemsPromise = G(this.url)
                  .then(async (e) => {
                    if (!e.ok) throw Error(`Request failed: ${e.status} ${e.statusText}`);
                    let t = await e.arrayBuffer(),
                      n = new z(new Uint8Array(t)),
                      r = [],
                      i = n.readUint32();
                    for (let e = 0; e < i; e++) {
                      let e = Je(this.scanPrioritySources),
                        t = e ? he({ batch: !0, priority: e }) : void 0;
                      t && (await t);
                      let i = n.getOffset(),
                        a = zt(n),
                        o = n.getOffset() - i,
                        s = new U(this.id, i, o).toString(),
                        c = { pointer: s, data: a };
                      (this.itemLoader.prime(
                        { pointer: s, prioritySources: /* @__PURE__ */ new Set() },
                        c
                      ),
                        r.push(c));
                    }
                    return r;
                  })
                  .finally(() => {
                    ((this.isScanning = !1), this.scanPrioritySources.clear());
                  }))),
            this.itemsPromise
          );
        }
        resolveItem(e, t) {
          let n = this.itemPrioritySources.get(e);
          (n || ((n = /* @__PURE__ */ new Set()), this.itemPrioritySources.set(e, n)),
            t && n.add(t));
          let r = this.itemLoader.load({ pointer: e, prioritySources: n }),
            i = () => this.itemPrioritySources.delete(e);
          return (r.then(i, i), r);
        }
        constructor(e, t) {
          (E(this, `id`, void 0),
            E(this, `url`, void 0),
            E(this, `itemsPromise`, void 0),
            E(this, `isScanning`, !1),
            E(this, `scanPrioritySources`, /* @__PURE__ */ new Set()),
            E(this, `itemPrioritySources`, /* @__PURE__ */ new Map()),
            E(
              this,
              `itemLoader`,
              new Jt.default(
                async (e) => {
                  let t = e.map(({ pointer: e }) => {
                      let t = U.fromString(e);
                      return { from: t.offset, to: t.offset + t.length };
                    }),
                    n = await It(this.url, t),
                    r = [];
                  for (let t = 0; t < n.length; t++) {
                    let i = Je(Bt(e)),
                      a = i ? he({ batch: !0, priority: i }) : void 0;
                    a && (await a);
                    let o = n[t];
                    D(o, `Missing range bytes`);
                    let s = zt(new z(o)),
                      c = e[t]?.pointer;
                    (D(c, `Missing pointer`), r.push({ pointer: c, data: s }));
                  }
                  return r;
                },
                { maxBatchSize: 250, cacheKeyFn: (e) => e.pointer }
              )
            ),
            (this.id = e),
            (this.url = t));
        }
      }),
      ($t = class {
        async scanItems(e) {
          return (await Promise.all(this.chunks.map(async (t) => t.scanItems(e)))).flat();
        }
        resolveItems(e, t) {
          return Promise.all(
            e.map((e) => {
              let n = U.fromString(e),
                r = this.chunks[n.chunkId];
              return (D(r, `Missing chunk`), r.resolveItem(e, t));
            })
          );
        }
        compareItems(e, t) {
          let n = U.fromString(e.pointer),
            r = U.fromString(t.pointer);
          return n.compare(r);
        }
        compareValues(e, t, n) {
          return P.compare(e, t, n);
        }
        constructor(e) {
          (E(this, `options`, void 0),
            E(this, `id`, void 0),
            E(this, `schema`, void 0),
            E(this, `indexes`, void 0),
            E(this, `resolveRichText`, void 0),
            E(this, `resolveVectorSetItem`, void 0),
            E(this, `chunks`, void 0),
            (this.options = e),
            (this.chunks = this.options.chunks.map((e, t) => new Qt(t, e))),
            (this.schema = e.schema),
            (this.indexes = e.indexes),
            (this.resolveRichText = e.resolveRichText),
            (this.resolveVectorSetItem = e.resolveVectorSetItem),
            (this.id = e.id));
        }
      }));
  }))();
}
function tn(e) {
  return typeof e == `object` && !!e && !(/*#__PURE__*/ s(e)) && sn in e;
}
function nn(e, ...t) {
  if (!e) throw Error(`Assertion Error` + (t.length > 0 ? `: ` + t.join(` `) : ``));
}
function rn(e, t, n) {
  for (let [r, i] of Object.entries(t)) {
    let t = e[r];
    typeof i == `number` ? (e[r] = n(i, t)) : an(t, i, n);
  }
}
function an(e, t, n) {
  if (typeof t != `number`) {
    if (Array.isArray(t)) {
      if (!Array.isArray(e)) return;
      let [r] = t;
      for (let t = 0; t < e.length; t++) {
        let i = e[t];
        typeof r == `number` ? (e[t] = n(r, i)) : an(i, r, n);
      }
      return;
    }
    typeof e != `object` || !e || Array.isArray(e) || rn(e, t, n);
  }
}
function on(e) {
  let n = /* @__PURE__ */ new Map();
  return (r) => {
    let i = n.get(r);
    if (i) return i;
    let a = (function n(r) {
      switch (r[0]) {
        case 1: {
          let [, ...e] = r,
            i = e.map(n);
          return /*#__PURE__*/ o(t, void 0, ...i);
        }
        case 2: {
          let [, e, ...t] = r,
            i = t.map(n);
          return /*#__PURE__*/ o(fe, e, ...i);
        }
        case 3: {
          let [, t, i, a] = r;
          rn(i, a, (t, r) => {
            if (t === 1) return r && n(r);
            if (typeof r != `string`) return r;
            let i = e[r];
            return i ? (tn(i) && i.preload(), i) : r;
          });
          let o = e[t];
          return (
            nn(o, `Module not found`),
            tn(o) && o.preload(),
            /*#__PURE__*/ d(ve, {
              componentIdentifier: t,
              children: (e) => /*#__PURE__*/ d(be, { component: o, props: { ...e, ...i } }),
            })
          );
        }
        case 4: {
          let [, e, t, ...i] = r,
            a = i.map(n);
          return o(e === `a` ? C.a : e, t, ...a);
        }
        case 5: {
          let [, e] = r;
          return e;
        }
      }
    })(JSON.parse(r));
    return (n.set(r, a), a);
  };
}
var K, q, sn, cn, ln;
function un() {
  return (un = e(() => {
    (n(),
      a(),
      y(),
      i(),
      p !== void 0 && p.requestIdleCallback,
      (sn = `preload`),
      (cn =
        (((K = cn || {})[(K.Fragment = 1)] = `Fragment`),
        (K[(K.Link = 2)] = `Link`),
        (K[(K.Module = 3)] = `Module`),
        (K[(K.Tag = 4)] = `Tag`),
        (K[(K.Text = 5)] = `Text`),
        K)),
      (ln =
        (((q = ln || {})[(q.RichText = 1)] = `RichText`),
        (q[(q.VectorSetItem = 2)] = `VectorSetItem`),
        q)));
  }))();
}
var dn, fn, pn, mn, J;
function hn() {
  return (hn = e(() => {
    (y(),
      en(),
      un(),
      (dn = {
        createdAt: { isNullable: !0, type: S.Date },
        hHwSJ7EBZ: { isNullable: !0, type: S.String },
        id: { isNullable: !1, type: S.String },
        MAiWnHcn7: { isNullable: !0, type: S.String },
        nextItemId: { isNullable: !0, type: S.String },
        previousItemId: { isNullable: !0, type: S.String },
        updatedAt: { isNullable: !0, type: S.Date },
      }),
      (fn = []),
      (pn = (e) => {
        let t = fn[e];
        if (t) return t().then((e) => e.default);
      }),
      (mn = on({})),
      new Te(),
      (J = {
        collectionByLocaleId: {
          default: new $t({
            chunks: [
              new URL(
                `./ZGojDa7_i-chunk-default-0.framercms`,
                `https://framerusercontent.com/modules/ybL9f5ARkfUEcLVGXuUN/GtX67TokcX5C9KNWu6o1/ZGojDa7_i.js`
              ).href.replace(`/modules/`, `/cms/`),
            ],
            id: `5984ce58-20e7-4673-a98f-36aac2037c2fdefault`,
            indexes: [],
            resolveRichText: mn,
            resolveVectorSetItem: pn,
            schema: dn,
          }),
        },
        displayName: `Categories`,
        id: `5984ce58-20e7-4673-a98f-36aac2037c2f`,
      }),
      ie(J, {
        hHwSJ7EBZ: { defaultValue: ``, title: `Title`, type: S.String },
        MAiWnHcn7: { preventLocalization: !1, title: `Slug`, type: S.String },
        createdAt: { title: `Created`, type: S.Date },
        updatedAt: { title: `Updated`, type: S.Date },
        previousItemId: {
          dataIdentifier: `local-module:collection/ZGojDa7_i:default`,
          title: `Previous`,
          type: S.CollectionReference,
        },
        nextItemId: {
          dataIdentifier: `local-module:collection/ZGojDa7_i:default`,
          title: `Next`,
          type: S.CollectionReference,
        },
      }));
  }))();
}
var gn, _n, vn, yn, bn, xn, Sn, Cn, Y, wn, Tn, En, Dn, On, X, kn, Z, An, jn, Mn, Nn, Q, Pn;
function $() {
  return ($ = e(() => {
    (a(),
      y(),
      ke(),
      i(),
      Ie(),
      Le(),
      Fe(),
      hn(),
      Be(),
      je(),
      We(),
      (gn = h(ze)),
      (_n = h(T)),
      (vn = re(C.div, { nodeId: `tKpmQE34v`, override: Re, scopeId: `niqSIuNN8` })),
      (yn = we(C.div)),
      (bn = {
        Hlmm8E0XZ: `(min-width: 810px) and (max-width: 1199.98px)`,
        SEggjHj3y: `(min-width: 1200px)`,
        xFPshVs8c: `(max-width: 809.98px)`,
      }),
      (xn = []),
      (Sn = `framer-vtt3E`),
      (Cn = {
        Hlmm8E0XZ: `framer-v-1a0hgdf`,
        SEggjHj3y: `framer-v-14cck0t`,
        xFPshVs8c: `framer-v-crsehb`,
      }),
      (Y = (e, t, n) => (e && t ? `position` : n)),
      (wn = (e, t) => {
        switch (e) {
          case `GlNqVQHF3`:
            return `Bvnta9IWJ`;
          case `DuYXGom2j`:
            return `oNzZFp1Yk`;
          case `GlzyPqSMb`:
          case `r7wjd0OSi`:
            return `OBrqORI6z`;
          case `Y9GfDwLmm`:
            return `MOxdvYLZr`;
          case `pCLmedPVW`:
            return `oEC4yzQfx`;
          case `LP_ocje12`:
            return `P8RGchMCl`;
          case `QPhavq6fY`:
            return `g5PuTLrJf`;
          default:
            return `OBrqORI6z`;
        }
      }),
      (Tn = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (En = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Dn = (e, t) =>
        typeof e == `string` && typeof t == `string`
          ? e.toLowerCase() === t.toLowerCase()
          : e === t),
      (On = (e) => !e),
      (X = () => ({
        from: { alias: `YDkLKzCQH`, data: Pe, type: `Collection` },
        limit: { type: `LiteralValue`, value: 5001 },
        select: [
          { collection: `YDkLKzCQH`, name: `QG5Si_vb8`, type: `Identifier` },
          { collection: `YDkLKzCQH`, name: `Zq0UbQTqg`, type: `Identifier` },
          { collection: `YDkLKzCQH`, name: `KOiwsPZn7`, type: `Identifier` },
          { collection: `YDkLKzCQH`, name: `HlX3VsPjo`, type: `Identifier` },
          { collection: `YDkLKzCQH`, name: `kbOrhagx5`, type: `Identifier` },
          { collection: `YDkLKzCQH`, name: `DDgYeKk7U`, type: `Identifier` },
          { collection: `YDkLKzCQH`, name: `id`, type: `Identifier` },
          {
            alias: `fnEkrHWPp`,
            arguments: [
              {
                from: { alias: `fnEkrHWPp`, data: J, type: `Collection` },
                limit: { type: `LiteralValue`, value: 5001 },
                orderBy: [
                  {
                    arguments: [
                      { collection: `YDkLKzCQH`, name: `r9TTE6RCQ`, type: `Identifier` },
                      { collection: `fnEkrHWPp`, name: `id`, type: `Identifier` },
                    ],
                    direction: `asc`,
                    functionName: `INDEX_OF`,
                    type: `FunctionCall`,
                  },
                ],
                select: [
                  { collection: `fnEkrHWPp`, name: `hHwSJ7EBZ`, type: `Identifier` },
                  { collection: `fnEkrHWPp`, name: `MAiWnHcn7`, type: `Identifier` },
                  { collection: `fnEkrHWPp`, name: `id`, type: `Identifier` },
                ],
                type: `Select`,
                where: {
                  left: { collection: `fnEkrHWPp`, name: `id`, type: `Identifier` },
                  operator: `in`,
                  right: { collection: `YDkLKzCQH`, name: `r9TTE6RCQ`, type: `Identifier` },
                  type: `BinaryOperation`,
                },
              },
            ],
            functionName: `ARRAY`,
            type: `FunctionCall`,
          },
        ],
      })),
      (kn = ({ query: e, pageSize: t, children: n }) => {
  __useEffect(() => {
    let cancelled = false;
    const r1 = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!cancelled) document.documentElement.setAttribute("data-work-ready", "1");
      });
    });
    const trigger = () => window.dispatchEvent(new Event("resize"));
    const t1 = setTimeout(trigger, 60);
    const t2 = setTimeout(trigger, 280);
    const t3 = setTimeout(trigger, 650);
    const t4 = setTimeout(trigger, 1100);
    document.fonts?.ready?.then(trigger).catch(() => {});
    const imgs = [...document.querySelectorAll(".framer-sqjj8q img")];
    imgs.forEach((img) => {
      if (!img.complete) img.addEventListener("load", trigger, { once: true });
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(r1);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);
  return n(__applyWorkPageOverrides(Ce(e)));
}),
      (Z = { Desktop: `SEggjHj3y`, Phone: `xFPshVs8c`, Tablet: `Hlmm8E0XZ` }),
      (An = ({ value: e }) =>
        ue()
          ? null
          : /*#__PURE__*/ d(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (jn = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Z[r.variant] ?? r.variant ?? `SEggjHj3y`,
      })),
      (Mn = /*#__PURE__*/ u(function (e, n) {
        let i = te(null),
          a = n ?? i;
        ee();
        let { activeLocale: o, contentLocale: s, setLocale: u } = pe(),
          p = ye(),
          { style: ne, className: re, layoutId: ie, variant: h, ...g } = jn(e),
          _ = r(() => Ge({}, s), [s]);
        de(_);
        let [v, y] = Se(h, bn, !1),
          se = ae(Sn, Ae, Ue),
          x = c(le)?.isLayoutTemplate,
          ue = !!c(Oe)?.transition?.layout,
          fe = Y(x, ue);
        return (
          De(),
          ge({}),
          /*#__PURE__*/ d(le.Provider, {
            value: {
              activeVariantId: v,
              humanReadableVariantMap: Z,
              primaryVariantId: `SEggjHj3y`,
              variantClassNames: Cn,
            },
            children: /*#__PURE__*/ f(w, {
              id: ie ?? `niqSIuNN8`,
              children: [
                /*#__PURE__*/ d(An, {
                  value: `html body { background: var(--token-e86be319-df32-4c2f-86ba-c8055700726a); }`,
                }),
                /*#__PURE__*/ d(C.div, {
                  ...g,
                  className: ae(se, `framer-14cck0t`, re),
                  ref: a,
                  style: { ...ne },
                  children: /*#__PURE__*/ d(C.main, {
                    className: `framer-e0l1l3`,
                    "data-framer-name": `Main`,
                    layout: fe,
                    children: /*#__PURE__*/ f(`div`, {
                      className: `framer-sqjj8q`,
                      "data-framer-name": `Section - Work`,
                      children: [
                        /*#__PURE__*/ f(`div`, {
                          className: `framer-u36olm`,
                          "data-framer-name": `Heading Wrapper`,
                          children: [
                            /*#__PURE__*/ d(m, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ d(t, {
                                children: /*#__PURE__*/ d(`h1`, {
                                  className: `framer-styles-preset-16vyte9`,
                                  "data-styles-preset": `Ux8syKjd1`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-alignment": `start`,
                                    "--framer-text-color": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                  },
                                  children: `Work`,
                                }),
                              }),
                              className: `framer-v3ie4o`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ d(me, {
                              children: /*#__PURE__*/ d(ce, {
                                className: `framer-1305xp1-container`,
                                "data-code-component-plugin-id": `api`,
                                isAuthoredByUser: !0,
                                nodeId: `SGL2GJptL`,
                                scopeId: `niqSIuNN8`,
                                children: /*#__PURE__*/ d(b, {
                                  breakpoint: v,
                                  overrides: {
                                    xFPshVs8c: {
                                      align: `start`,
                                      gap: 16,
                                      style: { width: `100%` },
                                      wrap: !0,
                                    },
                                  },
                                  children: /*#__PURE__*/ d(ze, {
                                    align: `end`,
                                    allLabel: `All`,
                                    counts: !0,
                                    dim: 0.42,
                                    dot: `var(--token-de8a898b-6e5c-428e-a93e-3e4f85ab4784)`,
                                    font: {
                                      fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                      fontSize: `14px`,
                                      fontStyle: `normal`,
                                      fontWeight: 600,
                                      letterSpacing: `-0.01em`,
                                      lineHeight: `1.3em`,
                                    },
                                    gap: 24,
                                    height: `100%`,
                                    id: `SGL2GJptL`,
                                    layoutId: `SGL2GJptL`,
                                    text: `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                    width: `100%`,
                                    wrap: !0,
                                  }),
                                }),
                              }),
                            }),
                          ],
                        }),
                        /*#__PURE__*/ d(_e, {
                          children: /*#__PURE__*/ d(kn, {
                            query: X(),
                            children: (e, n, r) =>
                              /*#__PURE__*/ d(l, {
                                children: /*#__PURE__*/ d(b, {
                                  breakpoint: v,
                                  overrides: {
                                    Hlmm8E0XZ: { rowGap: 36, trackCount: 2 },
                                    xFPshVs8c: { rowGap: 32, trackCount: 1 },
                                  },
                                  children: /*#__PURE__*/ d(yn, {
                                    className: `framer-1bn260j`,
                                    columnMasonryLayoutEnabled: !0,
                                    "data-framer-name": `Grid`,
                                    parentIsDataRepeater: !0,
                                    rowGap: 50,
                                    trackCount: 3,
                                    children: e?.map(
                                      (
                                        {
                                          DDgYeKk7U: e,
                                          fnEkrHWPp: n,
                                          HlX3VsPjo: r,
                                          id: i,
                                          kbOrhagx5: a,
                                          KOiwsPZn7: o,
                                          QG5Si_vb8: c,
                                          Zq0UbQTqg: l,
                                        },
                                        u
                                      ) => {
                                        ((o ??= ``), (r ??= ``), (a ??= ``));
                                        let ee = n?.length ?? 0;
                                        return /*#__PURE__*/ d(
                                          w,
                                          {
                                            id: `YDkLKzCQH-${i}`,
                                            children: /*#__PURE__*/ d(Ee.Provider, {
                                              value: { kbOrhagx5: a },
                                              children: /*#__PURE__*/ f(vn, {
                                                className: `framer-1ttr7xl`,
                                                "data-framer-name": `Work Item`,
                                                children: [
                                                  /*#__PURE__*/ d(oe, {
                                                    links: [
                                                      {
                                                        href: {
                                                          pathVariables: { kbOrhagx5: a },
                                                          webPageId: `JBJZbgRJf`,
                                                        },
                                                        implicitPathVariables: void 0,
                                                      },
                                                      {
                                                        href: {
                                                          pathVariables: { kbOrhagx5: a },
                                                          webPageId: `JBJZbgRJf`,
                                                        },
                                                        implicitPathVariables: void 0,
                                                      },
                                                      {
                                                        href: {
                                                          pathVariables: { kbOrhagx5: a },
                                                          webPageId: `JBJZbgRJf`,
                                                        },
                                                        implicitPathVariables: void 0,
                                                      },
                                                    ],
                                                    children: (t) =>
                                                      /*#__PURE__*/ d(b, {
                                                        breakpoint: v,
                                                        overrides: {
                                                          Hlmm8E0XZ: {
                                                            width: `max((${p?.width || `100vw`} - 88px) / 2, 50px)`,
                                                          },
                                                          xFPshVs8c: {
                                                            width: `max(${p?.width || `100vw`} - 36px, 50px)`,
                                                          },
                                                        },
                                                        children: /*#__PURE__*/ d(me, {
                                                          height: 566,
                                                          width: `max((${p?.width || `100vw`} - 152px) / 3, 50px)`,
                                                          children: /*#__PURE__*/ d(ce, {
                                                            className: `framer-ht4aec-container`,
                                                            nodeId: `UHivCJrNd`,
                                                            rendersWithMotion: !0,
                                                            scopeId: `niqSIuNN8`,
                                                            children: /*#__PURE__*/ d(b, {
                                                              breakpoint: v,
                                                              overrides: {
                                                                Hlmm8E0XZ: { eOqXFpNfO: t[1] },
                                                                xFPshVs8c: { eOqXFpNfO: t[2] },
                                                              },
                                                              children: /*#__PURE__*/ d(T, {
                                                                eOqXFpNfO: t[0],
                                                                height: `100%`,
                                                                id: `UHivCJrNd`,
                                                                layoutId: `UHivCJrNd`,
                                                                mnUflp1id: o,
                                                                style: { width: `100%` },
                                                                TQ6XR1Ive: e,
                                                                ubCR4_glA: r,
                                                                variant: En(wn(c, s)),
                                                                width: `100%`,
                                                                XhS_zXhNt: Tn(l),
                                                              }),
                                                            }),
                                                          }),
                                                        }),
                                                      }),
                                                  }),
                                                  /*#__PURE__*/ d(C.div, {
                                                    className: `framer-14cngu4`,
                                                    "data-framer-name": `Categories`,
                                                    children: n?.map(
                                                      (
                                                        { hHwSJ7EBZ: e, id: n, MAiWnHcn7: r },
                                                        i
                                                      ) => {
                                                        ((e ??= ``), (r ??= ``));
                                                        let a = i + 1,
                                                          o = On(Dn(a, ee));
                                                        return /*#__PURE__*/ d(
                                                          w,
                                                          {
                                                            id: `fnEkrHWPp-${n}`,
                                                            children: /*#__PURE__*/ d(Ee.Provider, {
                                                              value: { MAiWnHcn7: r },
                                                              children: /*#__PURE__*/ f(C.div, {
                                                                className: `framer-bcprkk`,
                                                                "data-framer-name": `Category`,
                                                                children: [
                                                                  /*#__PURE__*/ d(m, {
                                                                    __fromCanvasComponent: !0,
                                                                    children: /*#__PURE__*/ d(t, {
                                                                      children: /*#__PURE__*/ d(
                                                                        `p`,
                                                                        {
                                                                          className: `framer-styles-preset-dbi0mr`,
                                                                          "data-styles-preset": `nUN1LaSGc`,
                                                                          dir: `auto`,
                                                                          style: {
                                                                            "--framer-text-alignment": `start`,
                                                                            "--framer-text-color": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                                                          },
                                                                          children: `Commercial`,
                                                                        }
                                                                      ),
                                                                    }),
                                                                    className: `framer-iwo6mc`,
                                                                    fonts: [`Inter`],
                                                                    text: e,
                                                                    verticalAlignment: `top`,
                                                                    withExternalLayout: !0,
                                                                  }),
                                                                  o !== !1 &&
                                                                    /*#__PURE__*/ d(m, {
                                                                      __fromCanvasComponent: !0,
                                                                      children: /*#__PURE__*/ d(t, {
                                                                        children: /*#__PURE__*/ d(
                                                                          `p`,
                                                                          {
                                                                            className: `framer-styles-preset-16vyte9`,
                                                                            "data-styles-preset": `Ux8syKjd1`,
                                                                            dir: `auto`,
                                                                            style: {
                                                                              "--framer-text-alignment": `start`,
                                                                              "--framer-text-color": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                                                            },
                                                                            children: `,`,
                                                                          }
                                                                        ),
                                                                      }),
                                                                      className: `framer-15arf7n`,
                                                                      fonts: [`Inter`],
                                                                      verticalAlignment: `top`,
                                                                      withExternalLayout: !0,
                                                                    }),
                                                                ],
                                                              }),
                                                            }),
                                                          },
                                                          n
                                                        );
                                                      }
                                                    ),
                                                  }),
                                                ],
                                              }),
                                            }),
                                          },
                                          i
                                        );
                                      }
                                    ),
                                  }),
                                }),
                              }),
                          }),
                        }),
                      ],
                    }),
                  }),
                }),
                /*#__PURE__*/ d(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (Nn = [
        `.framer-vtt3E.framer-6gm6xu, .framer-vtt3E .framer-6gm6xu { display: block; }`,
        `.framer-vtt3E.framer-14cck0t { align-content: center; align-items: center; background-color: var(--token-e86be319-df32-4c2f-86ba-c8055700726a); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1200px; }`,
        `.framer-vtt3E .framer-e0l1l3 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-vtt3E .framer-sqjj8q { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 44px; height: min-content; justify-content: flex-start; padding: 120px 44px 140px 44px; position: relative; width: 100%; }`,
        `.framer-vtt3E .framer-u36olm { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; padding: 0px; position: relative; width: 100%; }`,
        `.framer-vtt3E .framer-v3ie4o { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-vtt3E .framer-1305xp1-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-vtt3E .framer-1bn260j { display: grid; flex: none; gap: 50px 32px; height: min-content; padding: 0px; position: relative; width: 100%; }`,
        `.framer-vtt3E .framer-1ttr7xl { align-content: flex-start; align-items: flex-start; align-self: start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 2px; height: min-content; justify-content: flex-start; justify-self: start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-vtt3E .framer-ht4aec-container { flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-vtt3E .framer-14cngu4 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: wrap; gap: 0px 3px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-vtt3E .framer-bcprkk { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: min-content; }`,
        `.framer-vtt3E .framer-iwo6mc { flex: none; height: auto; opacity: 0.32; overflow: visible; position: relative; white-space: pre; width: auto; }`,
        `.framer-vtt3E .framer-15arf7n { flex: none; height: auto; opacity: 0.32; position: relative; white-space: pre; width: auto; }`,
        ...Me,
        ...Ve,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-vtt3E.framer-14cck0t { width: 810px; } .framer-vtt3E .framer-sqjj8q { padding: 110px 32px 120px 32px; } .framer-vtt3E .framer-1bn260j { gap: 36px 24px; }}`,
        `@media (max-width: 809.98px) { .framer-vtt3E.framer-14cck0t { width: 390px; } .framer-vtt3E .framer-sqjj8q { gap: 32px; padding: 100px 18px 100px 18px; } .framer-vtt3E .framer-u36olm { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 16px; justify-content: flex-start; } .framer-vtt3E .framer-1305xp1-container { width: 100%; } .framer-vtt3E .framer-1bn260j { gap: 32px 0px; }}`,
      ]),
      (Q = _(Mn, Nn, `framer-vtt3E`)),
      (Q.displayName = `About`),
      (Q.defaultProps = { height: 2946, width: 1200 }),
      v(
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
            ],
          },
          ...gn,
          ..._n,
          ...g(Ne),
          ...g(He),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (Q.loader = {
        load: (e, t) => {
          let n = t.locale,
            r = t.priority,
            i = se.get(X(), n, r);
          return x(
            [
              () => i.preload(),
              async () => {
                let e = (await xe(() => i.readMaybeAsync(), t)) ?? [];
                return x(
                  e.flatMap((e) => () => ne(T, {}, t)),
                  t
                );
              },
            ],
            t
          );
        },
      }),
      (Pn = {
        exports: {
          default: {
            type: `reactComponent`,
            name: `FramerniqSIuNN8`,
            slots: [],
            annotations: {
              framerResponsiveScreen: `true`,
              framerContractVersion: `1`,
              framerLayoutTemplateFlowEffect: `true`,
              framerDisplayContentsDiv: `false`,
              framerAcceptsLayoutTemplate: `true`,
              framerAutoSizeImages: `true`,
              framerScrollSections: `false`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"Hlmm8E0XZ":{"layout":["fixed","auto"]},"xFPshVs8c":{"layout":["fixed","auto"]}}}`,
              framerIntrinsicHeight: `2946`,
              framerImmutableVariables: `true`,
              framerColorSyntax: `true`,
              framerComponentViewportWidth: `true`,
              framerIntrinsicWidth: `1200`,
            },
          },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
$();
export { Pn as __FramerMetadata__, Q as default, xn as queryParamNames };
//# sourceMappingURL=pDRirvuBdZc1qOXZ9XmWsAidNtEQU5ixpoxi29WNiTQ.BPxx5efR.mjs.map
