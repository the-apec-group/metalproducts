import React from "react";
import { Metadata } from "next";
import GlossarySchema from "@/components/schema/GlossarySchema";
import GlossaryClient from "./sections/glossaryClient";

export const metadata: Metadata = {
  title: "Tank Manufacturing & Petroleum Technical Glossary | Metal Products Company",
  description:
    "Definitive engineering glossary and compliance dictionary covering UL 142, UL 2085, Fireguard®, Flameshield®, UST vs. AST, EPA SPCC, and STI standards.",
  keywords: [
    "UL 142 vs UL 2085",
    "Fireguard vs Flameshield",
    "AST vs UST tanks",
    "STI-P3 specification",
    "ACT-100 composite tanks",
    "EPA SPCC oil-water separator",
    "TCEQ Title 30 TAC Chapter 334",
    "aboveground storage tank definitions",
    "underground storage tank standards",
  ],
  robots: "index,follow",
  alternates: {
    canonical: "https://www.metalproductsusa.com/glossary",
  },
  openGraph: {
    title: "Tank Manufacturing & Petroleum Technical Glossary | Metal Products Company",
    description:
      "Definitive engineering glossary and compliance dictionary covering UL 142, UL 2085, Fireguard®, Flameshield®, UST vs. AST, EPA SPCC, and STI standards.",
    url: "https://www.metalproductsusa.com/glossary",
    siteName: "Metal Products Company",
    locale: "en_US",
    type: "website",
  },
};

export default function GlossaryPage() {
  return (
    <main>
      <GlossarySchema />
      <GlossaryClient />
    </main>
  );
}
