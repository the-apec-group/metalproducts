"use client";

import React, { useState, useId } from "react";
import { motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";

export interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  title?: string;
  defaultOpenIndex?: number | null;
  variant?: "light" | "dark";
}

const Accordion: React.FC<AccordionProps> = ({
  items,
  title,
  defaultOpenIndex = 0,
  variant = "light",
}) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(
    defaultOpenIndex,
  );
  const instanceId = useId();

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const isDark = variant === "dark";

  return (
    <div className="w-full">
      <style>{`
        .acc-display { font-family: var(--font-oswald), sans-serif; }
        .acc-serif   { font-family: var(--font-libre), serif; }
        .acc-mono    { font-family: var(--font-space-mono), monospace; }
      `}</style>

      {/* Section Title */}
      {title && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className={`mb-14 border-b pb-8 ${
            isDark ? "border-white/7" : "border-black/7"
          }`}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-5 h-px bg-[#c62931]" />
            <span className="acc-mono text-[#c62931] text-xs tracking-[0.45em] uppercase">
              FAQ
            </span>
          </div>
          <h2
            className={`acc-display font-bold uppercase leading-[0.92] text-[clamp(2rem,4vw,3.4rem)] ${
              isDark ? "text-white" : "text-[#1a1a1a]"
            }`}
          >
            {title}
          </h2>
        </motion.div>
      )}

      {/* FAQ Items */}
      <div className={`border-t ${isDark ? "border-white/8" : "border-black/8"}`}>
        {items.map((faq, index) => {
          const isActive = activeIndex === index;
          const buttonId = `${instanceId}-faq-btn-${index}`;
          const panelId = `${instanceId}-faq-panel-${index}`;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
              className={`border-b transition-colors duration-200 ${
                isDark ? "border-white/8" : "border-black/8"
              } ${
                isActive
                  ? isDark
                    ? "bg-white/3"
                    : "bg-white/70"
                  : isDark
                    ? "hover:bg-white/2"
                    : "hover:bg-white/40"
              }`}
            >
              {/* Question Row */}
              <button
                id={buttonId}
                type="button"
                aria-expanded={isActive}
                aria-controls={panelId}
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between gap-6 py-6 px-4 text-left cursor-pointer group"
              >
                <div className="flex items-baseline gap-5">
                  <span
                    className={`acc-mono text-xs tracking-widest shrink-0 transition-colors duration-200 ${
                      isActive
                        ? "text-[#c62931]"
                        : isDark
                          ? "text-white/60 group-hover:text-[#c62931]"
                          : "text-black/60 group-hover:text-[#c62931]"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`acc-display font-semibold uppercase tracking-wide text-base md:text-lg transition-colors duration-200 ${
                      isActive
                        ? "text-[#c62931]"
                        : isDark
                          ? "text-white group-hover:text-[#c62931]"
                          : "text-[#1a1a1a] group-hover:text-[#c62931]"
                    }`}
                  >
                    {faq.question}
                  </span>
                </div>

                {/* Icon */}
                <div
                  className={`shrink-0 w-7 h-7 flex items-center justify-center border transition-all duration-200 ${
                    isActive
                      ? "bg-[#c62931] border-[#c62931] text-white"
                      : isDark
                        ? "border-white/15 text-white/70 group-hover:border-[#c62931] group-hover:text-[#c62931]"
                        : "border-black/15 text-[#555] group-hover:border-[#c62931] group-hover:text-[#c62931]"
                  }`}
                >
                  {isActive ? (
                    <Minus className="w-3.5 h-3.5" />
                  ) : (
                    <Plus className="w-3.5 h-3.5" />
                  )}
                </div>
              </button>

              {/* Answer */}
              <motion.div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                initial={false}
                animate={{
                  height: isActive ? "auto" : 0,
                  opacity: isActive ? 1 : 0,
                }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="pl-14 pr-12 pb-6">
                  <div className="w-8 h-px bg-[#c62931]/40 mb-4" />
                  <p
                    className={`acc-mono text-xs leading-7 ${
                      isDark ? "text-white/80" : "text-[#4a4a4a]"
                    }`}
                  >
                    {faq.answer}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Accordion;
