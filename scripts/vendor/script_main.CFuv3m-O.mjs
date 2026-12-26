import { t as e } from "./rolldown-runtime.CsN_8e7u.mjs";
import {
  C as t,
  D as n,
  F as r,
  L as i,
  P as a,
  R as o,
  T as s,
  _ as c,
  b as l,
  f as u,
  g as d,
  i as f,
  k as p,
  n as m,
  o as h,
  r as g,
  t as _,
  v,
  x as y,
  z as b,
} from "./react.CH8lQWY-.mjs";
import {
  $ as x,
  G as S,
  H as C,
  I as ee,
  J as w,
  Ot as T,
  Q as E,
  U as D,
  W as O,
  X as k,
  _ as A,
  at as j,
  ct as te,
  f as ne,
  ht as re,
  kt as ie,
  m as ae,
  nt as oe,
  q as M,
  rt as N,
  s as P,
  v as F,
  yt as I,
} from "./framer.qSYtVn4T.mjs";
import { n as L, t as R } from "./toplevel-deps.mUirbRft.mjs";
import { loadAboutStyles, loadEventsStyles, loadFooterStyles } from "../about-styles.mjs";
import { initAnalytics } from "../analytics.mjs";
function pageWithFooter(loadPage, loadStyles = loadFooterStyles) {
  return S(async () => {
    const [page] = await Promise.all([loadPage(), loadStyles()]);
    return page;
  });
}
function z({ webPageId: e, children: t, style: n, ...r }) {
  let i = { yYdbyl10B: !1 },
    a = { ...i, yYdbyl10B: !0 },
    o =
      {
        ANii2oB8a: a,
        augiA20Il: i,
        duYWADDwN: i,
        evtsMshw1: a,
        FOiDDXKN2: a,
        mjimInFZY: a,
        niqSIuNN8: a,
        Nx03CcVnU: i,
        UsOKlhnXA: a,
        vitrpl4WO: a,
      }[e] ?? {};
  switch (e) {
    case `Nx03CcVnU`:
    case `augiA20Il`:
    case `niqSIuNN8`:
    case `FOiDDXKN2`:
    case `vitrpl4WO`:
    case `duYWADDwN`:
    case `evtsMshw1`:
    case `UsOKlhnXA`:
    case `mjimInFZY`:
      return u(R, { ...o, key: `Main`, style: n }, t(!0));
    case `ANii2oB8a`:
      return u(R, { ...o, key: `Main`, style: n, masshawAbout: true }, t(!0));
    default:
      return t(!1);
  }
}
function B(e) {
  switch (e) {
    case `Nx03CcVnU`:
    case `augiA20Il`:
    case `ANii2oB8a`:
    case `niqSIuNN8`:
    case `FOiDDXKN2`:
    case `vitrpl4WO`:
    case `duYWADDwN`:
    case `evtsMshw1`:
    case `UsOKlhnXA`:
    case `mjimInFZY`:
      return [
        { hash: `mil5xf`, mediaQuery: `(min-width: 1200px)` },
        { hash: `1eudspd`, mediaQuery: `(min-width: 810px) and (max-width: 1199.98px)` },
        { hash: `5xc0l1`, mediaQuery: `(max-width: 809.98px)` },
      ];
    default:
      return;
  }
}
function V({ routeId: e, pathVariables: t, localeId: n, collectionUtils: r }) {
  return (se ??= x({
    routes: G,
    routeId: e,
    pathVariables: t,
    localeId: n,
    locales: K,
    collectionUtils: r,
  }));
}
async function H({
  routeId: e,
  pathVariables: i,
  canonicalPathVariables: a,
  localeId: o,
  collectionItemId: s,
  contentLocaleId: c,
  shouldResolveInitialRouteContentState: d = !1,
  serverDatabaseClient: m,
}) {
  (N({
    checkServerSideRouter: !0,
    disableCustomCode: !1,
    disableHoverOnMobile: !1,
    editorBarDisableFrameAncestorsSecurity: !1,
    scrollRestoration: !0,
    yieldOnTap: !1,
  }),
    oe(Y));
  let h = !X && G[e].abTestingParentId ? { ...G } : G;
  h !== G && k(h, e);
  let g = J(m),
    _ = G[e].page.preload(),
    x = G[e];
  if (d && s === void 0 && x.collectionId) {
    let t = await V({ routeId: e, pathVariables: i, localeId: o, collectionUtils: g });
    ((c ??= t.contentLocaleId), (a ??= t.canonicalPathVariables));
  }
  let C = u(F, {
      isWebsite: !0,
      environment: `site`,
      routeId: e,
      pathVariables: i,
      canonicalPathVariables: a,
      routes: h,
      collectionUtils: g,
      serverDatabaseClient: m,
      framerSiteId: Y,
      formFieldSchemaHashes: Q,
      notFoundPage: S(() => import(`./yzXQSNDQX7l855wxfLE54ZfE05r3Wr-Nb9Z2cGcAl9I.O5Y2KeeE.mjs`)),
      isReducedMotion: void 0,
      localeId: o,
      locales: K,
      preserveQueryParams: void 0,
      siteCanonicalURL: void 0,
      EditorBar: void 0,
      adaptLayoutToTextDirection: !0,
      LayoutTemplate: z,
      loadSnippetsModule: void 0,
      initialCollectionItemId: s,
      initialContentLocaleIdOverride: c,
    }),
    w = u(ne, { children: C }),
    T = u(A, {
      children: w,
      value: {
        global: {
          enter: {
            opacity: 0,
            rotate: 0,
            rotate3d: !1,
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            transition: {
              damping: 30,
              delay: 0,
              duration: 0.2,
              ease: [0.27, 0, 0.51, 1],
              mass: 1,
              stiffness: 400,
              type: `tween`,
            },
            x: `0px`,
            y: `0px`,
          },
          exit: {
            opacity: 0,
            rotate: 0,
            rotate3d: !1,
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            transition: {
              damping: 30,
              delay: 0,
              duration: 0.2,
              ease: [0.27, 0, 0.51, 1],
              mass: 1,
              stiffness: 400,
              type: `tween`,
            },
            x: `0px`,
            y: `0px`,
          },
        },
        routes: {},
      },
    });
  return (await _, T);
}
function U() {
  X && b.__framer_events.push(arguments);
}
async function W(e, t) {
  function n(e, t, n = !0) {
    if (e.caught || b.__framer_hadFatalError) return;
    let r = t?.componentStack;
    if (n) {
      if (
        (console.warn(
          `Caught a recoverable error. The site is still functional, but might have some UI flickering or degraded page load performance. If you are the author of this website, update external components and check recently added custom code or code overrides to fix the following server/client mismatches:
`,
          e,
          r
        ),
        Math.random() > 0.01)
      )
        return;
    } else
      console.error(
        `Caught a fatal error. Please report the following to the Framer team via https://www.framer.com/contact/:
`,
        e,
        r
      );
    U(n ? `published_site_load_recoverable_error` : `published_site_load_error`, {
      message: String(e),
      componentStack: r,
      stack: r ? void 0 : e instanceof Error && typeof e.stack == `string` ? e.stack : null,
    });
  }
  try {
    let r, i, o, s, c, l, u;
    if (e)
      ((u = JSON.parse(t.dataset.framerHydrateV2)),
        (r = u.routeId),
        (i = u.localeId),
        (o = u.contentLocaleId),
        (s = u.pathVariables),
        (c = u.canonicalPathVariables),
        (l = u.breakpoints),
        (r = k(G, r)));
    else {
      k(G, void 0);
      let e = performance
        .getEntriesByType(`navigation`)[0]
        ?.serverTiming?.find((e) => e.name === `route`)?.description;
      if (e) {
        let t = new URLSearchParams(e);
        ((r = t.get(`id`)), (i = t.get(`locale`)));
        for (let [e, n] of t.entries()) e.startsWith(`var.`) && ((s ??= {}), (s[e.slice(4)] = n));
      }
      if (!r || !i) {
        let e = C(G, decodeURIComponent(location.pathname), !0, K);
        ((r = e.routeId), (i = e.localeId), (s = e.pathVariables));
      }
    }
    let d = q(),
      f = J(d),
      p = H({
        routeId: r,
        localeId: i,
        contentLocaleId: o,
        pathVariables: s,
        canonicalPathVariables: c,
        collectionItemId: e ? u?.collectionItemId : void 0,
        shouldResolveInitialRouteContentState: !e,
        serverDatabaseClient: d,
      });
    b !== void 0 &&
      (async () => {
        let e = G[r],
          t = K.find(({ id: e }) => (i ? e === i : e === "default")).code,
          n;
        n =
          u?.collectionItemId === void 0
            ? e?.collectionId
              ? await (
                  await V({ routeId: r, pathVariables: s, localeId: i, collectionUtils: f })
                ).collectionItemId
              : null
            : u.collectionItemId;
        let a = Intl.DateTimeFormat().resolvedOptions(),
          o = a.timeZone,
          c = a.locale;
        (await new Promise((e) => {
          document.prerendering
            ? document.addEventListener(`prerenderingchange`, e, { once: !0 })
            : e();
        }),
          b.__framer_events.push([
            `published_site_pageview`,
            {
              framerSiteId: Y,
              version: 2,
              routePath: e?.path || `/`,
              collectionItemId: n,
              framerLocale: t || null,
              webPageId: e?.abTestingVariantId ?? r,
              abTestId: e?.abTestId,
              referrer: document.referrer || null,
              url: b.location.href,
              hostname: b.location.hostname || null,
              pathname: b.location.pathname || null,
              hash: b.location.hash || null,
              search: b.location.search || null,
              timezone: o,
              locale: c,
            },
            `eager`,
          ]),
          await ie({
            priority: `background`,
            ensureContinueBeforeUnload: !0,
            continueAfter: `paint`,
          }),
          document.dispatchEvent(
            new CustomEvent(`framer:pageview`, {
              detail: {
                framerLocale: t || null,
                abTestId: e?.abTestId,
                abTestingVariantId: e?.abTestingVariantId,
                abTestingVariantName: e?.abTestingVariantName,
                webPageId: r,
              },
            })
          ));
      })();
    let m = await p;
    e
      ? (T(`framer-rewrite-breakpoints`, () => {
          (E(l), b.__framer_onRewriteBreakpoints?.(l));
        }),
        (Z ? (e) => e() : a)(() => {
          (w(), j(), _(t, m, { onRecoverableError: n }));
        }))
      : g(t, { onRecoverableError: n }).render(m);
  } catch (e) {
    throw (n(e, void 0, !1), e);
  }
}
var G, K, q, J, Y, X, Z, se, Q;
function $() {
  return ($ = e(() => {
    if (
      (i(),
      O(),
      s(),
      h(),
      m(),
      L(),
      (G = {
        Nx03CcVnU: {
          elements: {},
          page: S(() => import(`./5_28-1dCEwX3qAqF4JF-jNKILVOKFsrMpYcoDbL5FVs.Dd9snOZl.mjs`)),
          path: `/`,
        },
        augiA20Il: {
          elements: {},
          page: S(() => import(`./yzXQSNDQX7l855wxfLE54ZfE05r3Wr-Nb9Z2cGcAl9I.O5Y2KeeE.mjs`)),
          path: `/home-hall`,
        },
        ANii2oB8a: {
          elements: {},
          page: pageWithFooter(
            () => import(`./MsTin4RAE4NGSPIX6l1RkRWIG4rrOz2oa6yNZP4UQG8.Cl2tWUv-.mjs`),
            loadAboutStyles,
          ),
          path: `/about`,
        },
        niqSIuNN8: {
          elements: {},
          page: pageWithFooter(() => import(`./pDRirvuBdZc1qOXZ9XmWsAidNtEQU5ixpoxi29WNiTQ.BPxx5efR.mjs`)),
          path: `/work`,
        },
        evtsMshw1: {
          elements: {},
          page: pageWithFooter(() => import(`../events-page.mjs`), loadEventsStyles),
          path: `/events`,
        },
        FOiDDXKN2: {
          elements: {},
          page: pageWithFooter(() => import(`./yzXQSNDQX7l855wxfLE54ZfE05r3Wr-Nb9Z2cGcAl9I.O5Y2KeeE.mjs`)),
          path: `/design-system`,
        },
        vitrpl4WO: {
          elements: {},
          page: pageWithFooter(() => import(`./St6J-C8HpzaqaGFc1J824d6Ljk52PTcugcezEHPo7Rk.BjHJABO6.mjs`)),
          path: `/contact`,
        },
        duYWADDwN: {
          elements: {},
          page: S(() => import(`./yzXQSNDQX7l855wxfLE54ZfE05r3Wr-Nb9Z2cGcAl9I.O5Y2KeeE.mjs`)),
          path: `/404`,
        },
        UsOKlhnXA: {
          elements: {},
          page: pageWithFooter(() => import(`./QM1VaZGukR7xcvelSx-gY3AK_l8q90KV9rahfcT-y2w.Cu4jshYA.mjs`)),
          path: `/journal`,
        },
        JBJZbgRJf: {
          elements: {},
          page: S(() => import(`./yzXQSNDQX7l855wxfLE54ZfE05r3Wr-Nb9Z2cGcAl9I.O5Y2KeeE.mjs`)),
          path: `/work/:kbOrhagx5`,
        },
        mjimInFZY: {
          elements: {},
          page: pageWithFooter(() => import(`./yzXQSNDQX7l855wxfLE54ZfE05r3Wr-Nb9Z2cGcAl9I.O5Y2KeeE.mjs`)),
          path: `/journal/:Ne2x0TKzV`,
        },
      }),
      (K = [{ code: `en-US`, id: `default`, name: `English`, slug: ``, textDirection: `ltr` }]),
      (q = () => void 0),
      (J = (e) => ({
        LHO3vFvXt: async () => ({}),
        XiNQ2iofv: async () => ({}),
      })),
      (Y = `aec915f1ac4f028956ca66097289eef242652304bbf3bf85807f8f6cdbf7e9de`),
      (X = typeof document < `u`),
      (Z = X && /bot|-google|google-|yandex|ia_archiver|crawl|spider/iu.test(o.userAgent)),
      (Q = void 0),
      X)
    ) {
      ((b.__framer_importFromPackage = (e, t) => () =>
        u(P, { error: `Package component not supported: "` + t + `" in "` + e + `"` })),
        (b.__framer_events = b.__framer_events || []),
        initAnalytics(),
        D());
      let e = document.getElementById(`main`);
      `framerHydrateV2` in e.dataset ? W(!0, e) : W(!1, e);
    }
    (function () {
      if (X) {
        let e = document.getElementById(`__framer-badge-container`);
        e &&
          a(() => {
            _(e, u(d, {}, u(c(() => import(`./PX9hIOIVM.CGp9nFFc.mjs`)))));
          });
      }
    })();
  }))();
}
$();
export { q as createServerDatabaseClient, B as getLayoutTemplateBreakpoints, H as getPageRoot };
//# sourceMappingURL=script_main.CFuv3m-O.mjs.map
