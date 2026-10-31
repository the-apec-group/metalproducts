import type { Metadata } from "next";
import Hero_AboveGround from "./sections/hero_aboveground";
import Intro_AboveGround from "./sections/intro_aboveground";
import Benefits_AboveGround from "./sections/benefits_aboveground";
import Choose_AboveGround from "./sections/choose_aboveground";
import Features_AboveGround from "./sections/features_aboveground";
import Specs_AboveGround from "./sections/specs_aboveground";
import Concerns_AboveGround from "./sections/concerns_aboveground";
import Trust_AboveGround from "./sections/trust_aboveground";
import FAQ_AboveGround from "./sections/faq_aboveground";
import Cta from "../home/sections/cta";
import AboveGroundTankSchema from "@/components/schema/AboveGroundTanksSchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

export const metadata: Metadata = {
  title:
    "Above Ground Storage Tanks (UL 142 & UL 2085) | Metal Products Company",
  description:
    "Metal Products Company manufactures durable, corrosion-resistant above ground fuel and storage tanks (UL 142, Fireguard UL 2085, Flameshield) built in the USA for long-term performance and safety.",
  alternates: {
    canonical: "https://www.metalproductsusa.com/above-ground-tanks",
  },
  openGraph: {
    title:
      "Above Ground Storage Tanks (UL 142 & UL 2085) | Metal Products Company",
    description:
      "UL 142 single/double-wall, Fireguard UL 2085 2-hour thermally insulated, and Flameshield fire-tested aboveground storage tanks fabricated in Suwanee, GA.",
    url: "https://www.metalproductsusa.com/above-ground-tanks",
    siteName: "Metal Products Company",
    images: [
      {
        url: "https://www.metalproductsusa.com/images/backgrounds/tanks/Hero_AboveGround.webp",
        width: 1200,
        height: 630,
        alt: "UL 142 and UL 2085 Aboveground Steel Storage Tanks by Metal Products Company",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Above Ground Storage Tanks (UL 142 & UL 2085) | Metal Products USA",
    description:
      "Heavy-duty UL 142, Fireguard UL 2085, and Flameshield aboveground fuel storage tanks manufactured in the USA.",
    images: [
      "https://www.metalproductsusa.com/images/backgrounds/tanks/Hero_AboveGround.webp",
    ],
  },
};

export default function AboveGroundPage() {
  return (
    <>
      <AboveGroundTankSchema />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Above Ground Tanks", path: "/above-ground-tanks" },
        ]}
      />
      <main id="main-content" className="flex flex-col">
        <Hero_AboveGround />
        <Intro_AboveGround />
        <Specs_AboveGround />
        <Benefits_AboveGround />
        <Choose_AboveGround />
        <Features_AboveGround />
        <Concerns_AboveGround />
        <Trust_AboveGround />
        <FAQ_AboveGround />
        <Cta />
      </main>
    </>
  );
}
