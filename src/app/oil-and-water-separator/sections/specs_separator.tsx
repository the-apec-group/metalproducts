"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Layers, Gauge, CheckCircle2, ChevronRight } from "lucide-react";
import Link from "next/link";

interface SeparatorSpec {
  model: string;
  flowRate: string;
  oilStorage: string;
  standards: string;
  wallType: string;
  effluentPurity: string;
  applications: string;
  keyFeature: string;
}

const separatorSpecs: SeparatorSpec[] = [
  {
    model: "AquaClean® Compact (10–75)",
    flowRate: "10 – 75 GPM",
    oilStorage: "100 – 500 Gal",
    standards: "UL 142 / UL 58 & EPA SPCC",
    wallType: "Single or Double-Wall",
    effluentPurity: "< 10 mg/L (10 ppm) Free Oil",
    applications: "Auto dealerships, commercial quick lubes, small municipal vehicle wash bays",
    keyFeature: "Compact footprint with removable parallel-corrugated coalescing packs for easy cleanout",
  },
  {
    model: "AquaClean® Standard (100–500)",
    flowRate: "100 – 500 GPM",
    oilStorage: "500 – 2,500 Gal",
    standards: "UL 142 / UL 58 & API 421",
    wallType: "Single or Double-Wall Steel",
    effluentPurity: "< 10 mg/L (10 ppm) Free Oil",
    applications: "Commercial truck fleet wash facilities, transit bus depots, industrial maintenance yards",
    keyFeature: "Integral grit and sand sediment chamber prevents sludge buildup on primary coalescing media",
  },
  {
    model: "AquaClean® High-Flow (600–1,500)",
    flowRate: "600 – 1,500 GPM",
    oilStorage: "2,500 – 6,000 Gal",
    standards: "UL 142 / UL 58 & API 421",
    wallType: "Double-Wall Insulated/Jacketed",
    effluentPurity: "< 5 mg/L (5 ppm) with Polishers",
    applications: "Intermodal rail hubs, logistics centers, heavy equipment manufacturing plants",
    keyFeature: "Multi-stage coalescer matrix capturing oil droplets down to 20 microns under surge flow conditions",
  },
  {
    model: "AquaClean® Industrial / Airport (1,500–3,000+)",
    flowRate: "1,500 – 3,000+ GPM",
    oilStorage: "6,000 – 15,000+ Gal",
    standards: "UL 58 / UL 142 & EPA SPCC",
    wallType: "Heavy Double-Wall Carbon Steel",
    effluentPurity: "< 5 mg/L (5 ppm) Free Oil",
    applications: "Airport deicing and fueling aprons, military aircraft wash racks, bulk petrochemical terminals",
    keyFeature: "High-volume emergency hydrocarbon spill stop valve with automatic shutoff float and remote telemetry",
  },
];

const Specs_Separator: React.FC = () => {
  const [selectedType, setSelectedType] = useState<string>("ALL");

  const filteredSpecs = selectedType === "ALL"
    ? separatorSpecs
    : selectedType === "COMPACT"
    ? separatorSpecs.slice(0, 2)
    : separatorSpecs.slice(2);

  return (
    <section className="relative bg-[#111] py-28 overflow-hidden text-white border-t border-white/[0.08]" id="technical-specifications">
      <style>{`
        .sep-spec-display { font-family: var(--font-oswald), sans-serif; }
        .sep-spec-mono    { font-family: var(--font-space-mono), monospace; }
        .sep-spec-paper-grid {
          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 52px 52px;
        }
      `}</style>

      {/* Grid Pattern */}
      <div className="absolute inset-0 sep-spec-paper-grid pointer-events-none" />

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
            <span className="sep-spec-mono text-[#c62931] text-xs tracking-[0.45em] uppercase">
              Engineering Specs
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h2 className="sep-spec-display font-bold text-white uppercase leading-[0.9] text-[clamp(2.4rem,4vw,3.6rem)]">
                AquaClean® Separator
                <br />
                <span className="text-[#c62931]">Technical Specifications</span>
              </h2>
              <p className="sep-spec-mono text-white/60 text-sm max-w-2xl mt-4 leading-relaxed">
                UL-listed and API 421 compliant gravity-coalescing wastewater treatment systems fabricated in Suwanee, GA. 
                Guaranteed effluent compliance meeting EPA 40 CFR Part 112 (SPCC) clean water thresholds.
              </p>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="sep-spec-mono text-xs text-white/40 uppercase mr-2 tracking-wider">
                Filter Capacity:
              </span>
              {[
                { label: "ALL FLOWS", value: "ALL" },
                { label: "COMMERCIAL (10-500 GPM)", value: "COMPACT" },
                { label: "HIGH-FLOW (600-3000+ GPM)", value: "INDUSTRIAL" },
              ].map(({ label, value }) => (
                <button
                  key={value}
                  onClick={() => setSelectedType(value)}
                  className={`sep-spec-mono text-xs px-3.5 py-1.5 uppercase transition-all duration-200 border ${
                    selectedType === value
                      ? "bg-[#c62931] text-white border-[#c62931] shadow-lg shadow-[#c62931]/20 font-bold"
                      : "bg-white/5 text-white/70 border-white/10 hover:border-white/30 hover:text-white"
                  }`}
                >
                  {label}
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
                  <th className="py-4 px-5 sep-spec-mono text-xs uppercase tracking-wider text-[#c62931] font-semibold">
                    System Model & Trademark
                  </th>
                  <th className="py-4 px-5 sep-spec-mono text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Flow Rate (GPM)
                  </th>
                  <th className="py-4 px-5 sep-spec-mono text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Oil Holding Capacity
                  </th>
                  <th className="py-4 px-5 sep-spec-mono text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Standards & Certifications
                  </th>
                  <th className="py-4 px-5 sep-spec-mono text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Discharge Effluent Purity
                  </th>
                  <th className="py-4 px-5 sep-spec-mono text-xs uppercase tracking-wider text-white/80 font-semibold">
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
                      <span className="sep-spec-display text-white text-lg font-bold uppercase tracking-wide group-hover:text-[#c62931] transition-colors">
                        {spec.model}
                      </span>
                      <div className="flex items-center gap-1.5 sep-spec-mono text-xs text-white/60 mt-1">
                        <Layers className="w-3.5 h-3.5 text-white/40" />
                        <span>{spec.wallType}</span>
                      </div>
                      <p className="sep-spec-mono text-white/50 text-xs mt-1.5 leading-relaxed max-w-xs">
                        {spec.keyFeature}
                      </p>
                    </td>

                    {/* Flow Rate */}
                    <td className="py-4 px-5 align-top">
                      <div className="flex items-center gap-1.5 sep-spec-mono text-sm text-white font-semibold">
                        <Gauge className="w-4 h-4 text-[#c62931]" />
                        <span>{spec.flowRate}</span>
                      </div>
                    </td>

                    {/* Oil Storage */}
                    <td className="py-4 px-5 align-top sep-spec-mono text-xs text-white/90 font-medium">
                      {spec.oilStorage}
                    </td>

                    {/* Standards */}
                    <td className="py-4 px-5 align-top">
                      <span className="inline-flex items-center gap-1.5 sep-spec-mono text-xs font-semibold text-white bg-white/10 px-2.5 py-1 uppercase tracking-wide">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#c62931]" />
                        {spec.standards}
                      </span>
                    </td>

                    {/* Effluent Purity */}
                    <td className="py-4 px-5 align-top">
                      <span className="inline-block sep-spec-mono text-xs text-emerald-400 font-semibold bg-emerald-500/10 px-2.5 py-1 border border-emerald-500/20">
                        {spec.effluentPurity}
                      </span>
                    </td>

                    {/* Applications */}
                    <td className="py-4 px-5 align-top sep-spec-mono text-xs text-white/70 leading-relaxed max-w-sm">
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
              <p className="sep-spec-mono text-xs text-white/70 leading-relaxed">
                Available in both Aboveground (UL-142) and Subsurface Underground (UL-58) configurations with integrated electronic oil-level alarm telemetry.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 sep-spec-mono text-xs text-white bg-[#c62931] hover:bg-[#a91f27] px-4 py-2 uppercase tracking-wider font-semibold transition-colors flex-shrink-0"
            >
              Request Sizing & Pricing
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Specs_Separator;
