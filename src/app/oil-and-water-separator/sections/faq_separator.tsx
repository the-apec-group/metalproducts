"use client";

import React from "react";
import { motion } from "framer-motion";
import Accordion from "@/components/accordionFaqs";

const faqs = [
  {
    question: "What does an oil-water separator do?",
    answer:
      "An oil-water separator removes free oils, petroleum hydrocarbons, and suspended solids from industrial wastewater and stormwater runoff using Stokes' Law gravitational buoyancy separation and high-efficiency oleophilic coalescing media packs before safe environmental discharge.",
  },
  {
    question: "Are your separators EPA-compliant?",
    answer:
      "Yes. Our oil-water separators are engineered to achieve effluent hydrocarbon discharge concentrations of 5 to 10 ppm, satisfying EPA SPCC rule 40 CFR Part 112, Clean Water Act NPDES discharge permits, and municipal wastewater pre-treatment ordinances.",
  },
  {
    question: "Can you build a custom separator?",
    answer:
      "Yes. Metal Products Company custom-engineers oil-water separators tailored to your facility's peak storm runoff flow rates (GPM), specific influent hydrocarbon concentrations, gravity or pumped inlet configurations, and below-grade or aboveground operational layouts.",
  },
  {
    question: "What materials are used in construction?",
    answer:
      "Our oil-water separators are fabricated from heavy-gauge structural carbon steel or stainless steel, protected internally and externally with high-build chemical-resistant epoxy linings that resist petroleum acids, abrasive sand grit, and harsh wastewater chemicals.",
  },
  {
    question: "Do you ship nationwide?",
    answer:
      "Yes. Metal Products Company manufactures and ships oil-water separators nationwide, serving commercial fleet maintenance depots, military airports, railroad yards, utility substations, and industrial manufacturing facilities throughout all 50 states from our Suwanee plant.",
  },
  {
    question: "How often should it be maintained?",
    answer:
      "Routine visual inspections of sludge accumulation and oil layer thickness should be conducted monthly, while scheduled sludge pumping and coalescing media pack washdowns are typically performed semi-annually or quarterly depending on facility wastewater volumes.",
  },
];

const FAQ_Separator: React.FC = () => {
  return (
    <section className="relative bg-[#f7f4f0] py-28 overflow-hidden">
      <style>{`
        .sepf-serif { font-family: var(--font-libre), serif; }
        .sepf-mono  { font-family: var(--font-space-mono), monospace; }

        .sepf-paper-grid {
          background-image:
            linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px);
          background-size: 52px 52px;
        }
      `}</style>

      <div className="absolute inset-0 sepf-paper-grid pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#c62931] opacity-[0.05] blur-[80px] pointer-events-none" />
      <div className="absolute top-0 left-16 bottom-0 w-px bg-gradient-to-b from-transparent via-black/[0.05] to-transparent pointer-events-none" />
      <div className="absolute top-0 right-16 bottom-0 w-px bg-gradient-to-b from-transparent via-black/[0.05] to-transparent pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true }}
        className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-16"
      >
        <p className="sepf-serif italic text-[#999] text-sm max-w-[280px] leading-7 border-l-2 border-[#c62931]/40 pl-4 mb-10">
          “Common questions about oil-water separators.”
        </p>

        <Accordion items={faqs} title="Oil-Water Separator FAQs" />
      </motion.div>
    </section>
  );
};

export default FAQ_Separator;
