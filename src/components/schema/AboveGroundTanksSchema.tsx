"use client";
import SchemaMarkup from "./SchemaMarkup";

export default function AboveGroundTankSchema() {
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
            credentialCategory: "license",
            name: "Steel Tank Institute (STI) Licensed Fabricator",
          },
        ],
        foundingDate: "1941",
        slogan: "Let's Talk — We've Been Building Trust Since 1941",
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://www.metalproductsusa.com#localbusiness",
        additionalType: ["https://schema.org/Manufacturer"],
        name: "Metal Products Company",
        alternateName: ["Metal Products USA", "MPC Tanks"],
        url: "https://www.metalproductsusa.com/above-ground-tanks",
        telephone: "+1-770-945-8383",
        email: "sales@metalproductsusa.com",
        description:
          "Metal Products Company manufactures heavy-duty, corrosion-resistant above ground gas tanks designed for durability, safety, and long-term performance across the U.S.",
        parentOrganization: {
          "@type": "Organization",
          name: "The APEC Group",
          url: "https://www.theapecgroup.com",
        },
        logo: {
          "@type": "ImageObject",
          url: "https://www.metalproductsusa.com/images/logos/Logo_MPC_Main.png",
        },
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
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
            ],
            opens: "08:00",
            closes: "17:00",
          },
        ],
        areaServed: [{ "@type": "Country", name: "United States" }],
        foundingDate: "1941",
        slogan: "Let's Talk — We've Been Building Trust Since 1941",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.metalproductsusa.com/above-ground-tanks",
        },
      },
      {
        "@type": "Service",
        "@id": "https://www.metalproductsusa.com#aboveGroundTankService",
        name: "Above Ground Gas Tank Manufacturing",
        serviceType: "Above Ground Gas Tank Manufacturing",
        provider: {
          "@id": "https://www.metalproductsusa.com#localbusiness",
        },
        areaServed: {
          "@type": "Country",
          name: "United States",
        },
        description:
          "High-quality above ground gas tanks built in the U.S. with corrosion-resistant coatings, customizable designs, and secure access features for safe fuel storage.",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.metalproductsusa.com/above-ground-tanks",
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.metalproductsusa.com/above-ground-tanks#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What makes above ground tanks different from underground ones?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Aboveground storage tanks (ASTs) are surface-installed storage systems governed by UL 142 and NFPA 30 standards, offering lower installation and inspection costs without site excavation, while underground tanks (USTs) maximize surface real estate and require corrosion-protected secondary containment.",
            },
          },
          {
            "@type": "Question",
            name: "Are your tanks corrosion-resistant?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Our aboveground tanks feature grit-blasted commercial steel substrates coated with premium industrial epoxy primers and polyurethane topcoats, providing exceptional barrier protection against ultraviolet radiation, heavy rain, marine atmospheres, and harsh industrial chemical exposures.",
            },
          },
          {
            "@type": "Question",
            name: "Can these tanks be customized?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. We engineer custom aboveground tanks in horizontal or vertical configurations, cylindrical or rectangular geometries, with tailored nozzle orientations, internal bulkheads for multi-fuel compartmentation, and integrated spill containment skids to fit exact facility layouts.",
            },
          },
          {
            "@type": "Question",
            name: "Are they secure and tamper-resistant?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Our aboveground tank designs incorporate lockable fill ports, emergency pressure-relief vents, anti-siphon valves, security manway covers, and optional tamper-resistant containment basin monitoring ports to safeguard stored fuel and fluids against unauthorized access and environmental leaks.",
            },
          },
          {
            "@type": "Question",
            name: "How easy is maintenance?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Routine AST maintenance is simplified through ground-accessible interstitial leak detection ports, visual level sight gauges, flanged inspection manways, and dedicated water drain ports that allow visual EPA SPCC monthly compliance checks without specialized excavation equipment.",
            },
          },
          {
            "@type": "Question",
            name: "Do you ship across the U.S.?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Metal Products Company ships manufactured aboveground tanks to commercial facilities, utility plants, and military installations throughout all 50 states, managing oversize highway route permits and carrier coordination from our Georgia fabrication headquarters.",
            },
          },
        ],
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.metalproductsusa.com/above-ground-tanks",
        },
      },
    ],
  };

  return <SchemaMarkup id="above-ground-tank-schema" data={schema} />;
}
