import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Layers, CheckCircle2, FileText, ArrowRight, Phone } from "lucide-react";
import Cta from "@/app/home/sections/cta";

export const metadata: Metadata = {
  title: "ACT-100® & ACT-100-U® Composite Underground Tanks | Metal Products Company",
  description:
    "Licensed STI ACT-100® FRP composite and ACT-100-U® urethane-clad steel underground storage tanks (UL 58 & UL 1746 Part 2). 100-mil external corrosion barrier manufactured in Suwanee, GA.",
  alternates: {
    canonical: "https://www.metalproductsusa.com/underground-tanks/act-100",
  },
  openGraph: {
    title: "ACT-100® & ACT-100-U® Composite Underground Tanks | Metal Products Company",
    description:
      "Licensed STI ACT-100® FRP composite and ACT-100-U® urethane-clad steel underground storage tanks (UL 58 & UL 1746 Part 2).",
    url: "https://www.metalproductsusa.com/underground-tanks/act-100",
    siteName: "Metal Products Company",
    images: [
      {
        url: "https://www.metalproductsusa.com/images/backgrounds/tanks/Hero_Underground.webp",
        width: 1200,
        height: 630,
        alt: "ACT-100 and ACT-100-U Composite Underground Storage Tanks",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ACT-100® & ACT-100-U® Composite Underground Tanks | Metal Products USA",
    description:
      "UL 58 and UL 1746 Part 2 composite fiberglass and urethane-clad steel underground storage tanks.",
    images: [
      "https://www.metalproductsusa.com/images/backgrounds/tanks/Hero_Underground.webp",
    ],
  },
};

const act100Specs = [
  { label: "Governing Standards", value: "UL 58 & UL 1746 Part 2 (Composite Tanks)" },
  { label: "ACT-100® Laminate", value: "≥ 100-mil Fiberglass-Reinforced Plastic (FRP) Bonded to Steel" },
  { label: "ACT-100-U® Coating", value: "≥ 70–100-mil High-Impact Dielectric Polyurethane Bonded to Steel" },
  { label: "Holiday Spark Testing", value: "100% Factory 35,000-Volt High-Voltage Holiday Tested Prior to Shipment" },
  { label: "Wall Configurations", value: "Single-Wall or 300° / 360° Double-Wall with Continuous Interstitial Monitoring" },
  { label: "Capacity Range", value: "550 Gallons to 50,000+ Gallons (Multi-Compartment Available)" },
  { label: "Regulatory Compliance", value: "EPA 40 CFR Part 280, PEI RP100, NFPA 30 / 30A, TCEQ Chapter 334" },
  { label: "Warranty Coverage", value: "30-Year STI Limited Corrosion & Structural Warranty" },
];

const faqs = [
  {
    q: "How does an ACT-100® composite tank differ from an all-fiberglass (FRP) underground tank?",
    a: "An all-fiberglass tank relies solely on brittle plastic walls for structural support and requires careful pea-gravel backfill to prevent deflection or cracking under traffic loads. An ACT-100® tank combines a heavy-gauge UL 58 structural carbon steel core with a 100-mil external FRP composite laminate—delivering the structural strength of steel alongside the maintenance-free external corrosion immunity of fiberglass.",
  },
  {
    q: "Do ACT-100® or ACT-100-U® tanks require periodic cathodic protection testing?",
    a: "No. Unlike cathodically protected tanks that use sacrificial anodes, ACT-100® and ACT-100-U® composite tanks isolate the steel shell behind an impermeable 100-mil non-metallic barrier tested to 35,000 volts. Because corrosion protection is achieved through composite cladding rather than galvanic anodes, no recurring 3-year cathodic voltage testing is required.",
  },
  {
    q: "Are ACT-100® tanks compatible with ethanol blends (E15, E85), biodiesel, and DEF?",
    a: "Yes. Because stored fuels contact the interior carbon steel (or optional interior epoxy/stainless lining) rather than structural fiberglass resin, ACT-100® tanks are fully compatible with all modern ethanol-blended gasolines (E10, E15, E85), ultra-low sulfur diesel (ULSD), biodiesel (B20/B100), and aviation fuels without risk of resin softening.",
  },
];

export default function Act100Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": "https://www.metalproductsusa.com/underground-tanks/act-100#product",
        name: "ACT-100® & ACT-100-U® Composite Steel Underground Storage Tank",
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
          "UL 58 and UL 1746 Part 2 certified composite underground storage tank combining structural steel strength with a 100-mil fiberglass-reinforced plastic (ACT-100®) or polyurethane (ACT-100-U®) external barrier.",
        category: "Underground Storage Tanks (UST)",
        url: "https://www.metalproductsusa.com/underground-tanks/act-100",
        additionalProperty: act100Specs.map((s) => ({
          "@type": "PropertyValue",
          name: s.label,
          value: s.value,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.metalproductsusa.com" },
          { "@type": "ListItem", position: 2, name: "Underground Tanks", item: "https://www.metalproductsusa.com/underground-tanks" },
          { "@type": "ListItem", position: 3, name: "ACT-100® Composite", item: "https://www.metalproductsusa.com/underground-tanks/act-100" },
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
            <Link href="/underground-tanks" className="hover:text-white">Underground Tanks</Link>
            <span className="mx-2">/</span>
            <span className="text-[#e0525a]">ACT-100® Composite</span>
          </nav>

          <div className="inline-flex items-center gap-2 bg-[#c62931]/20 border border-[#c62931] px-3.5 py-1.5 text-xs font-mono uppercase tracking-widest text-[#ff8a90] mb-6">
            <Layers className="w-4 h-4" /> STI Licensed Fabricator • UL 1746 Part 2 Composite UST
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-[1.05] mb-6">
            ACT-100® & ACT-100-U® <span className="text-[#c62931]">Composite</span> Underground Tanks
          </h1>

          <p className="text-white/80 text-lg md:text-xl max-w-3xl leading-relaxed mb-10">
            Manufactured in Suwanee, GA by Metal Products Company. ACT-100® (fiberglass-reinforced plastic clad) and ACT-100-U® (high-build urethane clad) composite underground steel storage tanks unite the structural strength of UL 58 carbon steel with a 35,000-volt spark-tested external barrier—delivering anode-free corrosion immunity in the most aggressive soil and stray-current environments.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#c62931] hover:bg-[#a82027] text-white font-mono text-xs uppercase tracking-widest px-7 py-4 transition"
            >
              Request ACT-100® Quote <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="/pdfs/PS_DW_FLYER_022824.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/30 hover:border-white text-white font-mono text-xs uppercase tracking-widest px-7 py-4 transition"
            >
              <FileText className="w-4 h-4" /> Download Composite Spec Sheet (PDF)
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 max-w-[1440px] mx-auto px-6 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 bg-white p-8 md:p-12 border border-black/10 shadow-xs">
            <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight mb-2">
              ACT-100® & ACT-100-U® Engineering Specifications
            </h2>
            <p className="text-sm text-[#555] mb-8">
              Built to Steel Tank Institute (STI) composite specifications and UL 1746 Part 2 standards for maintenance-free underground fuel containment.
            </p>

            <div className="divide-y divide-black/10">
              {act100Specs.map((spec) => (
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
                Why Specifiers Choose ACT-100®
              </h3>
              <ul className="space-y-3 text-sm text-white/80">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#c62931] shrink-0 mt-1" />
                  <span><strong>Zero Anode Maintenance:</strong> Composite cladding eliminates recurring 3-year sacrificial anode voltage testing under EPA 40 CFR 280.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#c62931] shrink-0 mt-1" />
                  <span><strong>100% Biofuel & Ethanol Ready:</strong> Inner steel wall handles E15, E85, and B20 biodiesel without structural fiberglass degradation.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#c62931] shrink-0 mt-1" />
                  <span><strong>35,000V Holiday Spark Tested:</strong> Every square inch of composite laminate is factory tested for pinhole-free dielectric integrity.</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 border border-black/10">
              <h3 className="text-lg font-bold uppercase mb-2">Compare with STI-P3® Cathodic Tanks</h3>
              <p className="text-sm text-[#555] leading-relaxed mb-4">
                Prefer galvanic sacrificial anode protection? Explore our{" "}
                <Link href="/underground-tanks/sti-p3" className="text-[#c62931] underline font-semibold">
                  STI-P3® Cathodically Protected Underground Tanks
                </Link>{" "}
                or coordinate turnkey UST installation with{" "}
                <a
                  href="https://www.theapecgroup.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#c62931] underline font-semibold"
                >
                  The APEC Group
                </a>.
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
            Frequently Asked Questions: ACT-100® Composite USTs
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
