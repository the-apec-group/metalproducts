"use client";
import SchemaMarkup from "./SchemaMarkup";

export default function HomeSchema() {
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
        slogan: "Let's Talk — We've Been Building Trust Since 1941",
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://www.metalproductsusa.com#localbusiness",
        additionalType: ["https://schema.org/Manufacturer"],
        name: "Metal Products Company",
        alternateName: ["Metal Products USA", "MPC Tanks"],
        url: "https://www.metalproductsusa.com",
        telephone: "+1-770-945-8383",
        email: "sales@metalproductsusa.com",
        description:
          "Metal Products Company provides USA-made aboveground, underground, oil-water separator, oilfield, and specialty tank manufacturing services trusted since 1941.",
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
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Industrial Tank Manufacturing & Environmental Systems",
          itemListElement: [
            {
              "@type": "OfferCatalog",
              name: "Aboveground Storage Tanks (AST)",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Product",
                    name: "UL 142 Single & Double-Wall Steel Tanks",
                    description:
                      "Aboveground atmospheric storage tanks for flammable and combustible liquids.",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Product",
                    name: "UL 2085 Fireguard® Protected Tanks",
                    description:
                      "Thermally insulated, 2-hour fire-protected aboveground tanks.",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Product",
                    name: "Flameshield® Fire-Tested Tanks",
                    description:
                      "Double-wall 2-hour fire-tested aboveground tanks.",
                  },
                },
              ],
            },
            {
              "@type": "OfferCatalog",
              name: "Underground Storage Tanks (UST)",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Product",
                    name: "UL 58 Steel Underground Tanks",
                    description:
                      "Subsurface steel storage tanks engineered to EPA standards.",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Product",
                    name: "STI-P3® Cathodically Protected Tanks",
                    description:
                      "Corrosion-protected underground steel storage tanks with sacrificial anodes.",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Product",
                    name: "ACT-100® & ACT-100-U® Composite Tanks",
                    description:
                      "Fiberglass and urethane clad composite underground storage tanks.",
                  },
                },
              ],
            },
            {
              "@type": "OfferCatalog",
              name: "Environmental & Wastewater Systems",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Product",
                    name: "EPA SPCC Coalescing Oil-Water Separators",
                    description:
                      "High-efficiency hydrocarbon removal systems for stormwater and industrial wastewater.",
                  },
                },
              ],
            },
            {
              "@type": "OfferCatalog",
              name: "Oilfield Storage Systems",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Product",
                    name: "Heavy-Duty Production Stock Tanks",
                    description:
                      "Rugged skid-mounted and atmospheric tanks for crude, brine, and oilfield fluids.",
                  },
                },
              ],
            },
          ],
        },
        areaServed: [{ "@type": "Country", name: "United States" }],
        foundingDate: "1941",
        slogan: "Let's Talk — We've Been Building Trust Since 1941",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.metalproductsusa.com",
        },
      },
      {
        "@type": "Service",
        "@id": "https://www.metalproductsusa.com#tankManufacturingService",
        serviceType:
          "Aboveground, Underground, Oil-Water Separator, Oilfield and Specialty Tank Manufacturing",
        provider: {
          "@id": "https://www.metalproductsusa.com#localbusiness",
        },
        areaServed: {
          "@type": "Country",
          name: "United States",
        },
        description:
          "High-quality, USA-made tanks built for durability, corrosion resistance, and compliance—crafted by Metal Products Company since 1941.",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.metalproductsusa.com",
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.metalproductsusa.com#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What types of tanks do you produce?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Metal Products Company manufactures steel aboveground storage tanks (UL 142, UL 2085 Fireguard®, Flameshield®), underground storage tanks (UL 58, STI-P3®, ACT-100®), EPA SPCC compliant oil-water separators, and heavy-duty oilfield stock tanks engineered for commercial, municipal, and industrial fuel storage applications.",
            },
          },
          {
            "@type": "Question",
            name: "Can I get help selecting the right tank?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Our engineering team provides comprehensive design support by analyzing your chemical compatibility, containment volume, spatial footprint, and regulatory requirements (such as NFPA 30, EPA SPCC, or local fire codes) to deliver custom CAD drawings and certified manufacturing proposals.",
            },
          },
          {
            "@type": "Question",
            name: "Do you support nationwide shipping and delivery?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. All tanks are manufactured at our Suwanee, Georgia facility and shipped nationwide across the continental United States, coordinating freight logistics, oversize highway transport permits, and scheduled crane-unloading directly to your project job site.",
            },
          },
          {
            "@type": "Question",
            name: "How long does a custom tank order take?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Typical fabrication lead time ranges from 6 to 12 weeks depending on tank capacity, geometry, steel plate availability, and required third-party certifications, with expedited production scheduling available for emergency municipal, utility, and industrial infrastructure replacements.",
            },
          },
          {
            "@type": "Question",
            name: "Do you provide warranties or support post-sale?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Metal Products Company backs all manufactured tanks with standard multi-year structural and coating performance warranties, providing complete technical documentation, PE-stamped installation engineering support, and direct factory replacement parts backed by over 80 years of American fabrication experience.",
            },
          },
        ],
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.metalproductsusa.com",
        },
      },
    ],
  };

  return <SchemaMarkup id="home-schema" data={schema} />;
}
