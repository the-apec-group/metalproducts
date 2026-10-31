import SchemaMarkup from "./SchemaMarkup";

export default function UndergroundTankSchema() {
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
            name: "UL 1746 External Corrosion Protection Systems for Underground Steel Storage Tanks",
          },
          {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "license",
            name: "Steel Tank Institute (STI) Licensed Fabricator (STI-P3, ACT-100)",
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
        url: "https://www.metalproductsusa.com/underground-tanks",
        telephone: "+1-770-945-8383",
        email: "sales@metalproductsusa.com",
        description:
          "Metal Products Company manufactures durable, EPA-compliant underground storage tanks designed for long-term performance, corrosion resistance, and regulatory compliance across the U.S.",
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
          "@id": "https://www.metalproductsusa.com/underground-tanks",
        },
      },
      {
        "@type": "Service",
        "@id": "https://www.metalproductsusa.com#undergroundTankService",
        name: "Underground Storage Tank Manufacturing",
        serviceType: "Underground Storage Tank Manufacturing",
        provider: {
          "@id": "https://www.metalproductsusa.com#localbusiness",
        },
        areaServed: {
          "@type": "Country",
          name: "United States",
        },
        description:
          "Custom-engineered underground storage tanks built with corrosion-resistant coatings and reinforced steel for reliable, long-term performance underground.",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.metalproductsusa.com/underground-tanks",
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.metalproductsusa.com/underground-tanks#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What makes underground storage tanks different from aboveground ones?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Underground storage tanks (USTs) are engineered to withstand subsurface soil overburden, hydrostatic groundwater pressure, and dynamic vehicular traffic loads, utilizing heavy-gauge steel construction, secondary containment walls, and specialized external corrosion protection systems.",
            },
          },
          {
            "@type": "Question",
            name: "Are your tanks compliant with EPA regulations?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Our underground tanks are fabricated to UL 58 and Steel Tank Institute (STI) standards, incorporating 360-degree secondary containment, continuous vacuum interstitial monitoring, and EPA 40 CFR Part 280 compliant leak-prevention barriers for complete regulatory compliance.",
            },
          },
          {
            "@type": "Question",
            name: "Can I get a custom-sized underground tank?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Metal Products Company manufactures custom USTs with capacities ranging up to 50,000+ gallons, featuring customized multi-compartment dividers for multi-grade fuel storage, specialized manway riser heights, and site-tailored hold-down anchor lug locations.",
            },
          },
          {
            "@type": "Question",
            name: "What materials are they made from?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "We manufacture underground tanks using high-strength carbon steel paired with advanced corrosion mitigation options, including dielectric polyurethane coatings with sacrificial zinc anodes (STI-P3®) or high-density FRP fiberglass composite cladding (ACT-100® and ACT-100-U®).",
            },
          },
          {
            "@type": "Question",
            name: "How do I inspect or monitor the tank after installation?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Our underground tanks integrate interstitial monitoring access ports that accommodate electronic liquid sensors, dry vacuum pressure gauges, or hydrostatic brine level sensors, allowing continuous non-destructive interstitial testing directly from grade level.",
            },
          },
          {
            "@type": "Question",
            name: "Do you ship nationwide?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. All underground storage tanks are manufactured at our Suwanee, Georgia facility and shipped directly to fueling stations, commercial depots, and government facilities nationwide, coordinated with heavy-haul trailers and site crane operators.",
            },
          },
        ],
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.metalproductsusa.com/underground-tanks",
        },
      },
    ],
  };

  return <SchemaMarkup id="underground-tank-schema" data={schema} />;
}
