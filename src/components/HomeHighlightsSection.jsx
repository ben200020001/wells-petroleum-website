import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { WELLS } from "@/assets/wells";

export default function HomeHighlightsSection() {
  return (
    <section className="bg-slate-100 py-16 md:py-24">
      <div className="site-container mx-auto grid gap-8 lg:grid-cols-2 items-center">
        <article className="group overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-slate-900/5 transition-transform duration-500 hover:-translate-y-1">
          <div className="relative aspect-[4/3] overflow-hidden">
            <img
              src={WELLS.vision}
              alt="Wells Petroleum vision imagery"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="space-y-6 p-8">
            <span className="text-xs uppercase tracking-[0.35em] text-secondary">Our Vision</span>
            <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">Be a leading force in the global energy sector</h2>
            <p className="text-muted-foreground leading-relaxed">
              Be a leading force in the global energy sector, pioneering sustainable energy solutions while empowering communities and driving economic growth.
            </p>
            <Button asChild className="font-semibold">
              <Link to="/About">Learn More</Link>
            </Button>
          </div>
        </article>

        <article className="group overflow-hidden rounded-[2rem] bg-slate-950 text-white shadow-xl shadow-slate-950/20 transition-transform duration-500 hover:-translate-y-1">
          <div className="relative aspect-[4/3] overflow-hidden">
            <img
              src={WELLS.mission}
              alt="Wells Petroleum mission imagery"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 brightness-90"
            />
          </div>
          <div className="space-y-6 p-8">
            <span className="text-xs uppercase tracking-[0.35em] text-secondary/75">Our Mission</span>
            <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">Deliver sustainable energy solutions with responsible service</h2>
            <p className="text-slate-300 leading-relaxed">
              We deliver sustainable energy solutions by offering high-quality petroleum products and reliable customer services while committing to innovation, customer satisfaction, and environmental stewardship.
            </p>
            <Button asChild variant="outline" className="border-white/40 bg-background text-slate-950 hover:bg-white/90 hover:text-slate-950 font-semibold">
              <Link to="/Services">Our services</Link>
            </Button>
          </div>
        </article>
      </div>
    </section>
  );
}
