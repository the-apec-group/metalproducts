import React from "react";
import Hero from "./sections/hero";
import ResourcesMain from "./sections/resources";
import { Metadata } from "next";
import ResourcesIntro from "./sections/resourcesIntro";

export const metadata: Metadata = {
  title: "Technical Resources & Tank Specifications | Metal Products Company",
  description:
    "Access official engineering drawings, UL installation manuals, and specification sheets for aboveground, underground, and oil-water separator tanks.",
  robots: "index,follow",
  alternates: {
    canonical: "https://www.metalproductsusa.com/resources",
  },
};

const Resources: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Sections */}
      <Hero />
      <ResourcesIntro />
      <ResourcesMain />
    </div>
  );
};

export default Resources;
