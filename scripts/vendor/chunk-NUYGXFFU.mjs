import { a as h } from "chunk-UZNETSBG.mjs";
import { h as b } from "chunk-IEX7BYPW.mjs";
import { a as y } from "chunk-HZLWYBUG.mjs";
import { b as C, k as R } from "chunk-HSQ4IGFN.mjs";
import { a as d } from "chunk-EQBCTBZ3.mjs";
import { b as p, g as m, j as g, v as x } from "chunk-ARJ7WQTJ.mjs";
function P(e) {
  let t = e.length & 3,
    a = e.length - t,
    o = 0,
    s = 0;
  for (; s < a; ) {
    let f =
      (e.charCodeAt(s) & 255) |
      ((e.charCodeAt(++s) & 255) << 8) |
      ((e.charCodeAt(++s) & 255) << 16) |
      ((e.charCodeAt(++s) & 255) << 24);
    (++s,
      (f = ((f & 65535) * 3432918353 + ((((f >>> 16) * 3432918353) & 65535) << 16)) & 4294967295),
      (f = (f << 15) | (f >>> 17)),
      (f = ((f & 65535) * 461845907 + ((((f >>> 16) * 461845907) & 65535) << 16)) & 4294967295),
      (o ^= f),
      (o = (o << 13) | (o >>> 19)));
    let l = ((o & 65535) * 5 + ((((o >>> 16) * 5) & 65535) << 16)) & 4294967295;
    o = (l & 65535) + 27492 + ((((l >>> 16) + 58964) & 65535) << 16);
  }
  let i = 0;
  return (
    t >= 3 && (i ^= (e.charCodeAt(s + 2) & 255) << 16),
    t >= 2 && (i ^= (e.charCodeAt(s + 1) & 255) << 8),
    t >= 1 &&
      ((i ^= e.charCodeAt(s) & 255),
      (i = ((i & 65535) * 3432918353 + ((((i >>> 16) * 3432918353) & 65535) << 16)) & 4294967295),
      (i = (i << 15) | (i >>> 17)),
      (i = ((i & 65535) * 461845907 + ((((i >>> 16) * 461845907) & 65535) << 16)) & 4294967295),
      (o ^= i)),
    (o ^= e.length),
    (o ^= o >>> 16),
    (o = ((o & 65535) * 2246822507 + ((((o >>> 16) * 2246822507) & 65535) << 16)) & 4294967295),
    (o ^= o >>> 13),
    (o = ((o & 65535) * 3266489909 + ((((o >>> 16) * 3266489909) & 65535) << 16)) & 4294967295),
    (o ^= o >>> 16),
    o >>> 0
  );
}
function T(e, n) {
  let r = new Set(e);
  return (r.add("on"), r.add("off"), { variants: [...r], value: n });
}
var O = {};
function ee(e) {
  return O[e];
}
function L(e) {
  let n = {};
  for (let r in e) {
    let t = e[r];
    if (typeof t == "object") ((n[r] = t.value), (O[r] = t.variants));
    else if (typeof t == "string") n[r] = t;
    else throw Error(`Invalid experiment value: ${t}`);
  }
  return n;
}
var u = L({
    addViewBox: "off",
    advancedAgentControls: "off",
    advancedHostingFirewall: "on",
    "agent-2026-w49": "off",
    "agent-2026-w50": "off",
    agentActivationOffers: "off",
    agentAlphaModels: "on",
    agentAsyncCrdtPreload: "off",
    agentAutoLocalization: "off",
    agentBackendStorage: "on",
    agentBranchScriptApi: "on",
    agentChatDesktopNotifications: "off",
    agentChatSuggestions: "off",
    agentComments: "on",
    agentContextRow: "on",
    agentControls: "on",
    agentCRDTChangelog: "on",
    agentCustomCode: "on",
    agentFollow: "off",
    agentFramerConvertTriggers: "off",
    agentGeneratedShaders: "on",
    agentGPT6SolLunaViaOpenRouter: "off",
    agenticAnalyticsV2: "off",
    agentIntegrationProfound: "on",
    agentIntegrations: "on",
    agentLazyEvalExportBase: "on",
    agentLiveSiteSettings: "off",
    agentLocalization: "on",
    agentModelSpecificChecklist: "on",
    agentNewProjectPrompt: "off",
    agentNodeAttributeChangeTracking: "off",
    agentPdfReading: "off",
    agentProjectMembers: "off",
    agentRating: "off",
    agentRichTextFontsFromDocument: "off",
    agentSettingsHosting: "off",
    agentSharedRichTextSchema: "on",
    agentStaticFiles: "off",
    agentStyleOnSelect: "on",
    agentTerraLunaViaOpenRouter: "on",
    agentUseAnthropicServerSideCompaction: "on",
    agentUseOpenAIResponsesAPI: "off",
    agentUseOpenAIResponsesWebSocket: "on",
    agentUseOpenAIServerSideCompaction: "on",
    agentVersionHistory: "off",
    agentVersionHistoryFollowup: "off",
    agentVideoVision: "on",
    agentWebSearch: "on",
    agentWorkerReleaseRawSnapshot: "off",
    aiCreditsOneTimeWithoutAddOn: "off",
    analyticsFunnelGroupBy: "off",
    apps: "off",
    appShortcutsWhileEditingText: "on",
    ariaProperties: "on",
    automations: "on",
    automationSetupSuggestions: "on",
    bandwidthBillingCycleUsage: "on",
    bandwidthV2AddOn: "on",
    branchCherryPickChanges: "on",
    branchDiscardChanges: "on",
    bringYourOwnBrowserMcpRelay: "off",
    canvasPerfImperativeCamera: "off",
    canvasPerfSkipSelectionPostProcess: "off",
    canvasRepeatSelection: "off",
    canvasSwitch: "off",
    canvasTreeCrdtDriver: "off",
    canvasTreeWeakHolding: "off",
    carouselEffect: "on",
    chatGPTPlan: "off",
    checkServerSideRouter: "on",
    clientModuleIds: "off",
    cmsDatabase: "off",
    cmsImageSizeBackfill: "off",
    cmsImageSizeBackfillCatchup: "off",
    cmsMultiplayerCursors: "on",
    cmsSandboxRpc: "on",
    cmsTablePlaceholderRow: "on",
    codeLinkPlugin: "off",
    codingAgentModelSelect: "off",
    collectionLocalModuleImportMapEntries: "off",
    commentsPushEvents: "on",
    componentRichTextContentOverlay: "on",
    componentSlotsAreChildNodes: "off",
    debugEditWhileLoadingRuntimeChecks: "off",
    deferContentManagementLoad: "off",
    deferNonVisibleModuleEvaluation: "off",
    disableHoverOnMobile: "off",
    dummyTest: "off",
    editorBarDisableFrameAncestorsSecurity: "off",
    externalVectorIcons: "on",
    fastLargeSelection: "on",
    fastPreview: "off",
    fastPreviewLazy: "off",
    formRequiredFieldSchema: "off",
    granularPermissions: "off",
    harness2: "on",
    hideNestedLinkWarnings: "on",
    imageGeneration: "off",
    importMapPruning: "off",
    improvedCMSRichTextStyling: "off",
    inAppBrowserSignInHelp: "off",
    jsonRichTextStorage: T(["cms", "canvas,cms", "agent,canvas,cms"], "canvas,cms"),
    keepSVGViewBox: "off",
    layersVirtualization: "on",
    layoutScroll: "on",
    lazyAgentModule: "on",
    lazySiteSettings: "off",
    lazyValueUniques: "off",
    liveZoomStepScaleFactor: "on",
    localCacheSyncWorker: "on",
    localizationProgressSummaries: "off",
    localizedLinks: "off",
    locationControl: "off",
    locationTriggerConditions: "on",
    manageBandwidthAddOn: "on",
    mcpDocRecipes: "off",
    mobileAgentChat: "off",
    moduleSaveCache: "off",
    objectVariables: "off",
    paneEdgeDoubleClickReset: "on",
    passkeys: "off",
    pasteStyleMatching: "off",
    pathRadiusSmoothing: "on",
    phoneDomainsPage: "on",
    phonePlansPage: "on",
    preloadLoaderScheduling: "on",
    preventVariableDeletion: "on",
    previewAgentPanel: "off",
    previewSharing: "off",
    prioritizeFirstInitializedModulesUpdate: "off",
    projectAuditSkill: "off",
    publishingRecoveryProgress: "off",
    publishPopoverBeforeChecks: "off",
    publishStaleModuleErrors: "off",
    quietCanvasImageUploads: "off",
    raindropSelfDiagnostics: "on",
    rebaseBranches: "off",
    recoverStaleModules: T(["withPagesAndTemplates"], "off"),
    richTextVideoModule: "on",
    sanitizeCodeComponentControlValues: "off",
    scopedComponentElementIds: "on",
    scrollRestoration: "on",
    sharedEnums: "off",
    shopifyIntegration: "off",
    siteAuthRoutes: "off",
    skipValueDedupeScan: "off",
    slackChannelInvite: "off",
    smartComponentResolvesOwnDefaults: "on",
    ssgTreeShakeBarrelImports: "off",
    storePropertyControlsBeforePublish: "off",
    textBalanceRequiresWrap: "off",
    transientLocalModuleTreeData: "off",
    translateAllProgressToast: "on",
    translationTransforms: "off",
    treeStateGroundId: "off",
    ultrafastOpenAI: "on",
    unifiedStackActions: "on",
    usdForInitialCheckout: "off",
    warnDeletedCollections: "off",
    workspaceBandwidthProjectView: "off",
    workspaceSkills: "on",
    yieldOnTap: "off",
    yieldThirdPartyScripts: "on",
  }),
  z = [
    "agentIntegrationProfound",
    "agentIntegrations",
    "canvasTreeCrdtDriver",
    "canvasTreeWeakHolding",
    "cmsDatabase",
    "cmsSandboxRpc",
    "deferContentManagementLoad",
    "deferNonVisibleModuleEvaluation",
    "fastPreview",
    "formRequiredFieldSchema",
    "granularPermissions",
    "jsonRichTextStorage",
    "lazyAgentModule",
    "lazySiteSettings",
    "moduleSaveCache",
  ];
function ne(e) {
  return z.includes(e);
}
var S = {
    agentAsyncCrdtPreload: "on",
    agentChatDesktopNotifications: "on",
    agentPdfReading: "on",
    agentProjectMembers: "on",
    agentRichTextFontsFromDocument: "on",
    agentStaticFiles: "on",
    agentVersionHistory: "on",
    agentWorkerReleaseRawSnapshot: "on",
    bringYourOwnBrowserMcpRelay: "on",
    canvasPerfImperativeCamera: "on",
    canvasPerfSkipSelectionPostProcess: "on",
    cmsImageSizeBackfill: "on",
    cmsImageSizeBackfillCatchup: "on",
    codeLinkPlugin: "on",
    codingAgentModelSelect: "on",
    debugEditWhileLoadingRuntimeChecks: "on",
    deferNonVisibleModuleEvaluation: "on",
    fastPreview: "on",
    fastPreviewLazy: "on",
    formRequiredFieldSchema: "on",
    jsonRichTextStorage: "agent,canvas,cms",
    mcpDocRecipes: "on",
    pasteStyleMatching: "on",
    prioritizeFirstInitializedModulesUpdate: "on",
    quietCanvasImageUploads: "on",
    recoverStaleModules: "withPagesAndTemplates",
    ssgTreeShakeBarrelImports: "on",
    warnDeletedCollections: "on",
    yieldOnTap: "on",
  },
  k = {
    addViewBox: "on",
    "agent-2026-w49": "on",
    "agent-2026-w50": "on",
    agentFramerConvertTriggers: "on",
    agenticAnalyticsV2: "on",
    agentLiveSiteSettings: "on",
    agentSettingsHosting: "on",
    agentVersionHistoryFollowup: "on",
    canvasRepeatSelection: "on",
    canvasTreeCrdtDriver: "on",
    clientModuleIds: "on",
    cmsDatabase: "on",
    disableHoverOnMobile: "on",
    imageGeneration: "on",
    localizedLinks: "on",
    mobileAgentChat: "on",
    moduleSaveCache: "on",
    passkeys: "on",
    projectAuditSkill: "on",
    publishPopoverBeforeChecks: "on",
    textBalanceRequiresWrap: "on",
    translationTransforms: "on",
    workspaceBandwidthProjectView: "on",
  },
  I = {
    agentActivationOffers: { sample: 1, scope: "User", includeEnterprise: !1, variant: "on" },
    agentAsyncCrdtPreload: {
      sample: 1,
      scope: "User",
      includeEnterprise: !0,
      dependencies: ["agentRichTextFontsFromDocument", "agentWorkerReleaseRawSnapshot"],
      variant: "on",
    },
    agentChatSuggestions: { sample: 0.95, scope: "User", includeEnterprise: !1, variant: "on" },
    agentFramerConvertTriggers: {
      sample: 1,
      scope: "Team",
      includeEnterprise: !0,
      channels: ["beta", "stable"],
      variant: "on",
    },
    agenticAnalyticsV2: {
      sample: 1,
      scope: "Team",
      includeEnterprise: !0,
      channels: ["beta", "stable"],
      variant: "on",
    },
    agentNewProjectPrompt: { sample: 0.5, scope: "User", includeEnterprise: !1, variant: "on" },
    aiCreditsOneTimeWithoutAddOn: {
      sample: 0,
      scope: "User",
      includeEnterprise: !1,
      variant: "on",
    },
    cmsDatabase: {
      sample: 0,
      scope: "Project",
      includeEnterprise: !1,
      dependencies: {
        cmsImageSizeBackfill: "on",
        cmsImageSizeBackfillCatchup: "on",
        cmsSandboxRpc: "on",
        fastPreview: "on",
        warnDeletedCollections: "on",
      },
      variant: "on",
    },
    cmsImageSizeBackfill: {
      sample: 1,
      scope: "Project",
      includeEnterprise: !0,
      channels: ["stable"],
      variant: "on",
    },
    cmsImageSizeBackfillCatchup: {
      sample: 1,
      scope: "Project",
      includeEnterprise: !0,
      channels: ["stable"],
      dependencies: { cmsImageSizeBackfill: "on" },
      variant: "on",
    },
    deferNonVisibleModuleEvaluation: {
      sample: 0.5,
      scope: "Project",
      includeEnterprise: !1,
      channels: ["stable"],
      variant: "on",
    },
    imageGeneration: {
      sample: 1,
      scope: "Team",
      includeEnterprise: !0,
      channels: ["beta", "stable"],
      variant: "on",
    },
    inAppBrowserSignInHelp: { sample: 0.5, scope: "Visitor", includeEnterprise: !0, variant: "on" },
    jsonRichTextStorage: {
      sample: 0.1,
      scope: "Project",
      includeEnterprise: !1,
      channels: ["stable"],
      variant: "agent,canvas,cms",
    },
    mcpDocRecipes: {
      sample: 0.5,
      scope: "User",
      includeEnterprise: !1,
      channels: ["stable"],
      variant: "on",
    },
    mobileAgentChat: {
      sample: 1,
      scope: "User",
      includeEnterprise: !1,
      channels: ["beta", "stable"],
      variant: "on",
    },
    prioritizeFirstInitializedModulesUpdate: {
      sample: 1,
      scope: "User",
      includeEnterprise: !0,
      channels: ["stable"],
      variant: "on",
    },
    slackChannelInvite: { sample: 1, scope: "User", includeEnterprise: !1, variant: "on" },
    storePropertyControlsBeforePublish: [
      { sample: 1, scope: "Project", includeEnterprise: !1, channels: ["beta"], variant: "on" },
      { sample: 0.5, scope: "Project", includeEnterprise: !1, channels: ["stable"], variant: "on" },
    ],
    usdForInitialCheckout: { sample: 0.5, scope: "User", includeEnterprise: !1, variant: "on" },
    warnDeletedCollections: {
      sample: 1,
      scope: "Project",
      includeEnterprise: !0,
      channels: ["stable"],
      variant: "on",
    },
  };
var A = (e) => {
    let n = document.cookie.match("(^|;) ?" + e + "=([^;]*)(;|$)");
    return n ? n[2] : null;
  },
  oe = (e, n, r, { secure: t, samesite: a, document: o = window.document } = {}) => {
    let s = new Date(Date.now() + 864e5 * r),
      i = [];
    (i.push([encodeURIComponent(e), encodeURIComponent(n)]),
      i.push(["path", "/"]),
      i.push(["expires", s.toUTCString()]),
      t && i.push(["secure", null]),
      a && i.push(["samesite", a]),
      (o.cookie = i.map(([f, l]) => (l === null ? f : `${f}=${l}`)).join(";")));
  };
var G = 4294967296,
  c = {
    ids: { Project: null, Team: null, User: null, Visitor: null },
    isEnterprise: { Project: null, Team: null, User: null, Visitor: null },
    channel: null,
  };
function j(e) {
  let n = e.license.type === "enterpriseSite";
  ((c.isEnterprise.Project = n),
    (c.ids.Project = e.id),
    (c.isEnterprise.Team = e.spaceId ? n : null),
    (c.ids.Team = e.spaceId || null));
}
function V(e) {
  ((c.isEnterprise.User = e.spaces.some((n) => n.license?.type === "enterprise")),
    (c.ids.User = e.id));
}
function U(e) {
  ((c.isEnterprise.Visitor = !1), (c.ids.Visitor = e));
}
function N(e) {
  c.channel = e;
}
function W(e, { sample: n, scope: r, variant: t, includeEnterprise: a, channels: o }) {
  if (o)
    if (c.channel) {
      if (!o.includes(c.channel)) return !1;
    } else return !1;
  let s = c.ids[r],
    i = c.isEnterprise[r];
  if (x(s) || x(i) || (!a && i)) return !1;
  let f = n * G;
  return P(`${e}:${t}:${s}`) < f;
}
function D(e = I) {
  let n = {};
  return (
    Object.keys(e).forEach((r) => {
      if (!e[r]) return;
      let t = g(e[r]) ? e[r] : [e[r]];
      for (let a of t) {
        if (!W(r, a)) continue;
        n[r] = a.variant;
        let o = a.dependencies ?? [];
        if (g(o)) for (let s of o) n[s] = a.variant;
        else Object.assign(n, o);
        break;
      }
    }),
    n
  );
}
var M = { fastPreview: "on" };
function B() {
  return R() ? M : {};
}
if (typeof window < "u") {
  let { framerUser: e } = window;
  e && V(e);
  let n = typeof document < "u" ? A("visitor_id") : null;
  n && U(n);
  let r = d(window);
  r && N(r.channel);
  let t = "framerProject" in window ? window.framerProject : void 0;
  if (m(t) && p(t.id) && t.id && m(t.license)) {
    let { type: a } = t.license;
    if (p(a) && b(a)) {
      let o = m(t.space) && p(t.space.id) ? t.space.id.trim() : void 0;
      j({ id: t.id, license: { type: a }, spaceId: o });
    }
  }
}
var v = new C(Z());
v.update(F());
var q = [
  "agentSharedRichTextSchema",
  "agentLazyEvalExportBase",
  "agentWorkerReleaseRawSnapshot",
  "agentRichTextFontsFromDocument",
  "agentAsyncCrdtPreload",
];
function Ee() {
  let e = {};
  for (let n of q) e[`experiment_${n}`] = v.isOn(n);
  return e;
}
function E() {
  if (typeof window > "u") return "experiments";
  let e = d(window)?.channel;
  return e ? `experiments-${e}` : "experiments";
}
function w() {
  let e = {};
  if (typeof window > "u") return {};
  let n = d(window);
  if (!n) return e;
  let { channel: r, override: t } = n,
    a = t === "tunnel" && y.isDevelopment;
  return (
    (r === "alpha" || r === "local" || a) && Object.assign(e, S, k),
    r === "beta" && Object.assign(e, S),
    e
  );
}
function K() {
  let e = {};
  try {
    let n = JSON.parse(localStorage[E()] || "{}");
    Object.assign(e, n);
  } catch {}
  return e;
}
function $() {
  if (typeof window > "u") return {};
  if (!J(window)) return {};
  try {
    return JSON.parse(window.experiments);
  } catch {}
  return {};
}
function J(e) {
  return "experiments" in e && p(e.experiments);
}
function _() {
  let e = {};
  if (typeof window > "u") return {};
  for (let n of new URLSearchParams(window?.location.search).getAll("experiment")) {
    let [r, t = "on"] = n.split("=");
    e[r] = t;
  }
  return e;
}
function Y() {
  let e = _();
  try {
    let n = { ...JSON.parse(sessionStorage.getItem("experiments") || "{}"), ...e };
    return (
      Object.keys(e).length > 0 && sessionStorage.setItem("experiments", JSON.stringify(n)),
      n
    );
  } catch {
    return e;
  }
}
function Z() {
  return { ...u, ...w(), ...B() };
}
function we({ resetStorage: e, resetSession: n } = {}) {
  if (!(typeof window > "u")) {
    if ((e && localStorage.removeItem(E()), n)) {
      sessionStorage.removeItem("experiments");
      let r = new URL(window.location.href);
      (r.searchParams.delete("experiment"),
        window.history.replaceState(window.history.state, "", r.href));
    }
    v.update({ ...u, ...F() });
  }
}
function F() {
  return { ...D(), ...w(), ...B(), ...K(), ...$(), ...Y() };
}
typeof window < "u" && window.localStorage.removeItem("useThemeLogo");
function be(e) {
  let n = E(),
    r = {};
  try {
    r = JSON.parse(localStorage[n] || "{}");
  } catch {}
  let t = { ...r, ...e },
    a = { ...u, ...w() };
  for (let o of h(t)) {
    let s = a[o],
      i = M[o] ?? s;
    t[o] === s && t[o] === i && delete t[o];
  }
  try {
    (Object.keys(t).length === 0
      ? localStorage.removeItem(n)
      : localStorage.setItem(n, JSON.stringify(t)),
      Q(h(e)));
  } catch {}
}
function Q(e) {
  if (typeof window > "u") return;
  try {
    let t = JSON.parse(sessionStorage.getItem("experiments") || "{}");
    for (let a of e) delete t[a];
    Object.keys(t).length === 0
      ? sessionStorage.removeItem("experiments")
      : sessionStorage.setItem("experiments", JSON.stringify(t));
  } catch {}
  let n = new URL(window.location.href),
    r = n.searchParams.getAll("experiment").filter((t) => !e.some((a) => a === t.split("=")[0]));
  n.searchParams.delete("experiment");
  for (let t of r) n.searchParams.append("experiment", t);
  window.history.replaceState(window.history.state, "", n.href);
}
export {
  ee as a,
  u as b,
  ne as c,
  S as d,
  k as e,
  I as f,
  A as g,
  oe as h,
  P as i,
  v as j,
  Ee as k,
  Z as l,
  we as m,
  be as n,
};
//# sourceMappingURL=chunk-NUYGXFFU.mjs.map
