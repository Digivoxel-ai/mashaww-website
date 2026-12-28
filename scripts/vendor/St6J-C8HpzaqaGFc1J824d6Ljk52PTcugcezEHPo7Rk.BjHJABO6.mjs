import { t as e } from "./rolldown-runtime.CsN_8e7u.mjs";
import {
  F as t,
  M as n,
  T as r,
  c as i,
  j as a,
  l as ee,
  m as o,
  s,
  u as c,
  w as te,
  x as ne,
} from "./react.CH8lQWY-.mjs";
import {
  A as l,
  C as u,
  Ct as d,
  Et as re,
  L as f,
  O as p,
  R as m,
  St as h,
  T as g,
  W as _,
  a as v,
  b as ie,
  d as y,
  et as b,
  ft as x,
  gt as ae,
  ht as oe,
  i as S,
  l as se,
  lt as ce,
  st as le,
  u as C,
  ut as ue,
} from "./framer.qSYtVn4T.mjs";
import { S as w, a as de, r as fe, t as pe } from "./motion.BX11JWkk.mjs";
import {
  _ as me,
  b as T,
  c as E,
  l as D,
  s as he,
  u as O,
  v as ge,
  y as _e,
} from "./toplevel-deps.mUirbRft.mjs";
import {
  a as ve,
  c as ye,
  i as k,
  n as be,
  o as xe,
  r as Se,
  s as A,
  t as j,
} from "./Contact.BTvZOEqA.mjs";
import { n as we, r as Te } from "./vitrpl4WO.Bqe9OPvf.mjs";
import {
  contactEnquiryStyles,
  EnquiryAction,
  EnquiryFeedback,
  EnquiryInput,
  FieldError,
  HoneypotField,
  IndianPhoneInput,
  instagramUrl,
  OtherEventInput,
  submitEnquiryOnEnter,
  useEnquirySubmission,
} from "../contact-enquiry.mjs";

const eventCategories = [
  ["Event Management", "framer-1xd8ag0-container", "Z9ySglP4g"],
  ["Live Production", "framer-1k0jd3z-container", "unKKutind"],
  ["Concerts & Entertainment", "framer-tw0pmz-container", "ZsyDbYHPX"],
  ["Corporate Events", "framer-wxzq7e-container", "wIOnUGP9h"],
  ["Weddings & Social Celebrations", "framer-ieomfx-container", "eswaR_1jG"],
  ["Advertising & Promotions", "masshaw-contact-chip", "masshaw-advertising"],
  ["Other", "masshaw-contact-chip", "masshaw-other"],
];

const eventBudgets = [
  ["Under ₹1 lakh", "framer-12ay2pl-container", "yolZlywHA"],
  ["₹1–5 lakhs", "framer-n2jipo-container", "ixxrhOELx"],
  ["₹5–10 lakhs", "framer-1oyfzpx-container", "RyPgOSPOa"],
  ["₹10 lakhs+", "framer-gxviyy-container", "VJHVGO4kx"],
  ["To be discussed", "masshaw-contact-chip", "masshaw-budget-discussion"],
];

const intro = "Tell us what you’re planning.\nLet’s bring your event to life.";
const phonePattern = String.raw` *\+?(?:[ .\(\)\-]*[0-9]){7,15}[ \)]*`;

function enquiryOptions(options, variant, fieldName) {
  return options.map(([label, className, nodeId]) =>
    s(S, {
      height: 200,
      children: s(v, {
        className,
        nodeId,
        scopeId: "vitrpl4WO",
        children: s(A, {
          fieldName: fieldName(label),
          label,
          height: "100%",
          id: nodeId,
          layoutId: nodeId,
          variant,
          width: "100%",
        }),
      }),
    }, nodeId),
  );
}

var N, F, I, L, R, z, B, V, H, U, W, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (i(),
      _(),
      pe(),
      r(),
      ye(),
      xe(),
      be(),
      O(),
      T(),
      we(),
      (N = f(A)),
      (F = f(k)),
      (I = d(k, { nodeId: `Luuk87L9E`, override: Se, scopeId: `vitrpl4WO` })),
      (L = re(I, ve)),
      (R = f(j)),
      (z = {
        hxuTIxMP7: `(max-width: 809.98px)`,
        sQeoZ57nh: `(min-width: 810px) and (max-width: 1199.98px)`,
        um7RKIIXs: `(min-width: 1200px)`,
      }),
      (B = []),
      (V = `framer-D0hAW`),
      (H = {
        hxuTIxMP7: `framer-v-be6pw2`,
        sQeoZ57nh: `framer-v-5y7deu`,
        um7RKIIXs: `framer-v-1cffdcv`,
      }),
      (U = (e, t, n) => (e && t ? `position` : n)),
      (W = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (K = { Desktop: `um7RKIIXs`, Phone: `hxuTIxMP7`, Tablet: `sQeoZ57nh` }),
      (q = ({ value: e }) =>
        x()
          ? null
          : /*#__PURE__*/ s(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (J = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: K[r.variant] ?? r.variant ?? `um7RKIIXs`,
      })),
      (Y = /*#__PURE__*/ o(function (e, r) {
        let i = ne(null),
          o = r ?? i;
        const enquiry = useEnquirySubmission();
        const introText = intro;
        te();
        let { activeLocale: l, contentLocale: d, setLocale: re } = oe();
        le();
        let { style: f, className: m, layoutId: h, variant: g, ..._ } = J(e),
          b = n(() => Te({}, d), [d]);
        ae(b);
        let [x, pe] = ue(g, z, !1),
          T = p(V, me, he),
          E = a(y)?.isLayoutTemplate,
          D = !!a(de)?.transition?.layout,
          O = U(E, D);
        return (
          ce({}),
          /*#__PURE__*/ s(y.Provider, {
            value: {
              activeVariantId: x,
              humanReadableVariantMap: K,
              primaryVariantId: `um7RKIIXs`,
              variantClassNames: H,
            },
            children: /*#__PURE__*/ c(fe, {
              id: h ?? `vitrpl4WO`,
              children: [
                /*#__PURE__*/ s(q, { value: `html body { background: none; }` }),
                /*#__PURE__*/ s(w.div, {
                  ..._,
                  className: p(T, `framer-1cffdcv`, m),
                  ref: o,
                  style: { ...f },
                  children: /*#__PURE__*/ s(w.main, {
                    className: `framer-1d3l3d9`,
                    "data-framer-name": `Main`,
                    layout: O,
                    children: /*#__PURE__*/ s(`section`, {
                      className: `framer-1g1d6tk`,
                      "data-framer-name": `Section - Contact`,
                      children: /*#__PURE__*/ c(`div`, {
                        className: `framer-188kww1`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ c(`div`, {
                            className: `framer-1l4z1a7`,
                            "data-framer-name": `Heading Wrapper`,
                            children: [
                              /*#__PURE__*/ s(u, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ s(t, {
                                  children: /*#__PURE__*/ s(`h1`, {
                                    className: `framer-styles-preset-16vyte9`,
                                    "data-styles-preset": `Ux8syKjd1`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-alignment": `start`,
                                      "--framer-text-color": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                    },
                                    children: `Contact`,
                                  }),
                                }),
                                className: `framer-1gtrpog`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              /*#__PURE__*/ s(u, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ s(t, {
                                  children: /*#__PURE__*/ s(`p`, {
                                    className: `framer-styles-preset-16vyte9`,
                                    "data-styles-preset": `Ux8syKjd1`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-color": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                    },
                                    children: `Events & Advertising`,
                                  }),
                                }),
                                className: `framer-1cabp3p`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            ],
                          }),
                          /*#__PURE__*/ c(`div`, {
                            className: `framer-totwqs`,
                            "data-framer-name": `Brief Head`,
                            children: [
                              /*#__PURE__*/ s(u, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ s(t, {
                                  children: /*#__PURE__*/ s(`h2`, {
                                    className: `framer-styles-preset-14ejy6b`,
                                    "data-styles-preset": `J7b0_gC1G`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-alignment": `start`,
                                      "--framer-text-color": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                    },
                                    children: `Plan your next event.`,
                                  }),
                                }),
                                className: `framer-rkbody`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              /*#__PURE__*/ s(ie, {
                                breakpoint: x,
                                overrides: {
                                  hxuTIxMP7: {
                                    children: /*#__PURE__*/ s(t, {
                                      children: /*#__PURE__*/ s(`p`, {
                                        className: `framer-styles-preset-16vyte9`,
                                        "data-styles-preset": `Ux8syKjd1`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-alignment": `start`,
                                          "--framer-text-color": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                        },
                                        children: introText,
                                      }),
                                    }),
                                  },
                                },
                                children: /*#__PURE__*/ s(u, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ s(t, {
                                    children: /*#__PURE__*/ s(`p`, {
                                      className: `framer-styles-preset-16vyte9`,
                                      "data-styles-preset": `Ux8syKjd1`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                      },
                                      children: introText,
                                    }),
                                  }),
                                  className: `framer-k4v85g`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              }),
                            ],
                          }),
                          /*#__PURE__*/ s(se, {
                            className: `framer-1q19v6r`,
                            "data-border": !0,
                            "data-framer-name": `Event enquiry form`,
                            "aria-label": `Event enquiry`,
                            "aria-busy": enquiry.state === "pending" || undefined,
                            noValidate: !0,
                            onSubmitCapture: enquiry.submit,
                            onKeyDownCapture: submitEnquiryOnEnter,
                            nodeId: `CMFt96yMC`,
                            children: () =>
                              /*#__PURE__*/ c(ee, {
                                children: [
                                  /*#__PURE__*/ s(HoneypotField, {}),
                                  /*#__PURE__*/ c(`div`, {
                                    className: `framer-i6div4`,
                                    "data-framer-name": `Row - Name`,
                                    children: [
                                      /*#__PURE__*/ c(`label`, {
                                        className: `framer-tz9wfa`,
                                        "data-border": !0,
                                        "data-framer-name": `Field - Name`,
                                        children: [
                                          /*#__PURE__*/ s(u, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(t, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                className: `framer-styles-preset-16vyte9`,
                                                "data-styles-preset": `Ux8syKjd1`,
                                                dir: `auto`,
                                                style: {
                                                  "--framer-text-color": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                                },
                                                children: `Full name`,
                                              }),
                                            }),
                                            className: `framer-7jk3x6`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                          /*#__PURE__*/ s(EnquiryInput, {
                                            className: `framer-8nwfc5`,
                                            "data-framer-name": `Name Input`,
                                            name: `Name`,
                                            placeholder: `Your name`,
                                            required: !0,
                                            type: `text`,
                                            autoComplete: `name`,
                                            maxLength: 120,
                                            onUserChange: () => enquiry.handleFieldInput(`name`),
                                          }),
                                          /*#__PURE__*/ s(FieldError, { message: enquiry.fieldErrors.name }),
                                        ],
                                      }),
                                      /*#__PURE__*/ c(`div`, {
                                        className: `framer-1o1udsh`,
                                        "data-border": !0,
                                        "data-framer-name": `Field - Email`,
                                        children: [
                                          /*#__PURE__*/ s(`label`, {
                                            htmlFor: `contact-email-input`,
                                            style: { display: `contents`, cursor: `text` },
                                            children: /*#__PURE__*/ s(u, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(t, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-16vyte9`,
                                                  "data-styles-preset": `Ux8syKjd1`,
                                                  dir: `auto`,
                                                  style: {
                                                    "--framer-text-color": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                                  },
                                                  children: `Email address`,
                                                }),
                                              }),
                                              className: `framer-p389e`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                          /*#__PURE__*/ s(EnquiryInput, {
                                            className: `framer-txj0n0`,
                                            "data-framer-name": `Email Input`,
                                            id: `contact-email-input`,
                                            name: `Email`,
                                            placeholder: `you@example.com`,
                                            required: !0,
                                            type: `email`,
                                            autoComplete: `email`,
                                            maxLength: 254,
                                            onUserChange: () => enquiry.handleFieldInput(`email`),
                                          }),
                                          /*#__PURE__*/ s(FieldError, { message: enquiry.fieldErrors.email }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  /*#__PURE__*/ c(`div`, {
                                    className: `framer-1q2hm6d`,
                                    "data-framer-name": `Row - Phone and date`,
                                    children: [
                                      /*#__PURE__*/ c(`label`, {
                                        className: `framer-1aib1yq`,
                                        "data-border": !0,
                                        "data-framer-name": `Field - Phone`,
                                        children: [
                                          /*#__PURE__*/ s(u, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(t, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                className: `framer-styles-preset-16vyte9`,
                                                "data-styles-preset": `Ux8syKjd1`,
                                                dir: `auto`,
                                                style: {
                                                  "--framer-text-color": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                                },
                                                children: `Phone number`,
                                              }),
                                            }),
                                            className: `framer-pr28pn`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                          /*#__PURE__*/ s(IndianPhoneInput, {
                                            className: `framer-138xf84`,
                                            "data-framer-name": `Phone Input`,
                                            name: `Phone`,
                                            autoComplete: `tel-national`,
                                            required: !0,
                                            hasError: Boolean(enquiry.fieldErrors.phone),
                                            onUserChange: () => enquiry.handleFieldInput(`phone`),
                                          }),
                                          /*#__PURE__*/ s(FieldError, { message: enquiry.fieldErrors.phone }),
                                        ],
                                      }),
                                      /*#__PURE__*/ c(`label`, {
                                        className: `framer-15g1wbk`,
                                        "data-border": !0,
                                        "data-framer-name": `Field - Event date`,
                                        children: [
                                          /*#__PURE__*/ s(u, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(t, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                className: `framer-styles-preset-16vyte9`,
                                                "data-styles-preset": `Ux8syKjd1`,
                                                dir: `auto`,
                                                style: {
                                                  "--framer-text-color": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                                },
                                                children: `Expected event date`,
                                              }),
                                            }),
                                            className: `framer-q6om8w`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                          /*#__PURE__*/ s(EnquiryInput, {
                                            className: `framer-1vje5n`,
                                            "data-framer-name": `Event Date Input`,
                                            name: `Event date`,
                                            placeholder: `Select a date`,
                                            type: `date`,
                                            onUserChange: () => enquiry.handleFieldInput(`eventDate`),
                                          }),
                                          /*#__PURE__*/ s(FieldError, { message: enquiry.fieldErrors.eventDate }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-1doqvj2`,
                                    "data-framer-name": `Row - Need`,
                                    children: /*#__PURE__*/ c(`div`, {
                                      className: `framer-c6rng1`,
                                      "data-border": !0,
                                      "data-framer-name": `Field - Need`,
                                      children: [
                                        /*#__PURE__*/ s(u, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ s(t, {
                                            children: /*#__PURE__*/ s(`p`, {
                                              className: `framer-styles-preset-16vyte9`,
                                              "data-styles-preset": `Ux8syKjd1`,
                                              dir: `auto`,
                                              style: {
                                                "--framer-text-color": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                              },
                                              id: `contact-event-requirements`,
                                              children: `What are you planning?`,
                                            }),
                                          }),
                                          className: `framer-1s16qhk`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ c(`div`, {
                                          className: `framer-1e2rucj`,
                                          "data-framer-name": `Chips`,
                                          role: `group`,
                                          "aria-labelledby": `contact-event-requirements`,
                                          onChangeCapture: enquiry.handleCategoryChange,
                                          children: enquiryOptions(eventCategories, W(`oV8Ygbj8M`), (label) => `Event: ${label}`),
                                        }),
                                        /*#__PURE__*/ s(OtherEventInput, {
                                          visible: enquiry.otherSelected,
                                          value: enquiry.otherDescription,
                                          onChange: enquiry.handleOtherDescriptionChange,
                                          error: enquiry.fieldErrors.otherEventDescription,
                                        }),
                                        /*#__PURE__*/ s(FieldError, { message: enquiry.fieldErrors.categories }),
                                      ],
                                    }),
                                  }),
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-18ycytm`,
                                    "data-framer-name": `Row - Budget`,
                                    children: /*#__PURE__*/ c(`div`, {
                                      className: `framer-1cfd49d`,
                                      "data-border": !0,
                                      "data-framer-name": `Field - Budget`,
                                      children: [
                                        /*#__PURE__*/ s(u, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ s(t, {
                                            children: /*#__PURE__*/ s(`p`, {
                                              className: `framer-styles-preset-16vyte9`,
                                              "data-styles-preset": `Ux8syKjd1`,
                                              dir: `auto`,
                                              style: {
                                                "--framer-text-color": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                              },
                                              id: `contact-budget`,
                                              children: `Estimated budget (Optional)`,
                                            }),
                                          }),
                                          className: `framer-1uzv823`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ c(`div`, {
                                          className: `framer-zp04km`,
                                          "data-framer-name": `Chips`,
                                          role: `radiogroup`,
                                          "aria-labelledby": `contact-budget`,
                                          children: enquiryOptions(eventBudgets, W(`p8qA6ZhKc`), () => `Budget`),
                                        }),
                                      ],
                                    }),
                                  }),
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-1pozrao`,
                                    "data-framer-name": `Row - Message`,
                                    children: /*#__PURE__*/ c(`label`, {
                                      className: `framer-1oway43`,
                                      "data-border": !0,
                                      "data-framer-name": `Field - Message`,
                                      children: [
                                        /*#__PURE__*/ s(u, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ s(t, {
                                            children: /*#__PURE__*/ s(`p`, {
                                              className: `framer-styles-preset-16vyte9`,
                                              "data-styles-preset": `Ux8syKjd1`,
                                              dir: `auto`,
                                              style: {
                                                "--framer-text-color": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                              },
                                              children: `Tell us about your event`,
                                            }),
                                          }),
                                          className: `framer-1equwp4`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ s(C, {
                                          className: `framer-ksreho`,
                                          "data-framer-name": `Message Input`,
                                          inputName: `Message`,
                                          placeholder: `Share your event requirements...`,
                                          type: `textarea`,
                                        }),
                                        /*#__PURE__*/ s(FieldError, { message: enquiry.fieldErrors.requirements }),
                                      ],
                                    }),
                                  }),
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-8z4b39`,
                                    "data-framer-name": `Row - Send`,
                                    children: /*#__PURE__*/ c(`div`, {
                                      className: `framer-q2ar3g`,
                                      "data-border": !0,
                                      "data-framer-name": `Send Row`,
                                      children: [
                                        /*#__PURE__*/ s(EnquiryAction, {
                                          available: enquiry.available,
                                          state: enquiry.state,
                                        }),
                                        /*#__PURE__*/ s(EnquiryFeedback, {
                                          state: enquiry.state,
                                          status: enquiry.status,
                                          referenceId: enquiry.referenceId,
                                        }),
                                      ],
                                    }),
                                  }),
                                ],
                              }),
                          }),
                          /*#__PURE__*/ c(`div`, {
                            className: `framer-1ec57q6`,
                            "data-border": !0,
                            "data-framer-name": `Details`,
                            children: [
                              /*#__PURE__*/ c(`div`, {
                                className: `framer-1pxauva`,
                                "data-framer-name": `Write to us`,
                                children: [
                                  /*#__PURE__*/ s(u, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ s(t, {
                                      children: /*#__PURE__*/ s(`p`, {
                                        className: `framer-styles-preset-16vyte9`,
                                        "data-styles-preset": `Ux8syKjd1`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-color": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                        },
                                        children: `Connect with us`,
                                      }),
                                    }),
                                    className: `framer-3gv7ld`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ s(S, {
                                    height: 200,
                                    children: /*#__PURE__*/ s(v, {
                                      className: `framer-1f96thd-container`,
                                      "data-framer-name": `Copy Email`,
                                      name: `Copy Email`,
                                      nodeId: `Luuk87L9E`,
                                      rendersWithMotion: !0,
                                      scopeId: `vitrpl4WO`,
                                      children: /*#__PURE__*/ s(L, {
                                        height: `100%`,
                                        id: `Luuk87L9E`,
                                        k9Smrwc05: instagramUrl,
                                        layoutId: `Luuk87L9E`,
                                        name: `Copy Email`,
                                        u4uiL68KW: `@masshawevents`,
                                        variant: W(`WRU7FOM9o`),
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ c(`div`, {
                                className: `framer-1g33j2s`,
                                "data-framer-name": `Studio`,
                                children: [
                                  /*#__PURE__*/ s(u, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ s(t, {
                                      children: /*#__PURE__*/ s(`p`, {
                                        className: `framer-styles-preset-16vyte9`,
                                        "data-styles-preset": `Ux8syKjd1`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-color": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                        },
                                        children: `Location`,
                                      }),
                                    }),
                                    className: `framer-1gbma45`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ s(u, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ s(t, {
                                      children: /*#__PURE__*/ s(`p`, {
                                        className: `framer-styles-preset-16vyte9`,
                                        "data-styles-preset": `Ux8syKjd1`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-color": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                        },
                                        children: `Hyderabad, India`,
                                      }),
                                    }),
                                    className: `framer-11e807r`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ c(`div`, {
                                className: `framer-s1p8e`,
                                "data-framer-name": `Local time`,
                                children: [
                                  /*#__PURE__*/ s(u, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ s(t, {
                                      children: /*#__PURE__*/ s(`p`, {
                                        className: `framer-styles-preset-16vyte9`,
                                        "data-styles-preset": `Ux8syKjd1`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-color": `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                        },
                                        children: `Local time`,
                                      }),
                                    }),
                                    className: `framer-1uhwhn4`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ s(S, {
                                    children: /*#__PURE__*/ s(v, {
                                      className: `framer-1xxk4v6-container`,
                                      "data-code-component-plugin-id": `api`,
                                      "data-framer-name": `Local Time`,
                                      isAuthoredByUser: !0,
                                      name: `Local Time`,
                                      nodeId: `fympxLORU`,
                                      scopeId: `vitrpl4WO`,
                                      children: /*#__PURE__*/ s(j, {
                                        city: `Hyderabad`,
                                        dot: `var(--token-de8a898b-6e5c-428e-a93e-3e4f85ab4784)`,
                                        font: {
                                          fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                          fontSize: `14px`,
                                          fontStyle: `normal`,
                                          fontWeight: 600,
                                          letterSpacing: `-0.01em`,
                                          lineHeight: `1.3em`,
                                          textAlign: `left`,
                                        },
                                        height: `100%`,
                                        id: `fympxLORU`,
                                        layoutId: `fympxLORU`,
                                        name: `Local Time`,
                                        showStatus: false,
                                        text: `var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081)`,
                                        timeZone: `Asia/Kolkata`,
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                  }),
                }),
                /*#__PURE__*/ s(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (X = [
        ...contactEnquiryStyles,
        `.framer-D0hAW.framer-qta4rh, .framer-D0hAW .framer-qta4rh { display: block; }`,
        `.framer-D0hAW.framer-1cffdcv { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1200px; }`,
        `.framer-D0hAW .framer-1d3l3d9 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-D0hAW .framer-1g1d6tk { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 120px 44px 100px 44px; position: relative; width: 100%; }`,
        `.framer-D0hAW .framer-188kww1 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-D0hAW .framer-1l4z1a7, .framer-D0hAW .framer-totwqs { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; padding: 0px; position: relative; width: 100%; }`,
        `.framer-D0hAW .framer-1gtrpog, .framer-D0hAW .framer-11e807r, .framer-D0hAW .framer-bauwkg { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-D0hAW .framer-1cabp3p { flex: none; height: auto; opacity: 0.6; position: relative; white-space: pre; width: auto; }`,
        `.framer-D0hAW .framer-rkbody { flex: 1 0 0px; height: auto; position: relative; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; }`,
        `.framer-D0hAW .framer-k4v85g { flex: none; height: auto; opacity: 0.55; position: relative; white-space: pre-wrap; width: 360px; word-break: break-word; word-wrap: break-word; }`,
        `.framer-D0hAW .framer-1q19v6r { --border-bottom-width: 0px; --border-color: var(--token-1baed765-9a81-4889-b244-7d195e2226c1); --border-left-width: 1px; --border-right-width: 0px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-D0hAW .framer-i6div4, .framer-D0hAW .framer-1q2hm6d, .framer-D0hAW .framer-1doqvj2, .framer-D0hAW .framer-18ycytm, .framer-D0hAW .framer-1pozrao, .framer-D0hAW .framer-8z4b39 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-D0hAW .framer-tz9wfa, .framer-D0hAW .framer-1o1udsh, .framer-D0hAW .framer-1aib1yq, .framer-D0hAW .framer-15g1wbk { --border-bottom-width: 1px; --border-color: var(--token-1baed765-9a81-4889-b244-7d195e2226c1); --border-left-width: 0px; --border-right-width: 1px; --border-style: solid; --border-top-width: 0px; align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 18px; height: min-content; justify-content: flex-start; padding: 22px 28px 26px 28px; position: relative; width: 1px; }`,
        `.framer-D0hAW .framer-7jk3x6, .framer-D0hAW .framer-p389e, .framer-D0hAW .framer-pr28pn, .framer-D0hAW .framer-q6om8w, .framer-D0hAW .framer-1s16qhk, .framer-D0hAW .framer-1uzv823, .framer-D0hAW .framer-1equwp4, .framer-D0hAW .framer-1jwxexk, .framer-D0hAW .framer-3gv7ld, .framer-D0hAW .framer-1gbma45, .framer-D0hAW .framer-1uhwhn4 { flex: none; height: auto; opacity: 0.5; position: relative; white-space: pre; width: auto; }`,
        `.framer-D0hAW .framer-8nwfc5, .framer-D0hAW .framer-txj0n0, .framer-D0hAW .framer-138xf84, .framer-D0hAW .framer-1vje5n { --framer-input-focused-border-color: var(--token-0b7579e2-a5cf-41b6-81b9-e9ba380679a7); --framer-input-focused-border-style: solid; --framer-input-focused-border-width: 0px 0px 2px 0px; --framer-input-font-color: var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081); --framer-input-font-family: "Inter Display"; --framer-input-font-letter-spacing: -0.03em; --framer-input-font-line-height: 1.2em; --framer-input-font-size: 30px; --framer-input-font-weight: 600; --framer-input-icon-mask-image: none; --framer-input-padding: 0px 0px 6px 0px; --framer-input-placeholder-color: var(--token-1baed765-9a81-4889-b244-7d195e2226c1); flex: none; height: 48px; position: relative; width: 100%; }`,
        `.framer-D0hAW .framer-c6rng1, .framer-D0hAW .framer-1cfd49d, .framer-D0hAW .framer-1oway43 { --border-bottom-width: 1px; --border-color: var(--token-1baed765-9a81-4889-b244-7d195e2226c1); --border-left-width: 0px; --border-right-width: 1px; --border-style: solid; --border-top-width: 0px; align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 18px; height: min-content; justify-content: flex-start; padding: 22px 28px 26px 28px; position: relative; width: 100%; }`,
        `.framer-D0hAW .framer-1e2rucj, .framer-D0hAW .framer-zp04km { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: wrap; gap: 8px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-D0hAW .framer-1xd8ag0-container, .framer-D0hAW .framer-1k0jd3z-container, .framer-D0hAW .framer-tw0pmz-container, .framer-D0hAW .framer-wxzq7e-container, .framer-D0hAW .framer-ieomfx-container, .framer-D0hAW .framer-12ay2pl-container, .framer-D0hAW .framer-n2jipo-container, .framer-D0hAW .framer-1oyfzpx-container, .framer-D0hAW .framer-gxviyy-container, .framer-D0hAW .framer-a4q91e-container, .framer-D0hAW .framer-1f96thd-container, .framer-D0hAW .framer-1xxk4v6-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-D0hAW .framer-ksreho { --framer-input-focused-border-color: var(--token-0b7579e2-a5cf-41b6-81b9-e9ba380679a7); --framer-input-focused-border-style: solid; --framer-input-focused-border-width: 0px 0px 2px 0px; --framer-input-font-color: var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081); --framer-input-font-family: "Inter Display"; --framer-input-font-letter-spacing: -0.03em; --framer-input-font-line-height: 1.2em; --framer-input-font-size: 30px; --framer-input-font-weight: 600; --framer-input-icon-mask-image: none; --framer-input-padding: 0px 0px 6px 0px; --framer-input-placeholder-color: var(--token-1baed765-9a81-4889-b244-7d195e2226c1); flex: none; height: 120px; position: relative; width: 100%; }`,
        `.framer-D0hAW .framer-q2ar3g { --border-bottom-width: 1px; --border-color: var(--token-1baed765-9a81-4889-b244-7d195e2226c1); --border-left-width: 0px; --border-right-width: 1px; --border-style: solid; --border-top-width: 0px; align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; padding: 26px 28px 26px 28px; position: relative; width: 100%; }`,
        `.framer-D0hAW .framer-1ec57q6 { --border-bottom-width: 0px; --border-color: var(--token-ad177613-eb4b-4ea2-9fdf-acd896c930d3); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 24px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-D0hAW .framer-1pxauva, .framer-D0hAW .framer-1g33j2s, .framer-D0hAW .framer-s1p8e { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        ...ge,
        ...E,
        `.framer-D0hAW[data-border="true"]::after, .framer-D0hAW [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-D0hAW.framer-1cffdcv { width: 810px; } .framer-D0hAW .framer-1g1d6tk { padding: 110px 32px 120px 32px; } .framer-D0hAW .framer-tz9wfa, .framer-D0hAW .framer-1o1udsh, .framer-D0hAW .framer-1aib1yq, .framer-D0hAW .framer-15g1wbk, .framer-D0hAW .framer-c6rng1, .framer-D0hAW .framer-1cfd49d, .framer-D0hAW .framer-1oway43 { padding: 20px 24px 24px 24px; } .framer-D0hAW .framer-8nwfc5, .framer-D0hAW .framer-txj0n0, .framer-D0hAW .framer-138xf84, .framer-D0hAW .framer-1vje5n { --framer-input-font-size: 26px; height: 42px; } .framer-D0hAW .framer-ksreho { --framer-input-font-size: 26px; height: 110px; } .framer-D0hAW .framer-q2ar3g { padding: 22px 24px 22px 24px; }}`,
        `@media (max-width: 809.98px) { .framer-D0hAW.framer-1cffdcv { width: 390px; } .framer-D0hAW .framer-1g1d6tk { padding: 100px 18px 100px 18px; } .framer-D0hAW .framer-188kww1 { gap: 48px; } .framer-D0hAW .framer-totwqs { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 16px; justify-content: flex-start; } .framer-D0hAW .framer-rkbody, .framer-D0hAW .framer-1pxauva, .framer-D0hAW .framer-1g33j2s, .framer-D0hAW .framer-s1p8e { flex: none; width: 100%; } .framer-D0hAW .framer-k4v85g { width: 100%; } .framer-D0hAW .framer-i6div4, .framer-D0hAW .framer-1q2hm6d, .framer-D0hAW .framer-1doqvj2, .framer-D0hAW .framer-18ycytm, .framer-D0hAW .framer-1pozrao, .framer-D0hAW .framer-8z4b39 { flex-direction: column; } .framer-D0hAW .framer-tz9wfa, .framer-D0hAW .framer-1o1udsh, .framer-D0hAW .framer-1aib1yq, .framer-D0hAW .framer-15g1wbk { flex: none; gap: 14px; padding: 18px 18px 20px 18px; width: 100%; } .framer-D0hAW .framer-8nwfc5, .framer-D0hAW .framer-txj0n0, .framer-D0hAW .framer-138xf84, .framer-D0hAW .framer-1vje5n { --framer-input-font-size: 22px; height: 36px; } .framer-D0hAW .framer-c6rng1, .framer-D0hAW .framer-1cfd49d, .framer-D0hAW .framer-1oway43 { gap: 14px; padding: 18px 18px 20px 18px; } .framer-D0hAW .framer-ksreho { --framer-input-font-size: 22px; height: 100px; } .framer-D0hAW .framer-q2ar3g { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 14px; justify-content: flex-start; padding: 20px 18px 22px 18px; } .framer-D0hAW .framer-1ec57q6 { flex-direction: column; gap: 28px; }}`,
      ]),
      (Z = h(Y, X, `framer-D0hAW`)),
      (Z.displayName = `Contact`),
      (Z.defaultProps = { height: 2241, width: 1200 }),
      g(
        Z,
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
          ...N,
          ...F,
          ...R,
          ...m(_e),
          ...m(D),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (Z.loader = {
        load: (e, t) => b([() => l(A, {}, t), () => l(k, {}, t)], t),
      }),
      (Q = {
        exports: {
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          default: {
            type: `reactComponent`,
            name: `Framervitrpl4WO`,
            slots: [],
            annotations: {
              framerImmutableVariables: `true`,
              framerIntrinsicHeight: `2241`,
              framerAcceptsLayoutTemplate: `true`,
              framerComponentViewportWidth: `true`,
              framerContractVersion: `1`,
              framerScrollSections: `false`,
              framerAutoSizeImages: `true`,
              framerDisplayContentsDiv: `false`,
              framerLayoutTemplateFlowEffect: `true`,
              framerIntrinsicWidth: `1200`,
              framerColorSyntax: `true`,
              framerResponsiveScreen: `true`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"sQeoZ57nh":{"layout":["fixed","auto"]},"hxuTIxMP7":{"layout":["fixed","auto"]}}}`,
            },
          },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
$();
export { Q as __FramerMetadata__, Z as default, B as queryParamNames };
//# sourceMappingURL=St6J-C8HpzaqaGFc1J824d6Ljk52PTcugcezEHPo7Rk.BjHJABO6.mjs.map
