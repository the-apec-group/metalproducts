"use client";

import React from "react";
import { motion } from "framer-motion";
import Accordion from "@/components/accordionFaqs";

const faqs = [
  {
    question: "Are your oilfield tanks safe for pressure use?",
    answer:
      "Yes. Our oilfield tanks are engineered with heavy-duty structural steel reinforcement, pressure-vacuum thief hatches, emergency vapor venting, and internal baffling to safely manage internal hydrostatic heads and volatile hydrocarbon vapors in remote extraction fields.",
  },
  {
    question: "Can these tanks withstand rough handling and transport?",
    answer:
      "Yes. We build oilfield tanks with reinforced structural skid bases, heavy-wall rolled steel shells, heavy-duty lifting lugs, and high-impact exterior epoxy primers engineered to withstand repeated field winching, rough oilfield transport, and aggressive saline soils.",
  },
  {
    question: "Are they compliant with environmental safety standards?",
    answer:
      "Yes. Our oilfield tanks integrate double-wall secondary containment or compatibility with certified steel containment berms, compliant thief hatches, and overfill prevention connections that fulfill EPA SPCC (40 CFR 112) and state oil and gas regulatory requirements.",
  },
  {
    question: "Can the tanks be customized for specific fluids or sizes?",
    answer:
      "Yes. We manufacture custom oilfield tanks tailored for crude oil stock, produced saltwater, drilling mud, frac fluids, and condensates, offering specialized internal baked phenolic or vinylester chemical linings resistant to H2S sour gas corrosion.",
  },
  {
    question: "What materials are used?",
    answer:
      "We utilize ASTM-certified structural carbon steel with options for 304 or 316 stainless steel, finished with multi-coat anti-corrosive industrial epoxy systems, exterior polyurethane weather coats, and optional polyurethane foam thermal insulation for freezing climates.",
  },
  {
    question: "Is there a nationwide delivery?",
    answer:
      "Yes. Metal Products Company distributes oilfield tanks across all major U.S. production basins—including the Permian, Eagle Ford, Bakken, and Marcellus regions—with heavy-haul trucking coordination and direct oilfield job site delivery across the nation.",
  },
];

const FAQ_OTR: React.FC = () => {
  return (
    <section className="relative bg-[#f7f4f0] py-28 overflow-hidden">
      <style>{`
        .otrfaq-serif { font-family: var(--font-libre), serif; }

        .otrfaq-paper-grid {
          background-image:
            linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px);
          background-size: 52px 52px;
        }
      `}</style>

      <div className="absolute inset-0 otrfaq-paper-grid pointer-events-none" />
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
        <p className="otrfaq-serif italic text-[#888] text-sm max-w-[280px] leading-7 border-l-2 border-[#c62931]/30 pl-4 mb-10">
          &quot;Common questions about our oilfield tanks.&quot;
        </p>

        <Accordion items={faqs} title="Oilfield Tank FAQs" />
      </motion.div>
    </section>
  );
};

export default FAQ_OTR;
