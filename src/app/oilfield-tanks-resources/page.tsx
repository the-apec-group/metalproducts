import type { Metadata } from "next";
import Hero_OTR from "./sections/hero_OTR";
import Intro_OTR from "./sections/intro_OTR";
import Benefits_OTR from "./sections/benefits_OTR";
import Features_OTR from "./sections/features_OTR";
import Trust_OTR from "./sections/trust_OTR";
import FAQ_OTR from "./sections/faq_OTR";
import Cta from "../home/sections/cta";
import OilfieldTankSchema from "@/components/schema/OilfieldTanksSchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

export const metadata: Metadata = {
  title:
    "Heavy-Duty Oilfield Storage Tanks & Production Vessels | Metal Products Company",
  description:
    "Metal Products Company manufactures durable, pressure-safe oilfield storage tanks built in the USA for reliability, compliance, and harsh field conditions.",
  alternates: {
    canonical: "https://www.metalproductsusa.com/oilfield-tanks-resources",
  },
  openGraph: {
    title:
      "Heavy-Duty Oilfield Storage Tanks & Production Vessels | Metal Products Company",
    description:
      "Rugged skid-mounted and atmospheric steel oilfield tanks for crude oil stock, brine, drilling mud, and frac fluids built in Suwanee, GA.",
    url: "https://www.metalproductsusa.com/oilfield-tanks-resources",
    siteName: "Metal Products Company",
    images: [
      {
        url: "https://www.metalproductsusa.com/images/backgrounds/tanks/Hero_Tanks.webp",
        width: 1200,
        height: 630,
        alt: "Heavy-Duty Oilfield Storage Tanks by Metal Products Company",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Heavy-Duty Oilfield Storage Tanks | Metal Products Company",
    description:
      "Rugged, pressure-safe oilfield storage tanks built in the USA for harsh extraction environments.",
    images: [
      "https://www.metalproductsusa.com/images/backgrounds/tanks/Hero_Tanks.webp",
    ],
  },
};

export default function OilfieldTanksPage() {
  return (
    <>
      <OilfieldTankSchema />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          {
            name: "Oilfield Tanks",
            path: "/oilfield-tanks-resources",
          },
        ]}
      />
      <main id="main-content" className="flex flex-col">
        <Hero_OTR />
        <Intro_OTR />
        <Benefits_OTR />
        <Features_OTR />
        <Trust_OTR />
        <FAQ_OTR />
        <Cta />
      </main>
    </>
  );
}
