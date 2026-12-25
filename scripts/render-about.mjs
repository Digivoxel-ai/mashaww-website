import { readFileSync, writeFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { A as React } from "./vendor/react.CH8lQWY-.mjs";
import { getPageRoot } from "./vendor/script_main.CFuv3m-O.mjs";

const pagePath = new URL("../about.html", import.meta.url);
const stylesheetPath = new URL("../styles/site-footer.css", import.meta.url);
const rendererPath = new URL("./vendor/react-dom-server-legacy.browser.production.min.js", import.meta.url);
const template = readFileSync(pagePath, "utf8");
const start = "<!-- BEGIN GENERATED ABOUT ROOT: node scripts/render-about.mjs -->";
const end = "<!-- END GENERATED ABOUT ROOT -->";
const startIndex = template.indexOf(start) + start.length;
const endIndex = template.indexOf(end);
const existing = template.slice(startIndex, endIndex);
const rootTag = existing.match(/^\s*(<div id="main"[^>]*>)/)?.[1];
if (!template.includes(start) || endIndex < startIndex || !rootTag) {
  throw new Error("Could not find the generated About root.");
}

const context = { React };
context.self = context;
runInNewContext(readFileSync(rendererPath, "utf8"), context);
async function renderRoute(routeId) {
  const root = await getPageRoot({ routeId, localeId: "default" });
  // The export prunes these Framer-only delimiters before hydrating a breakpoint.
  return context.ReactDOMServer.renderToString(root)
    .replaceAll('<div class="ssr-variant-group-separator"></div>', "");
}

const markup = await renderRoute("ANii2oB8a");
if (!markup.includes("masshaw-site-footer") || markup.includes("<!--$!-->")) {
  throw new Error("The About render contains an incomplete component.");
}

const output = template.slice(0, startIndex) + "\n" + rootTag + markup + "</div>\n" + template.slice(endIndex);

// Keep existing page exports intact and sync each footer with its route's
// rendered layout, including Framer's active-link attributes.
const footerPattern = /<footer\b[\s\S]*?<\/footer>/;
const framerStyles = template.match(/<style data-framer-css-ssr-minified[^>]*>([\s\S]*?)<\/style>/)?.[1];
const footerButtonStyles = framerStyles?.match(/\.framer-R0KT0[^{}]*\{[^{}]+\}/g)?.join("\n");
if (!footerButtonStyles) {
  throw new Error("Could not find the exported footer button styles.");
}

const navPattern = /<div class="framer-qhzoac-container"[\s\S]*?(?=<div class="framer-1xm1k3b-container")/;
const footerPages = [];
for (const [page, routeId] of [
  ["work", "niqSIuNN8"],
  ["contact", "vitrpl4WO"],
  ["journal", "UsOKlhnXA"],
  ["index", "Nx03CcVnU"],
  ["404", "duYWADDwN"],
]) {
  const path = new URL(`../${page}.html`, import.meta.url);
  const html = readFileSync(path, "utf8");
  const rendered = await renderRoute(routeId);
  const nav = rendered.match(navPattern)?.[0];
  if (!nav?.includes("masshaw-nav-bar") || !navPattern.test(html)) {
    throw new Error(`Could not sync the ${page} navigation.`);
  }
  let updated = html.replace(navPattern, () => nav);
  if (page !== "index" && page !== "404") {
    const footer = rendered.match(footerPattern)?.[0];
    if (!footer?.includes("masshaw-site-footer") || footer.includes("<!--$!-->") || !footerPattern.test(html)) {
      throw new Error(`Could not sync the ${page} footer.`);
    }
    updated = updated.replace(footerPattern, () => footer);
  }
  footerPages.push([path, html, updated]);
}

// Ship the primary faces with the render-blocking CSS so both entry paths can
// lay out the page with the same font metrics before the first paint.
const fonts = [
  ["About Inter Display", 500, "iwWTDc49ENF2tCHbqlNARXw6Ug.woff2"],
  ["About Inter Display", 600, "PfdOpgzFf7N2Uye9JX7xRKYTgSc.woff2"],
  ["About Inter", 400, "GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2"],
];
const fontCSS = fonts.map(([family, weight, filename]) => {
  const bytes = readFileSync(new URL(`../assets/fonts/${filename}`, import.meta.url));
  return `@font-face {\n  font-family: "${family}";\n  font-style: normal;\n  font-weight: ${weight};\n  font-display: optional;\n  src: url("data:font/woff2;base64,${bytes.toString("base64")}") format("woff2");\n}`;
}).join("\n\n");
const stylesheet = readFileSync(stylesheetPath, "utf8");
const fontBlock = /(\/\* BEGIN GENERATED SITE FONTS \*\/)[\s\S]*?(\/\* END GENERATED SITE FONTS \*\/)/;
const buttonBlock = /(\/\* BEGIN GENERATED FOOTER BUTTON STYLES \*\/)[\s\S]*?(\/\* END GENERATED FOOTER BUTTON STYLES \*\/)/;
if (!fontBlock.test(stylesheet) || !buttonBlock.test(stylesheet)) {
  throw new Error("Could not find the generated site stylesheet blocks.");
}
// Keep the Framer CTA styles available before JS on pages whose export
// originally omitted the footer.
const stylesheetOutput = stylesheet
  .replace(fontBlock, (_, before, after) => `${before}\n${fontCSS}\n${after}`)
  .replace(buttonBlock, (_, before, after) => `${before}\n${footerButtonStyles}\n${after}`);

const files = [[pagePath, template, output], [stylesheetPath, stylesheet, stylesheetOutput], ...footerPages];
for (const [path, original, updated] of files) {
  if (original === updated) continue;
  if (process.argv.includes("--check")) {
    console.error(`${path.pathname} is out of date. Run node scripts/render-about.mjs.`);
    process.exitCode = 1;
  } else {
    writeFileSync(path, updated);
  }
}
