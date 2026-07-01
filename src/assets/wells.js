import { resolvePublicPath } from "@/config/siteMedia";

const img = (file) => resolvePublicPath(`/images/wells/${file}`);

export const wellsLogo = img("whatsapp_image_2025-06-20_at_19.38.56_1e3b1735-removebg-preview3.png");

export const WELLS = {
  logo: wellsLogo,
  heroSlide1: img("image-1.png"),
  heroSlide2: img("view-male-engineer-work-engineers-day-celebration-1.jpg"),
  heroSlide3: img("view-tank-container-water-storage-1.jpg"),
  vision: img("view-male-engineer-work-engineers-day-celebration.jpg"),
  mission: img("beautiful-sunset-oil-field-with-pump-jack.jpg"),
  bulkDistribution: img("view-tank-container-water-storage-1.jpg"),
  engineering: img("view-male-engineer-work-engineers-day-celebration-1.jpg"),
  petroleum: img("beautiful-sunset-oil-field-with-pump-jack.jpg"),
  collateral: img("image-1.png"),
  sustainable: img("beautiful-sunset-oil-field-with-pump-jack.jpg"),
  partners: {
    gpmc: img("partners/gpmc.png"),
    bost: img("partners/bost.jpeg"),
    starOil: img("partners/star-oil.svg"),
    refuelEnergy: img("partners/refuel-energy.webp"),
    partner5: img("partners/whatsapp-image-2025-06-20-at-19.37.09_2ea2f2dc.jpg"),
  },
};
