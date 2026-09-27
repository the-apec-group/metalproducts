"use client";

import React from "react";
import { motion } from "framer-motion";
import Accordion from "@/components/accordionFaqs";

const faqs = [
  {
    question: "When was Metal Products founded?",
    answer:
      "Metal Products Company was founded in 1941 in Georgia, initially fabricating specialized steel marine components for WWII Liberty Ships before dedicating its engineering and manufacturing operations to commercial petroleum and industrial liquid storage tanks.",
  },
  {
    question: "Who were the founders?",
    answer:
      "The company was established in 1941 by C.E. Gammage and Robert Harris, two Georgia Institute of Technology (Georgia Tech) engineering alumni whose metallurgical expertise and structural precision established our enduring manufacturing standards.",
  },
  {
    question: "What industries do you serve?",
    answer:
      "We engineer and fabricate storage systems for retail petroleum marketing, commercial aviation, agricultural bulk storage, chemical processing plants, municipal water facilities, emergency generator backup infrastructure, and federal government defense installations across the country.",
  },
  {
    question: "Where are your facilities located?",
    answer:
      "Our headquarters and primary heavy manufacturing plant is located at 725 Main Street in Suwanee, Georgia, occupying a multi-acre fabrication facility that has expanded repeatedly since 1978 to support high-capacity automated steel fabrication.",
  },
  {
    question: "Who owns the company today?",
    answer:
      "Since 2023, Metal Products Company has been owned and led by Ali Husain, who has modernized manufacturing lines, integrated advanced robotics, and expanded compliance testing capabilities while maintaining our 80-year legacy of American manufacturing excellence.",
  },
];

const FAQ_About: React.FC = () => {
  return (
    <section className="relative bg-[#f7f4f0] py-28 overflow-hidden">
      <style>{`
        .faq-about-serif { font-family: var(--font-libre), serif; }

        .faq-about-paper-grid {
          background-image:
            linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px);
          background-size: 52px 52px;
        }
      `}</style>

      {/* Linen paper grid bg */}
      <div className="absolute inset-0 faq-about-paper-grid pointer-events-none" />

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
        <p className="faq-about-serif italic text-[#888] text-sm max-w-[280px] leading-7 border-l-2 border-[#c62931]/30 pl-4 mb-10">
          &quot;Questions about our history and operations? Find answers
          here.&quot;
        </p>

        <Accordion items={faqs} title="About Us FAQs" />
      </motion.div>
    </section>
  );
};

export default FAQ_About;
