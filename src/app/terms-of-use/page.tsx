import type { Metadata } from "next";
import Hero_Terms from "./sections/hero_terms";
import Main_Terms from "./sections/main_terms";
import TermsOfUseSchema from "@/components/schema/TermsSchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Terms of Use | Metal Products Company — Building Trust Since 1941",
  description:
    "Review the Terms of Use for Metal Products Company to understand the conditions, responsibilities, and legal guidelines for using our website and services.",
  alternates: {
    canonical: "https://www.metalproductsusa.com/terms-of-use",
  },
  openGraph: {
    title: "Terms of Use | Metal Products Company",
    description:
      "Conditions, responsibilities, and legal guidelines governing access to and use of the Metal Products Company website.",
    url: "https://www.metalproductsusa.com/terms-of-use",
    siteName: "Metal Products Company",
    images: [
      {
        url: "https://www.metalproductsusa.com/images/backgrounds/home/Hero_Home_New.webp",
        width: 1200,
        height: 630,
        alt: "Metal Products Company Terms of Use",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Use | Metal Products Company",
    description:
      "Conditions and legal guidelines for using the Metal Products Company website.",
    images: [
      "https://www.metalproductsusa.com/images/backgrounds/home/Hero_Home_New.webp",
    ],
  },
};

export default function TermsOfUsePage() {
  return (
    <>
      <TermsOfUseSchema />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Terms of Use", path: "/terms-of-use" },
        ]}
      />
      <main id="main-content" className="flex flex-col">
        <Hero_Terms />
        <Main_Terms />
      </main>
    </>
  );
}
