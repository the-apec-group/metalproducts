"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Layers, Flame, CheckCircle2, ChevronRight } from "lucide-react";
import Link from "next/link";

interface TankSpec {
  model: string;
  trademark?: string;
  capacity: string;
  ulStandard: string;
  wallType: string;
  containment: string;
  fireRating: string;
  applications: string;
  keyFeature: string;
  href?: string;
}

const astSpecs: TankSpec[] = [
  {
    model: "Fireguard®",
    trademark: "STI Licensed",
    capacity: "250 – 50,000 Gal",
    ulStandard: "UL 2085",
    wallType: "Double-Wall",
    containment: "Insulated 110%+",
    fireRating: "2-Hour Thermal (2,000°F)",
    applications: "Mission-critical backup power, commercial fleet fueling, municipal depots, aviation",
    keyFeature: "Ballistic & projectile impact tested; allows zero-clearance setback requirements",
    href: "/above-ground-tanks/fireguard-ul-2085",
  },
  {
    model: "Flameshield®",
    trademark: "STI Licensed",
    capacity: "250 – 50,000 Gal",
    ulStandard: "UL 142",
    wallType: "Double-Wall",
    containment: "Secondary Steel Shell",
    fireRating: "2-Hour Fire-Tested",
    applications: "Industrial diesel generator sub-bases, fleet fueling, fuel oil distribution",
    keyFeature: "Built-in secondary containment with interstitial vacuum/liquid monitoring ports",
    href: "/above-ground-tanks/flameshield-ul-142",
  },
  {
    model: "UL-142 Double-Wall",
    capacity: "250 – 60,000+ Gal",
    ulStandard: "UL 142",
    wallType: "Double-Wall",
    containment: "Type I / Type II Steel",
    fireRating: "Atmospheric Standard",
    applications: "Commercial fleet storage, chemical holding, bulk petroleum distribution hubs",
    keyFeature: "Full vacuum-testable annular space with dedicated interstitial leak gauge port",
  },
  {
    model: "UL-142 Single-Wall",
    capacity: "150 – 50,000+ Gal",
    ulStandard: "UL 142",
    wallType: "Single-Wall",
    containment: "Requires Dike/Basin",
    fireRating: "Atmospheric Standard",
    applications: "Indoor diked enclosures, lube oil rooms, dedicated concrete secondary containment",
    keyFeature: "Cost-effective primary storage; heavy commercial grade steel with epoxy interior/exterior",
  },
  {
    model: "Generator Day Tanks",
    capacity: "50 – 2,000 Gal",
    ulStandard: "UL 142",
    wallType: "Single / Double-Wall",
    containment: "Integrated Basin",
    fireRating: "Atmospheric Standard",
    applications: "Data center generators, hospital emergency power, municipal water pump stations",
    keyFeature: "Pre-piped supply/return manifolds, fuel level float switches, and solenoid valve options",
  },
  {
    model: "Skid-Mounted AST",
    capacity: "500 – 20,000 Gal",
    ulStandard: "UL 142 / UL 2085",
    wallType: "Single / Double-Wall",
    containment: "Channel Iron Skids",
    fireRating: "Standard or 2-Hour",
    applications: "Construction jobsites, agricultural fueling, remote temporary fleet operations",
    keyFeature: "Heavy-duty structural channel skids for rugged field relocation and ground clearance",
  },
];

const Specs_AboveGround: React.FC = () => {
  const [selectedStandard, setSelectedStandard] = useState<string>("ALL");

  const filteredSpecs = selectedStandard === "ALL" 
    ? astSpecs 
    : astSpecs.filter(s => s.ulStandard.includes(selectedStandard));

  return (
    <section className="relative bg-[#111] py-28 overflow-hidden text-white border-t border-white/[0.08]" id="technical-specifications">
      <style>{`
        .ast-spec-display { font-family: var(--font-oswald), sans-serif; }
        .ast-spec-mono    { font-family: var(--font-space-mono), monospace; }
        .ast-spec-paper-grid {
          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 52px 52px;
        }
      `}</style>

      {/* Grid Pattern */}
      <div className="absolute inset-0 ast-spec-paper-grid pointer-events-none" />

      {/* Ambient Red Glow */}
      <div className="absolute top-1/4 -right-40 w-96 h-96 rounded-full bg-[#c62931] opacity-[0.08] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 -left-40 w-96 h-96 rounded-full bg-[#c62931] opacity-[0.05] blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-5 h-px bg-[#c62931]" />
            <span className="ast-spec-mono text-[#c62931] text-xs tracking-[0.45em] uppercase">
              Engineering Specs
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h2 className="ast-spec-display font-bold text-white uppercase leading-[0.9] text-[clamp(2.4rem,4vw,3.6rem)]">
                Aboveground Tank
                <br />
                <span className="text-[#c62931]">Technical Specifications</span>
              </h2>
              <p className="ast-spec-mono text-white/60 text-sm max-w-2xl mt-4 leading-relaxed">
                Fabricated to strict UL and Steel Tank Institute (STI/SPFA) standards in Suwanee, GA. 
                Compare dimensions, fire protection ratings, and secondary containment architectures below.
              </p>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="ast-spec-mono text-xs text-white/40 uppercase mr-2 tracking-wider">
                Filter Standard:
              </span>
              {["ALL", "UL 2085", "UL 142"].map((standard) => (
                <button
                  key={standard}
                  onClick={() => setSelectedStandard(standard)}
                  className={`ast-spec-mono text-xs px-3.5 py-1.5 uppercase transition-all duration-200 border ${
                    selectedStandard === standard
                      ? "bg-[#c62931] text-white border-[#c62931] shadow-lg shadow-[#c62931]/20 font-bold"
                      : "bg-white/5 text-white/70 border-white/10 hover:border-white/30 hover:text-white"
                  }`}
                >
                  {standard}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Responsive Table Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="border border-white/10 bg-[#161616]/90 backdrop-blur-sm overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[980px]">
              <thead>
                <tr className="border-b border-white/15 bg-white/[0.03]">
                  <th className="py-4 px-5 ast-spec-mono text-xs uppercase tracking-wider text-[#c62931] font-semibold">
                    Tank Model & License
                  </th>
                  <th className="py-4 px-5 ast-spec-mono text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Capacity (Gal)
                  </th>
                  <th className="py-4 px-5 ast-spec-mono text-xs uppercase tracking-wider text-white/80 font-semibold">
                    UL Standard
                  </th>
                  <th className="py-4 px-5 ast-spec-mono text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Wall Type
                  </th>
                  <th className="py-4 px-5 ast-spec-mono text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Thermal / Fire Rating
                  </th>
                  <th className="py-4 px-5 ast-spec-mono text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Typical Applications
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {filteredSpecs.map((spec, idx) => (
                  <tr 
                    key={idx}
                    className="hover:bg-white/[0.02] transition-colors duration-150 group"
                  >
                    {/* Model */}
                    <td className="py-4 px-5 align-top">
                      <div className="flex items-center gap-2">
                        {spec.href ? (
                          <Link
                            href={spec.href}
                            className="ast-spec-display text-white text-lg font-bold uppercase tracking-wide hover:text-[#c62931] transition-colors inline-flex items-center gap-1.5"
                          >
                            {spec.model}
                            <ChevronRight className="w-4 h-4 text-[#c62931]" />
                          </Link>
                        ) : (
                          <span className="ast-spec-display text-white text-lg font-bold uppercase tracking-wide group-hover:text-[#c62931] transition-colors">
                            {spec.model}
                          </span>
                        )}
                      </div>
                      {spec.trademark && (
                        <span className="inline-block mt-1 ast-spec-mono text-[10px] text-[#c62931] bg-[#c62931]/10 px-2 py-0.5 uppercase tracking-wider font-semibold border border-[#c62931]/20">
                          {spec.trademark}
                        </span>
                      )}
                      <p className="ast-spec-mono text-white/50 text-xs mt-1.5 leading-relaxed max-w-xs">
                        {spec.keyFeature}
                      </p>
                      {spec.href && (
                        <Link
                          href={spec.href}
                          className="inline-flex items-center gap-1 mt-2 text-[11px] ast-spec-mono text-[#c62931] hover:underline font-semibold uppercase tracking-wider"
                        >
                          View Model Specs
                          <ChevronRight className="w-3 h-3" />
                        </Link>
                      )}
                    </td>

                    {/* Capacity */}
                    <td className="py-4 px-5 align-top ast-spec-mono text-sm text-white font-medium">
                      {spec.capacity}
                    </td>

                    {/* UL Standard */}
                    <td className="py-4 px-5 align-top">
                      <span className="inline-flex items-center gap-1.5 ast-spec-mono text-xs font-semibold text-white bg-white/10 px-2.5 py-1 uppercase tracking-wide">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#c62931]" />
                        {spec.ulStandard}
                      </span>
                    </td>

                    {/* Wall Type */}
                    <td className="py-4 px-5 align-top">
                      <div className="flex items-center gap-1.5 ast-spec-mono text-xs text-white/80">
                        <Layers className="w-3.5 h-3.5 text-white/40" />
                        <span>{spec.wallType}</span>
                      </div>
                      <span className="ast-spec-mono text-[11px] text-white/40 block mt-1">
                        {spec.containment}
                      </span>
                    </td>

                    {/* Fire Rating */}
                    <td className="py-4 px-5 align-top">
                      <div className="flex items-center gap-1.5 ast-spec-mono text-xs text-white/90">
                        <Flame className={`w-3.5 h-3.5 ${spec.fireRating.includes("2-Hour") ? "text-[#c62931]" : "text-white/40"}`} />
                        <span>{spec.fireRating}</span>
                      </div>
                    </td>

                    {/* Applications */}
                    <td className="py-4 px-5 align-top ast-spec-mono text-xs text-white/70 leading-relaxed max-w-sm">
                      {spec.applications}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Table Footer Callout */}
          <div className="border-t border-white/10 p-5 bg-white/[0.02] flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#c62931] flex-shrink-0" />
              <p className="ast-spec-mono text-xs text-white/70 leading-relaxed">
                Need customized nozzle configurations, internal compartment baffles, or Morrison Bros. vents? 
                All tanks are custom-fabricated to order.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 ast-spec-mono text-xs text-white bg-[#c62931] hover:bg-[#a91f27] px-4 py-2 uppercase tracking-wider font-semibold transition-colors flex-shrink-0"
            >
              Request Custom Quote
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Specs_AboveGround;
