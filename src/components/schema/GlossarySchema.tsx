import SchemaMarkup from "./SchemaMarkup";

export default function GlossarySchema() {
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
        parentOrganization: {
          "@type": "Organization",
          name: "The APEC Group",
          url: "https://www.theapecgroup.com",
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
        telephone: "+1-770-945-8383",
        email: "sales@metalproductsusa.com",
      },
      {
        "@type": "DefinedTermSet",
        "@id": "https://www.metalproductsusa.com/glossary#definedtermset",
        name: "Petroleum, Storage Tank & Environmental Manufacturing Technical Glossary",
        description:
          "Authoritative definitions, regulatory standards, and engineering acronyms for aboveground tanks, underground tanks, oil-water separators, and oilfield equipment.",
        hasDefinedTerm: [
          {
            "@type": "DefinedTerm",
            termCode: "AST",
            name: "Aboveground Storage Tank (AST)",
            description:
              "An aboveground storage tank (AST) is a stationary, surface-installed container engineered under UL 142 or UL 2085 standards to store petroleum fluids, chemicals, or biofuels, offering rapid visual leak inspections and lower installation costs compared to subsurface vessels.",
            url: "https://www.metalproductsusa.com/above-ground-tanks",
          },
          {
            "@type": "DefinedTerm",
            termCode: "UST",
            name: "Underground Storage Tank (UST)",
            description:
              "An underground storage tank (UST) is a subsurface containment vessel governed by EPA 40 CFR Part 280 and UL 58 standards, built with double-wall steel construction and cathodic or composite corrosion protection to conserve surface acreage and prevent groundwater contamination.",
            url: "https://www.metalproductsusa.com/underground-tanks",
          },
          {
            "@type": "DefinedTerm",
            termCode: "UL-142",
            name: "UL 142 Standard",
            description:
              "UL 142 is the Underwriters Laboratories standard governing steel aboveground tanks for flammable and combustible liquids, establishing structural wall thicknesses, normal and emergency venting requirements, and atmospheric leak tightness for single- and double-wall installations.",
            url: "https://www.metalproductsusa.com/above-ground-tanks",
          },
          {
            "@type": "DefinedTerm",
            termCode: "UL-2085",
            name: "UL 2085 Standard",
            description:
              "UL 2085 is the standard for protected aboveground tanks, requiring an insulated double-wall steel vessel that delivers a two-hour liquid pool fire rating, non-welded ballistic impact resistance, and heavy vehicular impact resistance under NFPA 30 and 30A codes.",
            url: "https://www.metalproductsusa.com/above-ground-tanks",
          },
          {
            "@type": "DefinedTerm",
            termCode: "FIREGUARD",
            name: "Fireguard® Tank",
            description:
              "Fireguard® is a Steel Tank Institute (STI) licensed, UL 2085 listed thermally insulated double-wall aboveground storage tank featuring lightweight monolithic thermal insulation between walls that restricts temperature rise during a two-hour catastrophic fire.",
            url: "https://www.metalproductsusa.com/above-ground-tanks/fireguard-ul-2085",
          },
          {
            "@type": "DefinedTerm",
            termCode: "FLAMESHIELD",
            name: "Flameshield® Tank",
            description:
              "Flameshield® is a Steel Tank Institute (STI) manufactured double-wall aboveground tank tested under UL 142 with a 2-hour fire endurance rating, providing 110% secondary containment without requiring heavy insulating concrete slurry.",
            url: "https://www.metalproductsusa.com/above-ground-tanks/flameshield-ul-142",
          },
          {
            "@type": "DefinedTerm",
            termCode: "UL-58",
            name: "UL 58 Standard",
            description:
              "UL 58 is the standard for steel underground tanks for flammable and combustible liquids, regulating welding integrity, head dishing, internal vacuum structural capacity, and secondary containment shell geometry under dynamic subterranean soil overburden.",
            url: "https://www.metalproductsusa.com/underground-tanks",
          },
          {
            "@type": "DefinedTerm",
            termCode: "STI-P3",
            name: "STI-P3® Standard",
            description:
              "STI-P3® is a Steel Tank Institute standard for underground steel tanks incorporating three levels of corrosion defense: heavy-duty dielectric coating, electrical isolation bushings at all pipe connections, and pre-engineered sacrificial zinc or magnesium anodes.",
            url: "https://www.metalproductsusa.com/underground-tanks/sti-p3",
          },
          {
            "@type": "DefinedTerm",
            termCode: "ACT-100",
            name: "ACT-100® / ACT-100-U®",
            description:
              "ACT-100® and ACT-100-U® designate composite underground steel tanks factory-clad with 100 mils of glass-fiber-reinforced polyester or polyurethane resin, eliminating the need for underground sacrificial anodes while retaining steel structural strength.",
            url: "https://www.metalproductsusa.com/underground-tanks/act-100",
          },
          {
            "@type": "DefinedTerm",
            termCode: "EPA-SPCC",
            name: "EPA SPCC Plan (40 CFR Part 112)",
            description:
              "EPA Spill Prevention, Control, and Countermeasure (SPCC) is a federal environmental regulation requiring commercial facilities storing over 1,320 gallons of petroleum to implement certified secondary containment, monthly visual inspections, and integrity testing.",
            url: "https://www.metalproductsusa.com/oil-and-water-separator",
          },
          {
            "@type": "DefinedTerm",
            termCode: "OWS",
            name: "Coalescing Oil-Water Separator",
            description:
              "An oil-water separator is an engineered wastewater treatment vessel utilizing oleophilic inclined plate coalescing media packs to accelerate gravitational separation of free hydrocarbons from stormwater, discharging effluent water containing less than 10 ppm hydrocarbons.",
            url: "https://www.metalproductsusa.com/oil-and-water-separator",
          },
          {
            "@type": "DefinedTerm",
            termCode: "INTERSTITIAL-SPACE",
            name: "Interstitial Space (Annular Space)",
            description:
              "The interstitial space is the hollow annular cavity between primary and secondary containment walls in a double-wall tank, plumbed with vacuum, pressure, or electronic sensors to detect leaks before product escapes into the environment.",
            url: "https://www.metalproductsusa.com/above-ground-tanks",
          },
          {
            "@type": "DefinedTerm",
            termCode: "TCEQ-CH334",
            name: "TCEQ Chapter 334",
            description:
              "TCEQ Title 30 Texas Administrative Code Chapter 334 regulates underground and aboveground storage tanks in Texas, mandating certified Stage I/II vapor recovery, continuous release detection monitoring, and direct filing of environmental compliance reports.",
            url: "https://www.metalproductsusa.com/resources",
          },
          {
            "@type": "DefinedTerm",
            termCode: "THIEF-HATCH",
            name: "Thief Hatch",
            description:
              "A thief hatch is a spring-loaded pressure-vacuum relief access door mounted atop oilfield production stock tanks, allowing manual fluid sampling (gauging) while preventing volatile vapor loss and atmospheric moisture ingress.",
            url: "https://www.metalproductsusa.com/oilfield-tanks-resources",
          },
          {
            "@type": "DefinedTerm",
            termCode: "NFPA-30",
            name: "NFPA 30 & 30A Codes",
            description:
              "NFPA 30 is the Flammable and Combustible Liquids Code, and NFPA 30A is the Motor Fuel Dispensing Facilities Code, both defining mandatory setback distances, emergency venting calculations, and spill control boundaries for fueling facilities.",
            url: "https://www.metalproductsusa.com/above-ground-tanks",
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.metalproductsusa.com/glossary#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is the difference between UL 142 and UL 2085 aboveground tanks?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "UL 142 specifies steel aboveground tanks for flammable and combustible liquids designed for standard atmospheric storage, whereas UL 2085 designates protected aboveground tanks featuring thermal insulation that provides a two-hour fire rating, ballistic resistance, and vehicle impact protection required by NFPA 30 and 30A.",
            },
          },
          {
            "@type": "Question",
            name: "What is the difference between Fireguard® and Flameshield® tanks?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Fireguard® tanks are UL 2085 listed and feature lightweight thermal insulation between double steel walls to limit internal temperature rise during a two-hour pool fire, whereas Flameshield® tanks are UL 142 fire-tested double-wall steel tanks providing 2-hour fire exposure protection without monolithic insulation.",
            },
          },
          {
            "@type": "Question",
            name: "When should an operator choose an AST over a UST?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Aboveground storage tanks (ASTs) are favored for lower installation and relocation costs, simplified visual SPCC inspections, and sites without excavation permits, whereas underground tanks (USTs) are preferred when surface space is constrained or local zoning prohibits aboveground fuel storage.",
            },
          },
          {
            "@type": "Question",
            name: "How does STI-P3 differ from ACT-100 underground tank protection?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "STI-P3® uses cathodic protection via sacrificial zinc anodes paired with dielectric coatings and nylon isolation bushings, while ACT-100® encapsulates the steel tank in a thick composite layer of fiberglass-reinforced plastic or polyurethane that prevents corrosive soil contact entirely.",
            },
          },
        ],
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.metalproductsusa.com/glossary",
        },
      },
    ],
  };

  return <SchemaMarkup id="glossary-schema" data={schema} />;
}
