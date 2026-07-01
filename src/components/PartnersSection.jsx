import React from "react";
import { WELLS } from "@/assets/wells";

const partners = [
  { name: "GPMC", logo: WELLS.partners.gpmc, alt: "GPMC logo" },
  { name: "BOST", logo: WELLS.partners.bost, alt: "BOST logo" },
  { name: "Star Oil", logo: WELLS.partners.starOil, alt: "Star Oil logo" },
  { name: "Refuel Energy", logo: WELLS.partners.refuelEnergy, alt: "Refuel Energy logo" },
  { name: "Partner", logo: WELLS.partners.partner5, alt: "Industry partner" },
];

export default function PartnersSection() {
  return (
    <section className="bg-white py-16">
      <div className="site-container mx-auto max-w-6xl">
        <div className="text-center mb-10">
          <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">Key Partners</p>
          <h2 className="mt-4 font-heading text-3xl font-bold text-foreground sm:text-4xl">
            We’ve worked with some of the best companies.
          </h2>
        </div>

        <div className="rounded-[2rem] border border-border/70 bg-slate-50 p-8 shadow-lg shadow-slate-900/5">
          <div className="flex flex-wrap items-center justify-center gap-8 px-4 py-6">
            {partners.map((partner) => (
              <img
                key={partner.name}
                src={partner.logo}
                alt={partner.alt}
                className="h-16 w-auto max-w-[140px] object-contain grayscale-[20%] transition duration-300 hover:grayscale-0"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
