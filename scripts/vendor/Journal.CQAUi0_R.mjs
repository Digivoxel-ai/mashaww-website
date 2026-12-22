import { t as e } from "./rolldown-runtime.CsN_8e7u.mjs";
import {
  L as t,
  R as n,
  T as r,
  b as i,
  c as a,
  l as o,
  s,
  u as c,
  v as l,
  x as u,
  z as d,
} from "./react.CH8lQWY-.mjs";
import { E as f, W as p, o as m, pt as h } from "./framer.qSYtVn4T.mjs";
function g() {
  let [e, t] = l(``);
  return (
    i(
      () => (
        t(w()),
        C.add(t),
        () => {
          C.delete(t);
        }
      ),
      []
    ),
    e
  );
}
function _() {
  let [, e] = l(0);
  i(() => {
    let t = () => e(A);
    return (
      k.add(t),
      t(),
      () => {
        k.delete(t);
      }
    );
  }, []);
  let t = /* @__PURE__ */ new Map();
  D.forEach((e) => {
    e.topic && t.set(e.title + `\0` + e.topic, e.topic);
  });
  let n = /* @__PURE__ */ new Map();
  return (
    t.forEach((e) => n.set(e, (n.get(e) || 0) + 1)),
    {
      total: t.size,
      list: [...n.entries()].sort((e, t) => t[1] - e[1] || e[0].localeCompare(t[0])),
    }
  );
}
function v(e) {
  return function (t) {
    let n = u(null),
      [r] = l(() => ++O),
      a = g(),
      d = String(t.topic ?? ``).trim(),
      f = String(t.title ?? ``).trim();
    return (
      i(() => {
        (D.set(r, { title: f, topic: d }), j());
      }, [r, f, d]),
      i(
        () => () => {
          (D.delete(r), j());
        },
        [r]
      ),
      i(() => {
        let e = M(n.current);
        e &&
          (a && d && !E(d, a)
            ? ((e.style.display = `none`), e.setAttribute(`data-topic-hidden`, ``))
            : e.hasAttribute(`data-topic-hidden`) &&
              ((e.style.display = ``), e.removeAttribute(`data-topic-hidden`)));
      }, [a, d]),
      /*#__PURE__*/ c(o, {
        children: [
          /*#__PURE__*/ s(`span`, { ref: n, "aria-hidden": `true`, style: { display: `none` } }),
          /*#__PURE__*/ s(e, { ...t }),
        ],
      })
    );
  };
}
function y(e) {
  let {
      allLabel: t = `All`,
      direction: n = `vertical`,
      gap: r = 10,
      font: i = {},
      text: a = `#F5F5F3`,
      dot: o = `#A8EA18`,
      style: l,
    } = e,
    u = h(),
    d = g(),
    { total: f, list: p } = _(),
    m = u || !p.length ? N : p,
    v = u || !p.length ? N.reduce((e, t) => e + t[1], 0) : f,
    y = { fontSize: 14, lineHeight: 1.3, letterSpacing: `-0.01em`, ...i },
    b = n === `horizontal`,
    x = (e) => `color-mix(in srgb, ${a} ${e}%, transparent)`,
    S = (e, t, n) => {
      let r = n ? E(d, n) : !d;
      return /*#__PURE__*/ c(
        `button`,
        {
          type: `button`,
          "aria-pressed": r,
          onClick: () => T(n),
          className: `jt-chip`,
          style: {
            ...y,
            display: `inline-flex`,
            alignItems: `center`,
            gap: `0.55em`,
            padding: `0.6em 1em 0.6em 0.85em`,
            margin: 0,
            borderRadius: 999,
            border: `1px solid ${x(r ? 75 : 22)}`,
            background: r ? x(6) : `transparent`,
            color: a,
            cursor: `pointer`,
            whiteSpace: `nowrap`,
            transition: `border-color .25s ease, background-color .25s ease`,
            "--jt-hover": x(r ? 75 : 50),
          },
          children: [
            /*#__PURE__*/ s(`i`, {
              "aria-hidden": `true`,
              style: {
                width: 8,
                height: 8,
                borderRadius: 4,
                flex: `none`,
                boxSizing: `border-box`,
                background: r ? o : `transparent`,
                border: r ? `0` : `1px solid ${x(40)}`,
                transition: `background-color .25s ease`,
              },
            }),
            /*#__PURE__*/ s(`span`, {
              style: { opacity: r ? 1 : 0.7, transition: `opacity .25s ease` },
              children: e,
            }),
            /*#__PURE__*/ s(`span`, { style: { opacity: 0.45 }, children: t }),
          ],
        },
        e
      );
    };
  if (b)
    return /*#__PURE__*/ c(`nav`, {
      "aria-label": `Topics`,
      style: {
        ...l,
        display: `flex`,
        flexDirection: `row`,
        flexWrap: `wrap`,
        gap: r,
        alignItems: `center`,
        justifyContent: `flex-start`,
      },
      children: [
        /*#__PURE__*/ s(`style`, {
          children: `.jt-chip:hover{border-color:var(--jt-hover)!important}`,
        }),
        S(t, v, ``),
        m.map(([e, t]) => S(e, t, e)),
      ],
    });
  let C = (e, t, n) => {
    let r = n ? E(d, n) : !d;
    return /*#__PURE__*/ c(
      `button`,
      {
        type: `button`,
        "aria-pressed": r,
        onClick: () => T(n),
        style: {
          ...y,
          display: `flex`,
          alignItems: `center`,
          gap: 10,
          padding: 0,
          margin: 0,
          border: 0,
          background: `none`,
          color: a,
          cursor: `pointer`,
          textAlign: `left`,
          whiteSpace: `nowrap`,
          opacity: r ? 1 : 0.45,
          transition: `opacity .25s ease`,
        },
        onMouseEnter: (e) => (e.currentTarget.style.opacity = `1`),
        onMouseLeave: (e) => (e.currentTarget.style.opacity = r ? `1` : `0.45`),
        children: [
          /*#__PURE__*/ s(`i`, {
            "aria-hidden": `true`,
            style: {
              width: 6,
              height: 6,
              borderRadius: 3,
              background: o,
              flex: `none`,
              transform: r ? `none` : `scale(0)`,
              transition: `transform .35s cubic-bezier(.2,1.4,.4,1)`,
            },
          }),
          /*#__PURE__*/ s(`span`, { children: e }),
          /*#__PURE__*/ s(`span`, { style: { opacity: 0.5 }, children: t }),
        ],
      },
      e
    );
  };
  return /*#__PURE__*/ c(`nav`, {
    "aria-label": `Topics`,
    style: { ...l, display: `flex`, flexDirection: `column`, gap: r, alignItems: `flex-start` },
    children: [C(t, v, ``), m.map(([e, t]) => C(e, t, e))],
  });
}
function b(e) {
  let {
      title: t = `In this story`,
      offset: n = 40,
      font: r = {},
      text: a = `#070907`,
      dot: o = `#A8EA18`,
      style: f,
    } = e,
    p = h(),
    m = u(null),
    [g, _] = l([]),
    [v, y] = l(``),
    b = { fontSize: 14, lineHeight: 1.3, letterSpacing: `-0.01em`, ...r };
  (i(() => {
    if (p) return;
    let e = !1,
      t = 0,
      r = 0,
      i = null,
      a = () => {
        if (e) return;
        let o = m.current?.parentElement || null,
          s = null;
        for (; o && !s; )
          ((s = o.querySelector(`[data-framer-name="Article Body"]`)), (o = o.parentElement));
        if (!s) {
          t++ < 40 && (r = d.setTimeout(a, 300));
          return;
        }
        let c = Array.from(s.querySelectorAll(`h2`)).filter(
            (e) => (e.textContent || ``).trim() && e.getClientRects().length
          ),
          l = /* @__PURE__ */ new Set(),
          u = c.map((e) => {
            let t = (e.textContent || ``).trim(),
              r = e.getAttribute(`data-contents-id`) || F(t),
              i = r,
              a = 2;
            for (; l.has(r); ) r = `${i}-${a++}`;
            return (
              l.add(r),
              e.id !== r && (e.id = r),
              e.setAttribute(`data-contents-id`, r),
              (e.style.scrollMarginTop = `${n}px`),
              { id: r, text: t }
            );
          });
        (_((e) => (JSON.stringify(e) === JSON.stringify(u) ? e : u)),
          !i &&
            typeof MutationObserver < `u` &&
            ((i = new MutationObserver(() => {
              (d.clearTimeout(r), (r = d.setTimeout(a, 200)));
            })),
            i.observe(s, { childList: !0, subtree: !0, characterData: !0 })));
      };
    a();
    let o = [600, 1800].map((e) => d.setTimeout(a, e));
    return () => {
      ((e = !0), d.clearTimeout(r), o.forEach((e) => d.clearTimeout(e)), i?.disconnect());
    };
  }, [p, n]),
    i(() => {
      if (p || !g.length) return;
      let e = 0,
        t = () => {
          e = 0;
          let t = d.innerHeight * 0.33,
            n = g[0].id;
          for (let e of g) {
            let r = document.getElementById(e.id);
            r && r.getBoundingClientRect().top <= t && (n = e.id);
          }
          y((e) => (e === n ? e : n));
        },
        n = () => {
          e ||= d.requestAnimationFrame(t);
        };
      return (
        t(),
        d.addEventListener(`scroll`, n, { passive: !0 }),
        d.addEventListener(`resize`, n),
        () => {
          (d.removeEventListener(`scroll`, n),
            d.removeEventListener(`resize`, n),
            e && d.cancelAnimationFrame(e));
        }
      );
    }, [p, g]));
  let x = (e, t) => {
      let r = document.getElementById(t);
      if (!r) return;
      e.preventDefault();
      let i = !!d.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,
        a = Math.max(0, r.getBoundingClientRect().top + d.scrollY - n),
        o = d.scrollY,
        s = a - o,
        c = i ? 0 : Math.min(900, 320 + Math.abs(s) * 0.25);
      if (!c) d.scrollTo(0, a);
      else {
        let e = performance.now(),
          t = (n) => {
            let r = Math.min(1, (n - e) / c);
            (d.scrollTo(0, o + s * (1 - (1 - r) ** 3)), r < 1 && d.requestAnimationFrame(t));
          };
        d.requestAnimationFrame(t);
      }
      try {
        history.replaceState(history.state, ``, `#${t}`);
      } catch {}
      y(t);
    },
    S = p && !g.length ? P : g;
  return !p && !g.length
    ? /*#__PURE__*/ s(`nav`, { ref: m, "aria-hidden": `true`, style: { ...f, display: `none` } })
    : /*#__PURE__*/ c(`nav`, {
        ref: m,
        "aria-label": t,
        style: { ...f, display: `flex`, flexDirection: `column`, gap: 12, color: a },
        children: [
          /*#__PURE__*/ s(`span`, { style: { ...b, opacity: 0.5, marginBottom: 4 }, children: t }),
          S.map((e, t) => {
            let n = e.id === v || (p && t === 0);
            return /*#__PURE__*/ c(
              `a`,
              {
                href: `#${e.id}`,
                onClick: (t) => x(t, e.id),
                "aria-current": n ? `location` : void 0,
                style: {
                  ...b,
                  display: `flex`,
                  alignItems: `baseline`,
                  gap: 10,
                  color: a,
                  textDecoration: `none`,
                  opacity: n ? 1 : 0.45,
                  transition: `opacity .25s ease`,
                },
                children: [
                  /*#__PURE__*/ s(`i`, {
                    "aria-hidden": `true`,
                    style: {
                      width: 6,
                      height: 6,
                      borderRadius: 3,
                      background: o,
                      flex: `none`,
                      transform: n ? `translateY(-1px)` : `translateY(-1px) scale(0)`,
                      transition: `transform .35s cubic-bezier(.2,1.4,.4,1)`,
                    },
                  }),
                  /*#__PURE__*/ s(`span`, { children: e.text }),
                ],
              },
              e.id
            );
          }),
        ],
      });
}
function x(e) {
  let {
      title: t = `Share`,
      copyLabel: r = `Copy link`,
      copiedLabel: a = `Link copied`,
      linkedIn: o = !0,
      x: f = !0,
      email: p = !0,
      direction: m = `vertical`,
      font: h = {},
      text: g = `#070907`,
      dot: _ = `#A8EA18`,
      style: v,
    } = e,
    [y, b] = l(``),
    [x, S] = l(``),
    [C, w] = l(!1),
    [T, E] = l(``),
    D = u(0);
  i(() => {
    b(d.location.href.split(`#`)[0]);
    let e = document.querySelector(`h1`);
    return (
      S(((e && e.textContent) || document.title || ``).trim()),
      () => d.clearTimeout(D.current)
    );
  }, []);
  let O = m === `horizontal`,
    k = { fontSize: 14, lineHeight: 1.3, letterSpacing: `-0.01em`, ...h },
    A = encodeURIComponent,
    j = [
      { key: `copy`, label: C ? a : r, href: `` },
      o
        ? {
            key: `linkedin`,
            label: `LinkedIn`,
            href: `https://www.linkedin.com/sharing/share-offsite/?url=${A(y)}`,
          }
        : null,
      f
        ? { key: `x`, label: `X`, href: `https://x.com/intent/post?url=${A(y)}&text=${A(x)}` }
        : null,
      p ? { key: `email`, label: `Email`, href: `mailto:?subject=${A(x)}&body=${A(y)}` } : null,
    ].filter(Boolean),
    M = (e) => {
      e.preventDefault();
      let t = y || d.location.href.split(`#`)[0],
        r = () => {
          (w(!0), d.clearTimeout(D.current), (D.current = d.setTimeout(() => w(!1), 1600)));
        },
        i = () => {
          let e = document.createElement(`textarea`);
          ((e.value = t),
            e.setAttribute(`readonly`, ``),
            Object.assign(e.style, { position: `fixed`, opacity: `0`, pointerEvents: `none` }),
            document.body.appendChild(e),
            e.select());
          try {
            document.execCommand(`copy`) && r();
          } catch {}
          e.remove();
        };
      n.clipboard?.writeText ? n.clipboard.writeText(t).then(r, i) : i();
    };
  return /*#__PURE__*/ c(`nav`, {
    "aria-label": t || `Share`,
    style: {
      ...v,
      display: `flex`,
      flexDirection: O ? `row` : `column`,
      flexWrap: `wrap`,
      alignItems: O ? `baseline` : `flex-start`,
      gap: O ? `10px 24px` : 12,
      color: g,
    },
    children: [
      t
        ? /*#__PURE__*/ s(`span`, {
            style: { ...k, opacity: 0.5, marginBottom: O ? 0 : 4 },
            children: t,
          })
        : null,
      j.map((e) => {
        let t = T === e.key || (e.key === `copy` && C),
          n = {
            ...k,
            display: `flex`,
            alignItems: `baseline`,
            gap: 10,
            color: g,
            textDecoration: `none`,
            opacity: t ? 1 : 0.45,
            transition: `opacity .25s ease`,
            background: `none`,
            border: 0,
            padding: 0,
            margin: 0,
            cursor: `pointer`,
            whiteSpace: `nowrap`,
          },
          r = /*#__PURE__*/ s(`i`, {
            "aria-hidden": `true`,
            style: {
              width: 6,
              height: 6,
              borderRadius: 3,
              boxSizing: `border-box`,
              flex: `none`,
              transform: `translateY(-1px)`,
              border: `1px solid ${t ? _ : `currentColor`}`,
              background: t ? _ : `transparent`,
              transition: `background .25s, border-color .25s`,
            },
          }),
          i = {
            onMouseEnter: () => E(e.key),
            onMouseLeave: () => E(``),
            onFocus: () => E(e.key),
            onBlur: () => E(``),
          };
        if (!e.href)
          return /*#__PURE__*/ c(
            `button`,
            {
              type: `button`,
              onClick: M,
              "aria-live": `polite`,
              style: n,
              ...i,
              children: [r, /*#__PURE__*/ s(`span`, { children: e.label })],
            },
            e.key
          );
        let a = !e.href.startsWith(`mailto:`);
        return /*#__PURE__*/ c(
          `a`,
          {
            href: e.href,
            target: a ? `_blank` : void 0,
            rel: a ? `noopener` : void 0,
            style: n,
            ...i,
            children: [r, /*#__PURE__*/ s(`span`, { children: e.label })],
          },
          e.key
        );
      }),
    ],
  });
}
var S, C, w, T, E, D, O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (t(),
      a(),
      p(),
      r(),
      (S = null),
      (C = /* @__PURE__ */ new Set()),
      (w = () => (
        S === null &&
          (S =
            d === void 0 ? `` : (new URLSearchParams(d.location.search).get(`topic`) || ``).trim()),
        S
      )),
      (T = (e) => {
        ((S = e), C.forEach((t) => t(e)));
        try {
          let t = new URL(d.location.href);
          (e ? t.searchParams.set(`topic`, e) : t.searchParams.delete(`topic`),
            d.history.replaceState(d.history.state, ``, t.pathname + t.search + t.hash));
        } catch {}
      }),
      (E = (e, t) => e.trim().toLowerCase() === t.trim().toLowerCase()),
      (D = /* @__PURE__ */ new Map()),
      (O = 0),
      (k = /* @__PURE__ */ new Set()),
      (A = 0),
      (j = () => {
        (A++, k.forEach((e) => e()));
      }),
      (M = (e) => {
        let t = e?.parentElement || null;
        for (; t && getComputedStyle(t).display === `contents`; ) t = t.parentElement;
        return t;
      }),
      (N = [
        [`Process`, 2],
        [`Objects`, 1],
        [`Conversations`, 1],
        [`Studio`, 1],
      ]),
      f(y, {
        allLabel: { type: m.String, title: `All Label`, defaultValue: `All` },
        direction: {
          type: m.Enum,
          title: `Direction`,
          options: [`vertical`, `horizontal`],
          optionTitles: [`Down`, `Across`],
          defaultValue: `vertical`,
          displaySegmentedControl: !0,
          description: `Down is a list; Across shows the topics as chips that wrap.`,
        },
        gap: { type: m.Number, title: `Gap`, min: 0, max: 40, defaultValue: 10, unit: `px` },
        font: {
          type: m.Font,
          title: `Font`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: { fontSize: `14px`, lineHeight: `1.3em`, letterSpacing: `-0.01em` },
        },
        text: { type: m.Color, title: `Text`, defaultValue: `#F5F5F3` },
        dot: { type: m.Color, title: `Dot`, defaultValue: `#A8EA18` },
      }),
      (P = [
        { id: `a`, text: `A headline is read from a distance` },
        { id: `b`, text: `Ten lines before we choose one` },
        { id: `c`, text: `Paper keeps the bad ideas` },
      ]),
      (F = (e) =>
        e
          .toLowerCase()
          .normalize(`NFKD`)
          .replace(/[̀-ͯ]/g, ``)
          .replace(/[^a-z0-9]+/g, `-`)
          .replace(/^-+|-+$/g, ``)
          .slice(0, 60) || `section`),
      f(b, {
        title: { type: m.String, title: `Title`, defaultValue: `In this story` },
        offset: {
          type: m.Number,
          title: `Offset`,
          min: 0,
          max: 300,
          step: 4,
          defaultValue: 40,
          unit: `px`,
        },
        font: {
          type: m.Font,
          title: `Font`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: { fontSize: `14px`, lineHeight: `1.3em`, letterSpacing: `-0.01em` },
        },
        text: { type: m.Color, title: `Text`, defaultValue: `#070907` },
        dot: { type: m.Color, title: `Dot`, defaultValue: `#A8EA18` },
      }),
      f(x, {
        title: { type: m.String, title: `Title`, defaultValue: `Share` },
        copyLabel: { type: m.String, title: `Copy Label`, defaultValue: `Copy link` },
        copiedLabel: { type: m.String, title: `Copied Label`, defaultValue: `Link copied` },
        linkedIn: { type: m.Boolean, title: `LinkedIn`, defaultValue: !0 },
        x: { type: m.Boolean, title: `X`, defaultValue: !0 },
        email: { type: m.Boolean, title: `Email`, defaultValue: !0 },
        direction: {
          type: m.Enum,
          title: `Direction`,
          options: [`vertical`, `horizontal`],
          optionTitles: [`Down`, `Across`],
          defaultValue: `vertical`,
          displaySegmentedControl: !0,
        },
        font: {
          type: m.Font,
          title: `Font`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: { fontSize: `14px`, lineHeight: `1.3em`, letterSpacing: `-0.01em` },
        },
        text: { type: m.Color, title: `Text`, defaultValue: `#070907` },
        dot: { type: m.Color, title: `Dot`, defaultValue: `#A8EA18` },
      }));
  }))();
}
export { v as a, I as i, x as n, b as r, y as t };
//# sourceMappingURL=Journal.CQAUi0_R.mjs.map
