import React from "react";
import Hero from "@/app/home/sections/hero";
import History from "@/app/home/sections/history";
import Resources from "@/app/home/sections/resources";
import type { Metadata } from "next";
import AboutSection from "./home/sections/about";
import WhyChooseSection from "./home/sections/whyChoose";
import FAQTrust from "./home/sections/faqtrust";
import FAQSection from "./home/sections/faqsection";
import ContactCTA from "./home/sections/cta";
import HomeSchema from "@/components/schema/HomeSchema";

export const metadata: Metadata = {
  title:
    "UL-Listed Storage Tank Manufacturers | Aboveground & Underground Tanks | Metal Products USA",
  description:
    "UL-listed storage tank manufacturers specializing in custom aboveground tanks, underground tanks, and oil-water separators. USA-engineered and trusted since 1941.",
  openGraph: {
    title:
      "UL-Listed Storage Tank Manufacturers | Aboveground & Underground Tanks | Metal Products USA",
    description:
      "UL-listed storage tank manufacturers specializing in custom aboveground tanks, underground tanks, and oil-water separators. USA-engineered and trusted since 1941.",
    url: "https://www.metalproductsusa.com",
    siteName: "Metal Products USA",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "UL-Listed Storage Tank Manufacturers | Aboveground & Underground Tanks | Metal Products USA",
    description:
      "UL-listed storage tank manufacturers specializing in custom aboveground tanks, underground tanks, and oil-water separators. USA-engineered and trusted since 1941.",
  },
  robots: "index, follow",
  alternates: {
    canonical: "/",
  },
};

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Sections */}
      <HomeSchema />
      <Hero />
      <AboutSection />
      <History />
      <WhyChooseSection />
      <Resources />
      <FAQTrust />
      <ContactCTA />
      <FAQSection />
    </div>
  );
};

export default Home;
