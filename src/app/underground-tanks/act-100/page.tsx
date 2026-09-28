import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  Award,
  Layers,
  ChevronRight,
  CheckCircle2,
  HardHat,
  ArrowRight,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import CTA from "@/app/contact/sections/cta";

export const metadata: Metadata = {
  title: "ACT-100® Composite Underground Tanks – FRP Clad Steel UST | Metal Products USA",
  description:
    "STI-licensed ACT-100® composite underground steel fuel storage tanks manufactured in Suwanee, GA. 100-mil fiberglass-reinforced plastic (FRP) cladding for aggressive soils.",
  keywords: [
    "ACT-100 underground tank",
    "composite underground fuel tank",
    "FRP clad steel tank manufacturer",
    "UL 1746 Part 2 tank",
    "ACT-100 UST Georgia",
    "Metal Products USA Suwanee GA",
  ],
  robots: "index,follow",
  alternates: {
    canonical: "https://www.metalproductsusa.com/underground-tanks/act-100",
  },
};

const Act100Page: React.FC = () => {
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": "https://www.metalproductsusa.com/underground-tanks/act-100#product",
        name: "ACT-100® Composite Underground Storage Tank",
        description:
          "Composite steel UST combining heavy carbon steel inner cylinders with a seamless 100-mil thick fiberglass-reinforced plastic (FRP) outer shell. Requires zero sacrificial anodes.",
        brand: {
          "@type": "Brand",
          name: "Steel Tank Institute / ACT-100®",
        },
        manufacturer: {
          "@type": "Organization",
          name: "Metal Products USA",
          url: "https://www.metalproductsusa.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "725 Main Street",
            addressLocality: "Suwanee",
            addressRegion: "GA",
            postalCode: "30024",
            addressCountry: "US",
          },
        },
        category: "Underground Fuel Storage Tanks",
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: "https://www.metalproductsusa.com/contact",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.metalproductsusa.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Underground Tanks",
            item: "https://www.metalproductsusa.com/underground-tanks",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "ACT-100®",
            item: "https://www.metalproductsusa.com/underground-tanks/act-100",
          },
        ],
      },
    ],
  };

  const specs = [
    { label: "UL Standard", value: "UL 1746 Part 2 & UL 58" },
    { label: "STI License", value: "ACT-100® Licensed Manufacturer" },
    { label: "External Cladding", value: "100-mil Thick Fiberglass-Reinforced Plastic (FRP)" },
    { label: "Spark Testing", value: "100% Factory Holiday Spark Tested (10,000V+)" },
    { label: "Anode Requirements", value: "Zero Sacrificial Anodes Required" },
    { label: "Capacity Range", value: "550 to 50,000+ Gallons" },
    { label: "Wall Construction", value: "Single or Double-Wall Composite" },
    { label: "Warranty", value: "30-Year Structural & Corrosion Warranty" },
    { label: "Soil Suitability", value: "Aggressive, High-Stray-Current, Corrosive Soils" },
    { label: "Manufacturing Location", value: "Suwanee, Georgia, USA" },
  ];

  return (
    <main className="min-h-screen bg-[#111] text-white pt-24">
      {/* Schema Script */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden border-b border-white/[0.08]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#c62931]/15 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-6 md:px-16 relative z-10">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-white/50 mb-8">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/underground-tanks" className="hover:text-white transition-colors">Underground Tanks</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#c62931]">ACT-100®</span>
          </nav>

          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#c62931]/10 border border-[#c62931]/30 text-[#c62931] font-mono text-xs uppercase tracking-wider mb-6">
              <Award className="w-4 h-4" />
              Steel Tank Institute Licensed Technology
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-[1.05] mb-6">
              ACT-100® <span className="text-[#c62931]">Composite</span> Underground Tanks
            </h1>
            <p className="font-mono text-white/70 text-base md:text-lg leading-relaxed mb-8 max-w-3xl">
              Manufactured at our Suwanee, GA fabrication plant. ACT-100® permanently bonds a heavy structural steel 
              tank with an impermeable 100-mil fiberglass-reinforced plastic (FRP) outer shell. Provides structural steel 
              integrity and complete fuel compatibility inside, with total electrochemical immunity outside—requiring 
              no sacrificial anodes or cathodic monitoring.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#c62931] hover:bg-[#a91f27] text-white px-7 py-3.5 font-mono text-sm font-semibold uppercase tracking-wider transition-colors shadow-lg shadow-[#c62931]/20"
              >
                Request UST Pricing
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/underground-tanks"
                className="inline-flex items-center gap-2 border border-white/20 hover:border-white/50 bg-white/5 text-white/90 px-6 py-3.5 font-mono text-sm uppercase tracking-wider transition-colors"
              >
                View Full UST Catalog
                <ChevronRight className="w-4 h-4 text-[#c62931]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Advantages */}
      <section className="py-20 bg-[#161616] border-b border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-16">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-mono text-[#c62931] text-xs uppercase tracking-[0.3em] block mb-2">
              Composite Engineering
            </span>
            <h2 className="text-3xl font-serif uppercase font-bold text-white">
              Why Choose ACT-100® Composite
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#111] p-6 border border-white/10 hover:border-[#c62931]/50 transition-colors">
              <Layers className="w-8 h-8 text-[#c62931] mb-4" />
              <h3 className="font-serif text-lg font-bold uppercase mb-2">Steel + FRP Fusion</h3>
              <p className="font-mono text-xs text-white/60 leading-relaxed">
                Combines structural steel load-bearing capacity with seamless 100-mil fiberglass laminate that never rusts or corrodes.
              </p>
            </div>

            <div className="bg-[#111] p-6 border border-white/10 hover:border-[#c62931]/50 transition-colors">
              <Sparkles className="w-8 h-8 text-[#c62931] mb-4" />
              <h3 className="font-serif text-lg font-bold uppercase mb-2">Zero Anodes Needed</h3>
              <p className="font-mono text-xs text-white/60 leading-relaxed">
                Because the non-metallic FRP cladding completely isolates the steel from earth, no cathodic anode testing or monitoring is required.
              </p>
            </div>

            <div className="bg-[#111] p-6 border border-white/10 hover:border-[#c62931]/50 transition-colors">
              <ShieldCheck className="w-8 h-8 text-[#c62931] mb-4" />
              <h3 className="font-serif text-lg font-bold uppercase mb-2">10,000V Holiday Tested</h3>
              <p className="font-mono text-xs text-white/60 leading-relaxed">
                100% of the exterior surface undergoes high-voltage spark testing before leaving our Suwanee plant, ensuring pinhole-free defense.
              </p>
            </div>

            <div className="bg-[#111] p-6 border border-white/10 hover:border-[#c62931]/50 transition-colors">
              <Award className="w-8 h-8 text-[#c62931] mb-4" />
              <h3 className="font-serif text-lg font-bold uppercase mb-2">30-Year Warranty</h3>
              <p className="font-mono text-xs text-white/60 leading-relaxed">
                Protected by the Steel Tank Institute 30-year limited warranty against external corrosion and internal structural failure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Specs & Details */}
      <section className="py-20 max-w-[1440px] mx-auto px-6 md:px-16">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Spec Table */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-5 h-px bg-[#c62931]" />
              <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-[#c62931]">
                Technical Data Sheet
              </h2>
            </div>
            <h3 className="font-serif text-2xl md:text-3xl font-bold uppercase mb-6">
              ACT-100® Composite Parameters
            </h3>

            <div className="border border-white/10 divide-y divide-white/[0.08] bg-[#161616]">
              {specs.map((s, i) => (
                <div key={i} className="flex justify-between items-center p-4 text-xs font-mono">
                  <span className="text-white/60">{s.label}</span>
                  <span className="text-white font-medium text-right">{s.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Applications & Ecosystem Context */}
          <div className="space-y-8">
            <div className="bg-[#161616] p-8 border border-white/10">
              <h3 className="font-serif text-xl font-bold uppercase mb-4 text-white">
                Best-Suited Soil & Jobsite Conditions
              </h3>
              <ul className="space-y-3 font-mono text-xs text-white/70">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#c62931] mt-0.5 flex-shrink-0" />
                  <span>High-salinity coastal areas and aggressive high-conductivity soils</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#c62931] mt-0.5 flex-shrink-0" />
                  <span>Subway or electrified rail corridors subject to high DC stray electrical currents</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#c62931] mt-0.5 flex-shrink-0" />
                  <span>Commercial C-store fueling centers requiring maintenance-free corrosion defense</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#c62931] mt-0.5 flex-shrink-0" />
                  <span>Alternative fuels: Ethanol blends (E85), biodiesel (B100), and industrial chemicals</span>
                </li>
              </ul>
            </div>

            {/* Ecosystem Installation Callout */}
            <div className="bg-[#1a1414] p-8 border-l-4 border-[#c62931] border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <HardHat className="w-5 h-5 text-[#c62931]" />
                <h4 className="font-serif text-lg font-bold uppercase text-white">
                  Turnkey Installation & Coordination
                </h4>
              </div>
              <p className="font-mono text-xs text-white/70 leading-relaxed mb-4">
                Metal Products USA custom-fabricates ACT-100® tanks to strict STI/SPFA standards in Suwanee, GA. 
                Complete turnkey underground fuel system installation, dispenser hookup, and environmental permitting 
                are seamlessly coordinated with our network partners:
              </p>
              <div className="flex flex-wrap gap-4 font-mono text-xs">
                <a
                  href="https://www.theapecgroup.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-white bg-white/10 hover:bg-white/20 px-3 py-1.5 transition-colors"
                >
                  The APEC Group (Installation & Equipment)
                  <ExternalLink className="w-3.5 h-3.5 text-[#c62931]" />
                </a>
                <a
                  href="https://geopetroleum.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-white bg-white/10 hover:bg-white/20 px-3 py-1.5 transition-colors"
                >
                  Geo Petroleum (Canopy & Compliance)
                  <ExternalLink className="w-3.5 h-3.5 text-[#c62931]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTA />
    </main>
  );
};

export default Act100Page;
