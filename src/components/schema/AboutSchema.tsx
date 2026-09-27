"use client";
import SchemaMarkup from "./SchemaMarkup";

export default function AboutPageSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://www.metalproductsusa.com#website",
        url: "https://www.metalproductsusa.com",
        name: "Metal Products Company",
        publisher: { "@id": "https://www.metalproductsusa.com#organization" },
        inLanguage: "en-US",
      },
      {
        "@type": "Organization",
        "@id": "https://www.metalproductsusa.com#organization",
        name: "Metal Products Company",
        alternateName: ["Metal Products USA", "MPC Tanks", "Metal Products Co."],
        url: "https://www.metalproductsusa.com",
        logo: {
          "@type": "ImageObject",
          url: "https://www.metalproductsusa.com/images/logos/Logo_MPC_Main.png",
        },
        sameAs: [
          "https://www.linkedin.com/company/metalproductscompany",
          "https://www.facebook.com/metalproductsusa",
          "https://www.pei.org",
          "https://steeltank.com",
        ],
        parentOrganization: {
          "@type": "Organization",
          name: "The APEC Group",
          url: "https://www.theapecgroup.com",
        },
        memberOf: [
          {
            "@type": "Organization",
            name: "Petroleum Equipment Institute",
            alternateName: "PEI",
            url: "https://www.pei.org",
          },
          {
            "@type": "Organization",
            name: "Steel Tank Institute / Steel Plate Fabricators Association",
            alternateName: "STI/SPFA",
            url: "https://steeltank.com",
          },
        ],
        hasCredential: [
          {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "certification",
            name: "UL 142 Standard for Steel Aboveground Tanks",
          },
          {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "certification",
            name: "UL 2085 Protected Aboveground Tanks for Flammable and Combustible Liquids",
          },
          {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "certification",
            name: "UL 58 Standard for Steel Underground Tanks for Flammable and Combustible Liquids",
          },
          {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "certification",
            name: "UL 1746 External Corrosion Protection Systems for Underground Steel Storage Tanks",
          },
          {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "license",
            name: "Steel Tank Institute (STI) Licensed Fabricator",
          },
        ],
        foundingDate: "1941",
        founders: [
          { "@type": "Person", name: "C.E. Gammage" },
          { "@type": "Person", name: "Robert Harris" },
        ],
        slogan: "Let's Talk — We've Been Building Trust Since 1941",
        description:
          "Metal Products Company, founded in 1941, is a trusted U.S. tank manufacturer with over 80 years of experience in underground, aboveground, and specialty tank manufacturing.",
        address: {
          "@type": "PostalAddress",
          streetAddress: "725 Main Street",
          addressLocality: "Suwanee",
          addressRegion: "GA",
          postalCode: "30024",
          addressCountry: "US",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 34.0534,
          longitude: -84.0724,
        },
        telephone: "+1-770-945-8383",
        email: "sales@metalproductsusa.com",
      },
      {
        "@type": "AboutPage",
        "@id": "https://www.metalproductsusa.com/about#aboutpage",
        url: "https://www.metalproductsusa.com/about",
        name: "About Metal Products Company",
        description:
          "Learn more about Metal Products Company — a U.S. tank manufacturer founded in 1941, trusted for over eight decades of precision-engineered storage solutions.",
        mainEntity: { "@id": "https://www.metalproductsusa.com#organization" },
        inLanguage: "en-US",
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.metalproductsusa.com/about#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "When was Metal Products founded?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Metal Products Company was founded in 1941 in Georgia, initially fabricating specialized steel marine components for WWII Liberty Ships before dedicating its engineering and manufacturing operations to commercial petroleum and industrial liquid storage tanks.",
            },
          },
          {
            "@type": "Question",
            name: "Who were the founders?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The company was established in 1941 by C.E. Gammage and Robert Harris, two Georgia Institute of Technology (Georgia Tech) engineering alumni whose metallurgical expertise and structural precision established our enduring manufacturing standards.",
            },
          },
          {
            "@type": "Question",
            name: "What industries do you serve?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "We engineer and fabricate storage systems for retail petroleum marketing, commercial aviation, agricultural bulk storage, chemical processing plants, municipal water facilities, emergency generator backup infrastructure, and federal government defense installations across the country.",
            },
          },
          {
            "@type": "Question",
            name: "Where are your facilities located?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Our headquarters and primary heavy manufacturing plant is located at 725 Main Street in Suwanee, Georgia, occupying a multi-acre fabrication facility that has expanded repeatedly since 1978 to support high-capacity automated steel fabrication.",
            },
          },
          {
            "@type": "Question",
            name: "Who owns the company today?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Since 2023, Metal Products Company has been owned and led by Ali Husain, who has modernized manufacturing lines, integrated advanced robotics, and expanded compliance testing capabilities while maintaining our 80-year legacy of American manufacturing excellence.",
            },
          },
        ],
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.metalproductsusa.com/about",
        },
      },
    ],
  };

  return <SchemaMarkup id="about-page-schema" data={schema} />;
}
