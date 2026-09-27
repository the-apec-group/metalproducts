"use client";

import React from "react";
import { motion } from "framer-motion";
import Accordion from "@/components/accordionFaqs";

const faqs = [
  {
    question: "What can I expect when I request a quote?",
    answer:
      "When you request a quote, our engineering team delivers an itemized proposal including detailed tank dimensional drawings, capacity calculations, standard compliance certifications (UL, STI, EPA), projected fabrication lead times, and transparent freight delivery costs.",
  },
  {
    question: "Can you help with technical details or compliance requirements?",
    answer:
      "Yes. Our certified tank specialists provide hands-on technical guidance navigating UL 142 and 2085 standards, NFPA 30 and 30A flammable liquid codes, EPA SPCC spill compliance, and state environmental regulations to ensure your tank installation passes inspection without delays.",
  },
  {
    question: "Do you accommodate custom tank designs?",
    answer:
      "Yes. Our in-house design engineering department works directly with your mechanical plans, CAD drawings, and fluid specifications to customize tank dimensions, nozzle configurations, internal baffles, ladder platforms, and secondary containment structures for your exact job site.",
  },
  {
    question: "How soon will I get a response?",
    answer:
      "Inquiries submitted through our online portal or phone lines are reviewed by an engineer within 1 business day, with same-day emergency responses available for rapid-turnaround municipal replacements or urgent commercial fueling infrastructure quotes.",
  },
  {
    question: "Can I visit your facility?",
    answer:
      "Yes. Commercial contractors, engineers, and facility owners are welcome to tour our Suwanee, Georgia manufacturing plant to inspect automated welding bays, coating booths, and ongoing tank fabrication—simply contact our sales team to coordinate an appointment.",
  },
];

const FAQSectionContact: React.FC = () => {
  return (
    <section className="relative bg-[#111] py-28 overflow-hidden">
      <style>{`
        .faq-c-serif { font-family: var(--font-libre), serif; }
        .faq-c-mono  { font-family: var(--font-space-mono), monospace; }

        .faq-c-paper-grid {
          background-image:
            linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px);
          background-size: 52px 52px;
        }
      `}</style>

      {/* Paper grid bg */}
      <div className="absolute inset-0 faq-c-paper-grid pointer-events-none" />

      {/* Red glow blob */}
      <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-[#c62931] opacity-[0.08] blur-[80px] pointer-events-none" />

      {/* Vertical edge lines */}
      <div className="absolute top-0 left-16 bottom-0 w-px bg-gradient-to-b from-transparent via-white/[0.06] to-transparent pointer-events-none" />
      <div className="absolute top-0 right-16 bottom-0 w-px bg-gradient-to-b from-transparent via-white/[0.06] to-transparent pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true }}
        className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-16"
      >
        {/* Pull quote */}
        <p className="faq-c-serif italic text-white/40 text-sm max-w-[280px] leading-7 border-l-2 border-[#c62931]/40 pl-4 mb-10">
          &quot;Questions about contacting us? Find answers here.&quot;
        </p>

        <Accordion items={faqs} title="Contact FAQs" variant="dark" />
      </motion.div>
    </section>
  );
};

export default FAQSectionContact;
