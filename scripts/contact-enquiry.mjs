import { A as React } from "./vendor/react.CH8lQWY-.mjs";
import { trackEnquirySuccess } from "./analytics.mjs";

const DEFAULT_API_BASE = "/api";

export const instagramUrl = "https://www.instagram.com/masshawevents/";

const ALLOWED_CATEGORIES = new Set([
  "Event Management",
  "Live Production",
  "Concerts & Entertainment",
  "Corporate Events",
  "Weddings & Social Celebrations",
  "Advertising & Promotions",
  "Other",
]);

const NAME_RE = /^[\p{L}\p{M}][\p{L}\p{M}\s.'\-]*$/u;
const EMAIL_BASIC_RE = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i;
const DOMAIN_LABEL_RE = /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i;
const TLD_RE = /^[a-z]{2,24}$/i;

function getApiBase() {
  if (typeof window !== "undefined" && typeof window.MASSHAW_ENQUIRY_API_BASE === "string") {
    const custom = window.MASSHAW_ENQUIRY_API_BASE.trim().replace(/\/+$/, "");
    if (custom) return custom;
  }
  return DEFAULT_API_BASE;
}

function generateIdempotencyKey() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `msw-${Date.now()}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;
}

function todayIstDate() {
  try {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

export function validateName(raw) {
  const value = String(raw ?? "").trim().replace(/\s+/g, " ");
  if (!value) return { ok: false, error: "Please enter your full name." };
  if (value.length < 2 || value.length > 120) {
    return { ok: false, error: "Full name must be between 2 and 120 characters." };
  }
  if (!NAME_RE.test(value)) {
    return { ok: false, error: "Use letters, spaces, initials, hyphens or apostrophes only." };
  }
  return { ok: true, value };
}

export function validateEmail(raw) {
  const value = String(raw ?? "").trim().toLowerCase();
  if (!value) return { ok: false, error: "Please enter your email address." };
  if (value.length > 254 || /\s/.test(value) || !EMAIL_BASIC_RE.test(value)) {
    return { ok: false, error: "Please enter a valid email address (for example, name@domain.com)." };
  }
  const parts = value.split("@");
  if (parts.length !== 2) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  const [local, domain] = parts;
  if (
    !local || local.length > 64 || local.startsWith(".") || local.endsWith(".") || local.includes("..")
    || !domain || !domain.includes(".") || domain.startsWith(".") || domain.endsWith(".") || domain.includes("..")
  ) {
    return { ok: false, error: "Please enter a valid email address (for example, name@domain.com)." };
  }
  const labels = domain.split(".");
  const tld = labels[labels.length - 1];
  if (!TLD_RE.test(tld) || labels.some((l) => !l || l.length > 63 || !DOMAIN_LABEL_RE.test(l))) {
    return { ok: false, error: "Please enter a valid email domain." };
  }
  return { ok: true, value };
}

export function extractIndianNationalDigits(raw) {
  const text = String(raw ?? "").trim();
  if (!text) return "";
  let cleaned = text.replace(/[\s\-()]+/g, "");
  if (cleaned.startsWith("+91")) {
    cleaned = cleaned.slice(3);
  } else if (cleaned.startsWith("91") && cleaned.length >= 12) {
    cleaned = cleaned.slice(2);
  } else if (cleaned.startsWith("0") && cleaned.length === 11) {
    cleaned = cleaned.slice(1);
  }
  return cleaned;
}

export function validateIndianPhone(raw) {
  const text = String(raw ?? "").trim();
  if (!text) return { ok: false, error: "Please enter your 10-digit Indian mobile number." };
  if (/[^\d+\s\-()]/.test(text)) {
    return { ok: false, error: "Enter digits only — letters and special symbols are not allowed." };
  }
  const national = extractIndianNationalDigits(text);
  if (/\D/.test(national)) {
    return { ok: false, error: "Enter digits only after +91." };
  }
  if (national.length !== 10) {
    return { ok: false, error: "Please enter exactly 10 digits after +91." };
  }
  if (!/^[6-9]/.test(national)) {
    return { ok: false, error: "Indian mobile numbers must start with 6, 7, 8 or 9." };
  }
  return { ok: true, national, value: `+91${national}` };
}

export function validateEventDate(raw) {
  const value = String(raw ?? "").trim();
  if (!value) return { ok: true, value: null };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return { ok: false, error: "Please select a valid expected event date." };
  }
  if (value < todayIstDate()) {
    return { ok: false, error: "Event date cannot be in the past." };
  }
  return { ok: true, value };
}

export function validateCategories(categories, otherDescription) {
  const unique = Array.from(new Set(
    (Array.isArray(categories) ? categories : [])
      .map((c) => String(c ?? "").trim())
      .filter((c) => ALLOWED_CATEGORIES.has(c)),
  ));
  if (unique.length === 0) {
    return { ok: false, error: "Please select at least one event category.", field: "categories" };
  }
  const hasOther = unique.includes("Other");
  if (hasOther && unique.length > 1) {
    return { ok: false, error: '"Other" cannot be combined with other event categories.', field: "categories" };
  }
  if (hasOther) {
    const desc = String(otherDescription ?? "").trim().replace(/\s+/g, " ");
    if (!desc) {
      return { ok: false, error: "Please specify your event type.", field: "otherEventDescription" };
    }
    if (desc.length < 3 || desc.length > 250) {
      return { ok: false, error: "Event type description must be between 3 and 250 characters.", field: "otherEventDescription" };
    }
    return { ok: true, categories: unique, otherEventDescription: desc };
  }
  return { ok: true, categories: unique, otherEventDescription: null };
}

export function validateRequirements(raw) {
  const value = String(raw ?? "").trim();
  if (value.length > 3000) {
    return { ok: false, error: "Event requirements must be 3,000 characters or fewer." };
  }
  return { ok: true, value };
}

export function enquiryPayload(form, extras = {}) {
  const data = new FormData(form);
  const value = (name) => String(data.get(name) ?? "").trim();
  const categories = Array.from(data.keys())
    .filter((name) => name.startsWith("Event: "))
    .map((name) => value(name))
    .filter(Boolean);
  const phoneCheck = validateIndianPhone(value("Phone"));
  const emailCheck = validateEmail(value("Email"));
  return {
    name: value("Name").replace(/\s+/g, " "),
    email: emailCheck.ok ? emailCheck.value : value("Email"),
    phone: phoneCheck.ok ? phoneCheck.value : value("Phone"),
    eventDate: value("Event date") || null,
    categories,
    otherEventDescription: categories.includes("Other")
      ? String(extras.otherEventDescription ?? value("Other event description")).trim()
      : null,
    budget: value("Budget") || null,
    requirements: value("Message"),
    idempotencyKey: extras.idempotencyKey || "",
    website: value("website"),
  };
}

async function postJson(endpointPath, body, extraHeaders = {}) {
  const response = await fetch(`${getApiBase()}${endpointPath}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...extraHeaders,
    },
    body: JSON.stringify(body),
    credentials: "same-origin",
  });
  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }
  return { ok: response.ok && Boolean(data?.ok), status: response.status, data };
}

function readCheckedCategories(form) {
  const inputs = form.querySelectorAll('input[type="checkbox"][name^="Event: "]');
  const out = [];
  for (const inp of inputs) {
    if (inp.checked) out.push(String(inp.value || inp.name.replace(/^Event:\s*/, "")).trim());
  }
  return out;
}

function ensureContactEnquiryStyles() {
  if (typeof document === "undefined") return;
  if (document.querySelector("style[data-masshaw-contact-enquiry]")) return;
  const style = document.createElement("style");
  style.setAttribute("data-masshaw-contact-enquiry", "");
  style.textContent = contactEnquiryStyles.join("\n");
  document.head.appendChild(style);
}

export function useEnquirySubmission() {
  React.useEffect(() => {
    ensureContactEnquiryStyles();
  }, []);

  const [state, setState] = React.useState("idle"); // idle | pending | success | error
  const [referenceId, setReferenceId] = React.useState("");
  const [serverMessage, setServerMessage] = React.useState("");
  const [fieldErrors, setFieldErrors] = React.useState({});
  const [otherSelected, setOtherSelected] = React.useState(false);
  const [otherDescription, setOtherDescription] = React.useState("");

  const submittingRef = React.useRef(false);
  const idempotencyKeyRef = React.useRef(generateIdempotencyKey());

  const setFieldError = React.useCallback((field, message) => {
    setFieldErrors((prev) => {
      if (!message) {
        if (!(field in prev)) return prev;
        const next = { ...prev };
        delete next[field];
        return next;
      }
      if (prev[field] === message) return prev;
      return { ...prev, [field]: message };
    });
  }, []);

  const resetIdempotencyIfError = React.useCallback(() => {
    if (state === "error") {
      idempotencyKeyRef.current = generateIdempotencyKey();
      setState("idle");
      setServerMessage("");
    }
  }, [state]);

  const handleCategoryChange = React.useCallback((event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement) || target.type !== "checkbox" || !target.name.startsWith("Event: ")) {
      return;
    }
    const form = target.closest("form");
    if (!form) return;

    const isOther = target.name === "Event: Other" || target.value === "Other";
    const allBoxes = Array.from(form.querySelectorAll('input[type="checkbox"][name^="Event: "]'));

    if (isOther && target.checked) {
      for (const box of allBoxes) {
        if (box !== target && box.checked) box.checked = false;
      }
      setOtherSelected(true);
      setFieldError("categories", "");
    } else if (isOther && !target.checked) {
      setOtherSelected(false);
      setOtherDescription("");
      setFieldError("otherEventDescription", "");
    } else if (!isOther && target.checked) {
      for (const box of allBoxes) {
        if ((box.name === "Event: Other" || box.value === "Other") && box.checked) {
          box.checked = false;
        }
      }
      setOtherSelected(false);
      setOtherDescription("");
      setFieldError("otherEventDescription", "");
      setFieldError("categories", "");
    }
    resetIdempotencyIfError();
  }, [resetIdempotencyIfError, setFieldError]);

  const handleOtherDescriptionChange = React.useCallback((next) => {
    setOtherDescription(next);
    if (String(next ?? "").trim().length >= 3) {
      setFieldError("otherEventDescription", "");
    }
    resetIdempotencyIfError();
  }, [resetIdempotencyIfError, setFieldError]);

  const handleFieldInput = React.useCallback((field) => {
    setFieldError(field, "");
    resetIdempotencyIfError();
  }, [resetIdempotencyIfError, setFieldError]);

  async function submit(event) {
    event.preventDefault();
    event.stopPropagation();
    const form = event.currentTarget;

    if (submittingRef.current || state === "success") return;

    const payload = enquiryPayload(form, {
      otherEventDescription: otherDescription,
      idempotencyKey: idempotencyKeyRef.current,
    });

    const nextErrors = {};
    const nameCheck = validateName(payload.name);
    if (!nameCheck.ok) nextErrors.name = nameCheck.error;

    const emailCheck = validateEmail(payload.email);
    if (!emailCheck.ok) nextErrors.email = emailCheck.error;

    const phoneCheck = validateIndianPhone(payload.phone);
    if (!phoneCheck.ok) nextErrors.phone = phoneCheck.error;

    const dateCheck = validateEventDate(payload.eventDate || "");
    if (!dateCheck.ok) nextErrors.eventDate = dateCheck.error;

    const checkedCats = readCheckedCategories(form);
    const catCheck = validateCategories(checkedCats, otherDescription);
    if (!catCheck.ok) nextErrors[catCheck.field] = catCheck.error;

    const reqCheck = validateRequirements(payload.requirements);
    if (!reqCheck.ok) nextErrors.requirements = reqCheck.error;

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setServerMessage("Please fix the highlighted fields above and try again.");
      return;
    }

    setFieldErrors({});
    setServerMessage("");
    submittingRef.current = true;
    setState("pending");

    try {
      const finalPayload = {
        ...payload,
        name: nameCheck.value,
        email: emailCheck.value,
        phone: phoneCheck.value,
        eventDate: dateCheck.value,
        categories: catCheck.categories,
        otherEventDescription: catCheck.otherEventDescription,
        requirements: reqCheck.value,
        idempotencyKey: idempotencyKeyRef.current,
      };
      const res = await postJson(
        "/submit-enquiry.php",
        finalPayload,
        { "X-Idempotency-Key": idempotencyKeyRef.current },
      );

      if (!res.ok || !res.data?.referenceId) {
        if (res.data?.fields && typeof res.data.fields === "object") {
          setFieldErrors(res.data.fields);
        }
        submittingRef.current = false;
        setState("error");
        setServerMessage(
          res.data?.error || "We could not save your enquiry right now. Your details were kept — please retry submission.",
        );
        return;
      }

      setReferenceId(res.data.referenceId);
      setServerMessage(
        res.data.message || "Thank you! Your enquiry has been received. Our team will get in touch with you shortly.",
      );
      trackEnquirySuccess(form);
      setState("success");
    } catch {
      submittingRef.current = false;
      setState("error");
      setServerMessage("Network error while saving your enquiry. Your details were kept — please retry submission.");
    }
  }

  return {
    available: true,
    state,
    submit,
    status: serverMessage,
    referenceId,
    fieldErrors,
    otherSelected,
    otherDescription,
    handleCategoryChange,
    handleOtherDescriptionChange,
    handleFieldInput,
  };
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
  if (event.repeat) return;
  event.currentTarget.requestSubmit(isSubmitButton ? field : undefined);
}

export function FieldError({ message, id }) {
  if (!message) return null;
  return React.createElement(
    "p",
    { className: "masshaw-field-error", role: "alert", id },
    message,
  );
}

export function OtherEventInput({ visible, value, onChange, error }) {
  if (!visible) return null;
  return React.createElement(
    "div",
    { className: "masshaw-other-event-wrap" },
    React.createElement("input", {
      type: "text",
      name: "Other event description",
      className: "masshaw-other-event-input",
      placeholder: "Please specify your event type...",
      "aria-label": "Please specify your event type",
      maxLength: 250,
      required: true,
      value,
      onChange: (e) => onChange(e.target.value),
    }),
    React.createElement(FieldError, { message: error }),
  );
}

export function HoneypotField() {
  return React.createElement(
    "div",
    { className: "masshaw-hp-wrap", "aria-hidden": true },
    React.createElement("label", null, "Website",
      React.createElement("input", {
        type: "text",
        name: "website",
        tabIndex: -1,
        autoComplete: "off",
        defaultValue: "",
      }),
    ),
  );
}

export function EnquiryAction({ available, state }) {
  const label = {
    pending: "Sending enquiry...",
    success: "Enquiry received",
    error: "Retry submission",
  }[state] ?? "Send enquiry";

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

export function EnquiryFeedback({ state, status, referenceId }) {
  if (!status && !referenceId) return null;
  if (state === "success") {
    return React.createElement(
      "div",
      { className: "masshaw-enquiry-feedback masshaw-enquiry-success", role: "status", "aria-live": "polite" },
      React.createElement("p", { className: "masshaw-enquiry-msg" }, status),
      referenceId && React.createElement(
        "p",
        { className: "masshaw-enquiry-ref" },
        "Reference ID: ",
        React.createElement("strong", null, referenceId),
      ),
    );
  }
  return React.createElement(
    "p",
    { className: "masshaw-enquiry-feedback masshaw-enquiry-error", role: "alert", "aria-live": "polite" },
    status,
  );
}

export function IndianPhoneInput({
  className,
  "data-framer-name": framerName,
  name,
  required,
  autoComplete,
  onUserChange,
  hasError,
}) {
  const [digits, setDigits] = React.useState("");
  const [inputError, setInputError] = React.useState("");

  const applyInput = (raw) => {
    const trimmed = String(raw ?? "").trim();
    if (!trimmed) {
      setDigits("");
      setInputError("");
      onUserChange?.("");
      return;
    }
    if (/[^\d+\s\-()]/.test(trimmed)) {
      setInputError("Enter digits only — letters and special symbols are not allowed.");
      return;
    }
    const extracted = extractIndianNationalDigits(trimmed);
    if (/\D/.test(extracted)) {
      setInputError("Enter digits only after +91.");
      return;
    }
    const sanitized = extracted.slice(0, 10);
    setDigits(sanitized);
    if (sanitized && !/^[6-9]/.test(sanitized)) {
      setInputError("Indian mobile numbers must start with 6, 7, 8 or 9.");
    } else {
      setInputError("");
    }
    onUserChange?.(sanitized);
  };

  const handleChange = (event) => applyInput(event.target.value);
  const handlePaste = (event) => {
    const pasted = event.clipboardData?.getData("text") ?? "";
    if (!pasted) return;
    event.preventDefault();
    applyInput(pasted);
  };

  const empty = !digits;
  const normalized = digits ? `+91${digits}` : "";
  const wrapperClass = [
    "framer-form-text-input framer-form-input-wrapper masshaw-phone-wrap",
    className,
    (hasError || inputError) ? "masshaw-has-error" : "",
  ].filter(Boolean).join(" ");

  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      "div",
      { className: wrapperClass, "data-framer-name": framerName },
      React.createElement("span", { className: "masshaw-phone-prefix", "aria-hidden": true }, "+91"),
      React.createElement("input", {
        type: "tel",
        inputMode: "numeric",
        placeholder: "98765 43210",
        "aria-label": "Indian mobile number (10 digits after +91)",
        autoComplete: autoComplete || "tel-national",
        required,
        value: digits,
        className: empty ? "framer-form-input framer-form-input-empty masshaw-phone-input" : "framer-form-input masshaw-phone-input",
        onChange: handleChange,
        onPaste: handlePaste,
      }),
      React.createElement("input", { type: "hidden", name: name || "Phone", value: normalized }),
    ),
    inputError && !hasError && React.createElement(FieldError, { message: inputError }),
  );
}

export function EnquiryInput({
  className,
  "data-framer-name": framerName,
  placeholder,
  type,
  value: controlledValue,
  onChange: externalOnChange,
  onUserChange,
  ...attributes
}) {
  const [innerValue, setInnerValue] = React.useState("");
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : innerValue;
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
      min: isDate ? todayIstDate() : attributes.min,
      value,
      className: empty ? "framer-form-input framer-form-input-empty" : "framer-form-input",
      onChange: (event) => {
        const next = event.target.value;
        if (!isControlled) setInnerValue(next);
        externalOnChange?.(event);
        onUserChange?.(next);
      },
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
    transition: background-color 180ms ease, opacity 180ms ease;
  }`,
  ".framer-D0hAW .masshaw-enquiry-cta svg { flex: none; transition: transform 180ms ease; }",
  ".framer-D0hAW .masshaw-enquiry-cta:focus-visible { outline: 2px solid #B2D96B; outline-offset: 4px; }",
  ".framer-D0hAW .masshaw-enquiry-cta:disabled { cursor: not-allowed; opacity: 0.72; }",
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
  // Ensure row dividers stay continuous when inline validation expands a cell.
  ".framer-D0hAW .framer-i6div4, .framer-D0hAW .framer-1q2hm6d { align-items: stretch !important; }",
  ".framer-D0hAW .framer-tz9wfa, .framer-D0hAW .framer-1o1udsh, .framer-D0hAW .framer-1aib1yq, .framer-D0hAW .framer-15g1wbk { height: auto !important; align-self: stretch !important; }",
  // Keep manual input, focus, blur, placeholder, and Chrome autofill aligned with the dark theme.
  `.framer-D0hAW input, .framer-D0hAW textarea {
    color-scheme: dark;
    color: var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081, #F5F5F3);
    -webkit-text-fill-color: var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081, #F5F5F3);
    caret-color: var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081, #F5F5F3);
  }`,
  `.framer-D0hAW input::placeholder, .framer-D0hAW textarea::placeholder {
    -webkit-text-fill-color: var(--framer-input-placeholder-color, rgba(245, 245, 243, 0.45));
  }`,
  `.framer-D0hAW .masshaw-other-event-input::placeholder {
    color: rgba(245, 245, 243, 0.45);
    -webkit-text-fill-color: rgba(245, 245, 243, 0.45);
  }`,
  `.framer-D0hAW input:-webkit-autofill,
   .framer-D0hAW input:-webkit-autofill:hover,
   .framer-D0hAW input:-webkit-autofill:focus,
   .framer-D0hAW input:-webkit-autofill:active,
   .framer-D0hAW textarea:-webkit-autofill,
   .framer-D0hAW textarea:-webkit-autofill:hover,
   .framer-D0hAW textarea:-webkit-autofill:focus,
   .framer-D0hAW textarea:-webkit-autofill:active {
     color-scheme: dark;
     -webkit-box-shadow: 0 0 0 1000px #070907 inset !important;
     box-shadow: 0 0 0 1000px #070907 inset !important;
     color: #F5F5F3 !important;
     -webkit-text-fill-color: #F5F5F3 !important;
     caret-color: #F5F5F3 !important;
     transition: background-color 99999s ease-in-out 0s;
   }`,
  `.framer-D0hAW input:-webkit-autofill::first-line,
   .framer-D0hAW textarea:-webkit-autofill::first-line {
     color: #F5F5F3 !important;
     -webkit-text-fill-color: #F5F5F3 !important;
   }`,
  `.framer-D0hAW input:autofill,
   .framer-D0hAW input:autofill:hover,
   .framer-D0hAW input:autofill:focus,
   .framer-D0hAW input:autofill:active,
   .framer-D0hAW textarea:autofill,
   .framer-D0hAW textarea:autofill:hover,
   .framer-D0hAW textarea:autofill:focus,
   .framer-D0hAW textarea:autofill:active {
     color-scheme: dark;
     -webkit-box-shadow: 0 0 0 1000px #070907 inset !important;
     box-shadow: 0 0 0 1000px #070907 inset !important;
     background-color: #070907 !important;
     color: #F5F5F3 !important;
     -webkit-text-fill-color: #F5F5F3 !important;
     caret-color: #F5F5F3 !important;
   }`,
  `.framer-D0hAW .masshaw-other-event-input:-webkit-autofill,
   .framer-D0hAW .masshaw-other-event-input:-webkit-autofill:hover,
   .framer-D0hAW .masshaw-other-event-input:-webkit-autofill:focus,
   .framer-D0hAW .masshaw-other-event-input:-webkit-autofill:active {
     color-scheme: dark;
     -webkit-box-shadow: 0 0 0 1000px #0E110E inset !important;
     box-shadow: 0 0 0 1000px #0E110E inset !important;
     color: #F5F5F3 !important;
     -webkit-text-fill-color: #F5F5F3 !important;
     caret-color: #F5F5F3 !important;
   }`,
  `.framer-D0hAW .masshaw-other-event-input:autofill,
   .framer-D0hAW .masshaw-other-event-input:autofill:hover,
   .framer-D0hAW .masshaw-other-event-input:autofill:focus,
   .framer-D0hAW .masshaw-other-event-input:autofill:active {
     color-scheme: dark;
     -webkit-box-shadow: 0 0 0 1000px #0E110E inset !important;
     box-shadow: 0 0 0 1000px #0E110E inset !important;
     background-color: #0E110E !important;
     color: #F5F5F3 !important;
     -webkit-text-fill-color: #F5F5F3 !important;
     caret-color: #F5F5F3 !important;
   }`,
  // Honeypot field kept completely out of sight and tab order.
  ".framer-D0hAW .masshaw-hp-wrap { position: fixed !important; left: -9999px !important; top: 0 !important; width: 1px !important; height: 1px !important; overflow: hidden !important; opacity: 0 !important; pointer-events: none !important; }",
  // Fixed +91 prefix matching existing input typography & spacing.
  ".framer-D0hAW .masshaw-phone-wrap { display: flex !important; flex-direction: row !important; align-items: center !important; gap: 12px !important; width: 100%; height: 48px; }",
  `.framer-D0hAW .masshaw-phone-prefix {
    flex: none;
    color: var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081);
    font-family: "Inter Display", "About Inter Display", Inter, sans-serif;
    font-size: 30px;
    font-weight: 600;
    letter-spacing: -0.03em;
    line-height: 1.2em;
    padding: 0 12px 6px 0;
    border-right: 1px solid var(--token-1baed765-9a81-4889-b244-7d195e2226c1);
    user-select: none;
    -webkit-user-select: none;
  }`,
  ".framer-D0hAW .masshaw-phone-input { flex: 1 1 auto !important; min-width: 0 !important; width: 100% !important; height: 100% !important; }",
  `.framer-D0hAW .masshaw-field-error {
    margin: 2px 0 0;
    color: #FF6B74;
    font: 400 13px/1.4 "Inter", sans-serif;
  }`,
  ".framer-D0hAW .masshaw-other-event-wrap { display: flex; flex-direction: column; gap: 6px; width: 100%; margin-top: 6px; }",
  `.framer-D0hAW .masshaw-other-event-input {
    box-sizing: border-box;
    width: 100%;
    max-width: 560px;
    min-height: 44px;
    padding: 10px 14px;
    border-radius: var(--masshaw-radius, 4px);
    border: 1px solid var(--token-1baed765-9a81-4889-b244-7d195e2226c1);
    background: rgba(255, 255, 255, 0.02);
    color: var(--token-1c78f32e-add1-4038-aa5c-82fe7a3bb081);
    font: 400 15px/1.4 "Inter", sans-serif;
  }`,
  ".framer-D0hAW .masshaw-other-event-input:focus-visible { outline: 2px solid #B2D96B; outline-offset: 2px; }",
  ".framer-D0hAW .masshaw-other-event-input:focus-visible { outline: 2px solid #B2D96B; outline-offset: 2px; }",
  ".framer-D0hAW .masshaw-enquiry-feedback { margin: 0; max-width: 560px; font: 400 14px/1.5 \"Inter\", sans-serif; }",
  ".framer-D0hAW .masshaw-enquiry-success { display: flex; flex-direction: column; gap: 4px; color: #B2D96B; }",
  ".framer-D0hAW .masshaw-enquiry-msg { margin: 0; color: #F5F5F3; font: 500 14.5px/1.5 \"Inter\", sans-serif; }",
  ".framer-D0hAW .masshaw-enquiry-ref { margin: 0; color: #B2D96B; font: 400 13.5px/1.4 \"Inter\", sans-serif; }",
  ".framer-D0hAW .masshaw-enquiry-ref strong { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; letter-spacing: 0.03em; }",
  ".framer-D0hAW .masshaw-enquiry-error { color: #FF6B74; }",
  "@media (min-width: 810px) and (max-width: 1199.98px) { .framer-D0hAW .masshaw-phone-wrap { height: 42px; } .framer-D0hAW .masshaw-phone-prefix { font-size: 26px; } }",
  "@media (max-width: 809.98px) { .framer-D0hAW .masshaw-phone-wrap { height: 36px; gap: 10px !important; } .framer-D0hAW .masshaw-phone-prefix { font-size: 22px; padding: 0 10px 4px 0; } .framer-D0hAW .masshaw-other-event-input { max-width: 100%; } }",
];
