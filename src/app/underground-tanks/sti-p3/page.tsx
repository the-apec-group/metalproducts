import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Zap, CheckCircle2, FileText, ArrowRight, Phone } from "lucide-react";
import Cta from "@/app/home/sections/cta";

export const metadata: Metadata = {
  title: "STI-P3® Cathodically Protected Underground Tanks | Metal Products Company",
  description:
    "Licensed STI-P3® underground steel storage tanks (UL 58 & UL 1746 Part 1) with triple corrosion protection: dielectric coating, electrical isolation bushings, and sacrificial zinc/magnesium anodes.",
  alternates: {
    canonical: "https://www.metalproductsusa.com/underground-tanks/sti-p3",
  },
  openGraph: {
    title: "STI-P3® Cathodically Protected Underground Tanks | Metal Products Company",
    description:
      "Licensed STI-P3® underground steel storage tanks (UL 58 & UL 1746 Part 1) with triple corrosion protection.",
    url: "https://www.metalproductsusa.com/underground-tanks/sti-p3",
    siteName: "Metal Products Company",
    images: [
      {
        url: "https://www.metalproductsusa.com/images/backgrounds/tanks/Hero_Underground.webp",
        width: 1200,
        height: 630,
        alt: "STI-P3 Cathodically Protected Underground Storage Tanks",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "STI-P3® Cathodically Protected Underground Tanks | Metal Products USA",
    description:
      "UL 58 and UL 1746 Part 1 underground steel storage tanks with triple corrosion defense.",
    images: [
      "https://www.metalproductsusa.com/images/backgrounds/tanks/Hero_Underground.webp",
    ],
  },
};

const stip3Specs = [
  { label: "Governing Standards", value: "UL 58 & UL 1746 Part 1 (STI-P3® Specification)" },
  { label: "Corrosion Defense 1", value: "Heavy-Duty Dielectric Polyurethane or Coal-Tar Epoxy Coating" },
  { label: "Corrosion Defense 2", value: "Pre-Engineered Galvanic Zinc or Magnesium Sacrificial Anodes" },
  { label: "Corrosion Defense 3", value: "Factory-Installed Nylon Dielectric Isolation Bushings on All Openings" },
  { label: "Wall Configurations", value: "Single-Wall or 300° / 360° Double-Wall with Continuous Interstitial Monitoring" },
  { label: "Capacity Range", value: "550 Gallons to 50,000+ Gallons (Single or Multi-Compartment)" },
  { label: "Regulatory Compliance", value: "EPA 40 CFR Part 280, PEI RP100, NACE SP0285, TCEQ Chapter 334" },
  { label: "Warranty Coverage", value: "30-Year STI Limited Structural & External Corrosion Warranty" },
];

const faqs = [
  {
    q: "What are the three corrosion protection mechanisms in an STI-P3® tank?",
    a: "The 'P3' in STI-P3® stands for three integrated layers of subsurface corrosion defense: (1) a high-build dielectric exterior coating applied over commercial grit-blasted steel, (2) factory-installed nylon bushings that electrically isolate the tank from connected steel piping so stray currents cannot enter, and (3) weld-attached zinc or magnesium sacrificial anodes that provide continuous galvanic cathodic protection.",
  },
  {
    q: "How is an STI-P3® tank monitored for compliance after burial?",
    a: "Double-wall STI-P3® tanks include a dedicated interstitial monitoring riser port between the inner and outer steel shells, enabling continuous electronic liquid sensing, vacuum monitoring, or hydrostatic brine monitoring under EPA 40 CFR Part 280. Cathodic potential can also be verified at grade using a standard reference electrode.",
  },
  {
    q: "When should I choose STI-P3® vs. ACT-100® composite underground tanks?",
    a: "STI-P3® is the industry benchmark for standard commercial and retail fueling soils where verifiable galvanic cathodic protection is desired at a highly competitive price point. ACT-100® (100-mil FRP composite cladding) is preferred in high stray-current zones (such as near electric rail lines) or corrosive soils where owners want to eliminate periodic cathodic anode testing.",
  },
];

export default function StiP3Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": "https://www.metalproductsusa.com/underground-tanks/sti-p3#product",
        name: "STI-P3® Cathodically Protected Steel Underground Storage Tank",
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
          "UL 58 and UL 1746 Part 1 certified underground steel storage tank featuring STI-P3® triple corrosion defense: dielectric coating, electrical isolation bushings, and sacrificial galvanic anodes.",
        category: "Underground Storage Tanks (UST)",
        url: "https://www.metalproductsusa.com/underground-tanks/sti-p3",
        additionalProperty: stip3Specs.map((s) => ({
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
          { "@type": "ListItem", position: 3, name: "STI-P3® Underground Tanks", item: "https://www.metalproductsusa.com/underground-tanks/sti-p3" },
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
            <span className="text-[#e0525a]">STI-P3® Cathodic</span>
          </nav>

          <div className="inline-flex items-center gap-2 bg-[#c62931]/20 border border-[#c62931] px-3.5 py-1.5 text-xs font-mono uppercase tracking-widest text-[#ff8a90] mb-6">
            <Zap className="w-4 h-4" /> STI Licensed Fabricator • UL 58 & UL 1746 Part 1 UST
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-[1.05] mb-6">
            STI-P3® <span className="text-[#c62931]">Cathodically Protected</span> Underground Tanks
          </h1>

          <p className="text-white/80 text-lg md:text-xl max-w-3xl leading-relaxed mb-10">
            Engineered and fabricated in Suwanee, GA by Metal Products Company. STI-P3® underground steel storage tanks combine heavy-gauge UL 58 structural strength with triple-layer UL 1746 Part 1 corrosion defense—protecting retail fuel stations, municipal fleets, and industrial depots across the United States.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#c62931] hover:bg-[#a82027] text-white font-mono text-xs uppercase tracking-widest px-7 py-4 transition"
            >
              Request STI-P3® Quote <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="/pdfs/Elutron_Install_Instructions.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/30 hover:border-white text-white font-mono text-xs uppercase tracking-widest px-7 py-4 transition"
            >
              <FileText className="w-4 h-4" /> Download UST Installation Guide (PDF)
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 max-w-[1440px] mx-auto px-6 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 bg-white p-8 md:p-12 border border-black/10 shadow-xs">
            <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight mb-2">
              STI-P3® Engineering & UL 1746 Specifications
            </h2>
            <p className="text-sm text-[#555] mb-8">
              Every STI-P3® tank manufactured by Metal Products Company undergoes Holiday dielectric spark testing, air-soap seam testing, and STI quality certification prior to shipment.
            </p>

            <div className="divide-y divide-black/10">
              {stip3Specs.map((spec) => (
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
                Triple Corrosion Protection (P3)
              </h3>
              <ul className="space-y-3 text-sm text-white/80">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#c62931] shrink-0 mt-1" />
                  <span><strong>1. Dielectric Coating:</strong> High-build polyurethane or coal-tar epoxy shields the grit-blasted steel shell from soil moisture.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#c62931] shrink-0 mt-1" />
                  <span><strong>2. Electrical Isolation:</strong> Nylon bushings on all NPT bungs and flanges block stray electrical currents from connected piping.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#c62931] shrink-0 mt-1" />
                  <span><strong>3. Sacrificial Anodes:</strong> Weld-attached zinc or magnesium anodes provide continuous galvanic cathodic protection.</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 border border-black/10">
              <h3 className="text-lg font-bold uppercase mb-2">Compare with ACT-100® Composite USTs</h3>
              <p className="text-sm text-[#555] leading-relaxed mb-4">
                Installing in high-corrosivity or stray-current soil? Explore our{" "}
                <Link href="/underground-tanks/act-100" className="text-[#c62931] underline font-semibold">
                  ACT-100® & ACT-100-U® Composite Underground Tanks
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
            Frequently Asked Questions: STI-P3® Underground Tanks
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
