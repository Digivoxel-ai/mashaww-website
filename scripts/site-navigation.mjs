import { A as React } from "./vendor/react.CH8lQWY-.mjs";

const pages = [["Work", "/work"], ["About", "/about"], ["Contact", "/contact"]];
const social = [
  ["Instagram", "https://www.instagram.com/masshawevents/"],
  ["LinkedIn", "https://www.linkedin.com/in/masshaw-events-462543458/"],
  ["YouTube", "https://www.youtube.com/@masshawevents7057"],
];

export function SiteNavigation({ variant }) {
  const { createElement: h, useEffect, useRef, useState } = React;
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const toggle = useRef(null);
  const menuId = "masshaw-menu-" + (variant === "bmOvtQkK0" ? "mobile" : "desktop");
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const previousOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    const onKey = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        toggle.current?.focus();
      }
      if (event.key === "Tab") {
        const items = [...(root.current?.querySelectorAll("a[href], button:not([disabled])") || [])]
          .filter(el => el.getClientRects().length);
        if (!items.length) return;
        if (event.shiftKey && (document.activeElement === items[0] || !root.current?.contains(document.activeElement))) {
          event.preventDefault();
          items.at(-1).focus();
        } else if (!event.shiftKey && (document.activeElement === items.at(-1) || !root.current?.contains(document.activeElement))) {
          event.preventDefault();
          items[0].focus();
        }
      }
    };
    const onNavigate = () => setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("popstate", onNavigate);
    window.addEventListener("pagehide", onNavigate);
    return () => {
      html.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("popstate", onNavigate);
      window.removeEventListener("pagehide", onNavigate);
    };
  }, [open]);

  const close = () => setOpen(false);
  return h("nav", { className: "masshaw-nav", "data-open": open ? "true" : "false", ref: root, "aria-label": "Main navigation" },
    h("div", { className: "masshaw-nav-bar" },
      h("a", { className: "masshaw-nav-logo", href: "/", onClick: close, "aria-label": "MASSHAW LIVE home" },
        h("img", { className: "masshaw-logo-light", src: "/assets/images/masshaw-logo.png", width: 720, height: 418, alt: "MASSHAW LIVE" }),
        h("img", { className: "masshaw-logo-dark", src: "/assets/images/masshaw-logo-dark.png", width: 720, height: 418, alt: "", "aria-hidden": true })
      ),
      h("button", { type: "button", ref: toggle, className: "masshaw-nav-toggle", onClick: () => setOpen(v => !v), "aria-label": open ? "Close menu" : "Open menu", "aria-expanded": open, "aria-controls": menuId },
        h("span", { "aria-hidden": true }), h("span", { "aria-hidden": true })
      )
    ),
    h("div", { className: "masshaw-nav-panel", id: menuId },
      h("div", { className: "masshaw-nav-intro" }, "MASSHAW LIVE", h("span", null, "Live Entertainment"), h("span", null, "Concept Experiences")),
      h("a", { href: "/contact", onClick: close, className: "masshaw-nav-project" }, "Start a project"),
      h("ul", { className: "masshaw-nav-pages" }, pages.map(([label, href]) =>
        h("li", { key: href }, h("a", { href, onClick: close }, label))
      )),
      h("ul", { className: "masshaw-nav-social", "aria-label": "Social media" }, social.map(([label, href]) =>
        h("li", { key: href }, h("a", { href, target: "_blank", rel: "noopener noreferrer", "aria-label": "MASSHAW on " + label }, label))
      ))
    )
  );
}
