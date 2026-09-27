"use client";

import React from "react";
import { motion } from "framer-motion";
import Accordion from "@/components/accordionFaqs";

const faqs = [
  {
    question: "What makes above ground tanks different from underground ones?",
    answer:
      "Aboveground storage tanks (ASTs) are surface-installed storage systems governed by UL 142 and NFPA 30 standards, offering lower installation and inspection costs without site excavation, while underground tanks (USTs) maximize surface real estate and require corrosion-protected secondary containment.",
  },
  {
    question: "Are your tanks corrosion-resistant?",
    answer:
      "Yes. Our aboveground tanks feature grit-blasted commercial steel substrates coated with premium industrial epoxy primers and polyurethane topcoats, providing exceptional barrier protection against ultraviolet radiation, heavy rain, marine atmospheres, and harsh industrial chemical exposures.",
  },
  {
    question: "Can these tanks be customized?",
    answer:
      "Yes. We engineer custom aboveground tanks in horizontal or vertical configurations, cylindrical or rectangular geometries, with tailored nozzle orientations, internal bulkheads for multi-fuel compartmentation, and integrated spill containment skids to fit exact facility layouts.",
  },
  {
    question: "Are they secure and tamper-resistant?",
    answer:
      "Yes. Our aboveground tank designs incorporate lockable fill ports, emergency pressure-relief vents, anti-siphon valves, security manway covers, and optional tamper-resistant containment basin monitoring ports to safeguard stored fuel and fluids against unauthorized access and environmental leaks.",
  },
  {
    question: "How easy is maintenance?",
    answer:
      "Routine AST maintenance is simplified through ground-accessible interstitial leak detection ports, visual level sight gauges, flanged inspection manways, and dedicated water drain ports that allow visual EPA SPCC monthly compliance checks without specialized excavation equipment.",
  },
  {
    question: "Do you ship across the U.S.?",
    answer:
      "Yes. Metal Products Company ships manufactured aboveground tanks to commercial facilities, utility plants, and military installations throughout all 50 states, managing oversize highway route permits and carrier coordination from our Georgia fabrication headquarters.",
  },
];

const FAQ_AboveGround: React.FC = () => {
  return (
    <section className="relative bg-[#f7f4f0] py-28 overflow-hidden">
      <style>{`
        .agf-serif { font-family: var(--font-libre), serif; }
        .agf-mono  { font-family: var(--font-space-mono), monospace; }

        .agf-paper-grid {
          background-image:
            linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px);
          background-size: 52px 52px;
        }
      `}</style>

      {/* Paper grid bg */}
      <div className="absolute inset-0 agf-paper-grid pointer-events-none" />

      {/* Red glow blob */}
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#c62931] opacity-[0.05] blur-[80px] pointer-events-none" />

      {/* Vertical edge lines */}
      <div className="absolute top-0 left-16 bottom-0 w-px bg-gradient-to-b from-transparent via-black/[0.05] to-transparent pointer-events-none" />
      <div className="absolute top-0 right-16 bottom-0 w-px bg-gradient-to-b from-transparent via-black/[0.05] to-transparent pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true }}
        className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-16"
      >
        {/* Pull quote */}
        <p className="agf-serif italic text-[#999] text-sm max-w-[280px] leading-7 border-l-2 border-[#c62931]/40 pl-4 mb-10">
          “Common questions about above ground tanks.”
        </p>

        <Accordion items={faqs} title="Above Ground Tank FAQs" />
      </motion.div>
    </section>
  );
};

export default FAQ_AboveGround;
