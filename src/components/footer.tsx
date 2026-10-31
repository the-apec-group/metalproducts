"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Phone, Mail, MapPin } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Underground Tanks", href: "/underground-tanks" },
  { name: "Above Ground Tanks", href: "/above-ground-tanks" },
  { name: "Oil & Water Separator", href: "/oil-and-water-separator" },
  { name: "Oilfield Tanks", href: "/oilfield-tanks-resources" },
  { name: "Resources", href: "/resources" },
  { name: "Technical Glossary", href: "/glossary" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#111111] text-white overflow-hidden">
      <style>{`
        .ft-display { font-family: var(--font-oswald), sans-serif; }
        .ft-serif   { font-family: var(--font-libre), serif; }
        .ft-mono    { font-family: var(--font-space-mono), monospace; }

        .ft-grid {
          background-image:
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
          background-size: 52px 52px;
        }
      `}</style>

      {/* Grid bg */}
      <div className="absolute inset-0 ft-grid pointer-events-none" />

      {/* Top red accent bar */}
      <div className="h-[2px] w-full bg-linear-to-r from-[#c62931] via-[#c62931]/50 to-transparent" />

      {/* Red glow */}
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#c62931] opacity-[0.06] blur-[90px] pointer-events-none" />

      {/* Vertical edge lines */}
      <div className="absolute top-0 left-16 bottom-0 w-px bg-linear-to-b from-transparent via-white/5 to-transparent pointer-events-none" />
      <div className="absolute top-0 right-16 bottom-0 w-px bg-linear-to-b from-transparent via-white/5 to-transparent pointer-events-none" />

      {/* Main Content */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-16 pt-20 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/[0.07]">
          {/* Col 1: Logo + tagline + badges */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <div className="relative h-20 w-44 mb-6">
                <Image
                  src="/images/logos/Logo_MPC_NoColor.png"
                  alt="Metal Products Company Logo"
                  fill
                  sizes="176px"
                  className="object-contain object-left"
                />
              </div>

              <p className="ft-serif italic text-white/75 text-sm leading-7 max-w-xs mb-6">
                &quot;Precision. Durability. Innovation. Building the backbone
                of America’s fuel and industrial infrastructure since
                1941.&quot;
              </p>

              {/* Stat pills */}
              <div className="flex gap-6">
                <div className="border-l-2 border-[#c62931] pl-3">
                  <div className="ft-display text-white text-xl font-bold">
                    80+
                  </div>
                  <div className="ft-mono text-white/70 text-[9px] tracking-widest uppercase mt-0.5">
                    Yrs Experience
                  </div>
                </div>
                <div className="border-l-2 border-white/20 pl-3">
                  <div className="ft-display text-white text-xl font-bold">
                    100%
                  </div>
                  <div className="ft-mono text-white/70 text-[9px] tracking-widest uppercase mt-0.5">
                    American Made
                  </div>
                </div>
                <div className="border-l-2 border-white/20 pl-3">
                  <div className="ft-display text-white text-xl font-bold">
                    1941
                  </div>
                  <div className="ft-mono text-white/70 text-[9px] tracking-widest uppercase mt-0.5">
                    Est. Georgia
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-4 h-px bg-[#c62931]" />
              <span className="ft-mono text-[#c62931] text-[10px] tracking-[0.4em] uppercase">
                Navigation
              </span>
            </div>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group ft-mono text-xs text-white/75 hover:text-white tracking-wider uppercase flex items-center gap-2 transition-colors duration-150"
                  >
                    <span className="w-2 h-px bg-[#c62931] opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact Info */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-4 h-px bg-[#c62931]" />
              <span className="ft-mono text-[#c62931] text-[10px] tracking-[0.4em] uppercase">
                Contact Us
              </span>
            </div>

            <div className="space-y-5">
              {/* Phone */}
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 border border-[#c62931]/40 flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-3.5 h-3.5 text-[#c62931]" />
                </div>
                <div>
                  <div className="ft-mono text-[9px] text-white/70 tracking-widest uppercase mb-0.5">
                    Phone
                  </div>
                  <a
                    href="tel:7709458383"
                    className="ft-mono text-xs text-white/85 hover:text-[#c62931] transition-colors"
                  >
                    770-945-8383
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 border border-[#c62931]/40 flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="w-3.5 h-3.5 text-[#c62931]" />
                </div>
                <div>
                  <div className="ft-mono text-[9px] text-white/70 tracking-widest uppercase mb-0.5">
                    Email
                  </div>
                  <a
                    href="mailto:sales@metalproductsusa.com"
                    className="ft-mono text-xs text-white/85 hover:text-[#c62931] transition-colors break-all"
                  >
                    sales@metalproductsusa.com
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 border border-[#c62931]/40 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-[#c62931]" />
                </div>
                <div>
                  <div className="ft-mono text-[9px] text-white/70 tracking-widest uppercase mb-0.5">
                    Address
                  </div>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=725+Main+St,+Suwanee,+GA+30024"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ft-mono text-xs text-white/85 hover:text-[#c62931] transition-colors inline-flex items-center gap-1"
                  >
                    725 Main Street, Suwanee, GA 30024
                    <ArrowUpRight className="w-3 h-3 shrink-0" />
                  </a>
                </div>
              </div>

              {/* CTA button */}
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="ft-mono inline-flex items-center gap-2 text-xs tracking-widest uppercase px-6 py-3 bg-[#c62931] hover:bg-[#a91f27] text-white transition-colors duration-200"
                >
                  Request a Quote
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Industry Affiliations & Corporate Network Bar */}
        <div className="pt-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-xs text-white/75 border-b border-white/[0.07] pb-10">
          <div className="space-y-1.5">
            <div className="ft-mono text-[10px] text-[#c62931] tracking-[0.3em] uppercase">
              Certifications & Industry Memberships
            </div>
            <p className="ft-mono text-[11px] text-white/75 leading-relaxed">
              Licensed Fabricator:{" "}
              <a
                href="https://steeltank.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/90 hover:text-[#c62931] underline underline-offset-4 transition-colors"
              >
                Steel Tank Institute (STI/SPFA)
              </a>{" "}
              (Fireguard®, Flameshield®, STI-P3®, ACT-100®) • Active Member:{" "}
              <a
                href="https://www.pei.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/90 hover:text-[#c62931] underline underline-offset-4 transition-colors"
              >
                Petroleum Equipment Institute (PEI)
              </a>{" "}
              • UL 142, UL 2085, UL 58 & UL 1746 Listed
            </p>
          </div>

          <div className="space-y-1.5 md:text-right shrink-0">
            <div className="ft-mono text-[10px] text-[#c62931] tracking-[0.3em] uppercase">
              Corporate Network
            </div>
            <p className="ft-mono text-[11px] text-white/75">
              Affiliated with{" "}
              <a
                href="https://www.theapecgroup.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/90 hover:text-[#c62931] underline underline-offset-4 transition-colors"
              >
                The APEC Group
              </a>{" "}
              &{" "}
              <a
                href="https://geopetroleum.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/90 hover:text-[#c62931] underline underline-offset-4 transition-colors"
              >
                Geo Petroleum
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="relative z-10 bg-[#0a0a0a] border-t border-white/6 py-5 px-6 md:px-16">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <span className="ft-mono text-[10px] text-white/70 tracking-wider">
            © {new Date().getFullYear()} Metal Products Company (dba Metal Products USA). All Rights Reserved.
          </span>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="ft-mono text-[10px] text-white/70 hover:text-[#c62931] tracking-wider uppercase transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-white/30">·</span>
            <Link
              href="/terms-of-use"
              className="ft-mono text-[10px] text-white/70 hover:text-[#c62931] tracking-wider uppercase transition-colors"
            >
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
