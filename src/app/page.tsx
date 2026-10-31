import type { Metadata } from "next";
import Hero from "@/app/home/sections/hero";
import About from "@/app/home/sections/about";
import History from "@/app/home/sections/history";
import Resources from "@/app/home/sections/resources";
import WhyChoose from "@/app/home/sections/whyChoose";
import Faqtrust from "@/app/home/sections/faqtrust";
import Faqs from "@/app/home/sections/faqsection";
import Cta from "@/app/home/sections/cta";
import HomeSchema from "@/components/schema/HomeSchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

export const metadata: Metadata = {
  title:
    "Metal Products Company | Custom Steel Tank Manufacturer — Trust Since 1941",
  description:
    "Metal Products Company builds durable, USA-made UL 142 and UL 2085 aboveground, UL 58 underground, oil-water separator, and oilfield tanks—trusted for custom tank manufacturing since 1941.",
  alternates: {
    canonical: "https://www.metalproductsusa.com",
  },
  openGraph: {
    title:
      "Metal Products Company | Custom Steel Tank Manufacturer — Trust Since 1941",
    description:
      "Metal Products Company builds durable, USA-made UL 142 and UL 2085 aboveground, UL 58 underground, oil-water separator, and oilfield tanks—trusted since 1941.",
    url: "https://www.metalproductsusa.com",
    siteName: "Metal Products Company",
    images: [
      {
        url: "https://www.metalproductsusa.com/images/backgrounds/home/Hero_Home_New.webp",
        width: 1200,
        height: 630,
        alt: "Metal Products Company Industrial Tank Manufacturing Facility",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Metal Products Company | Custom Steel Tank Manufacturer",
    description:
      "USA-made aboveground, underground, oil-water separator, and oilfield tanks trusted since 1941.",
    images: [
      "https://www.metalproductsusa.com/images/backgrounds/home/Hero_Home_New.webp",
    ],
  },
};

export default function HomePage() {
  return (
    <>
      <HomeSchema />
      <BreadcrumbSchema items={[{ name: "Home", path: "/" }]} />
      <main id="main-content" className="flex flex-col">
        <Hero />
        <About />
        <History />
        <Resources />
        <WhyChoose />
        <Faqtrust />
        <Faqs />
        <Cta />
      </main>
    </>
  );
}
