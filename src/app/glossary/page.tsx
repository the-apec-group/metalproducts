import type { Metadata } from "next";
import GlossaryClient from "./sections/glossaryClient";
import GlossarySchema from "@/components/schema/GlossarySchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

export const metadata: Metadata = {
  title:
    "Petroleum & Storage Tank Technical Glossary | UL, STI & EPA Definitions",
  description:
    "Comprehensive engineering glossary of aboveground (AST) and underground (UST) storage tank standards, UL 142 vs. UL 2085, Fireguard vs. Flameshield, STI-P3, ACT-100, and EPA SPCC definitions.",
  alternates: {
    canonical: "https://www.metalproductsusa.com/glossary",
  },
  openGraph: {
    title: "Petroleum & Storage Tank Technical Glossary | Metal Products USA",
    description:
      "Authoritative definitions, regulatory acronyms, and product comparisons for industrial liquid storage and wastewater separation.",
    url: "https://www.metalproductsusa.com/glossary",
    siteName: "Metal Products Company",
    images: [
      {
        url: "https://www.metalproductsusa.com/images/backgrounds/home/Hero_Home_New.webp",
        width: 1200,
        height: 630,
        alt: "Metal Products Company Technical Glossary",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Petroleum & Storage Tank Technical Glossary | Metal Products USA",
    description:
      "Authoritative definitions, regulatory acronyms, and product comparisons for UL 142, UL 2085, UL 58, STI-P3, and EPA SPCC.",
    images: [
      "https://www.metalproductsusa.com/images/backgrounds/home/Hero_Home_New.webp",
    ],
  },
};

export default function GlossaryPage() {
  return (
    <>
      <GlossarySchema />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Technical Glossary", path: "/glossary" },
        ]}
      />
      <main id="main-content" className="flex flex-col">
        <GlossaryClient />
      </main>
    </>
  );
}
