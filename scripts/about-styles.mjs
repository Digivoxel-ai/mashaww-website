function loadStylesheet(path) {
  const existing = document.head.querySelector(`link[rel="stylesheet"][href="${path}"]`);
  if (existing?.sheet) return Promise.resolve();

  const link = existing ?? Object.assign(document.createElement("link"), {
    rel: "stylesheet",
    href: path,
  });
  return new Promise((resolve, reject) => {
    link.addEventListener("load", resolve, { once: true });
    link.addEventListener("error", () => {
      link.remove();
      reject(new Error(`Could not load ${path}`));
    }, { once: true });
    if (!existing) document.head.append(link);
  });
}

export async function loadFooterStyles() {
  if (typeof document === "undefined") return;
  await loadStylesheet("/styles/site-footer.css");
  if (document.fonts && !document.querySelector(".masshaw-site-footer")) {
    await Promise.allSettled([
      document.fonts.load('500 16px "About Inter Display"'),
      document.fonts.load('600 16px "About Inter Display"'),
    ]);
  }
}

export async function loadAboutStyles() {
  if (typeof document === "undefined") return;
  await Promise.all([loadFooterStyles(), loadStylesheet("/styles/about.css")]);
  if (document.fonts && !document.querySelector("[data-masshaw-about]")) {
    // On client navigation, make the same local faces available before the first layout.
    const fonts = [
      '700 16px "About Inter Display"',
      '400 16px "About Inter"',
      '700 16px "About Inter"',
    ];
    await Promise.allSettled(fonts.map(font => document.fonts.load(font)));
  }
}

export async function loadEventsStyles() {
  if (typeof document === "undefined") return;
  await Promise.all([loadFooterStyles(), loadStylesheet("/styles/events.css")]);
  if (document.fonts && !document.querySelector("[data-masshaw-events]")) {
    const fonts = [
      '500 16px "About Inter Display"',
      '600 16px "About Inter Display"',
      '400 16px "About Inter"',
    ];
    await Promise.allSettled(fonts.map(font => document.fonts.load(font)));
  }
}
