import type { Metadata } from "next";
import Hero from "@/app/contact/sections/hero";
import ContactIntro from "@/app/contact/sections/contactIntro";
import Main from "@/app/contact/sections/main";
import Insights from "@/app/contact/sections/insights";
import GoogleMaps from "@/app/contact/sections/googleMaps";
import FaqSection from "@/app/contact/sections/faqsection";
import Cta from "@/app/contact/sections/cta";
import ContactPageSchema from "@/components/schema/ContactSchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

export const metadata: Metadata = {
  title:
    "Contact Metal Products Company | Request a Custom Tank Quote — Since 1941",
  description:
    "Get in touch with Metal Products Company in Suwanee, GA for custom aboveground, underground, oil-water separator, and oilfield tank quotes and engineering support.",
  alternates: {
    canonical: "https://www.metalproductsusa.com/contact",
  },
  openGraph: {
    title:
      "Contact Metal Products Company | Request a Custom Tank Quote — Since 1941",
    description:
      "Request an engineering proposal and quote for UL 142, UL 2085, UL 58, STI-P3, ACT-100, and AquaClean oil-water separator systems.",
    url: "https://www.metalproductsusa.com/contact",
    siteName: "Metal Products Company",
    images: [
      {
        url: "https://www.metalproductsusa.com/images/backgrounds/contact/Hero_Contact_New.webp",
        width: 1200,
        height: 630,
        alt: "Contact Metal Products Company in Suwanee, GA",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Metal Products Company | Request a Tank Quote",
    description:
      "Connect with our tank engineering team in Suwanee, GA at (770) 945-8383.",
    images: [
      "https://www.metalproductsusa.com/images/backgrounds/contact/Hero_Contact_New.webp",
    ],
  },
};

export default function ContactPage() {
  return (
    <>
      <ContactPageSchema />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ]}
      />
      <main id="main-content" className="flex flex-col">
        <Hero />
        <ContactIntro />
        <Main />
        <Insights />
        <GoogleMaps />
        <FaqSection />
        <Cta />
      </main>
    </>
  );
}
