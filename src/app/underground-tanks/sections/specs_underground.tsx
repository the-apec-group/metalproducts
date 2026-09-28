"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Layers, Droplets, CheckCircle2, ChevronRight } from "lucide-react";
import Link from "next/link";

interface UstSpec {
  model: string;
  trademark?: string;
  capacity: string;
  ulStandard: string;
  wallType: string;
  corrosionDefense: string;
  warranty: string;
  applications: string;
  keyFeature: string;
  href?: string;
}

const ustSpecs: UstSpec[] = [
  {
    model: "STI-P3®",
    trademark: "STI Licensed",
    capacity: "550 – 50,000+ Gal",
    ulStandard: "UL 58 & UL 1746",
    wallType: "Single or Double-Wall",
    corrosionDefense: "Triple Protection: Sacrificial Anodes + Urethane Coating + Dielectric Isolation",
    warranty: "30-Year STI Limited Warranty",
    applications: "Retail fueling stations, highway rest plazas, fleet dispatch centers, municipal facilities",
    keyFeature: "Pre-engineered cathodic protection with zinc or magnesium sacrificial anodes; zero external power needed",
    href: "/underground-tanks/sti-p3",
  },
  {
    model: "ACT-100® Composite",
    trademark: "STI Licensed",
    capacity: "550 – 50,000+ Gal",
    ulStandard: "UL 1746 Part 2 & UL 58",
    wallType: "Single or Double-Wall",
    corrosionDefense: "100-mil Thick Fiberglass-Reinforced Plastic (FRP) Laminate",
    warranty: "30-Year Structural & Corrosion Warranty",
    applications: "Aggressive corrosive soils, high stray current zones, commercial retail gas stations",
    keyFeature: "Seamless FRP cladding bonded directly to steel shell; zero anodes required; 100% spark tested",
    href: "/underground-tanks/act-100",
  },
  {
    model: "ACT-100-U® Urethane",
    trademark: "STI Licensed",
    capacity: "550 – 50,000+ Gal",
    ulStandard: "UL 1746 Part 2 & UL 58",
    wallType: "Single or Double-Wall",
    corrosionDefense: "100-mil High-Performance Polyurethane Coating",
    warranty: "30-Year Structural & Corrosion Warranty",
    applications: "Retail petroleum stations, alternative fuel storage (E85, biodiesel, DEF), fleet depots",
    keyFeature: "High-dielectric polyurethane barrier impervious to soil chemicals; internal steel provides complete fuel compatibility",
  },
  {
    model: "Elutron® Jacketed",
    trademark: "Jacketed Technology",
    capacity: "550 – 40,000 Gal",
    ulStandard: "UL 1746 Part 3 & UL 58",
    wallType: "Double-Wall Jacketed",
    corrosionDefense: "Non-Metallic Polyurethane / FRP Secondary Containment Jacket",
    warranty: "30-Year Corrosion Protection",
    applications: "High water table environments, environmentally sensitive drinking water aquifers",
    keyFeature: "True 360-degree secondary containment with stand-off mesh and vacuum-testable annular space",
  },
  {
    model: "UL-58 Standard Steel",
    capacity: "550 – 50,000+ Gal",
    ulStandard: "UL 58",
    wallType: "Single or Double-Wall",
    corrosionDefense: "Commercial Sandblast + Coal Tar Epoxy Exterior",
    warranty: "Manufacturer Standard",
    applications: "Industrial process water, subsurface wastewater holding, engineered field cathodic protection systems",
    keyFeature: "Rugged structural steel cylinder meeting strict EPA 40 CFR Part 280 subsurface containment criteria",
  },
];

const Specs_Underground: React.FC = () => {
  const [selectedStandard, setSelectedStandard] = useState<string>("ALL");

  const filteredSpecs = selectedStandard === "ALL" 
    ? ustSpecs 
    : ustSpecs.filter(s => s.ulStandard.includes(selectedStandard));

  return (
    <section className="relative bg-[#111] py-28 overflow-hidden text-white border-t border-white/[0.08]" id="technical-specifications">
      <style>{`
        .ust-spec-display { font-family: var(--font-oswald), sans-serif; }
        .ust-spec-mono    { font-family: var(--font-space-mono), monospace; }
        .ust-spec-paper-grid {
          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 52px 52px;
        }
      `}</style>

      {/* Grid Pattern */}
      <div className="absolute inset-0 ust-spec-paper-grid pointer-events-none" />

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
            <span className="ust-spec-mono text-[#c62931] text-xs tracking-[0.45em] uppercase">
              Engineering Specs
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h2 className="ust-spec-display font-bold text-white uppercase leading-[0.9] text-[clamp(2.4rem,4vw,3.6rem)]">
                Underground Tank
                <br />
                <span className="text-[#c62931]">Technical Specifications</span>
              </h2>
              <p className="ust-spec-mono text-white/60 text-sm max-w-2xl mt-4 leading-relaxed">
                UL 58 and UL 1746 compliant subsurface storage tanks fabricated in Suwanee, GA. 
                Engineered to meet EPA 40 CFR Part 280, NFPA 30, and PEI RP100 standards for corrosion resistance.
              </p>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="ust-spec-mono text-xs text-white/40 uppercase mr-2 tracking-wider">
                Filter Standard:
              </span>
              {["ALL", "UL 1746", "UL 58"].map((standard) => (
                <button
                  key={standard}
                  onClick={() => setSelectedStandard(standard)}
                  className={`ust-spec-mono text-xs px-3.5 py-1.5 uppercase transition-all duration-200 border ${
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
                  <th className="py-4 px-5 ust-spec-mono text-xs uppercase tracking-wider text-[#c62931] font-semibold">
                    UST Model & Technology
                  </th>
                  <th className="py-4 px-5 ust-spec-mono text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Capacity (Gal)
                  </th>
                  <th className="py-4 px-5 ust-spec-mono text-xs uppercase tracking-wider text-white/80 font-semibold">
                    UL Standard
                  </th>
                  <th className="py-4 px-5 ust-spec-mono text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Wall Type
                  </th>
                  <th className="py-4 px-5 ust-spec-mono text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Corrosion Defense & Warranty
                  </th>
                  <th className="py-4 px-5 ust-spec-mono text-xs uppercase tracking-wider text-white/80 font-semibold">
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
                            className="ust-spec-display text-white text-lg font-bold uppercase tracking-wide hover:text-[#c62931] transition-colors inline-flex items-center gap-1.5"
                          >
                            {spec.model}
                            <ChevronRight className="w-4 h-4 text-[#c62931]" />
                          </Link>
                        ) : (
                          <span className="ust-spec-display text-white text-lg font-bold uppercase tracking-wide group-hover:text-[#c62931] transition-colors">
                            {spec.model}
                          </span>
                        )}
                      </div>
                      {spec.trademark && (
                        <span className="inline-block mt-1 ust-spec-mono text-[10px] text-[#c62931] bg-[#c62931]/10 px-2 py-0.5 uppercase tracking-wider font-semibold border border-[#c62931]/20">
                          {spec.trademark}
                        </span>
                      )}
                      <p className="ust-spec-mono text-white/50 text-xs mt-1.5 leading-relaxed max-w-xs">
                        {spec.keyFeature}
                      </p>
                      {spec.href && (
                        <Link
                          href={spec.href}
                          className="inline-flex items-center gap-1 mt-2 text-[11px] ust-spec-mono text-[#c62931] hover:underline font-semibold uppercase tracking-wider"
                        >
                          View Model Specs
                          <ChevronRight className="w-3 h-3" />
                        </Link>
                      )}
                    </td>

                    {/* Capacity */}
                    <td className="py-4 px-5 align-top ust-spec-mono text-sm text-white font-medium">
                      {spec.capacity}
                    </td>

                    {/* UL Standard */}
                    <td className="py-4 px-5 align-top">
                      <span className="inline-flex items-center gap-1.5 ust-spec-mono text-xs font-semibold text-white bg-white/10 px-2.5 py-1 uppercase tracking-wide">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#c62931]" />
                        {spec.ulStandard}
                      </span>
                    </td>

                    {/* Wall Type */}
                    <td className="py-4 px-5 align-top">
                      <div className="flex items-center gap-1.5 ust-spec-mono text-xs text-white/80">
                        <Layers className="w-3.5 h-3.5 text-white/40" />
                        <span>{spec.wallType}</span>
                      </div>
                    </td>

                    {/* Corrosion Defense */}
                    <td className="py-4 px-5 align-top">
                      <div className="flex items-start gap-1.5 ust-spec-mono text-xs text-white/90">
                        <Droplets className="w-3.5 h-3.5 text-[#c62931] mt-0.5 flex-shrink-0" />
                        <div>
                          <span>{spec.corrosionDefense}</span>
                          <span className="block text-[11px] text-[#c62931] font-semibold mt-1">
                            {spec.warranty}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Applications */}
                    <td className="py-4 px-5 align-top ust-spec-mono text-xs text-white/70 leading-relaxed max-w-sm">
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
              <p className="ust-spec-mono text-xs text-white/70 leading-relaxed">
                Compatible with Morrison Bros. Co. manhole covers, OPW containment sumps, and interstitial electronic sensors.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 ust-spec-mono text-xs text-white bg-[#c62931] hover:bg-[#a91f27] px-4 py-2 uppercase tracking-wider font-semibold transition-colors flex-shrink-0"
            >
              Request UST Pricing
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Specs_Underground;
