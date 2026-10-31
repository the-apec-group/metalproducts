import type { Metadata } from "next";
import Hero_Privacy from "./sections/hero_privacy";
import Main_Privacy from "./sections/main_privacy";
import PrivacyPolicySchema from "@/components/schema/PrivacySchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Privacy Policy | Metal Products Company — Building Trust Since 1941",
  description:
    "Read the Privacy Policy of Metal Products Company to learn how we collect, use, and safeguard your personal information across our website and services.",
  alternates: {
    canonical: "https://www.metalproductsusa.com/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | Metal Products Company",
    description:
      "Learn how Metal Products Company collects, uses, and safeguards website visitor information.",
    url: "https://www.metalproductsusa.com/privacy-policy",
    siteName: "Metal Products Company",
    images: [
      {
        url: "https://www.metalproductsusa.com/images/backgrounds/home/Hero_Home_New.webp",
        width: 1200,
        height: 630,
        alt: "Metal Products Company Privacy Policy",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Metal Products Company",
    description:
      "Learn how Metal Products Company collects, uses, and safeguards website visitor information.",
    images: [
      "https://www.metalproductsusa.com/images/backgrounds/home/Hero_Home_New.webp",
    ],
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PrivacyPolicySchema />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ]}
      />
      <main id="main-content" className="flex flex-col">
        <Hero_Privacy />
        <Main_Privacy />
      </main>
    </>
  );
}
