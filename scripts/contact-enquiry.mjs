import { A as React } from "./vendor/react.CH8lQWY-.mjs";
import { trackEnquirySuccess } from "./analytics.mjs";

// The approved delivery endpoint will receive the JSON fields in enquiryPayload.
const enquiryEndpoint = undefined;

export const instagramUrl = "https://www.instagram.com/masshawevents/";

export function enquiryPayload(form) {
  const data = new FormData(form);
  const value = (name) => String(data.get(name) ?? "").trim();
  return {
    name: value("Name"),
    email: value("Email"),
    phone: value("Phone"),
    eventDate: value("Event date") || null,
    categories: Array.from(data.keys())
      .filter((name) => name.startsWith("Event: "))
      .map((name) => value(name)),
    budget: value("Budget") || null,
    requirements: value("Message"),
  };
}

export function useEnquirySubmission() {
  const [state, setState] = React.useState("idle");
  const submitted = React.useRef(false);

  async function submit(event) {
    event.preventDefault();
    event.stopPropagation();
    if (!enquiryEndpoint || submitted.current) return;

    submitted.current = true;
    setState("pending");
    const form = event.currentTarget;
    try {
      const response = await fetch(enquiryEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(enquiryPayload(form)),
        redirect: "error",
      });
      if (!response.ok) throw new Error("Enquiry delivery failed");
      trackEnquirySuccess(form);
      setState("success");
    } catch {
      submitted.current = false;
      setState("error");
    }
  }

  const status = state === "error"
    ? "The enquiry could not be sent. Please try again or message @masshawevents."
    : "";

  return { available: Boolean(enquiryEndpoint), state, submit, status };
}

export function submitEnquiryOnEnter(event) {
  if (event.key !== "Enter") return;
  event.stopPropagation();
  if (event.nativeEvent.isComposing) return;

  const field = event.target;
  const isSubmitButton = field instanceof HTMLButtonElement && field.type === "submit";
  const isSingleLineField = field instanceof HTMLInputElement
    && ["text", "email", "tel"].includes(field.type);
  if (!isSingleLineField && !isSubmitButton) return;

  event.preventDefault();
  if (!enquiryEndpoint || event.repeat) return;
  event.currentTarget.requestSubmit(isSubmitButton ? field : undefined);
}

export function EnquiryAction({ available, state }) {
  const label = { pending: "Sending enquiry", success: "Enquiry received" }[state] ?? "Send enquiry";

  return React.createElement(
    "button",
    {
      className: "masshaw-enquiry-cta",
      type: "submit",
      disabled: !available || state === "pending" || state === "success",
    },
    label,
    React.createElement("svg", {
      "aria-hidden": true,
      width: 16,
      height: 16,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.6,
      strokeLinecap: "round",
      strokeLinejoin: "round",
    }, React.createElement("path", { d: "M4 12h15m-6-6 6 6-6 6" })),
  );
}

export const contactEnquiryStyles = [
  ".framer-D0hAW .masshaw-contact-chip { flex: none; height: auto; position: relative; width: auto; }",
  ".framer-D0hAW .framer-1jwxexk { min-width: 0; max-width: 100%; white-space: normal; }",
  `.framer-D0hAW .masshaw-enquiry-cta {
    display: inline-flex;
    box-sizing: border-box;
    flex: none;
    align-items: center;
    justify-content: center;
    gap: 10px;
    width: max-content;
    max-width: 100%;
    height: 50px;
    padding: 0 20px;
    border: 0;
    border-radius: var(--masshaw-radius, 4px);
    background-color: #B2D96B;
    color: #0B0D0A;
    font: 500 16px/1.2 "About Inter Display", "Inter Display", Inter, sans-serif;
    text-decoration: none;
    cursor: pointer;
    transition: background-color 180ms ease;
  }`,
  ".framer-D0hAW .masshaw-enquiry-cta svg { flex: none; transition: transform 180ms ease; }",
  ".framer-D0hAW .masshaw-enquiry-cta:focus-visible { outline: 2px solid #B2D96B; outline-offset: 4px; }",
  ".framer-D0hAW .masshaw-enquiry-cta:disabled { cursor: not-allowed; }",
  `@media (hover: hover) {
    .framer-D0hAW .masshaw-enquiry-cta:hover:not(:disabled) { background-color: #C0E180; }
    .framer-D0hAW .masshaw-enquiry-cta:hover:not(:disabled) svg { transform: translateX(3px); }
  }`,
  `@media (prefers-reduced-motion: reduce) {
    .framer-D0hAW .masshaw-enquiry-cta, .framer-D0hAW .masshaw-enquiry-cta svg { transition: none; }
    .framer-D0hAW .masshaw-enquiry-cta:hover:not(:disabled) svg { transform: none; }
  }`,
  // Hide the native segments as a unit while the empty field shows its label.
  ".framer-D0hAW .masshaw-event-date:not(:focus-within) .framer-form-input-empty { opacity: 0; }",
  ".framer-D0hAW .masshaw-date-placeholder { display: none; pointer-events: none; }",
  ".framer-D0hAW .masshaw-event-date:not(:focus-within) .framer-form-input-empty + .masshaw-date-placeholder { position: absolute; inset: 0; display: flex; align-items: center; padding: var(--framer-input-padding); color: var(--framer-input-placeholder-color); font-family: var(--framer-input-font-family); font-size: var(--framer-input-font-size); font-weight: var(--framer-input-font-weight); letter-spacing: var(--framer-input-font-letter-spacing); line-height: var(--framer-input-font-line-height); }",
];

export function EnquiryInput({
  className,
  "data-framer-name": framerName,
  placeholder,
  type,
  ...attributes
}) {
  const [value, setValue] = React.useState("");
  const isDate = type === "date";
  const empty = !value;
  const wrapperClass = [
    "framer-form-text-input framer-form-input-wrapper",
    className,
    type === "text" ? "framer-form-text-input-type" : "",
    isDate ? "masshaw-event-date" : "",
  ].filter(Boolean).join(" ");

  return React.createElement(
    "div",
    { className: wrapperClass, "data-framer-name": framerName },
    React.createElement("input", {
      ...attributes,
      type,
      placeholder,
      value,
      className: empty ? "framer-form-input framer-form-input-empty" : "framer-form-input",
      onChange: (event) => setValue(event.target.value),
      onClick: isDate ? openDatePicker : undefined,
    }),
    isDate && React.createElement("span", {
      className: "masshaw-date-placeholder",
      "aria-hidden": true,
    }, placeholder),
  );
}

function openDatePicker(event) {
  try {
    event.currentTarget.showPicker?.();
  } catch {
    // The native date field remains editable when the picker is unavailable.
  }
}
