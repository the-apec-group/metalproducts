import type { Metadata } from "next";
import Hero_Underground from "./sections/hero_underground";
import Benefits_Underground from "./sections/benefits_underground";
import Choose_Underground from "./sections/choose_underground";
import Features_Underground from "./sections/features_underground";
import Specs_Underground from "./sections/specs_underground";
import PDFs_Underground from "./sections/pdfs_underground";
import Concerns_Underground from "./sections/concerns_underground";
import Trust_Underground from "./sections/trust_underground";
import FAQ_Underground from "./sections/faq_underground";
import Cta from "../home/sections/cta";
import UndergroundTankSchema from "@/components/schema/UndergroundTanksSchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

export const metadata: Metadata = {
  title:
    "Underground Storage Tanks (UL 58, STI-P3, ACT-100) | Metal Products Company",
  description:
    "Metal Products Company manufactures durable, EPA-compliant underground storage tanks (UL 58, STI-P3 cathodic, ACT-100 composite, Elutron) built in the USA for long-term corrosion resistance.",
  alternates: {
    canonical: "https://www.metalproductsusa.com/underground-tanks",
  },
  openGraph: {
    title:
      "Underground Storage Tanks (UL 58, STI-P3, ACT-100) | Metal Products Company",
    description:
      "EPA 40 CFR Part 280 compliant underground storage tanks engineered with STI-P3 cathodic protection and ACT-100 composite fiberglass cladding.",
    url: "https://www.metalproductsusa.com/underground-tanks",
    siteName: "Metal Products Company",
    images: [
      {
        url: "https://www.metalproductsusa.com/images/backgrounds/tanks/Hero_Underground.webp",
        width: 1200,
        height: 630,
        alt: "UL 58 and STI-P3 Underground Steel Storage Tanks by Metal Products Company",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Underground Storage Tanks (UL 58, STI-P3, ACT-100) | Metal Products USA",
    description:
      "EPA-compliant UL 58, STI-P3, and ACT-100 underground steel storage tanks built in Suwanee, GA.",
    images: [
      "https://www.metalproductsusa.com/images/backgrounds/tanks/Hero_Underground.webp",
    ],
  },
};

export default function UndergroundPage() {
  return (
    <>
      <UndergroundTankSchema />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Underground Tanks", path: "/underground-tanks" },
        ]}
      />
      <main id="main-content" className="flex flex-col">
        <Hero_Underground />
        <Benefits_Underground />
        <Choose_Underground />
        <Features_Underground />
        <Specs_Underground />
        <PDFs_Underground />
        <Concerns_Underground />
        <Trust_Underground />
        <FAQ_Underground />
        <Cta />
      </main>
    </>
  );
}
