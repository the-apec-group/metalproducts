import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Flame, CheckCircle2, FileText, ArrowRight, Phone } from "lucide-react";
import Cta from "@/app/home/sections/cta";

export const metadata: Metadata = {
  title: "Fireguard® UL 2085 Protected Aboveground Tanks | Metal Products Company",
  description:
    "Licensed STI Fireguard® UL 2085 thermally insulated, double-wall steel aboveground storage tanks. 2-hour 2,000°F fire rating, ballistic & impact tested, manufactured in Suwanee, GA.",
  alternates: {
    canonical: "https://www.metalproductsusa.com/above-ground-tanks/fireguard-ul-2085",
  },
  openGraph: {
    title: "Fireguard® UL 2085 Protected Aboveground Tanks | Metal Products Company",
    description:
      "Licensed STI Fireguard® UL 2085 thermally insulated, double-wall steel aboveground storage tanks with a 2-hour 2,000°F pool fire rating.",
    url: "https://www.metalproductsusa.com/above-ground-tanks/fireguard-ul-2085",
    siteName: "Metal Products Company",
    images: [
      {
        url: "https://www.metalproductsusa.com/images/backgrounds/tanks/Hero_AboveGround.webp",
        width: 1200,
        height: 630,
        alt: "Fireguard UL 2085 Protected Aboveground Storage Tanks",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fireguard® UL 2085 Protected Aboveground Tanks | Metal Products USA",
    description:
      "UL 2085 2-hour thermally insulated, ballistic & impact-rated double-wall aboveground storage tanks.",
    images: [
      "https://www.metalproductsusa.com/images/backgrounds/tanks/Hero_AboveGround.webp",
    ],
  },
};

const fireguardSpecs = [
  { label: "Governing Standard", value: "UL 2085 & UL 142 Listed" },
  { label: "Fire Protection Rating", value: "2-Hour Pool Fire Test at 2,000°F" },
  { label: "Wall Construction", value: "Primary & Secondary Carbon Steel + Lightweight Thermal Insulation" },
  { label: "Secondary Containment", value: "110% Integral Interstitial Containment (Monitorable)" },
  { label: "Capacity Range", value: "250 Gallons to 50,000 Gallons (Cylindrical & Rectangular)" },
  { label: "Ballistic & Impact Rating", value: "UL 2085 High-Velocity Projectile & Heavy Vehicle Impact Tested" },
  { label: "Code Compliance", value: "NFPA 30, NFPA 30A, NFPA 37, IFC, UFC, EPA SPCC (40 CFR 112)" },
  { label: "Warranty Coverage", value: "30-Year STI Limited Structural & Insulation Warranty" },
];

const faqs = [
  {
    q: "How does a Fireguard® UL 2085 tank differ from a standard UL 142 tank?",
    a: "While a standard UL 142 tank provides certified steel containment for flammable and combustible liquids, a Fireguard® UL 2085 tank adds a 3-inch to 6-inch monolithic layer of lightweight thermal insulation between two steel walls. This limits the internal product temperature rise to an average of less than 260°F during a 2-hour 2,000°F pool fire, and adds certified projectile and vehicle impact protection.",
  },
  {
    q: "Why choose steel-encased Fireguard® over concrete-encased UL 2085 tanks?",
    a: "Fireguard® uses proprietary porous lightweight thermal insulation encased inside an outer steel wall rather than heavy concrete. This reduces total shipping and crane weight by up to 50% compared to concrete-encased tanks, eliminates exterior concrete spalling/cracking in freeze-thaw climates, and allows continuous vacuum or electronic monitoring of the interstitial space.",
  },
  {
    q: "Can Fireguard® tanks be installed closer to buildings and property lines?",
    a: "Yes. Because Fireguard® meets UL 2085 'Protected Tank' criteria under NFPA 30, NFPA 30A, and the International Fire Code (IFC), local fire marshals and authorities having jurisdiction (AHJs) permit significantly reduced setback distances from buildings, dispensers, and public ways compared to uninsulated UL 142 tanks.",
  },
];

export default function FireguardPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": "https://www.metalproductsusa.com/above-ground-tanks/fireguard-ul-2085#product",
        name: "Fireguard® UL 2085 Thermally Insulated Double-Wall Aboveground Storage Tank",
        brand: { "@type": "Brand", name: "Steel Tank Institute (STI) / Metal Products Company" },
        manufacturer: {
          "@type": "Organization",
          name: "Metal Products Company",
          url: "https://www.metalproductsusa.com",
          parentOrganization: {
            "@type": "Organization",
            name: "The APEC Group",
            url: "https://www.theapecgroup.com",
          },
        },
        description:
          "UL 2085 listed, 2-hour fire-protected, thermally insulated double-wall steel aboveground storage tank for diesel, gasoline, aviation fuel, and emergency generator backup.",
        category: "Aboveground Storage Tanks (AST)",
        url: "https://www.metalproductsusa.com/above-ground-tanks/fireguard-ul-2085",
        additionalProperty: fireguardSpecs.map((s) => ({
          "@type": "PropertyValue",
          name: s.label,
          value: s.value,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.metalproductsusa.com" },
          { "@type": "ListItem", position: 2, name: "Above Ground Tanks", item: "https://www.metalproductsusa.com/above-ground-tanks" },
          { "@type": "ListItem", position: 3, name: "Fireguard® UL 2085", item: "https://www.metalproductsusa.com/above-ground-tanks/fireguard-ul-2085" },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <main id="main-content" className="bg-[#f7f4f0] text-[#1a1a1a]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Hero Section */}
      <section className="relative bg-[#111] text-white pt-36 pb-24 border-b-4 border-[#c62931]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-16">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs font-mono uppercase tracking-widest text-white/75">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/above-ground-tanks" className="hover:text-white">Above Ground Tanks</Link>
            <span className="mx-2">/</span>
            <span className="text-[#e0525a]">Fireguard® UL 2085</span>
          </nav>

          <div className="inline-flex items-center gap-2 bg-[#c62931]/20 border border-[#c62931] px-3.5 py-1.5 text-xs font-mono uppercase tracking-widest text-[#ff8a90] mb-6">
            <Flame className="w-4 h-4" /> STI Licensed Fabricator • UL 2085 Protected AST
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-[1.05] mb-6">
            Fireguard® <span className="text-[#c62931]">UL 2085</span> Protected Aboveground Tanks
          </h1>

          <p className="text-white/80 text-lg md:text-xl max-w-3xl leading-relaxed mb-10">
            Engineered and fabricated in Suwanee, GA by Metal Products Company. Fireguard® double-wall thermally insulated steel storage tanks deliver certified 2-hour 2,000°F pool fire protection, ballistic resistance, and 110% monitorable secondary containment without the weight or cracking issues of concrete-encased tanks.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#c62931] hover:bg-[#a82027] text-white font-mono text-xs uppercase tracking-widest px-7 py-4 transition"
            >
              Request Fireguard® Quote <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="/pdfs/Fireguard_09_09.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/30 hover:border-white text-white font-mono text-xs uppercase tracking-widest px-7 py-4 transition"
            >
              <FileText className="w-4 h-4" /> Download Technical Brochure (PDF)
            </a>
          </div>
        </div>
      </section>

      {/* Engineering Specifications Matrix */}
      <section className="py-20 max-w-[1440px] mx-auto px-6 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 bg-white p-8 md:p-12 border border-black/10 shadow-xs">
            <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight mb-2">
              Fireguard® Engineering & UL 2085 Specifications
            </h2>
            <p className="text-sm text-[#555] mb-8">
              Every Fireguard® tank manufactured at our Georgia plant is built and pressure-tested to strict Steel Tank Institute (STI) and Underwriters Laboratories (UL) quality control protocols.
            </p>

            <div className="divide-y divide-black/10">
              {fireguardSpecs.map((spec) => (
                <div key={spec.label} className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-5 font-mono text-xs uppercase tracking-wider text-[#c62931] font-semibold">
                    {spec.label}
                  </dt>
                  <dd className="sm:col-span-7 text-sm font-medium text-[#1a1a1a]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#1a1a1a] text-white p-8 border-t-4 border-[#c62931]">
              <Shield className="w-8 h-8 text-[#c62931] mb-4" />
              <h3 className="text-xl font-bold uppercase mb-3">
                Mission-Critical Applications
              </h3>
              <ul className="space-y-3 text-sm text-white/80">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#c62931] shrink-0 mt-1" />
                  <span><strong>Data Centers & Hospitals:</strong> Emergency backup diesel generator sub-base and bulk belly fuel tanks (NFPA 37 & NFPA 110).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#c62931] shrink-0 mt-1" />
                  <span><strong>Commercial & Municipal Fleet Fueling:</strong> Retail and private fleet dispensing stations requiring minimal property line setbacks (NFPA 30A).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#c62931] shrink-0 mt-1" />
                  <span><strong>Aviation & Military Bases:</strong> Jet-A, Avgas, and tactical ground support fuel storage with UL 2085 projectile protection.</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 border border-black/10">
              <h3 className="text-lg font-bold uppercase mb-2">Need Turnkey Installation?</h3>
              <p className="text-sm text-[#555] leading-relaxed mb-4">
                Through our affiliation with{" "}
                <a
                  href="https://www.theapecgroup.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#c62931] underline font-semibold"
                >
                  The APEC Group
                </a>{" "}
                and{" "}
                <a
                  href="https://geopetroleum.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#c62931] underline font-semibold"
                >
                  Geo Petroleum
                </a>
                , we coordinate complete fueling system engineering, piping, monitoring electronics, and environmental compliance across Georgia, Texas, and the Southeast.
              </p>
              <a
                href="tel:7709458383"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#c62931] font-bold"
              >
                <Phone className="w-4 h-4" /> Call Engineering Sales: (770) 945-8383
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Technical FAQs */}
      <section className="py-16 bg-white border-t border-black/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-16">
          <h2 className="text-2xl md:text-3xl font-bold uppercase mb-8">
            Frequently Asked Questions: Fireguard® UL 2085 Tanks
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {faqs.map((item) => (
              <div key={item.q} className="bg-[#f7f4f0] p-6 border-l-2 border-[#c62931]">
                <h3 className="font-bold text-base mb-3 text-[#1a1a1a]">{item.q}</h3>
                <p className="text-sm text-[#444] leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Cta />
    </main>
  );
}
