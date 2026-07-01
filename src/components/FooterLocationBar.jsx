import React from "react";
import { MapPin, Phone, Info } from "lucide-react";

/**
 * Address + phone strip and cookie notice above the main footer (Wells brand bars).
 */
export default function FooterLocationBar({
  addressLine = "No. ND2/3, East Legon, Accra",
  phone = "Contact via email",
  mapQuery = "East+Legon,+Accra,+Ghana",
  useMapLink = true,
  containerClassName = "max-w-7xl mx-auto px-4",
}) {
  return (
    <div className="bg-slate-950 text-white">
      <div className={`${containerClassName} rounded-[32px] border border-white/10 bg-slate-900/80 p-4 shadow-[0_32px_120px_-70px_rgba(0,0,0,0.8)] backdrop-blur-xl`}> 
        <div className="grid gap-4 md:grid-cols-[1.6fr_1fr_1.2fr] lg:grid-cols-[1.8fr_1fr_1.4fr] items-center">
          <div className="flex items-center gap-4 rounded-[28px] bg-white/5 p-4 shadow-inner">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-primary/15 text-primary">
              <MapPin className="h-6 w-6" />
            </span>
            <div>
              {useMapLink ? (
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-white transition-colors hover:text-secondary"
                >
                  {addressLine}
                </a>
              ) : (
                <div className="text-sm font-semibold text-white">{addressLine}</div>
              )}
              <p className="mt-1 text-xs text-slate-400">Open map for directions</p>
            </div>
          </div>

          <div className="rounded-[28px] bg-white/5 p-4 shadow-inner">
            <div className="flex items-center gap-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-secondary/15 text-secondary">
                <Phone className="h-6 w-6" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">Contact</p>
                <p className="mt-1 text-sm text-slate-300">{phone}</p>
              </div>
            </div>
          </div>

          <div className="rounded-[28px] bg-accent/10 p-4 shadow-inner transition hover:bg-accent/20">
            <div className="flex items-center gap-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-accent text-white">
                <Info className="h-6 w-6" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">Cookies notice</p>
                <p className="mt-1 text-sm text-slate-200">Our website uses cookies to improve your experience.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
