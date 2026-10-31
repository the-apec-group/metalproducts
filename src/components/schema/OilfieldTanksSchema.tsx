import SchemaMarkup from "./SchemaMarkup";

export default function OilfieldTankSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://www.metalproductsusa.com#website",
        url: "https://www.metalproductsusa.com",
        name: "Metal Products Company",
        publisher: {
          "@id": "https://www.metalproductsusa.com#organization",
        },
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
        foundingDate: "1941",
        slogan: "Let's Talk — We've Been Building Trust Since 1941",
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://www.metalproductsusa.com#localbusiness",
        additionalType: ["https://schema.org/Manufacturer"],
        name: "Metal Products Company",
        alternateName: ["Metal Products USA", "MPC Tanks"],
        url: "https://www.metalproductsusa.com/oilfield-tanks-resources",
        telephone: "+1-770-945-8383",
        email: "sales@metalproductsusa.com",
        description:
          "Metal Products Company designs and manufactures rugged, pressure-safe oilfield tanks built to handle extreme conditions, transport, and regulatory compliance across the United States.",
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
        areaServed: [
          {
            "@type": "Country",
            name: "United States",
          },
        ],
        foundingDate: "1941",
        slogan: "Let's Talk — We've Been Building Trust Since 1941",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.metalproductsusa.com/oilfield-tanks-resources",
        },
      },
      {
        "@type": "Service",
        "@id": "https://www.metalproductsusa.com#oilfieldTankService",
        name: "Oilfield Tank Manufacturing",
        serviceType: "Oilfield Tank Manufacturing",
        provider: {
          "@id": "https://www.metalproductsusa.com#localbusiness",
        },
        areaServed: {
          "@type": "Country",
          name: "United States",
        },
        description:
          "High-performance oilfield tanks built in the U.S. for durability, safety, and compliance — engineered to withstand pressure, rough handling, and harsh environments.",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.metalproductsusa.com/oilfield-tanks-resources",
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.metalproductsusa.com/oilfield-tanks-resources#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "Are your oilfield tanks safe for pressure use?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Our oilfield tanks are engineered with heavy-duty structural steel reinforcement, pressure-vacuum thief hatches, emergency vapor venting, and internal baffling to safely manage internal hydrostatic heads and volatile hydrocarbon vapors in remote extraction fields.",
            },
          },
          {
            "@type": "Question",
            name: "Can these tanks withstand rough handling and transport?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. We build oilfield tanks with reinforced structural skid bases, heavy-wall rolled steel shells, heavy-duty lifting lugs, and high-impact exterior epoxy primers engineered to withstand repeated field winching, rough oilfield transport, and aggressive saline soils.",
            },
          },
          {
            "@type": "Question",
            name: "Are they compliant with environmental safety standards?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Our oilfield tanks integrate double-wall secondary containment or compatibility with certified steel containment berms, compliant thief hatches, and overfill prevention connections that fulfill EPA SPCC (40 CFR 112) and state oil and gas regulatory requirements.",
            },
          },
          {
            "@type": "Question",
            name: "Can the tanks be customized for specific fluids or sizes?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. We manufacture custom oilfield tanks tailored for crude oil stock, produced saltwater, drilling mud, frac fluids, and condensates, offering specialized internal baked phenolic or vinylester chemical linings resistant to H2S sour gas corrosion.",
            },
          },
          {
            "@type": "Question",
            name: "What materials are used?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "We utilize ASTM-certified structural carbon steel with options for 304 or 316 stainless steel, finished with multi-coat anti-corrosive industrial epoxy systems, exterior polyurethane weather coats, and optional polyurethane foam thermal insulation for freezing climates.",
            },
          },
          {
            "@type": "Question",
            name: "Is there a nationwide delivery?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Metal Products Company distributes oilfield tanks across all major U.S. production basins—including the Permian, Eagle Ford, Bakken, and Marcellus regions—with heavy-haul trucking coordination and direct oilfield job site delivery across the nation.",
            },
          },
        ],
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.metalproductsusa.com/oilfield-tanks-resources",
        },
      },
    ],
  };

  return <SchemaMarkup id="oilfield-tank-schema" data={schema} />;
}
