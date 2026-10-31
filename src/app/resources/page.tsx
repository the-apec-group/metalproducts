import type { Metadata } from "next";
import Hero from "@/app/resources/sections/hero";
import ResourcesIntro from "@/app/resources/sections/resourcesIntro";
import ResourcesMain from "@/app/resources/sections/resources";
import Cta from "@/app/home/sections/cta";
import ResourcesPageSchema from "@/components/schema/ResourcesSchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

export const metadata: Metadata = {
  title:
    "Tank Specifications, Installation Manuals & Warranties | Metal Products Company",
  description:
    "Download official UL 142, Fireguard UL 2085, Flameshield, STI-P3, ELUTRON, and AquaClean oil-water separator specification sheets, installation manuals, and warranty documents.",
  alternates: {
    canonical: "https://www.metalproductsusa.com/resources",
  },
  openGraph: {
    title:
      "Tank Specifications, Installation Manuals & Warranties | Metal Products Company",
    description:
      "Access engineering data sheets, UL/STI installation guides, Florida DEP EQ registrations, and warranty documents from Metal Products Company.",
    url: "https://www.metalproductsusa.com/resources",
    siteName: "Metal Products Company",
    images: [
      {
        url: "https://www.metalproductsusa.com/images/backgrounds/resources/Hero_Resources.webp",
        width: 1200,
        height: 630,
        alt: "Metal Products Company Technical Resources and Manuals",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tank Specifications & Manuals | Metal Products Company",
    description:
      "Download UL 142, UL 2085, UL 58, and AquaClean oil-water separator technical resources.",
    images: [
      "https://www.metalproductsusa.com/images/backgrounds/resources/Hero_Resources.webp",
    ],
  },
};

export default function ResourcesPage() {
  return (
    <>
      <ResourcesPageSchema />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
        ]}
      />
      <main id="main-content" className="flex flex-col">
        <Hero />
        <ResourcesIntro />
        <ResourcesMain />
        <Cta />
      </main>
    </>
  );
}
