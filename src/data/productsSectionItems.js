import { WELLS } from "@/assets/wells";

/**
 * Products & services for Wells Petroleum (home + Services page).
 */
export const productsSectionItems = [
  {
    title: "Bulk petroleum import & distribution",
    category: "Supply",
    description:
      "We trade refined petroleum products as a bulk importer and distributor, delivering reliable volumes to Bulk Distribution Companies and Oil Marketing Companies across Ghana.",
    image: WELLS.bulkDistribution,
    link: "/Services",
  },
  {
    title: "Collateral management arrangements",
    category: "Finance",
    description:
      "Structured collateral management with serious investors and suppliers — enabling secure trade flows and timely delivery to ready off-takers.",
    image: WELLS.collateral,
    link: "/Services",
  },
  {
    title: "BDC & OMC supply",
    category: "Partners",
    description:
      "Partnering with Bulk Distribution Companies and Oil Marketing Companies to move quality products through the downstream value chain with dependable service.",
    image: WELLS.petroleum,
    link: "/Services",
  },
  {
    title: "Refined petroleum products",
    category: "Products",
    description:
      "High-quality refined fuels supplied on schedule — built on professionalism, accuracy, and customer satisfaction at every handoff.",
    image: WELLS.heroSlide1,
    link: "/Services",
  },
  {
    title: "Engineering & operations",
    category: "Engineering",
    description:
      "Engineering capability aligned with petroleum operations — planning ahead, training teams, and executing work responsibly across the sector.",
    image: WELLS.engineering,
    link: "/About",
  },
  {
    title: "Sustainable energy pathways",
    category: "Sustainability",
    description:
      "Committed to innovation and environmental stewardship as we pioneer practical steps toward sustainable energy solutions in Ghana and beyond.",
    image: WELLS.sustainable,
    link: "/About",
  },
];

const HOME_PRODUCT_LINKS = [
  "/Services",
  "/Services",
  "/Services",
  "/Services",
  "/About",
  "/About",
];

export const homeProductsSectionItems = HOME_PRODUCT_LINKS.map((link, i) => ({
  ...productsSectionItems[i],
  link,
}));
