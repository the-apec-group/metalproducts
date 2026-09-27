"use client";
import SchemaMarkup from "./SchemaMarkup";

export default function ContactPageSchema() {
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
        description:
          "Metal Products Company — trusted U.S. manufacturer of aboveground, underground, and specialty tanks since 1941.",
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
        telephone: "+1-770-945-8383",
        email: "sales@metalproductsusa.com",
      },
      {
        "@type": "ContactPage",
        "@id": "https://www.metalproductsusa.com/contact#contactpage",
        url: "https://www.metalproductsusa.com/contact",
        name: "Contact Metal Products Company",
        description:
          "Contact Metal Products USA for custom tank manufacturing quotes, support, and expert guidance — Building Trust Since 1941.",
        mainEntity: { "@id": "https://www.metalproductsusa.com#organization" },
        inLanguage: "en-US",
      },
      {
        "@type": "ContactPoint",
        contactType: "Customer Support",
        telephone: "+1-770-945-8383",
        email: "sales@metalproductsusa.com",
        areaServed: { "@type": "Country", name: "United States" },
        availableLanguage: ["English"],
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.metalproductsusa.com/contact#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What can I expect when I request a quote?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "When you request a quote, our engineering team delivers an itemized proposal including detailed tank dimensional drawings, capacity calculations, standard compliance certifications (UL, STI, EPA), projected fabrication lead times, and transparent freight delivery costs.",
            },
          },
          {
            "@type": "Question",
            name: "Can you help with technical details or compliance requirements?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Our certified tank specialists provide hands-on technical guidance navigating UL 142 and 2085 standards, NFPA 30 and 30A flammable liquid codes, EPA SPCC spill compliance, and state environmental regulations to ensure your tank installation passes inspection without delays.",
            },
          },
          {
            "@type": "Question",
            name: "Do you accommodate custom tank designs?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Our in-house design engineering department works directly with your mechanical plans, CAD drawings, and fluid specifications to customize tank dimensions, nozzle configurations, internal baffles, ladder platforms, and secondary containment structures for your exact job site.",
            },
          },
          {
            "@type": "Question",
            name: "How soon will I get a response?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Inquiries submitted through our online portal or phone lines are reviewed by an engineer within 1 business day, with same-day emergency responses available for rapid-turnaround municipal replacements or urgent commercial fueling infrastructure quotes.",
            },
          },
          {
            "@type": "Question",
            name: "Can I visit your facility?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Commercial contractors, engineers, and facility owners are welcome to tour our Suwanee, Georgia manufacturing plant to inspect automated welding bays, coating booths, and ongoing tank fabrication—simply contact our sales team to coordinate an appointment.",
            },
          },
        ],
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.metalproductsusa.com/contact",
        },
      },
    ],
  };

  return <SchemaMarkup id="contact-page-schema" data={schema} />;
}
