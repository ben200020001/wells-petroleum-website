/** Canonical site origin (no trailing slash). */
export const SITE_URL = "https://wellspetroleumandengineering.com";

/** Default image for social previews. */
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/wells/whatsapp_image_2025-06-20_at_19.38.56_1e3b1735-removebg-preview3.png`;

const DEFAULT = {
  title: "Wells Petroleum & Engineering Limited",
  description:
    "Quality, reliable and timely supply of petroleum products — bulk import, collateral management, and BDC/OMC partnerships in Ghana.",
};

export const ROUTE_SEO = {
  "/Home": {
    title: "Wells Petroleum | Quality petroleum supply in Ghana",
    description:
      "Wells Petroleum & Engineering Limited — vision, values, bulk distribution, collateral management, and partnerships across Ghana.",
  },
  "/About": {
    title: "About Us | Wells Petroleum",
    description: "Mission, vision, values, and company profile for Wells Petroleum & Engineering Limited.",
  },
  "/Services": {
    title: "Products & Services | Wells Petroleum",
    description: "Bulk petroleum import, distribution, collateral management, engineering, and sustainable energy services.",
  },
  "/Contact": {
    title: "Contact | Wells Petroleum",
    description: "Contact Wells Petroleum in East Legon, Accra — enquiries and partnership opportunities.",
  },
  "/SearchResults": {
    title: "Search | Wells Petroleum",
    description: "Search Wells Petroleum pages for services, products, and contact information.",
  },
};

export function resolveSeo(pathname, searchParams) {
  const path = pathname === "/" ? "/Home" : pathname;

  if (path === "/SearchResults") {
    const q = searchParams.get("q")?.trim();
    if (q) {
      return {
        title: `Search: ${q} | Wells Petroleum`,
        description: `Search results for “${q}” on Wells Petroleum — pages, services, and contact details.`,
      };
    }
  }

  return ROUTE_SEO[path] || DEFAULT;
}

export function resolveCanonicalUrl(pathname, searchParams) {
  const path = pathname === "/" ? "/Home" : pathname || "/Home";
  if (path === "/SearchResults") {
    const q = searchParams.get("q")?.trim();
    if (q) {
      return `${SITE_URL}/SearchResults?q=${encodeURIComponent(q)}`;
    }
  }
  return `${SITE_URL}${path}`;
}
