import React from "react";
import Header from "@/components/Header";
import HeroCarousel from "@/components/HeroCarousel";
import HomeHighlightsSection from "@/components/HomeHighlightsSection";
import PartnersSection from "@/components/PartnersSection";
import ValuesSection from "@/components/ValuesSection";
import Footer from "@/components/Footer";
import FooterLocationBar from "@/components/FooterLocationBar";
import { wellsLogo } from "@/assets/wells";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="site-page relative">
      <img
        src={wellsLogo}
        alt="Wells Petroleum brand watermark"
        className="pointer-events-none absolute right-4 top-28 z-0 hidden h-44 w-auto opacity-10 lg:block"
      />
      <Header />
      <HeroCarousel />
      <main className="relative z-10 mx-auto w-full max-w-[1600px] px-0 sm:px-4 lg:px-8">
        <HomeHighlightsSection />
        <PartnersSection />
        <ValuesSection />

        <section className="bg-white py-16">
          <div className="site-container mx-auto flex max-w-5xl flex-col items-center rounded-[2rem] border border-border/70 bg-white p-10 text-center shadow-xl shadow-slate-900/5">
            <p className="text-sm uppercase tracking-[0.32em] text-muted-foreground">Message WellsPetroleum</p>
            <h2 className="mt-4 font-heading text-3xl font-bold text-foreground sm:text-4xl">Let us partner for development</h2>
            <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
              Reach out today for tailored bulk fuel, engineering, and energy solutions built around reliability and stewardship.
            </p>
            <Button asChild className="mt-8 font-semibold">
              <Link to="/Contact">Contact us now</Link>
            </Button>
          </div>
        </section>
      </main>

      <FooterLocationBar containerClassName="site-container" />
      <Footer />
    </div>
  );
}
