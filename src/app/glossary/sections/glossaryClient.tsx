"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Search, ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import Accordion from "@/components/accordionFaqs";

type Category = "all" | "ast" | "ust" | "environmental" | "codes" | "oilfield";

interface GlossaryTerm {
  id: string;
  code: string;
  name: string;
  category: Category;
  categoryLabel: string;
  standard: string;
  directAnswer: string;
  keySpecs: string[];
  productLink?: {
    href: string;
    label: string;
  };
}

const terms: GlossaryTerm[] = [
  {
    id: "ast",
    code: "AST",
    name: "Aboveground Storage Tank",
    category: "ast",
    categoryLabel: "Aboveground",
    standard: "UL 142 / UL 2085 / NFPA 30",
    directAnswer:
      "An aboveground storage tank (AST) is a stationary, surface-installed container engineered under UL 142 or UL 2085 standards to store petroleum fluids, chemicals, or biofuels, offering rapid visual leak inspections and lower installation costs compared to subsurface vessels.",
    keySpecs: [
      "Surface installation without excavation permits",
      "Available in single-wall, double-wall, and thermally insulated designs",
      "Meets EPA SPCC monthly visual inspection criteria",
    ],
    productLink: {
      href: "/above-ground-tanks",
      label: "View Aboveground Tanks",
    },
  },
  {
    id: "ust",
    code: "UST",
    name: "Underground Storage Tank",
    category: "ust",
    categoryLabel: "Underground",
    standard: "UL 58 / EPA 40 CFR 280 / STI",
    directAnswer:
      "An underground storage tank (UST) is a subsurface containment vessel governed by EPA 40 CFR Part 280 and UL 58 standards, built with double-wall steel construction and cathodic or composite corrosion protection to conserve surface acreage and prevent groundwater contamination.",
    keySpecs: [
      "Maximizes surface lot real estate for retail dispensers and parking",
      "Engineered for deep soil overburden and H-20 axle traffic loads",
      "Equipped with continuous vacuum or electronic interstitial monitoring",
    ],
    productLink: {
      href: "/underground-tanks",
      label: "View Underground Tanks",
    },
  },
  {
    id: "ul-142",
    code: "UL 142",
    name: "Steel Aboveground Tanks for Flammable Liquids",
    category: "codes",
    categoryLabel: "Codes & Standards",
    standard: "Underwriters Laboratories Standard 142",
    directAnswer:
      "UL 142 is the Underwriters Laboratories standard governing steel aboveground tanks for flammable and combustible liquids, establishing structural wall thicknesses, normal and emergency venting requirements, and atmospheric leak tightness for single- and double-wall installations.",
    keySpecs: [
      "Standard atmospheric containment up to 0.5 psig normal operating pressure",
      "Requires primary shell and emergency venting per NFPA 30 sizing formulas",
      "Baseline specification for commercial and industrial diesel/gasoline storage",
    ],
    productLink: {
      href: "/above-ground-tanks",
      label: "Explore UL 142 ASTs",
    },
  },
  {
    id: "ul-2085",
    code: "UL 2085",
    name: "Protected Aboveground Tanks for Flammable Liquids",
    category: "codes",
    categoryLabel: "Codes & Standards",
    standard: "Underwriters Laboratories Standard 2085",
    directAnswer:
      "UL 2085 is the standard for protected aboveground tanks, requiring an insulated double-wall steel vessel that delivers a two-hour liquid pool fire rating, non-welded ballistic impact resistance, and heavy vehicular impact resistance under NFPA 30 and 30A codes.",
    keySpecs: [
      "2-hour 2000°F furnace fire test with maximum internal temperature rise limits",
      "Tested against 12,000 lb vehicle impact and high-powered rifle projectile strikes",
      "Reduces required property setback boundaries and eliminates concrete vault dikes",
    ],
    productLink: {
      href: "/above-ground-tanks/fireguard-ul-2085",
      label: "Explore UL 2085 Tanks",
    },
  },
  {
    id: "fireguard",
    code: "Fireguard®",
    name: "Thermally Insulated Protected Aboveground Tank",
    category: "ast",
    categoryLabel: "Aboveground",
    standard: "UL 2085 / STI Licensed Specification",
    directAnswer:
      "Fireguard® is a Steel Tank Institute (STI) licensed, UL 2085 listed thermally insulated double-wall aboveground storage tank featuring lightweight monolithic thermal insulation between walls that restricts temperature rise during a two-hour catastrophic fire.",
    keySpecs: [
      "Patented lightweight insulation 75% lighter than traditional concrete slurry",
      "Complete 110% secondary containment with interstitial leak monitoring",
      "Carries 30-year limited warranty backed by Steel Tank Institute compliance",
    ],
    productLink: {
      href: "/above-ground-tanks/fireguard-ul-2085",
      label: "Learn About Fireguard®",
    },
  },
  {
    id: "flameshield",
    code: "Flameshield®",
    name: "Fire-Tested Double-Wall Aboveground Tank",
    category: "ast",
    categoryLabel: "Aboveground",
    standard: "UL 142 / STI Licensed Specification",
    directAnswer:
      "Flameshield® is a Steel Tank Institute (STI) manufactured double-wall aboveground tank tested under UL 142 with a 2-hour fire endurance rating, providing 110% secondary containment without requiring heavy insulating concrete slurry.",
    keySpecs: [
      "Compact tight-wrap double-wall steel design without extra footprint bloat",
      "2-hour fire endurance tested per Southwest Research Institute protocols",
      "Built-in visual or electronic interstitial vacuum monitoring port",
    ],
    productLink: {
      href: "/above-ground-tanks/flameshield-ul-142",
      label: "Learn About Flameshield®",
    },
  },
  {
    id: "ul-58",
    code: "UL 58",
    name: "Steel Underground Tanks for Flammable Liquids",
    category: "codes",
    categoryLabel: "Codes & Standards",
    standard: "Underwriters Laboratories Standard 58",
    directAnswer:
      "UL 58 is the standard for steel underground tanks for flammable and combustible liquids, regulating welding integrity, head dishing, internal vacuum structural capacity, and secondary containment shell geometry under dynamic subterranean soil overburden.",
    keySpecs: [
      "Subsurface structural design rated for burial depths up to 5+ feet of cover",
      "Hydrostatic and vacuum pressure testing across primary and secondary walls",
      "Required core structural base for STI-P3® and ACT-100® composite systems",
    ],
    productLink: {
      href: "/underground-tanks",
      label: "Explore UL 58 Tanks",
    },
  },
  {
    id: "sti-p3",
    code: "STI-P3®",
    name: "Cathodically Protected Steel Underground Tank",
    category: "ust",
    categoryLabel: "Underground",
    standard: "Steel Tank Institute STI-P3 Specification",
    directAnswer:
      "STI-P3® is a Steel Tank Institute standard for underground steel tanks incorporating three levels of corrosion defense: heavy-duty dielectric coating, electrical isolation bushings at all pipe connections, and pre-engineered sacrificial zinc or magnesium anodes.",
    keySpecs: [
      "Triple protection: dielectric polyurethane coating, isolation, and anodes",
      "Factory-installed sacrificial zinc anodes prevent electrochemical pitting",
      "30-year warranty against structural internal and external corrosion failure",
    ],
    productLink: {
      href: "/underground-tanks/sti-p3",
      label: "Explore STI-P3® Tanks",
    },
  },
  {
    id: "act-100",
    code: "ACT-100®",
    name: "Composite Clad Underground Storage Tank",
    category: "ust",
    categoryLabel: "Underground",
    standard: "Steel Tank Institute ACT-100 / ACT-100-U",
    directAnswer:
      "ACT-100® and ACT-100-U® designate composite underground steel tanks factory-clad with 100 mils of glass-fiber-reinforced polyester or polyurethane resin, eliminating the need for underground sacrificial anodes while retaining steel structural strength.",
    keySpecs: [
      "100-mil thick seamless composite cladding acts as permanent dielectric shield",
      "Zero cathodic protection monitoring required throughout operating lifespan",
      "Compatible with ethanol (E10, E85) and biodiesel blends without degradation",
    ],
    productLink: {
      href: "/underground-tanks/act-100",
      label: "Explore ACT-100® Tanks",
    },
  },
  {
    id: "spcc",
    code: "EPA SPCC",
    name: "Spill Prevention, Control, and Countermeasure Rule",
    category: "environmental",
    categoryLabel: "Environmental & SPCC",
    standard: "EPA Title 40 CFR Part 112",
    directAnswer:
      "EPA Spill Prevention, Control, and Countermeasure (SPCC) is a federal environmental regulation requiring commercial facilities storing over 1,320 gallons of petroleum to implement certified secondary containment, monthly visual inspections, and integrity testing.",
    keySpecs: [
      "Applies to aboveground aggregate oil storage exceeding 1,320 U.S. gallons",
      "Requires double-wall tanks or certified impermeable secondary berm containment",
      "Mandates coalescing oil-water separators for treating potentially oily runoff",
    ],
    productLink: {
      href: "/oil-and-water-separator",
      label: "View SPCC Compliance Solutions",
    },
  },
  {
    id: "ows",
    code: "OWS",
    name: "Coalescing Oil-Water Separator",
    category: "environmental",
    categoryLabel: "Environmental & SPCC",
    standard: "API 421 / UL 2215 / EPA SPCC",
    directAnswer:
      "An oil-water separator is an engineered wastewater treatment vessel utilizing oleophilic inclined plate coalescing media packs to accelerate gravitational separation of free hydrocarbons from stormwater, discharging effluent water containing less than 10 ppm hydrocarbons.",
    keySpecs: [
      "Removes non-emulsified free oils and petroleum fuels from stormwater drainage",
      "Internal sludge baffles retain heavy sand and grit before media treatment",
      "Equipped with automatic shutoff valves (ASVs) to prevent oil discharge during sudden spills",
    ],
    productLink: {
      href: "/oil-and-water-separator",
      label: "Explore Oil-Water Separators",
    },
  },
  {
    id: "tceq-334",
    code: "TCEQ Ch. 334",
    name: "TCEQ Title 30 TAC Chapter 334",
    category: "codes",
    categoryLabel: "Codes & Standards",
    standard: "Texas Commission on Environmental Quality Chapter 334",
    directAnswer:
      "TCEQ Title 30 Texas Administrative Code Chapter 334 regulates underground and aboveground storage tanks in Texas, mandating certified Stage I/II vapor recovery, continuous release detection monitoring, and direct filing of environmental compliance reports.",
    keySpecs: [
      "Governs UST and AST design, secondary containment, and overfill prevention in Texas",
      "Specifies mandatory hydrostatic tank testing and automatic tank gauge (ATG) verification",
      "Enforces strict notification timelines for release detection and equipment upgrades",
    ],
    productLink: {
      href: "/resources",
      label: "View Compliance Resources",
    },
  },
  {
    id: "interstitial",
    code: "ANNULAR",
    name: "Interstitial Space (Annular Cavity)",
    category: "ast",
    categoryLabel: "Aboveground",
    standard: "UL 142 / UL 58 / STI Standards",
    directAnswer:
      "The interstitial space is the hollow annular cavity between primary and secondary containment walls in a double-wall tank, plumbed with vacuum, pressure, or electronic sensors to detect leaks before product escapes into the environment.",
    keySpecs: [
      "Enables 24/7 continuous leak detection between inner and outer shells",
      "Compatible with dry vacuum pressure gauges, hydrostatic brine, or electronic liquid sensors",
      "Provides true 360-degree secondary containment for catastrophic containment security",
    ],
    productLink: {
      href: "/above-ground-tanks",
      label: "Explore Double-Wall Tanks",
    },
  },
  {
    id: "thief-hatch",
    code: "HATCH",
    name: "Pressure-Vacuum Thief Hatch",
    category: "oilfield",
    categoryLabel: "Oilfield",
    standard: "API 12F / OSHA Standards",
    directAnswer:
      "A thief hatch is a spring-loaded pressure-vacuum relief access door mounted atop oilfield production stock tanks, allowing manual fluid sampling (gauging) while preventing volatile vapor loss and atmospheric moisture ingress.",
    keySpecs: [
      "Dual pressure-relief and vacuum-relief sealing mechanism",
      "Allows gaugers to take liquid grab samples (thiefing) without tank depressurization",
      "Constructed from spark-resistant aluminum or steel with chemical-resistant gaskets",
    ],
    productLink: {
      href: "/oilfield-tanks-resources",
      label: "Explore Oilfield Tanks",
    },
  },
  {
    id: "nfpa-30",
    code: "NFPA 30/30A",
    name: "Flammable and Combustible Liquids Codes",
    category: "codes",
    categoryLabel: "Codes & Standards",
    standard: "National Fire Protection Association 30 & 30A",
    directAnswer:
      "NFPA 30 is the Flammable and Combustible Liquids Code, and NFPA 30A is the Motor Fuel Dispensing Facilities Code, both defining mandatory setback distances, emergency venting calculations, and spill control boundaries for fueling facilities.",
    keySpecs: [
      "Defines liquid classifications: Class I Flammable (gasoline) and Class II Combustible (diesel)",
      "Determines minimum safety separation distances between storage tanks and property lot lines",
      "Specifies venting capacity formulas to prevent vessel rupture during external fire exposure",
    ],
    productLink: {
      href: "/contact",
      label: "Consult Compliance Specialist",
    },
  },
];

const comparisonFAQs = [
  {
    question: "What is the difference between UL 142 and UL 2085 aboveground tanks?",
    answer:
      "UL 142 specifies steel aboveground tanks for flammable and combustible liquids designed for standard atmospheric storage, whereas UL 2085 designates protected aboveground tanks featuring thermal insulation that provides a two-hour fire rating, ballistic resistance, and vehicle impact protection required by NFPA 30 and 30A.",
  },
  {
    question: "What is the difference between Fireguard® and Flameshield® tanks?",
    answer:
      "Fireguard® tanks are UL 2085 listed and feature lightweight thermal insulation between double steel walls to limit internal temperature rise during a two-hour pool fire, whereas Flameshield® tanks are UL 142 fire-tested double-wall steel tanks providing 2-hour fire exposure protection without monolithic insulation.",
  },
  {
    question: "When should an operator choose an AST over a UST?",
    answer:
      "Aboveground storage tanks (ASTs) are favored for lower installation and relocation costs, simplified visual SPCC inspections, and sites without excavation permits, whereas underground tanks (USTs) are preferred when surface space is constrained or local zoning prohibits aboveground fuel storage.",
  },
  {
    question: "How does STI-P3 differ from ACT-100 underground tank protection?",
    answer:
      "STI-P3® uses cathodic protection via sacrificial zinc anodes paired with dielectric coatings and nylon isolation bushings, while ACT-100® encapsulates the steel tank in a thick composite layer of fiberglass-reinforced plastic or polyurethane that prevents corrosive soil contact entirely.",
  },
];

export default function GlossaryClient() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredTerms = useMemo(() => {
    return terms.filter((term) => {
      const matchesCategory =
        selectedCategory === "all" || term.category === selectedCategory;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        term.name.toLowerCase().includes(query) ||
        term.code.toLowerCase().includes(query) ||
        term.standard.toLowerCase().includes(query) ||
        term.directAnswer.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const categories: { id: Category; label: string }[] = [
    { id: "all", label: "All Terms" },
    { id: "ast", label: "Aboveground (AST)" },
    { id: "ust", label: "Underground (UST)" },
    { id: "environmental", label: "Environmental & SPCC" },
    { id: "codes", label: "Codes & Standards" },
    { id: "oilfield", label: "Oilfield" },
  ];

  return (
    <div className="relative bg-[#f7f4f0] text-[#1a1a1a] min-h-screen">
      <style>{`
        .glo-display { font-family: var(--font-oswald), sans-serif; }
        .glo-serif   { font-family: var(--font-libre), serif; }
        .glo-mono    { font-family: var(--font-space-mono), monospace; }

        .glo-paper-grid {
          background-image:
            linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px);
          background-size: 52px 52px;
        }
      `}</style>

      {/* Grid Pattern */}
      <div className="absolute inset-0 glo-paper-grid pointer-events-none" />

      {/* Hero Header */}
      <section className="relative pt-36 pb-20 overflow-hidden border-b border-black/10">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#c62931] opacity-[0.06] blur-[90px] pointer-events-none" />
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-[#c62931]" />
            <span className="glo-mono text-[#c62931] text-xs tracking-[0.45em] uppercase font-bold">
              Engineering Knowledge Base
            </span>
          </div>

          <h1 className="glo-display font-bold text-[#1a1a1a] uppercase leading-[0.92] text-[clamp(2.6rem,5.5vw,5rem)] mb-6 max-w-4xl">
            Technical Glossary &{" "}
            <span className="text-[#c62931]">Regulatory Definitions</span>
          </h1>

          <p className="glo-serif italic text-[#555] text-lg md:text-xl border-l-2 border-[#c62931]/40 pl-5 mb-10 max-w-3xl leading-relaxed">
            &quot;Authoritative specifications, testing standards, and compliance
            terminology for commercial fuel storage, underground containment, and
            industrial oil-water separation.&quot;
          </p>

          {/* Search & Filter Bar */}
          <div className="bg-white/80 backdrop-blur-md p-6 border border-black/10 shadow-[0_4px_24px_rgba(0,0,0,0.06)] rounded-xs max-w-4xl">
            <div className="relative mb-5">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#595959]" />
              <input
                type="text"
                aria-label="Search technical glossary terms and standards"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search terms, standards (e.g. UL 142, SPCC, Fireguard, UST)..."
                className="w-full pl-12 pr-4 py-3.5 bg-[#f7f4f0] border border-black/15 text-sm glo-mono focus:outline-hidden focus:border-[#c62931] transition-colors rounded-xs text-[#1a1a1a] placeholder-[#595959]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs glo-mono text-[#595959] hover:text-[#c62931]"
                >
                  CLEAR
                </button>
              )}
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-4 py-2 text-xs uppercase tracking-widest glo-mono transition-all rounded-xs border cursor-pointer ${
                      isActive
                        ? "bg-[#c62931] text-white border-[#c62931] shadow-xs"
                        : "bg-white text-[#555] border-black/10 hover:border-[#c62931]/40 hover:text-[#1a1a1a]"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Core Comparison Highlight Cards */}
      <section className="py-14 bg-white/50 border-b border-black/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-5 h-px bg-[#c62931]" />
            <span className="glo-mono text-[#c62931] text-xs tracking-[0.35em] uppercase font-bold">
              Fast Reference Comparisons
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-[#f7f4f0] border border-black/10 relative overflow-hidden group hover:border-[#c62931]/40 transition-colors">
              <div className="w-1.5 h-full bg-[#c62931] absolute left-0 top-0" />
              <div className="pl-3">
                <span className="glo-mono text-[#c62931] text-[11px] font-bold tracking-widest uppercase">
                  Standards Comparison
                </span>
                <h3 className="glo-display font-bold text-xl uppercase mt-1 mb-2 text-[#1a1a1a]">
                  UL 142 vs. UL 2085
                </h3>
                <p className="glo-mono text-xs text-[#555] leading-relaxed mb-4">
                  <strong>UL 142</strong> covers standard atmospheric single/double-wall steel tanks. <strong>UL 2085</strong> adds lightweight monolithic insulation for a 2-hour furnace fire test, projectile resistance, and vehicle impact defense.
                </p>
                <Link
                  href="/above-ground-tanks"
                  className="inline-flex items-center gap-1.5 text-xs glo-mono font-bold text-[#c62931] hover:underline"
                >
                  View Aboveground Options <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="p-6 bg-[#f7f4f0] border border-black/10 relative overflow-hidden group hover:border-[#c62931]/40 transition-colors">
              <div className="w-1.5 h-full bg-[#c62931] absolute left-0 top-0" />
              <div className="pl-3">
                <span className="glo-mono text-[#c62931] text-[11px] font-bold tracking-widest uppercase">
                  STI Model Comparison
                </span>
                <h3 className="glo-display font-bold text-xl uppercase mt-1 mb-2 text-[#1a1a1a]">
                  Fireguard® vs. Flameshield®
                </h3>
                <p className="glo-mono text-xs text-[#555] leading-relaxed mb-4">
                  <strong>Fireguard®</strong> delivers UL 2085 2-hour thermal fire insulation. <strong>Flameshield®</strong> delivers a UL 142 2-hour fire-tested tight double-wall steel design without concrete insulation slurry.
                </p>
                <Link
                  href="/above-ground-tanks"
                  className="inline-flex items-center gap-1.5 text-xs glo-mono font-bold text-[#c62931] hover:underline"
                >
                  Compare STI Tank Models <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="p-6 bg-[#f7f4f0] border border-black/10 relative overflow-hidden group hover:border-[#c62931]/40 transition-colors">
              <div className="w-1.5 h-full bg-[#c62931] absolute left-0 top-0" />
              <div className="pl-3">
                <span className="glo-mono text-[#c62931] text-[11px] font-bold tracking-widest uppercase">
                  Placement Analysis
                </span>
                <h3 className="glo-display font-bold text-xl uppercase mt-1 mb-2 text-[#1a1a1a]">
                  UST vs. AST Systems
                </h3>
                <p className="glo-mono text-xs text-[#555] leading-relaxed mb-4">
                  <strong>ASTs</strong> offer lower installation overhead and straightforward visual SPCC maintenance. <strong>USTs</strong> protect surface real estate and preserve maximum fueling drive-through capacity.
                </p>
                <Link
                  href="/underground-tanks"
                  className="inline-flex items-center gap-1.5 text-xs glo-mono font-bold text-[#c62931] hover:underline"
                >
                  View Underground Engineering <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Term Directory */}
      <section className="py-20">
        <div className="max-w-[1440px] mx-auto px-6 md:px-16">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
            <div>
              <span className="glo-mono text-xs text-[#595959] tracking-widest uppercase">
                Showing {filteredTerms.length} of {terms.length} Technical Entries
              </span>
              <h2 className="glo-display font-bold text-3xl md:text-4xl uppercase text-[#1a1a1a] mt-1">
                Alphabetical Index & Direct Definitions
              </h2>
            </div>
          </div>

          {filteredTerms.length === 0 ? (
            <div className="py-16 text-center bg-white border border-black/10 p-8 rounded-xs">
              <p className="glo-mono text-sm text-[#555] mb-4">
                No technical terms matched your search for &quot;{searchQuery}&quot;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                }}
                className="px-4 py-2 bg-[#c62931] text-white text-xs uppercase glo-mono tracking-widest rounded-xs"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredTerms.map((term) => (
                <article
                  key={term.id}
                  id={term.id}
                  className="bg-white border border-black/10 hover:border-[#c62931]/50 transition-all duration-300 p-8 shadow-xs flex flex-col justify-between relative group"
                >
                  <div>
                    {/* Top Row: Code Badge & Standard Tag */}
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="px-2.5 py-1 bg-[#c62931]/10 text-[#c62931] font-bold glo-mono text-xs uppercase tracking-wider rounded-xs">
                        {term.code}
                      </span>
                      <span className="text-[11px] glo-mono text-[#595959] uppercase tracking-wide">
                        {term.standard}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="glo-display font-bold text-2xl uppercase text-[#1a1a1a] mb-3 group-hover:text-[#c62931] transition-colors">
                      {term.name}
                    </h3>

                    {/* Direct Answer Formula (35-50 words) */}
                    <div className="p-4 bg-[#fbf9f6] border-l-2 border-[#c62931] mb-6">
                      <p className="glo-mono text-xs text-[#222] font-medium leading-6">
                        {term.directAnswer}
                      </p>
                    </div>

                    {/* Key Specifications Bulleted */}
                    <div className="space-y-2 mb-6">
                      {term.keySpecs.map((spec, sIdx) => (
                        <div key={sIdx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#c62931] mt-0.5 shrink-0" />
                          <span className="text-xs text-[#4a4a4a] glo-mono leading-5">
                            {spec}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footer Product Link */}
                  {term.productLink && (
                    <div className="pt-4 border-t border-black/10 flex items-center justify-between">
                      <span className="glo-mono text-[11px] text-[#595959] uppercase tracking-widest">
                        {term.categoryLabel}
                      </span>
                      <Link
                        href={term.productLink.href}
                        className="inline-flex items-center gap-1.5 text-xs glo-mono font-bold text-[#c62931] hover:underline"
                      >
                        {term.productLink.label} <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Answer Engine FAQ Section */}
      <section className="py-24 bg-white border-t border-black/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-16">
          <div className="max-w-4xl">
            <Accordion
              items={comparisonFAQs}
              title="Frequently Asked Technical Comparisons"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#111] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-r from-black/80 via-transparent to-black/80 pointer-events-none" />
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <span className="glo-mono text-[#c62931] text-xs tracking-[0.4em] uppercase font-bold">
              Engineering Support
            </span>
            <h2 className="glo-display font-bold text-3xl md:text-5xl uppercase mt-2 mb-3">
              Need Help With Regulatory Sizing or Compliance?
            </h2>
            <p className="glo-mono text-white/75 text-sm max-w-2xl leading-relaxed">
              Our Suwanee, Georgia engineering team provides custom CAD drawings, compliance reviews, and PE-certified proposals tailored to your site.
            </p>
          </div>
          <Link
            href="/contact"
            className="px-8 py-4 bg-[#c62931] hover:bg-[#a91f27] text-white glo-display font-bold uppercase tracking-wider text-base transition-colors shrink-0 flex items-center gap-2"
          >
            Request Technical Quote <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
