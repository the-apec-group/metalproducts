import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  Flame,
  ShieldAlert,
  Award,
  Layers,
  FileText,
  Download,
  ChevronRight,
  CheckCircle2,
  HardHat,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import CTA from "@/app/contact/sections/cta";

export const metadata: Metadata = {
  title: "Fireguard® UL 2085 Tanks – 2-Hour Fire-Protected AST | Metal Products USA",
  description:
    "STI-licensed Fireguard® UL 2085 double-wall aboveground steel fuel storage tanks fabricated in Suwanee, GA. 2-hour 2,000°F fire-rated, ballistic impact tested, zero-clearance certified.",
  keywords: [
    "Fireguard UL 2085 tank",
    "UL 2085 aboveground tank manufacturer",
    "2-hour fire-rated fuel tank",
    "Fireguard steel storage tank",
    "protected aboveground storage tank",
    "Metal Products USA Suwanee GA",
  ],
  robots: "index,follow",
  alternates: {
    canonical: "https://www.metalproductsusa.com/above-ground-tanks/fireguard-ul-2085",
  },
};

const FireguardPage: React.FC = () => {
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": "https://www.metalproductsusa.com/above-ground-tanks/fireguard-ul-2085#product",
        name: "Fireguard® UL 2085 Protected Aboveground Storage Tank",
        description:
          "STI-licensed double-wall steel AST featuring 2-hour 2,000°F fire protection, ballistic projectile resistance, vehicle impact defense, and 110%+ secondary containment.",
        brand: {
          "@type": "Brand",
          name: "Steel Tank Institute / Fireguard®",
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
        category: "Aboveground Fuel Storage Tanks",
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
            name: "Above Ground Tanks",
            item: "https://www.metalproductsusa.com/above-ground-tanks",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Fireguard® UL 2085",
            item: "https://www.metalproductsusa.com/above-ground-tanks/fireguard-ul-2085",
          },
        ],
      },
    ],
  };

  const specs = [
    { label: "UL Standard", value: "UL 2085 Insulated Protected AST" },
    { label: "STI License", value: "Fireguard® Licensed Fabricator" },
    { label: "Thermal Rating", value: "2-Hour 2,000°F Fire Test Qualified" },
    { label: "Secondary Containment", value: "110%+ Insulated Annular Space" },
    { label: "Capacity Range", value: "250 to 50,000 Gallons" },
    { label: "Wall Construction", value: "Double-Wall Tight-Wrap or Cylindrical" },
    { label: "Ballistic Defense", value: "Passed UL 2085 Bullet Impact Tests" },
    { label: "Vehicle Impact", value: "Passed 12,000 lb @ 10 mph Impact Test" },
    { label: "Warranty", value: "30-Year STI Limited Warranty" },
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
            <Link href="/above-ground-tanks" className="hover:text-white transition-colors">Above Ground Tanks</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#c62931]">Fireguard® UL 2085</span>
          </nav>

          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#c62931]/10 border border-[#c62931]/30 text-[#c62931] font-mono text-xs uppercase tracking-wider mb-6">
              <Award className="w-4 h-4" />
              Steel Tank Institute Licensed Technology
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-[1.05] mb-6">
              Fireguard® <span className="text-[#c62931]">UL 2085</span> Protected Tanks
            </h1>
            <p className="font-mono text-white/70 text-base md:text-lg leading-relaxed mb-8 max-w-3xl">
              Engineered and fabricated at our Suwanee, GA heavy manufacturing facility. The industry gold standard for 
              protected secondary containment, delivering 2-hour 2,000°F furnace fire defense, ballistic projectile resistance, 
              and zero-clearance setback compliance for mission-critical fuel storage.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#c62931] hover:bg-[#a91f27] text-white px-7 py-3.5 font-mono text-sm font-semibold uppercase tracking-wider transition-colors shadow-lg shadow-[#c62931]/20"
              >
                Request Custom Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="/pdfs/Fireguard_09_09.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/20 hover:border-white/50 bg-white/5 text-white/90 px-6 py-3.5 font-mono text-sm uppercase tracking-wider transition-colors"
              >
                <Download className="w-4 h-4 text-[#c62931]" />
                Download Tech Specs (PDF)
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Core Defense Pillars */}
      <section className="py-20 bg-[#161616] border-b border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-16">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-mono text-[#c62931] text-xs uppercase tracking-[0.3em] block mb-2">
              Engineered Protection
            </span>
            <h2 className="text-3xl font-serif uppercase font-bold text-white">
              The 4 Pillars of Fireguard® Compliance
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#111] p-6 border border-white/10 hover:border-[#c62931]/50 transition-colors">
              <Flame className="w-8 h-8 text-[#c62931] mb-4" />
              <h3 className="font-serif text-lg font-bold uppercase mb-2">2-Hour Fire Protection</h3>
              <p className="font-mono text-xs text-white/60 leading-relaxed">
                Tested to withstand a grueling 2-hour 2,000°F furnace fire exposure while keeping internal fuel temperature well below boiling thresholds.
              </p>
            </div>

            <div className="bg-[#111] p-6 border border-white/10 hover:border-[#c62931]/50 transition-colors">
              <ShieldAlert className="w-8 h-8 text-[#c62931] mb-4" />
              <h3 className="font-serif text-lg font-bold uppercase mb-2">Ballistic Impact Resistance</h3>
              <p className="font-mono text-xs text-white/60 leading-relaxed">
                UL 2085 certified against projectile penetration. Tested with standard military firearm rounds without breach of internal fuel containment.
              </p>
            </div>

            <div className="bg-[#111] p-6 border border-white/10 hover:border-[#c62931]/50 transition-colors">
              <ShieldCheck className="w-8 h-8 text-[#c62931] mb-4" />
              <h3 className="font-serif text-lg font-bold uppercase mb-2">Vehicle Impact Certified</h3>
              <p className="font-mono text-xs text-white/60 leading-relaxed">
                Qualified to absorb dynamic vehicle collision impacts (12,000 lb load at 10 mph) without structural rupture or environmental release.
              </p>
            </div>

            <div className="bg-[#111] p-6 border border-white/10 hover:border-[#c62931]/50 transition-colors">
              <Layers className="w-8 h-8 text-[#c62931] mb-4" />
              <h3 className="font-serif text-lg font-bold uppercase mb-2">110%+ Containment</h3>
              <p className="font-mono text-xs text-white/60 leading-relaxed">
                Lightweight thermal insulation filling 100% of the interstitial space provides integral secondary containment, eliminating concrete dikes.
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
              Standard Fireguard® Specifications
            </h3>

            <div className="border border-white/10 divide-y divide-white/[0.08] bg-[#161616]">
              {specs.map((s, i) => (
                <div key={i} className="flex justify-between items-center p-4 text-xs font-mono">
                  <span className="text-white/60">{s.label}</span>
                  <span className="text-white font-medium text-right">{s.value}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/pdfs/Fireguard_09_09.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs text-[#c62931] hover:underline"
              >
                <FileText className="w-4 h-4" />
                Fireguard Product Manual (PDF)
              </a>
              <a
                href="/pdfs/FG_warranty.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs text-[#c62931] hover:underline"
              >
                <FileText className="w-4 h-4" />
                STI 30-Year Warranty Terms (PDF)
              </a>
            </div>
          </div>

          {/* Applications & Ecosystem Context */}
          <div className="space-y-8">
            <div className="bg-[#161616] p-8 border border-white/10">
              <h3 className="font-serif text-xl font-bold uppercase mb-4 text-white">
                Primary Applications
              </h3>
              <ul className="space-y-3 font-mono text-xs text-white/70">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#c62931] mt-0.5 flex-shrink-0" />
                  <span>Mission-critical emergency backup power (Data Centers, Hospitals, 911 dispatch)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#c62931] mt-0.5 flex-shrink-0" />
                  <span>Commercial & municipal fleet fueling depots with zero-lot-line setback constraints</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#c62931] mt-0.5 flex-shrink-0" />
                  <span>Aviation jet fuel (Jet-A) and Avgas distribution facilities</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#c62931] mt-0.5 flex-shrink-0" />
                  <span>Bulk diesel storage for industrial logistics hubs and manufacturing plants</span>
                </li>
              </ul>
            </div>

            {/* Ecosystem Installation Callout */}
            <div className="bg-[#1a1414] p-8 border-l-4 border-[#c62931] border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <HardHat className="w-5 h-5 text-[#c62931]" />
                <h4 className="font-serif text-lg font-bold uppercase text-white">
                  Turnkey Installation & Compliance Network
                </h4>
              </div>
              <p className="font-mono text-xs text-white/70 leading-relaxed mb-4">
                Metal Products USA manufactures all Fireguard® tanks to certified STI/SPFA standards in Suwanee, GA. 
                For complete project execution, turnkey installation, Morrison Bros. venting systems, and piping can be 
                coordinated through our affiliated fueling network partners:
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

export default FireguardPage;
