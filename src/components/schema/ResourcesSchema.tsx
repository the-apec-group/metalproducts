import React from "react";
import SchemaMarkup from "./SchemaMarkup";

export default function ResourcesPageSchema() {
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
        telephone: "+1-770-945-8383",
        email: "sales@metalproductsusa.com",
      },
      {
        "@type": "CollectionPage",
        "@id": "https://www.metalproductsusa.com/resources#collectionpage",
        url: "https://www.metalproductsusa.com/resources",
        name: "Technical Tank Resources, Installation Manuals & Warranties",
        description:
          "Downloadable engineering specifications, UL 142 and UL 2085 installation instructions, STI-P3 and ELUTRON underground tank manuals, AquaClean oil-water separator checklists, and factory warranty documents.",
        isPartOf: { "@id": "https://www.metalproductsusa.com#website" },
        about: { "@id": "https://www.metalproductsusa.com#organization" },
        inLanguage: "en-US",
        mainEntity: {
          "@type": "ItemList",
          name: "Metal Products Company Engineering & Technical Documents",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              item: {
                "@type": "DigitalDocument",
                name: "UL 142 Aboveground Tank Installation Instructions",
                url: "https://www.metalproductsusa.com/pdfs/Installation_Instructions-R912.pdf",
                encodingFormat: "application/pdf",
              },
            },
            {
              "@type": "ListItem",
              position: 2,
              item: {
                "@type": "DigitalDocument",
                name: "Fireguard UL 2085 Insulated Aboveground Tank Brochure & Specifications",
                url: "https://www.metalproductsusa.com/pdfs/Fireguard_09_09.pdf",
                encodingFormat: "application/pdf",
              },
            },
            {
              "@type": "ListItem",
              position: 3,
              item: {
                "@type": "DigitalDocument",
                name: "Flameshield UL 142 Double-Wall Fire-Tested Tank Product Sheet",
                url: "https://www.metalproductsusa.com/pdfs/Flameshield_Product_Sheet.pdf",
                encodingFormat: "application/pdf",
              },
            },
            {
              "@type": "ListItem",
              position: 4,
              item: {
                "@type": "DigitalDocument",
                name: "UL 142 Double-Wall Steel Tank Engineering Flyer",
                url: "https://www.metalproductsusa.com/pdfs/AST-UL142-101424.pdf",
                encodingFormat: "application/pdf",
              },
            },
            {
              "@type": "ListItem",
              position: 5,
              item: {
                "@type": "DigitalDocument",
                name: "ELUTRON Underground Tank Installation Instructions",
                url: "https://www.metalproductsusa.com/pdfs/Elutron_Install_Instructions.pdf",
                encodingFormat: "application/pdf",
              },
            },
            {
              "@type": "ListItem",
              position: 6,
              item: {
                "@type": "DigitalDocument",
                name: "AquaClean Oil-Water Separator Operation & Maintenance Manual",
                url: "https://www.metalproductsusa.com/pdfs/AquaClean_O&M_Generic.pdf",
                encodingFormat: "application/pdf",
              },
            },
          ],
        },
      },
    ],
  };

  return <SchemaMarkup id="resources-page-schema" data={schema} />;
}

