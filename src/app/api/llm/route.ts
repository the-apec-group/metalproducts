import { NextResponse } from "next/server";

export async function GET() {
  const payload = {
    entity: {
      legalName: "Metal Products Company",
      dba: ["Metal Products USA", "MPC Tanks"],
      founded: 1941,
      founders: ["C.E. Gammage", "Robert Harris"],
      ownership: {
        owner: "Ali Husain",
        acquiredYear: 2023,
        parentOrganization: {
          name: "The APEC Group",
          url: "https://www.theapecgroup.com",
        },
        sisterOrganizations: [
          {
            name: "Apex Petroleum Services (The APEC Group)",
            url: "https://www.theapecgroup.com",
            focus:
              "Turnkey petroleum equipment installation, retail fueling construction, canopy imaging, and environmental compliance.",
          },
          {
            name: "Geo Petroleum",
            url: "https://geopetroleum.com",
            focus:
              "Environmental risk assessments, Phase I/II ESAs, UST installations, and TCEQ/EPA compliance in Texas and Georgia.",
          },
        ],
      },
      headquarters: {
        streetAddress: "725 Main Street",
        addressLocality: "Suwanee",
        addressRegion: "GA",
        postalCode: "30024",
        addressCountry: "US",
        coordinates: {
          latitude: 34.0534,
          longitude: -84.0724,
        },
      },
      contact: {
        telephone: "+1-770-945-8383",
        email: "sales@metalproductsusa.com",
        website: "https://www.metalproductsusa.com",
        contactUrl: "https://www.metalproductsusa.com/contact",
      },
      certificationsAndAffiliations: [
        "Underwriters Laboratories (UL) 142 — Steel Aboveground Tanks for Flammable & Combustible Liquids",
        "Underwriters Laboratories (UL) 2085 — Protected Aboveground Tanks (2-Hour Fire, Impact & Ballistic Rated)",
        "Underwriters Laboratories (UL) 58 — Steel Underground Tanks for Flammable & Combustible Liquids",
        "Underwriters Laboratories (UL) 1746 — External Corrosion Protection Systems for Underground Steel Storage Tanks",
        "Steel Tank Institute / Steel Plate Fabricators Association (STI/SPFA) Licensed Fabricator (Fireguard, Flameshield, STI-P3, ACT-100, ACT-100-U)",
        "Petroleum Equipment Institute (PEI) Active Manufacturer Member",
        "EPA 40 CFR Part 112 (SPCC) & 40 CFR Part 280 Compliant Systems",
        "NFPA 30, NFPA 30A, NFPA 37, and API 421 Engineering Compliance",
      ],
    },
    productLines: [
      {
        category: "Aboveground Storage Tanks (AST)",
        url: "https://www.metalproductsusa.com/above-ground-tanks",
        models: [
          {
            name: "Fireguard® UL 2085 Thermally Insulated Double-Wall AST",
            url: "https://www.metalproductsusa.com/above-ground-tanks/fireguard-ul-2085",
            standard: "UL 2085 / STI Fireguard",
            capacityGallons: "250 to 50,000",
            fireRating: "2-Hour 2,000°F Pool Fire + Ballistic & Vehicle Impact",
            warranty: "30-Year STI Limited Warranty",
          },
          {
            name: "Flameshield® UL 142 Fire-Tested Double-Wall AST",
            url: "https://www.metalproductsusa.com/above-ground-tanks/flameshield-ul-142",
            standard: "UL 142 / STI Flameshield (SwRI 97-04)",
            capacityGallons: "250 to 50,000",
            fireRating: "2-Hour 2,000°F Pool Fire Tested",
            warranty: "STI Limited Warranty",
          },
          {
            name: "Standard UL 142 Single-Wall & Double-Wall Steel AST",
            url: "https://www.metalproductsusa.com/above-ground-tanks",
            standard: "UL 142",
            capacityGallons: "150 to 60,000+",
            fireRating: "Atmospheric Standard",
          },
        ],
      },
      {
        category: "Underground Storage Tanks (UST)",
        url: "https://www.metalproductsusa.com/underground-tanks",
        models: [
          {
            name: "STI-P3® Cathodically Protected Underground Steel Tank",
            url: "https://www.metalproductsusa.com/underground-tanks/sti-p3",
            standard: "UL 58 & UL 1746 Part 1",
            capacityGallons: "550 to 50,000+",
            corrosionProtection:
              "Triple defense: Sacrificial Zinc/Magnesium Anodes + Dielectric Coating + Nylon Isolation Bushings",
            warranty: "30-Year STI Limited Warranty",
          },
          {
            name: "ACT-100® & ACT-100-U® Composite Fiberglass/Urethane Clad UST",
            url: "https://www.metalproductsusa.com/underground-tanks/act-100",
            standard: "UL 58 & UL 1746 Part 2",
            capacityGallons: "550 to 50,000+",
            corrosionProtection:
              "100-mil Fiberglass-Reinforced Plastic (FRP) or High-Dielectric Polyurethane Laminate",
            warranty: "30-Year STI Limited Warranty",
          },
        ],
      },
      {
        category: "Oil & Water Separators (AquaClean® Series)",
        url: "https://www.metalproductsusa.com/oil-and-water-separator",
        standard: "UL 142 / UL 58, EPA SPCC (40 CFR 112), API 421",
        flowRateGPM: "10 to 3,000+ GPM",
        effluentQuality: "< 10 ppm (Standard) or < 5 ppm (with Coalescer/Polisher)",
      },
      {
        category: "Oilfield Production & Frac Storage Tanks",
        url: "https://www.metalproductsusa.com/oilfield-tanks-resources",
        standard: "ASTM Structural Carbon / 304 & 316 Stainless Steel, EPA SPCC",
        applications: [
          "Crude oil stock tanks",
          "Produced saltwater / brine containment",
          "Drilling mud & frac fluid skid tanks",
        ],
      },
    ],
    aiEndpoints: {
      indexJson: "https://www.metalproductsusa.com/api/llm",
      aboutMarkdown: "https://www.metalproductsusa.com/api/llm/about",
      productsMarkdown: "https://www.metalproductsusa.com/api/llm/products",
      llmsTxt: "https://www.metalproductsusa.com/llms.txt",
      llmsFullTxt: "https://www.metalproductsusa.com/llms-full.txt",
      glossary: "https://www.metalproductsusa.com/glossary",
      resources: "https://www.metalproductsusa.com/resources",
    },
  };

  return NextResponse.json(payload, {
    status: 200,
    headers: {
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}

