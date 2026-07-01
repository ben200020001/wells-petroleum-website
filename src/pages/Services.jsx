import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FooterLocationBar from "@/components/FooterLocationBar";
import { Link } from "react-router-dom";
import { productsSectionItems } from "@/data/productsSectionItems";
import { ArrowRight } from "lucide-react";

export default function Services() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="bg-muted text-foreground py-10 pt-[140px]">
        <div className="mx-auto my-1 px-3 max-w-7xl">
          <h1 className="mb-4 pt-10 pb-3 text-3xl font-semibold md:text-5xl">Products &amp; Services</h1>
          <div className="text-muted-foreground flex items-center gap-2">
            <Link to="/Home" className="text-primary hover:text-accent transition-colors">
              Home
            </Link>
            <span>/</span>
            <span>Products &amp; Services</span>
          </div>
        </div>
      </div>

      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-muted-foreground max-w-3xl mb-12 text-lg leading-relaxed">
            Wells Petroleum &amp; Engineering Limited provides bulk petroleum import and distribution, collateral management
            arrangements, and supply to BDCs and OMCs — with engineering capability and a commitment to sustainable energy.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {productsSectionItems.map((service) => (
              <article
                key={service.title}
                className="rounded-2xl border border-border/60 overflow-hidden bg-white shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="h-52 overflow-hidden">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">{service.category}</span>
                  <h2 className="font-heading font-bold text-xl mt-2 mb-3">{service.title}</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
                  <Link
                    to="/Contact"
                    className="inline-flex items-center mt-4 text-sm font-semibold text-primary hover:underline"
                  >
                    Enquire
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FooterLocationBar containerClassName="site-container" />
      <Footer />
    </div>
  );
}
