import SchemaMarkup from "./SchemaMarkup";

export default function OilWaterSeparatorSchema() {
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
            name: "UL 58 Standard for Steel Underground Tanks for Flammable and Combustible Liquids",
          },
          {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "certification",
            name: "UL 142 Standard for Steel Aboveground Tanks",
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
        url: "https://www.metalproductsusa.com/oil-and-water-separator",
        telephone: "+1-770-945-8383",
        email: "sales@metalproductsusa.com",
        description:
          "Metal Products Company designs and manufactures durable, EPA-compliant oil-water separators that efficiently remove oils, fuels, and hydrocarbons from wastewater and stormwater.",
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
          "@id": "https://www.metalproductsusa.com/oil-and-water-separator",
        },
      },
      {
        "@type": "Service",
        "@id": "https://www.metalproductsusa.com#oilWaterSeparatorService",
        name: "Oil-Water Separator Manufacturing",
        serviceType: "Oil-Water Separator Manufacturing",
        provider: {
          "@id": "https://www.metalproductsusa.com#localbusiness",
        },
        areaServed: {
          "@type": "Country",
          name: "United States",
        },
        description:
          "Custom-engineered oil-water separators built to meet EPA SPCC and stormwater compliance standards, designed for durability and environmental protection.",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.metalproductsusa.com/oil-and-water-separator",
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.metalproductsusa.com/oil-and-water-separator#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What does an oil-water separator do?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "An oil-water separator removes free oils, petroleum hydrocarbons, and suspended solids from industrial wastewater and stormwater runoff using Stokes' Law gravitational buoyancy separation and high-efficiency oleophilic coalescing media packs before safe environmental discharge.",
            },
          },
          {
            "@type": "Question",
            name: "Are your separators EPA-compliant?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Our oil-water separators are engineered to achieve effluent hydrocarbon discharge concentrations of 5 to 10 ppm, satisfying EPA SPCC rule 40 CFR Part 112, Clean Water Act NPDES discharge permits, and municipal wastewater pre-treatment ordinances.",
            },
          },
          {
            "@type": "Question",
            name: "Can you build a custom separator?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Metal Products Company custom-engineers oil-water separators tailored to your facility's peak storm runoff flow rates (GPM), specific influent hydrocarbon concentrations, gravity or pumped inlet configurations, and below-grade or aboveground operational layouts.",
            },
          },
          {
            "@type": "Question",
            name: "What materials are used in construction?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Our oil-water separators are fabricated from heavy-gauge structural carbon steel or stainless steel, protected internally and externally with high-build chemical-resistant epoxy linings that resist petroleum acids, abrasive sand grit, and harsh wastewater chemicals.",
            },
          },
          {
            "@type": "Question",
            name: "Do you ship nationwide?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Metal Products Company manufactures and ships oil-water separators nationwide, serving commercial fleet maintenance depots, military airports, railroad yards, utility substations, and industrial manufacturing facilities throughout all 50 states from our Suwanee plant.",
            },
          },
          {
            "@type": "Question",
            name: "How often should it be maintained?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Routine visual inspections of sludge accumulation and oil layer thickness should be conducted monthly, while scheduled sludge pumping and coalescing media pack washdowns are typically performed semi-annually or quarterly depending on facility wastewater volumes.",
            },
          },
        ],
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.metalproductsusa.com/oil-and-water-separator",
        },
      },
    ],
  };

  return <SchemaMarkup id="oil-water-separator-schema" data={schema} />;
}
