"use client";

import React from "react";
import { motion } from "framer-motion";
import Accordion from "@/components/accordionFaqs";

const faqs = [
  {
    question:
      "What makes underground storage tanks different from aboveground ones?",
    answer:
      "Underground storage tanks (USTs) are engineered to withstand subsurface soil overburden, hydrostatic groundwater pressure, and dynamic vehicular traffic loads, utilizing heavy-gauge steel construction, secondary containment walls, and specialized external corrosion protection systems.",
  },
  {
    question: "Are your tanks compliant with EPA regulations?",
    answer:
      "Yes. Our underground tanks are fabricated to UL 58 and Steel Tank Institute (STI) standards, incorporating 360-degree secondary containment, continuous vacuum interstitial monitoring, and EPA 40 CFR Part 280 compliant leak-prevention barriers for complete regulatory compliance.",
  },
  {
    question: "Can I get a custom-sized underground tank?",
    answer:
      "Yes. Metal Products Company manufactures custom USTs with capacities ranging up to 50,000+ gallons, featuring customized multi-compartment dividers for multi-grade fuel storage, specialized manway riser heights, and site-tailored hold-down anchor lug locations.",
  },
  {
    question: "What materials are they made from?",
    answer:
      "We manufacture underground tanks using high-strength carbon steel paired with advanced corrosion mitigation options, including dielectric polyurethane coatings with sacrificial zinc anodes (STI-P3®) or high-density FRP fiberglass composite cladding (ACT-100® and ACT-100-U®).",
  },
  {
    question: "How do I inspect or monitor the tank after installation?",
    answer:
      "Our underground tanks integrate interstitial monitoring access ports that accommodate electronic liquid sensors, dry vacuum pressure gauges, or hydrostatic brine level sensors, allowing continuous non-destructive interstitial testing directly from grade level.",
  },
  {
    question: "Do you ship nationwide?",
    answer:
      "Yes. All underground storage tanks are manufactured at our Suwanee, Georgia facility and shipped directly to fueling stations, commercial depots, and government facilities nationwide, coordinated with heavy-haul trailers and site crane operators.",
  },
];

const FAQ_Underground: React.FC = () => {
  return (
    <section className="relative bg-[#f7f4f0] py-28 overflow-hidden">
      <style>{`
        .ugf-serif { font-family: var(--font-libre), serif; }
        .ugf-mono  { font-family: var(--font-space-mono), monospace; }

        .ugf-paper-grid {
          background-image:
            linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px);
          background-size: 52px 52px;
        }
      `}</style>

      <div className="absolute inset-0 ugf-paper-grid pointer-events-none" />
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
        <p className="ugf-serif italic text-[#999] text-sm max-w-[280px] leading-7 border-l-2 border-[#c62931]/40 pl-4 mb-10">
          “Common questions about underground tanks.”
        </p>

        <Accordion items={faqs} title="Underground Tank FAQs" />
      </motion.div>
    </section>
  );
};

export default FAQ_Underground;
