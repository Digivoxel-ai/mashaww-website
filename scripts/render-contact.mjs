import { readFileSync, writeFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { contactEnquiryStyles } from "./contact-enquiry.mjs";
import { A as React } from "./vendor/react.CH8lQWY-.mjs";
import { getPageRoot } from "./vendor/script_main.CFuv3m-O.mjs";

const path = new URL("../contact.html", import.meta.url);
const html = readFileSync(path, "utf8");
const renderer = new URL("./vendor/react-dom-server-legacy.browser.production.min.js", import.meta.url);
const context = { React };
context.self = context;
runInNewContext(readFileSync(renderer, "utf8"), context);

const root = await getPageRoot({ routeId: "vitrpl4WO", localeId: "default" });
const markup = context.ReactDOMServer.renderToString(root)
  .replaceAll('<div class="ssr-variant-group-separator"></div>', "");
const contact = /<div data-framer-root(?:="")? class="framer-D0hAW\b[\s\S]*?(?=<div class="framer-ihe6u3")/;
const fragment = markup.match(contact)?.[0];
if (!contact.test(html) || !fragment?.includes('aria-label="Event enquiry"') || fragment.includes("<!--$!-->")) {
  throw new Error("Could not render the Contact page.");
}

const stylesheet = `<style data-masshaw-contact>\n${contactEnquiryStyles.join("\n")}\n</style>`;
const styleBlock = /<style data-masshaw-contact>[\s\S]*?<\/style>/;
const head = styleBlock.test(html) ? html.replace(styleBlock, () => stylesheet)
  : html.replace("</head>", () => `${stylesheet}\n</head>`);
const updated = head.replace(contact, () => fragment);
if (updated !== html) {
  if (process.argv.includes("--check")) {
    console.error("contact.html is out of date. Run node scripts/render-contact.mjs.");
    process.exitCode = 1;
  } else {
    writeFileSync(path, updated);
  }
}
