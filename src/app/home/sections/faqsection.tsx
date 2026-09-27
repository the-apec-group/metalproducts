"use client";

import React from "react";
import { motion } from "framer-motion";
import Accordion from "@/components/accordionFaqs";

const faqs = [
  {
    question: "What types of tanks do you produce?",
    answer:
      "Metal Products Company manufactures steel aboveground storage tanks (UL 142, UL 2085 Fireguard®, Flameshield®), underground storage tanks (UL 58, STI-P3®, ACT-100®), EPA SPCC compliant oil-water separators, and heavy-duty oilfield stock tanks engineered for commercial, municipal, and industrial fuel storage applications.",
  },
  {
    question: "Can I get help selecting the right tank?",
    answer:
      "Yes. Our engineering team provides comprehensive design support by analyzing your chemical compatibility, containment volume, spatial footprint, and regulatory requirements (such as NFPA 30, EPA SPCC, or local fire codes) to deliver custom CAD drawings and certified manufacturing proposals.",
  },
  {
    question: "Do you support nationwide shipping and delivery?",
    answer:
      "Yes. All tanks are manufactured at our Suwanee, Georgia facility and shipped nationwide across the continental United States, coordinating freight logistics, oversize highway transport permits, and scheduled crane-unloading directly to your project job site.",
  },
  {
    question: "How long does a custom tank order take?",
    answer:
      "Typical fabrication lead time ranges from 6 to 12 weeks depending on tank capacity, geometry, steel plate availability, and required third-party certifications, with expedited production scheduling available for emergency municipal, utility, and industrial infrastructure replacements.",
  },
  {
    question: "Do you provide warranties or support post-sale?",
    answer:
      "Yes. Metal Products Company backs all manufactured tanks with standard multi-year structural and coating performance warranties, providing complete technical documentation, PE-stamped installation engineering support, and direct factory replacement parts backed by over 80 years of American fabrication experience.",
  },
];

const FAQSection: React.FC = () => {
  return (
    <section className="relative bg-[#f7f4f0] py-28 overflow-hidden">
      <style>{`
        .faq-section-serif { font-family: var(--font-libre), serif; }

        .faq-paper-grid {
          background-image:
            linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px);
          background-size: 52px 52px;
        }
      `}</style>

      {/* Linen paper grid bg */}
      <div className="absolute inset-0 faq-paper-grid pointer-events-none" />

      {/* Red glow blob */}
      <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-[#c62931] opacity-[0.05] blur-[80px] pointer-events-none" />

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
        <p className="faq-section-serif italic text-[#888] text-sm max-w-[280px] leading-7 border-l-2 border-[#c62931]/30 pl-4 mb-10">
          &quot;Have questions? We’ve got answers backed by 80+ years of
          expertise.&quot;
        </p>

        <Accordion items={faqs} title="Frequently Asked Questions" />
      </motion.div>
    </section>
  );
};

export default FAQSection;
