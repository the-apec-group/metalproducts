import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Flame, CheckCircle2, FileText, ArrowRight, Phone } from "lucide-react";
import Cta from "@/app/home/sections/cta";

export const metadata: Metadata = {
  title: "Flameshield® UL 142 Fire-Tested Aboveground Tanks | Metal Products Company",
  description:
    "Licensed STI Flameshield® UL 142 double-wall steel aboveground storage tanks with 2-hour 2,000°F Southwest Research Institute (SwRI 97-04) fire testing. Built in Suwanee, GA.",
  alternates: {
    canonical: "https://www.metalproductsusa.com/above-ground-tanks/flameshield-ul-142",
  },
  openGraph: {
    title: "Flameshield® UL 142 Fire-Tested Aboveground Tanks | Metal Products Company",
    description:
      "Licensed STI Flameshield® UL 142 double-wall steel aboveground storage tanks with 2-hour 2,000°F SwRI 97-04 fire testing.",
    url: "https://www.metalproductsusa.com/above-ground-tanks/flameshield-ul-142",
    siteName: "Metal Products Company",
    images: [
      {
        url: "https://www.metalproductsusa.com/images/backgrounds/tanks/Hero_AboveGround.webp",
        width: 1200,
        height: 630,
        alt: "Flameshield UL 142 Fire-Tested Aboveground Storage Tanks",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Flameshield® UL 142 Fire-Tested Aboveground Tanks | Metal Products USA",
    description:
      "STI Flameshield® UL 142 double-wall 2-hour fire-tested steel aboveground storage tanks.",
    images: [
      "https://www.metalproductsusa.com/images/backgrounds/tanks/Hero_AboveGround.webp",
    ],
  },
};

const flameshieldSpecs = [
  { label: "Governing Standard", value: "UL 142 Listed & SwRI 97-04 2-Hour Fire Tested" },
  { label: "Wall Construction", value: "300° or 360° Tight-Wrap Double-Wall Steel (No Insulation Required)" },
  { label: "Secondary Containment", value: "110% Built-In Steel Secondary Containment with Interstitial Monitoring" },
  { label: "Capacity Range", value: "250 Gallons to 50,000 Gallons (Horizontal, Vertical, or Rectangular)" },
  { label: "Support Options", value: "Heavy Steel Saddles, Full-Length Skid Channels, or Diked Basins" },
  { label: "Code Compliance", value: "NFPA 30, NFPA 30A, EPA SPCC (40 CFR Part 112), IFC" },
  { label: "Interior Compartments", value: "Single or Multi-Compartment Bulkheads for Multi-Fuel Storage" },
];

const faqs = [
  {
    q: "What is the difference between Flameshield® and Fireguard® tanks?",
    a: "Both are STI-licensed double-wall steel tanks tested against a 2-hour 2,000°F fire exposure. Fireguard® meets UL 2085 by using a lightweight thermal insulation layer between walls to restrict internal temperature rise, whereas Flameshield® meets UL 142 and SwRI 97-04 fire endurance criteria using precision double-wall steel geometry without an internal insulating material—making Flameshield® lighter and more economical when full UL 2085 thermal insulation is not mandated by local fire code.",
  },
  {
    q: "Does a Flameshield® tank eliminate the need for concrete containment dikes?",
    a: "Yes. Because Flameshield® features an integral outer steel wall providing 110% secondary containment with a built-in interstitial monitoring port, it satisfies EPA SPCC (40 CFR Part 112) secondary containment rules without expensive site-poured concrete dikes that trap rainwater.",
  },
  {
    q: "Can Flameshield® tanks be customized with multiple compartments?",
    a: "Yes. Metal Products Company fabricates Flameshield® tanks with double-bulkhead internal dividers so a single tank footprint can safely store diesel, unleaded gasoline, and dyed off-road fuel simultaneously.",
  },
];

export default function FlameshieldPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": "https://www.metalproductsusa.com/above-ground-tanks/flameshield-ul-142#product",
        name: "Flameshield® UL 142 Fire-Tested Double-Wall Aboveground Storage Tank",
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
          "STI Flameshield® UL 142 double-wall steel aboveground storage tank tested to a 2-hour 2,000°F fire rating under SwRI 97-04, providing monitorable secondary containment for commercial fuels and industrial chemicals.",
        category: "Aboveground Storage Tanks (AST)",
        url: "https://www.metalproductsusa.com/above-ground-tanks/flameshield-ul-142",
        additionalProperty: flameshieldSpecs.map((s) => ({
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
          { "@type": "ListItem", position: 3, name: "Flameshield® UL 142", item: "https://www.metalproductsusa.com/above-ground-tanks/flameshield-ul-142" },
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

      <section className="relative bg-[#111] text-white pt-36 pb-24 border-b-4 border-[#c62931]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-16">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs font-mono uppercase tracking-widest text-white/75">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/above-ground-tanks" className="hover:text-white">Above Ground Tanks</Link>
            <span className="mx-2">/</span>
            <span className="text-[#e0525a]">Flameshield® UL 142</span>
          </nav>

          <div className="inline-flex items-center gap-2 bg-[#c62931]/20 border border-[#c62931] px-3.5 py-1.5 text-xs font-mono uppercase tracking-widest text-[#ff8a90] mb-6">
            <Flame className="w-4 h-4" /> STI Licensed Fabricator • 2-Hour Fire-Tested AST
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-[1.05] mb-6">
            Flameshield® <span className="text-[#c62931]">UL 142</span> Double-Wall Fire-Tested Tanks
          </h1>

          <p className="text-white/80 text-lg md:text-xl max-w-3xl leading-relaxed mb-10">
            Manufactured in Suwanee, GA by Metal Products Company. Flameshield® double-wall steel aboveground tanks combine UL 142 atmospheric storage compliance with a certified 2-hour 2,000°F fire endurance test rating (SwRI 97-04) and continuous interstitial leak monitoring.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#c62931] hover:bg-[#a82027] text-white font-mono text-xs uppercase tracking-widest px-7 py-4 transition"
            >
              Request Flameshield® Quote <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="/pdfs/Flameshield_Product_Sheet.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/30 hover:border-white text-white font-mono text-xs uppercase tracking-widest px-7 py-4 transition"
            >
              <FileText className="w-4 h-4" /> Download Product Sheet (PDF)
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 max-w-[1440px] mx-auto px-6 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 bg-white p-8 md:p-12 border border-black/10 shadow-xs">
            <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight mb-2">
              Flameshield® Engineering & UL 142 Specifications
            </h2>
            <p className="text-sm text-[#555] mb-8">
              Precision-welded in Georgia to Steel Tank Institute (STI) Flameshield® standards with factory vacuum-tested primary and secondary containment shells.
            </p>

            <div className="divide-y divide-black/10">
              {flameshieldSpecs.map((spec) => (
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
                Key Operational Advantages
              </h3>
              <ul className="space-y-3 text-sm text-white/80">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#c62931] shrink-0 mt-1" />
                  <span><strong>No Concrete Dikes Needed:</strong> Integral steel outer wall satisfies EPA SPCC secondary containment and keeps rainwater out.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#c62931] shrink-0 mt-1" />
                  <span><strong>Lower Freight & Crane Cost:</strong> All-steel double-wall design maximizes capacity without heavy concrete or refractory ballast.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#c62931] shrink-0 mt-1" />
                  <span><strong>Custom Skid & Saddle Packages:</strong> Pre-fitted with Morrison Bros. vents, overfill valves, and pump mounting platforms.</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 border border-black/10">
              <h3 className="text-lg font-bold uppercase mb-2">Compare with Fireguard® UL 2085</h3>
              <p className="text-sm text-[#555] leading-relaxed mb-4">
                If your authority having jurisdiction (AHJ) requires thermal insulation to limit internal temperature rise under UL 2085, explore our{" "}
                <Link href="/above-ground-tanks/fireguard-ul-2085" className="text-[#c62931] underline font-semibold">
                  Fireguard® UL 2085 Protected Tanks
                </Link>.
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

      <section className="py-16 bg-white border-t border-black/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-16">
          <h2 className="text-2xl md:text-3xl font-bold uppercase mb-8">
            Frequently Asked Questions: Flameshield® UL 142 Tanks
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
