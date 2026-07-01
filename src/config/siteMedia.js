import baseOverrides from "@/data/siteMedia.overrides.json";
import { publicAsset } from "@/utils/publicAsset";

/**
 * Site media for Wells Petroleum
 *
 * 1) Edit `src/data/siteMedia.overrides.json`: set any value to a full CDN URL.
 *    Leave "" to keep the default (local `public/` or bundled `src/assets`).
 *
 * 2) Optional — merge more URLs from environment without editing JSON:
 *    VITE_SITE_MEDIA_JSON={"images/products/gasoline-fueling.png":"https://..."}
 *    (same keys as in the JSON file). Values in env override JSON for matching keys.
 */
function parseEnvOverrides() {
  const raw = import.meta.env.VITE_SITE_MEDIA_JSON;
  if (!raw || !String(raw).trim()) return {};
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function mergedMap() {
  return { ...baseOverrides, ...parseEnvOverrides() };
}

/**
 * @param {string} path Absolute-style public path e.g. "/images/products/gasoline-fueling.png"
 */
export function resolvePublicPath(path) {
  const key = path.replace(/^\//, "");
  const v = mergedMap()[key];
  if (typeof v === "string" && v.trim()) return v.trim();
  return publicAsset(path);
}

/**
 * @param {string} key Wells asset key matching exports (e.g. "heroFillingStation", "wellsLogo")
 * @param {string} bundledUrl Vite resolved URL from an import
 */
export function resolveWellsKey(key, bundledUrl) {
  const k = `wells.${key}`;
  const v = mergedMap()[k];
  if (typeof v === "string" && v.trim()) return v.trim();
  return bundledUrl;
}
