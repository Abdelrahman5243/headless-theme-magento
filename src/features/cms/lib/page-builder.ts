/**
 * Magento Page Builder compatibility (server-side, no JavaScript).
 *
 * Page Builder output relies on Magento's frontend JS/CSS. The parts that carry
 * content are made to work here:
 * - `data-background-images` (banners) -> CSS custom properties read by the
 *   `.cms-content` styles in globals.css (separate desktop/mobile images).
 * - "HTML Code" blocks arrive entity-encoded through GraphQL (Magento decodes
 *   them only in its own storefront) -> decoded here, minus scripts and
 *   inline event handlers (those would run when inserted as HTML).
 * - `<style>` inside CMS content is global by nature -> every selector is
 *   scoped to `#html-body` so admin CSS cannot restyle the storefront.
 * Visibility classes, sliders, column stacking and unsupported custom content
 * types (hidden) are handled in CSS.
 */

type BackgroundImages = { desktop_image?: string; mobile_image?: string };

function parseBackgroundImages(raw: string): BackgroundImages | null {
  // Magento double-escapes the JSON inside the attribute: {\&quot;desktop_image\&quot;:...}
  const json = raw.replace(/\\?&quot;/g, '"').replace(/\\"/g, '"').replace(/\\\//g, "/");
  try {
    const value = JSON.parse(json) as BackgroundImages;
    return value && typeof value === "object" ? value : null;
  } catch {
    return null;
  }
}

/** Only absolute http(s) URLs become CSS, quoted, so nothing can break out. */
function cssUrl(url: string | undefined): string | null {
  if (!url || !/^https?:\/\/[^\s"'()]+$/.test(url)) return null;
  // Single quotes: the value sits inside a double-quoted style attribute.
  return `url('${url}')`;
}

const ENTITIES: Record<string, string> = {
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#039;": "'",
  "&#39;": "'",
  "&nbsp;": "\u00a0",
  "&amp;": "&",
};

function decodeEntities(text: string): string {
  return text.replace(/&(?:lt|gt|quot|#0?39|nbsp|amp);/g, (entity) => ENTITIES[entity] ?? entity);
}

/** Admin HTML is trusted content, but nothing executable is passed through. */
function stripExecutable(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/(href|src)\s*=\s*(["'])\s*javascript:[^"']*\2/gi, "$1=$2#$2");
}

/** The encoded body of an HTML Code block never contains a literal `</div>`. */
function decodeHtmlBlocks(html: string): string {
  return html.replace(
    /(<div[^>]*data-content-type="html"[^>]*>)([\s\S]*?)(<\/div>)/gi,
    (_, open, body, close) => `${open}${stripExecutable(decodeEntities(body))}${close}`,
  );
}

const SCOPE = "#html-body";

/** Prefixes each selector; `html`/`body`/`:root` become the scope itself. */
function scopeSelector(selector: string): string {
  const trimmed = selector.trim();
  if (!trimmed) return trimmed;
  if (/^(html|body|:root)\b/i.test(trimmed)) return trimmed.replace(/^(html|body|:root)\b/i, SCOPE);
  if (trimmed.startsWith(SCOPE)) return trimmed;
  return `${SCOPE} ${trimmed}`;
}

/**
 * Scopes rule selectors (also inside @media/@supports). At-rule preludes and
 * @keyframes steps (from/to/%) are left as they are.
 */
function scopeCss(css: string): string {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/(^|[{}])(\s*)([^{}@\s][^{}]*?)(\s*)\{/g, (match, boundary, lead, selectors, trail) => {
      if (/^(from|to|\d+(\.\d+)?%)(\s*,\s*(from|to|\d+(\.\d+)?%))*$/i.test(selectors.trim())) return match;
      return `${boundary}${lead}${selectors.split(",").map(scopeSelector).join(", ")}${trail}{`;
    });
}

function scopeStyleBlocks(html: string): string {
  return html.replace(/(<style[^>]*>)([\s\S]*?)(<\/style>)/gi, (_, open, css, close) => `${open}${scopeCss(css)}${close}`);
}

export function normalizePageBuilderHtml(html: string): string {
  return scopeStyleBlocks(convertBackgrounds(decodeHtmlBlocks(html)));
}

function convertBackgrounds(html: string): string {
  return html.replace(/<([a-z][a-z0-9]*)([^>]*?)\sdata-background-images="([^"]*)"([^>]*)>/gi, (tag, name, before, raw, after) => {
    const images = parseBackgroundImages(raw);
    const desktop = cssUrl(images?.desktop_image);
    const mobile = cssUrl(images?.mobile_image) ?? desktop;
    if (!desktop) return tag;

    const vars = `--pb-bg:${desktop};--pb-bg-mobile:${mobile};`;
    let attrs = `${before}${after}`;
    attrs = /\sstyle="/i.test(attrs)
      ? attrs.replace(/\sstyle="/i, ` style="${vars}`)
      : `${attrs} style="${vars}"`;
    attrs = /\sclass="/i.test(attrs)
      ? attrs.replace(/\sclass="/i, ' class="pb-bg ')
      : `${attrs} class="pb-bg"`;
    return `<${name}${attrs}>`;
  });
}
