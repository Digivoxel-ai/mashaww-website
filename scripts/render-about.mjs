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
const root = await getPageRoot({ routeId: "ANii2oB8a", localeId: "default" });
// The export prunes these Framer-only delimiters before hydrating a breakpoint.
const markup = context.ReactDOMServer.renderToString(root)
  .replaceAll('<div class="ssr-variant-group-separator"></div>', "");
if (!markup.includes("masshaw-site-footer") || markup.includes("<!--$!-->")) {
  throw new Error("The About render contains an incomplete component.");
}

const output = template.slice(0, startIndex) + "\n" + rootTag + markup + "</div>\n" + template.slice(endIndex);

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
if (!fontBlock.test(stylesheet)) throw new Error("Could not find the generated About fonts.");
const stylesheetOutput = stylesheet.replace(fontBlock, (_, before, after) => `${before}\n${fontCSS}\n${after}`);

for (const [path, original, updated] of [[pagePath, template, output], [stylesheetPath, stylesheet, stylesheetOutput]]) {
  if (original === updated) continue;
  if (process.argv.includes("--check")) {
    console.error(`${path.pathname} is out of date. Run node scripts/render-about.mjs.`);
    process.exitCode = 1;
  } else {
    writeFileSync(path, updated);
  }
}
