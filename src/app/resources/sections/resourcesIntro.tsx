"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen } from "lucide-react";

const ResourcesIntro: React.FC = () => {
  return (
    <section className="relative bg-[#f7f4f0] py-28 overflow-hidden">
      <style>{`
        .resi-display { font-family: var(--font-oswald), sans-serif; }
        .resi-serif   { font-family: var(--font-libre), serif; }
        .resi-mono    { font-family: var(--font-space-mono), monospace; }

        .resi-paper-grid {
          background-image:
            linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px);
          background-size: 52px 52px;
        }
      `}</style>

      <div className="absolute inset-0 resi-paper-grid pointer-events-none" />
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#c62931] opacity-[0.05] blur-[80px] pointer-events-none" />
      <div className="absolute top-0 left-16 bottom-0 w-px bg-gradient-to-b from-transparent via-black/[0.05] to-transparent pointer-events-none" />
      <div className="absolute top-0 right-16 bottom-0 w-px bg-gradient-to-b from-transparent via-black/[0.05] to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-16">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="max-w-4xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-6 h-px bg-[#c62931]" />
            <span className="resi-mono text-[#c62931] text-xs tracking-[0.45em] uppercase">
              Resources
            </span>
          </div>

          <h2 className="resi-display font-bold text-[#1a1a1a] uppercase leading-[0.92] text-[clamp(2.4rem,4.5vw,4rem)] mb-6">
            Product Information
            <br />
            <span className="text-[#c62931]">& Support</span>
          </h2>

          <p className="resi-serif italic text-[#999] text-base border-l-2 border-[#c62931]/40 pl-4 mb-10 max-w-lg leading-relaxed">
            &quot;Everything you need to plan, build, and maintain your tank
            systems.&quot;
          </p>

          <div className="resi-mono text-[#555] text-sm leading-8 space-y-5 max-w-3xl">
            <p>
              Explore our collection of downloadable resources designed to help
              you get the most out of your
              <span className="text-[#c62931] font-bold">
                {" "}
                Metal Products Company{" "}
              </span>
              solutions. From tank specifications and installation guides to
              safety sheets and certifications.
            </p>
            <p>
              Whether you’re a contractor, engineer, or operator, our resource
              library provides quick access to the technical documents and
              reference materials you need.
            </p>
            <div className="pt-2">
              <Link
                href="/glossary"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#c62931] hover:bg-[#a91f27] text-white resi-mono text-xs uppercase tracking-widest font-bold rounded-sm transition-all duration-300 shadow-[0_4px_16px_rgba(198,41,49,0.25)] hover:shadow-none"
              >
                <BookOpen className="w-4 h-4" />
                <span>Technical Glossary & Definitions</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ResourcesIntro;
