import type { Metadata } from "next";
import Hero_Separator from "./sections/hero_separator";
import Intro_Separator from "./sections/intro_separator";
import Benefits_Separator from "./sections/benefits_separator";
import Choose_Separator from "./sections/choose_separator";
import Features_Separator from "./sections/features_separator";
import Specs_Separator from "./sections/specs_separator";
import PDFs_Separator from "./sections/pdfs_separator";
import Concerns_Separator from "./sections/concerns_separator";
import Trust_Separator from "./sections/trust_separator";
import FAQ_Separator from "./sections/faq_separator";
import Cta from "../home/sections/cta";
import OilWaterSeparatorSchema from "@/components/schema/OilWaterSeparatorSchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

export const metadata: Metadata = {
  title:
    "EPA-Compliant Oil-Water Separators (AquaClean®) | Metal Products Company",
  description:
    "Metal Products Company designs and builds durable, EPA-compliant AquaClean® oil-water separators engineered for efficient hydrocarbon removal and reliable long-term performance.",
  alternates: {
    canonical: "https://www.metalproductsusa.com/oil-and-water-separator",
  },
  openGraph: {
    title:
      "EPA-Compliant Oil-Water Separators (AquaClean®) | Metal Products Company",
    description:
      "High-efficiency coalescing oil-water separators achieving <10 ppm and <5 ppm hydrocarbon effluent discharge under EPA SPCC and API 421 standards.",
    url: "https://www.metalproductsusa.com/oil-and-water-separator",
    siteName: "Metal Products Company",
    images: [
      {
        url: "https://www.metalproductsusa.com/images/backgrounds/tanks/Hero_Separator.webp",
        width: 1200,
        height: 630,
        alt: "AquaClean EPA SPCC Compliant Oil-Water Separators by Metal Products Company",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "EPA-Compliant Oil-Water Separators (AquaClean®) | Metal Products USA",
    description:
      "Custom-engineered coalescing oil-water separators built to EPA SPCC and API 421 standards.",
    images: [
      "https://www.metalproductsusa.com/images/backgrounds/tanks/Hero_Separator.webp",
    ],
  },
};

export default function OilWaterSeparatorPage() {
  return (
    <>
      <OilWaterSeparatorSchema />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          {
            name: "Oil & Water Separators",
            path: "/oil-and-water-separator",
          },
        ]}
      />
      <main id="main-content" className="flex flex-col">
        <Hero_Separator />
        <Intro_Separator />
        <Specs_Separator />
        <PDFs_Separator />
        <Benefits_Separator />
        <Choose_Separator />
        <Features_Separator />
        <Concerns_Separator />
        <Trust_Separator />
        <FAQ_Separator />
        <Cta />
      </main>
    </>
  );
}
