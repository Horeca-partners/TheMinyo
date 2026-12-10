// Renders each screen of the storefront to a standalone HTML file that
// HTML-to-Figma importers accept: styles, images and fonts are embedded and
// there is no JavaScript, so a file looks the same wherever it is opened.
//
//   npm run figma:export                     English screens
//   npm run figma:export -- --lang=en,ru     one folder per language
//   npm run figma:export -- --remote-assets  link images and fonts instead
//                                            of embedding (much smaller files)
//
// Output goes to figma-export/<language>/<screen>.html. See "Import into
// Figma" in the README for what to do with the files.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { setDefaultAutoSelectFamilyAttemptTimeout } from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

const projectRoot = path.resolve(fileURLToPath(import.meta.url), "../..");
const outputRoot = path.join(projectRoot, "figma-export");

// Importers capture a single moment, so panels must not be mid-animation.
const STILL_FRAME_CSS = `
*, *::before, *::after {
  animation: none !important;
  transition: none !important;
}`;

// The panels are fixed to the viewport. Clipping the page to one viewport
// makes the imported frame show the panel over the top of the page, instead
// of a full-length page with the panel stranded at the top.
const ONE_VIEWPORT_CSS = `
html, body {
  height: 100vh;
  overflow: hidden;
}`;

// Each screen is the storefront in one state. `view` is passed to <App> as
// `initialView`; `cart` is what the visitor's bag holds. `shopHash` is the
// address of one category's shop page.
function describeScreens(products, isSoldOut, shopHash) {
  const available = products.filter((product) => !isSoldOut(product));
  const soldOut = products.find(isSoldOut);
  const [first, second] = available;

  const screens = [
    { name: "home", view: {} },
    { name: "search", view: { searchOpen: true, query: "ampoule" } },
    { name: "search-no-results", view: { searchOpen: true, query: "zzz" } },
    { name: "mobile-menu", view: { menuOpen: true }, panel: true },
    { name: "bag-empty", view: { bagOpen: true }, panel: true },
  ];
  if (shopHash) screens.push({ name: "shop", view: { hash: shopHash } });
  if (first && second) {
    screens.push({
      name: "bag",
      view: { bagOpen: true },
      cart: { [second.id]: 2, [first.id]: 1 },
      panel: true,
    });
  }
  if (first) {
    screens.push({
      name: "product",
      view: { selectedProduct: first },
      panel: true,
    });
  }
  if (soldOut) {
    screens.push({
      name: "product-sold-out",
      view: { selectedProduct: soldOut },
      panel: true,
    });
  }
  return screens;
}

// The app keeps the bag and the language in localStorage. Node has none, so
// each render gets a read-only stand-in holding that screen's values.
function provideStorage(values) {
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: (key) => values[key] ?? null,
      setItem: () => {},
    },
  });
}

function parseOptions(argv, knownLanguages) {
  const options = { languages: ["en"], embedAssets: true };
  for (const argument of argv) {
    if (argument === "--remote-assets") {
      options.embedAssets = false;
    } else if (argument.startsWith("--lang=")) {
      options.languages = argument.slice("--lang=".length).split(",");
    } else {
      throw new Error(`Unknown option: ${argument}`);
    }
  }
  for (const language of options.languages) {
    if (!knownLanguages.includes(language)) {
      const available = knownLanguages.join(", ");
      throw new Error(
        `Unknown language "${language}". Available: ${available}`,
      );
    }
  }
  return options;
}

// Swaps one piece of the page template for another, failing loudly if
// index.html no longer has the piece this script expects.
function replaceOnce(text, target, replacement) {
  if (text.split(target).length !== 2) {
    throw new Error(`Expected exactly one "${target}" in index.html`);
  }
  return text.replace(target, () => replacement);
}

function buildDocument({ template, markup, css, panel }) {
  const styles = [css, STILL_FRAME_CSS];
  if (panel) styles.push(ONE_VIEWPORT_CSS);

  let html = template;
  html = replaceOnce(
    html,
    '<script type="module" src="/src/main.jsx"></script>',
    "",
  );
  html = replaceOnce(
    html,
    '<div id="root"></div>',
    `<div id="root">${markup}</div>`,
  );
  html = replaceOnce(
    html,
    "</head>",
    `<style>\n${styles.join("\n")}\n</style>\n  </head>`,
  );

  // Lazy images below the fold may never load in an importer's renderer.
  return html.replaceAll(' loading="lazy"', "");
}

const IMAGE_SOURCES = /(<img\b[^>]*?\ssrc=")(https?:\/\/[^"]+)(")/g;
const CSS_URLS = /(url\(["']?)(https?:\/\/[^"')]+)(["']?\))/g;
const FONT_STYLESHEET =
  /<link\s[^>]*?href="(https:\/\/fonts\.googleapis\.com\/css2\?[^"]+)"[^>]*?>/;
const FONT_PRECONNECTS =
  /[ \t]*<link rel="preconnect" href="https:\/\/fonts\.g[^"]*"[^>]*>\n?/g;

// Google Fonts serves compact WOFF2 files only to clients it recognises as a
// current browser, so the stylesheet is requested the way a browser would.
const BROWSER_USER_AGENT =
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 " +
  "(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36";

// Node tries a host's addresses one after another and, by default, drops each
// attempt after 250 ms. On a slow connection that fails downloads which would
// have succeeded a moment later, so each address gets longer here.
setDefaultAutoSelectFamilyAttemptTimeout(5_000);

// A download that still fails is tried again a few times, further apart each
// time, before it is given up on.
const DOWNLOAD_ATTEMPTS = 4;
const FIRST_RETRY_DELAY_MS = 1000;

async function fetchWithRetries(url, read, headers) {
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(url, {
        headers,
        signal: AbortSignal.timeout(30_000),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await read(response);
    } catch (error) {
      if (attempt === DOWNLOAD_ATTEMPTS) throw error;
      const delay = FIRST_RETRY_DELAY_MS * 2 ** (attempt - 1);
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
}

// "&" is written "&amp;" inside HTML attributes.
const decodeAttribute = (value) => value.replaceAll("&amp;", "&");

// Writes the remote images and fonts a page uses into the page itself, as
// data URIs. Each file is downloaded once per run. A file that cannot be
// downloaded keeps its link and is listed in `failures`.
function createAssetEmbedder() {
  const downloads = new Map();
  const failures = new Set();

  const download = (url, read, headers = {}) => {
    if (!downloads.has(url)) {
      downloads.set(
        url,
        fetchWithRetries(url, read, headers).catch(() => {
          failures.add(url);
          return null;
        }),
      );
    }
    return downloads.get(url);
  };

  const asDataUri = (kind) => async (response) => {
    const type = response.headers.get("content-type") ?? "";
    if (!type.startsWith(`${kind}/`)) throw new Error(`Not a ${kind}: ${type}`);
    const bytes = Buffer.from(await response.arrayBuffer());
    return `data:${type};base64,${bytes.toString("base64")}`;
  };

  // Replaces every URL that `pattern` finds with a data URI of that file.
  async function embedUrls(text, pattern, kind, decode = (url) => url) {
    const written = new Set([...text.matchAll(pattern)].map((m) => m[2]));
    const dataUris = new Map();
    for (const url of written) {
      dataUris.set(url, await download(decode(url), asDataUri(kind)));
    }
    return text.replace(pattern, (match, before, url, after) => {
      const dataUri = dataUris.get(url);
      return dataUri ? `${before}${dataUri}${after}` : match;
    });
  }

  // Replaces the Google Fonts stylesheet link with the stylesheet itself,
  // font files included.
  async function embedFonts(html) {
    const link = html.match(FONT_STYLESHEET);
    if (!link) return html;

    const stylesheet = await download(
      decodeAttribute(link[1]),
      (response) => response.text(),
      { "User-Agent": BROWSER_USER_AGENT },
    );
    if (!stylesheet) return html;

    const fontCss = await embedUrls(stylesheet, CSS_URLS, "font");
    return html
      .replace(link[0], () => `<style>\n${fontCss}</style>`)
      .replace(FONT_PRECONNECTS, "");
  }

  async function embed(html) {
    html = await embedFonts(html);
    html = await embedUrls(html, IMAGE_SOURCES, "image", decodeAttribute);
    html = await embedUrls(html, CSS_URLS, "image");
    return html;
  }

  return { embed, failures };
}

function formatSize(text) {
  const bytes = Buffer.byteLength(text);
  return bytes < 1_000_000
    ? `${Math.round(bytes / 1000)} KB`
    : `${(bytes / 1_000_000).toFixed(1)} MB`;
}

async function main() {
  // Vite loads the app's JSX and CSS for us; nothing is served or built.
  const vite = await createServer({
    root: projectRoot,
    appType: "custom",
    logLevel: "error",
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true, include: [] },
  });

  try {
    const load = (file) => vite.ssrLoadModule(file);
    const { default: App } = await load("/src/store/App.jsx");
    const { demoProducts } = await load("/src/store/products.js");
    const { isSoldOut, listCategories } = await load("/src/store/catalog.js");
    const { shopPath } = await load("/src/store/routes.js");
    const { LANGUAGES } = await load("/src/store/translations.js");
    const { default: css } = await load("/src/styles/index.css?inline");

    const options = parseOptions(process.argv.slice(2), LANGUAGES);
    const template = await readFile(
      path.join(projectRoot, "index.html"),
      "utf8",
    );
    const [firstCategory] = listCategories(demoProducts);
    const screens = describeScreens(
      demoProducts,
      isSoldOut,
      firstCategory && shopPath(firstCategory.slug),
    );
    const assets = createAssetEmbedder();

    await rm(outputRoot, { recursive: true, force: true });
    for (const language of options.languages) {
      const folder = path.join(outputRoot, language);
      await mkdir(folder, { recursive: true });

      for (const screen of screens) {
        provideStorage({
          "minyo-language": language,
          "minyo-cart": JSON.stringify(screen.cart ?? {}),
        });
        const markup = renderToStaticMarkup(
          createElement(App, { initialView: { hash: "", ...screen.view } }),
        );
        let html = buildDocument({
          template,
          markup,
          css,
          panel: screen.panel,
        });
        if (options.embedAssets) html = await assets.embed(html);

        const file = path.join(folder, `${screen.name}.html`);
        await writeFile(file, html);
        console.log(`${path.relative(projectRoot, file)}  ${formatSize(html)}`);
      }
    }

    if (assets.failures.size > 0) {
      const count = assets.failures.size;
      console.warn(
        `\n${count} file(s) could not be downloaded and are still links:`,
      );
      for (const url of assets.failures) console.warn(`  ${url}`);
      console.warn(
        "Importers that only read the HTML file itself will not show them.\n" +
          "Run the command again to retry the downloads.",
      );
    }
  } finally {
    await vite.close();
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
