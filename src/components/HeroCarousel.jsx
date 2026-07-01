import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { WELLS } from "@/assets/wells";

const slides = [
  {
    title: "WELLS PETROLEUM",
    subtitle: "VISION & MISSION",
    tagline: "Quality, reliable and timely supply.",
    description:
      "We trade refined petroleum products as a bulk importer and distributor through collateral management — partnering with investors and suppliers to serve BDCs, OMCs, and ready off-takers across Ghana.",
    image: WELLS.heroSlide1,
    cta: "About Wells",
    link: "/About",
  },
  {
    title: "BULK IMPORT",
    subtitle: "DISTRIBUTION",
    tagline: "Supply you can stand behind.",
    description:
      "Collateral management arrangements with serious investors and suppliers — delivering high-quality refined products with dependable customer service to the downstream sector.",
    image: WELLS.heroSlide3,
    cta: "Our services",
    link: "/Services",
  },
  {
    title: "ENGINEERING",
    subtitle: "EXCELLENCE",
    tagline: "Professional. Prudent. Timely.",
    description:
      "Our engineering and operations teams plan ahead, train continuously, and execute with accuracy — supporting petroleum trade and sustainable energy transitions.",
    image: WELLS.heroSlide2,
    cta: "Our values",
    link: "/About",
  },
  {
    title: "SUSTAINABLE",
    subtitle: "ENERGY FUTURE",
    tagline: "Innovation with stewardship.",
    description:
      "Be a leading force in the global energy sector — pioneering sustainable solutions while empowering communities and driving economic growth.",
    image: WELLS.mission,
    cta: "Partner with us",
    link: "/Contact",
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % slides.length);
  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);

  const slide = slides[current];

  return (
    <section className="relative w-full overflow-hidden bg-foreground">
      <div className="relative min-h-[95vh] w-full">
        {slides.map((s, i) => (
          <div
            key={s.title}
            className={`absolute inset-0 transition-opacity duration-700 ${
              i === current ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <img src={s.image} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/25" />
          </div>
        ))}

        <div className="absolute inset-0 z-20 flex items-center">
          <div className="site-container w-full py-32 md:py-36">
            <div className="max-w-3xl text-white">
              <p className="text-secondary font-semibold tracking-[0.35em] text-xs sm:text-sm uppercase mb-4">
                {slide.subtitle}
              </p>
              <h1 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight tracking-[-0.02em]">
                {slide.title}
              </h1>
              <p className="mt-4 text-xl sm:text-2xl font-semibold text-secondary max-w-3xl leading-tight">
                {slide.tagline}
              </p>
              <p className="mt-5 text-sm sm:text-base lg:text-lg text-white/85 leading-relaxed max-w-2xl">
                {slide.description}
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Button asChild size="lg" className="bg-primary px-8 py-4 text-base font-semibold hover:bg-primary/90">
                  <Link to={slide.link}>{slide.cta}</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white/40 bg-white/5 px-8 py-4 text-base text-white hover:bg-white/10 font-semibold"
                >
                  <Link to="/Contact">Contact us</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={prev}
          className="absolute left-4 top-1/2 z-30 -translate-y-1/2 rounded-full bg-white/15 p-3 text-white backdrop-blur hover:bg-white/25 transition-colors"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-7 w-7" />
        </button>
        <button
          type="button"
          onClick={next}
          className="absolute right-4 top-1/2 z-30 -translate-y-1/2 rounded-full bg-white/15 p-3 text-white backdrop-blur hover:bg-white/25 transition-colors"
          aria-label="Next slide"
        >
          <ChevronRight className="h-7 w-7" />
        </button>

        <div className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 gap-3">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrent(i)}
              className={`h-3 rounded-full transition-all ${
                i === current ? "w-12 bg-secondary" : "w-3 bg-white/50"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
