import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  Droplets,
  Award,
  FileText,
  Download,
  ChevronRight,
  CheckCircle2,
  HardHat,
  ArrowRight,
  ExternalLink,
  Zap,
} from "lucide-react";
import CTA from "@/app/contact/sections/cta";

export const metadata: Metadata = {
  title: "STI-P3® Underground Tanks – Cathodically Protected UST | Metal Products USA",
  description:
    "STI-P3® UL 58 & UL 1746 underground steel storage tanks manufactured in Suwanee, GA. Pre-engineered cathodic protection with sacrificial anodes and 30-year warranty.",
  keywords: [
    "STI-P3 underground tank",
    "STI-P3 UST manufacturer",
    "cathodically protected underground tank",
    "UL 58 UL 1746 fuel storage tank",
    "underground fuel tank Georgia",
    "Metal Products USA Suwanee GA",
  ],
  robots: "index,follow",
  alternates: {
    canonical: "https://www.metalproductsusa.com/underground-tanks/sti-p3",
  },
};

const StiP3Page: React.FC = () => {
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": "https://www.metalproductsusa.com/underground-tanks/sti-p3#product",
        name: "STI-P3® Cathodically Protected Underground Storage Tank",
        description:
          "Pre-engineered steel UST featuring Triple Protection anti-corrosion defense: sacrificial zinc/magnesium anodes, dielectric coating, and electrical isolation bushings.",
        brand: {
          "@type": "Brand",
          name: "Steel Tank Institute / STI-P3®",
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
            name: "STI-P3®",
            item: "https://www.metalproductsusa.com/underground-tanks/sti-p3",
          },
        ],
      },
    ],
  };

  const specs = [
    { label: "UL Standard", value: "UL 58 & UL 1746 Part 1" },
    { label: "STI License", value: "STI-P3® Licensed Manufacturer" },
    { label: "Corrosion Defense", value: "Triple Protection: Anodes + Coating + Bushings" },
    { label: "Cathodic Protection", value: "Sacrificial Zinc or Magnesium Anodes" },
    { label: "Exterior Barrier", value: "High-Dielectric Polyurethane / Coal Tar Epoxy" },
    { label: "Capacity Range", value: "550 to 50,000+ Gallons" },
    { label: "Wall Construction", value: "Single or Double-Wall (Type I / Type II)" },
    { label: "Warranty", value: "30-Year STI Limited Warranty" },
    { label: "Compliance", value: "EPA 40 CFR Part 280, NFPA 30, PEI RP100" },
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
            <span className="text-[#c62931]">STI-P3®</span>
          </nav>

          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#c62931]/10 border border-[#c62931]/30 text-[#c62931] font-mono text-xs uppercase tracking-wider mb-6">
              <Award className="w-4 h-4" />
              Steel Tank Institute Licensed Technology
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-[1.05] mb-6">
              STI-P3® <span className="text-[#c62931]">Underground</span> Storage Tanks
            </h1>
            <p className="font-mono text-white/70 text-base md:text-lg leading-relaxed mb-8 max-w-3xl">
              Engineered and fabricated in Suwanee, GA. STI-P3® is the most proven underground storage tank system 
              in petroleum retail history. Features factory pre-engineered sacrificial anodes, a high-dielectric coating, 
              and dielectric isolation bushings for complete electrochemical defense without external power sources.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#c62931] hover:bg-[#a91f27] text-white px-7 py-3.5 font-mono text-sm font-semibold uppercase tracking-wider transition-colors shadow-lg shadow-[#c62931]/20"
              >
                Request UST Pricing
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="/pdfs/Installation_Instructions-R912.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/20 hover:border-white/50 bg-white/5 text-white/90 px-6 py-3.5 font-mono text-sm uppercase tracking-wider transition-colors"
              >
                <Download className="w-4 h-4 text-[#c62931]" />
                Download Installation Guide (PDF)
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Triple Protection Architecture */}
      <section className="py-20 bg-[#161616] border-b border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-16">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-mono text-[#c62931] text-xs uppercase tracking-[0.3em] block mb-2">
              Patented Defense
            </span>
            <h2 className="text-3xl font-serif uppercase font-bold text-white">
              The STI-P3® Triple Protection System
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#111] p-8 border border-white/10 hover:border-[#c62931]/50 transition-colors">
              <Zap className="w-8 h-8 text-[#c62931] mb-4" />
              <h3 className="font-serif text-lg font-bold uppercase mb-2">1. Sacrificial Anodes</h3>
              <p className="font-mono text-xs text-white/60 leading-relaxed">
                Specially formulated zinc or magnesium anodes are welded directly to the tank heads at our factory. They provide self-powered cathodic protection, sacrificing themselves to preserve the steel shell.
              </p>
            </div>

            <div className="bg-[#111] p-8 border border-white/10 hover:border-[#c62931]/50 transition-colors">
              <Droplets className="w-8 h-8 text-[#c62931] mb-4" />
              <h3 className="font-serif text-lg font-bold uppercase mb-2">2. Dielectric Coating</h3>
              <p className="font-mono text-xs text-white/60 leading-relaxed">
                A tough, 100-mil high-solids polyurethane or coal tar epoxy coating forms an impenetrable barrier between the steel and corrosive soils, resisting moisture, chemicals, and mechanical abrasion.
              </p>
            </div>

            <div className="bg-[#111] p-8 border border-white/10 hover:border-[#c62931]/50 transition-colors">
              <ShieldCheck className="w-8 h-8 text-[#c62931] mb-4" />
              <h3 className="font-serif text-lg font-bold uppercase mb-2">3. Dielectric Isolation</h3>
              <p className="font-mono text-xs text-white/60 leading-relaxed">
                Nylon isolation bushings and dielectric flange gaskets insulate all tank connections from piping, ensuring stray electrical currents from pumps or utilities cannot enter or discharge from the tank.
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
              STI-P3® Underground Parameters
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
                href="/pdfs/Installation_Instructions-R912.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs text-[#c62931] hover:underline"
              >
                <FileText className="w-4 h-4" />
                STI-P3 Installation & Testing Instructions (PDF)
              </a>
            </div>
          </div>

          {/* Applications & Ecosystem Context */}
          <div className="space-y-8">
            <div className="bg-[#161616] p-8 border border-white/10">
              <h3 className="font-serif text-xl font-bold uppercase mb-4 text-white">
                Primary Fuel Applications
              </h3>
              <ul className="space-y-3 font-mono text-xs text-white/70">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#c62931] mt-0.5 flex-shrink-0" />
                  <span>Retail petroleum gas stations & convenience store chains (C-stores)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#c62931] mt-0.5 flex-shrink-0" />
                  <span>Highway commercial truck stops, travel plazas, and rest facilities</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#c62931] mt-0.5 flex-shrink-0" />
                  <span>Alternative fuels: Ethanol blends (E10, E15, E85), biodiesel (B20, B100), and DEF</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#c62931] mt-0.5 flex-shrink-0" />
                  <span>Government, municipal, and public transit bus/train maintenance facilities</span>
                </li>
              </ul>
            </div>

            {/* Ecosystem Installation Callout */}
            <div className="bg-[#1a1414] p-8 border-l-4 border-[#c62931] border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <HardHat className="w-5 h-5 text-[#c62931]" />
                <h4 className="font-serif text-lg font-bold uppercase text-white">
                  Turnkey Installation & Regulatory Testing
                </h4>
              </div>
              <p className="font-mono text-xs text-white/70 leading-relaxed mb-4">
                Metal Products USA manufactures STI-P3® tanks in Suwanee, GA and coordinates heavy freight 
                directly to your job site. For certified PEI RP100 installation, Morrison Bros. sumps, cathodic 
                anode monitoring, and environmental compliance, coordinate with our network partners:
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

export default StiP3Page;
