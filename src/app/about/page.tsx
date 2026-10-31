import type { Metadata } from "next";
import Hero_About from "./sections/hero_about";
import Timeline_About from "./sections/timeline_about";
import Commitment_About from "./sections/commitment_about";
import Team_About from "./sections/team_about";
import FAQ_About from "./sections/faq_about";
import Cta from "../home/sections/cta";
import AboutPageSchema from "@/components/schema/AboutSchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

export const metadata: Metadata = {
  title:
    "About Metal Products Company | Trusted U.S. Tank Manufacturer Since 1941",
  description:
    "Discover Metal Products Company — a trusted U.S. tank manufacturer founded in 1941 in Suwanee, GA, delivering reliable underground, aboveground, and custom tank solutions.",
  alternates: {
    canonical: "https://www.metalproductsusa.com/about",
  },
  openGraph: {
    title:
      "About Metal Products Company | Trusted U.S. Tank Manufacturer Since 1941",
    description:
      "Founded in 1941 by Georgia Tech engineering alumni, Metal Products Company fabricates UL-listed and STI-licensed storage tanks at our Suwanee, GA manufacturing plant.",
    url: "https://www.metalproductsusa.com/about",
    siteName: "Metal Products Company",
    images: [
      {
        url: "https://www.metalproductsusa.com/images/backgrounds/about/Hero_About.webp",
        width: 1200,
        height: 630,
        alt: "About Metal Products Company Manufacturing Plant in Suwanee, GA",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Metal Products Company | U.S. Tank Manufacturer Since 1941",
    description:
      "Discover over 80 years of American steel tank manufacturing excellence in Suwanee, GA.",
    images: [
      "https://www.metalproductsusa.com/images/backgrounds/about/Hero_About.webp",
    ],
  },
};

export default function AboutPage() {
  return (
    <>
      <AboutPageSchema />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ]}
      />
      <main id="main-content" className="flex flex-col">
        <Hero_About />
        <Timeline_About />
        <Commitment_About />
        <Team_About />
        <FAQ_About />
        <Cta />
      </main>
    </>
  );
}
