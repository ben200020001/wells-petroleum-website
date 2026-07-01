import React from "react";
import { Button } from "@/components/ui/button";
import { MapPin, Package } from "lucide-react";
import { Link } from "react-router-dom";

export default function InfoBanner() {
  return (
    <div className="bg-muted py-4 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center gap-4 text-center md:text-left">
        <p className="text-sm text-foreground font-medium">
          Wells Petroleum &amp; Engineering Limited delivers quality, reliable and timely supply of petroleum products
          through bulk import, collateral management, and partnerships with BDCs and OMCs — building toward sustainable
          energy solutions across Ghana.
        </p>
        <div className="flex gap-3">
          <Link to="/Contact">
            <Button variant="default" size="sm" className="font-semibold">
              <MapPin className="w-4 h-4 mr-2" />
              Visit our office
            </Button>
          </Link>
          <Link to="/Services">
            <Button variant="outline" size="sm" className="font-semibold border-primary text-primary hover:bg-primary hover:text-white">
              <Package className="w-4 h-4 mr-2" />
              View all services
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}