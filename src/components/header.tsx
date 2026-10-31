"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, ArrowUpRight } from "lucide-react";

const tankLinks = [
  { name: "UNDERGROUND TANKS", href: "/underground-tanks" },
  { name: "ABOVE GROUND TANKS", href: "/above-ground-tanks" },
  { name: "OIL & WATER SEPARATOR", href: "/oil-and-water-separator" },
  { name: "OILFIELD TANKS", href: "/oilfield-tanks-resources" },
];

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [tanksOpen, setTanksOpen] = useState(false);
  const [mobileTanksOpen, setMobileTanksOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const isTankActive = tankLinks.some((t) => pathname === t.href);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#111111]/95 backdrop-blur-md border-b border-white/8 py-3 shadow-[0_4px_32px_rgba(0,0,0,0.4)]"
          : "bg-linear-to-b from-black/75 via-black/40 to-transparent py-5"
      }`}
    >
      <style>{`
        .hdr-display { font-family: var(--font-oswald), sans-serif; }
        .hdr-mono    { font-family: var(--font-space-mono), monospace; }

        .hdr-link {
          position: relative;
        }
        .hdr-link::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 100%;
          height: 1.5px;
          background: #c62931;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.25s ease;
        }
        .hdr-link:hover::after,
        .hdr-link.active::after {
          transform: scaleX(1);
        }
      `}</style>

      {/* Top accent line when scrolled */}
      {isScrolled && (
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-linear-to-r from-[#c62931] via-[#c62931]/50 to-transparent" />
      )}

      <div className="max-w-[1440px] mx-auto flex justify-between items-center px-6 md:px-16">
        {/* Logo */}
        <Link href="/" className="shrink-0">
          <div className="relative h-14 w-36 md:h-16 md:w-44 transition-all duration-300">
            <Image
              src="/images/logos/Logo_MPC_NoColor.png"
              alt="Metal Products Company Logo"
              fill
              sizes="(max-width: 768px) 144px, 176px"
              className="object-contain"
              priority
            />
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8"
        >
          {/* Home */}
          <Link
            href="/"
            className={`hdr-link hdr-mono text-xs tracking-[0.2em] uppercase transition-colors duration-200 ${
              pathname === "/"
                ? "text-white active"
                : "text-white/75 hover:text-white"
            }`}
          >
            Home
          </Link>

          {/* Tanks Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setTanksOpen(true)}
            onMouseLeave={() => setTanksOpen(false)}
          >
            <button
              type="button"
              aria-expanded={tanksOpen}
              aria-haspopup="true"
              onClick={() => setTanksOpen((prev) => !prev)}
              className={`hdr-link hdr-mono flex items-center gap-1.5 text-xs tracking-[0.2em] uppercase transition-colors duration-200 cursor-pointer ${
                isTankActive || tanksOpen
                  ? "text-white active"
                  : "text-white/75 hover:text-white"
              }`}
            >
              Tanks
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  tanksOpen ? "rotate-180 text-[#c62931]" : ""
                }`}
              />
            </button>

            {/* Dropdown panel */}
            <div
              className={`absolute left-0 top-full pt-3 w-64 transition-all duration-200 ${
                tanksOpen
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 -translate-y-2 pointer-events-none"
              }`}
            >
              <div className="bg-[#111111] border border-white/10 border-t-2 border-t-[#c62931] shadow-[0_16px_48px_rgba(0,0,0,0.6)]">
                {tankLinks.map((sub, i) => {
                  const isActive = pathname === sub.href;
                  return (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      className={`group flex items-center justify-between px-5 py-3.5 border-b border-white/6 last:border-0 transition-colors duration-150 ${
                        isActive
                          ? "bg-[#c62931]/15 text-[#c62931]"
                          : "text-white/75 hover:bg-white/4 hover:text-white"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="hdr-mono text-[9px] text-white/50 tracking-widest">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="hdr-mono text-[10px] tracking-widest uppercase">
                          {sub.name}
                        </span>
                      </div>
                      <ArrowUpRight className="w-3 h-3 text-[#c62931] opacity-0 group-hover:opacity-100 transition-opacity duration-150 shrink-0" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Resources */}
          <Link
            href="/resources"
            className={`hdr-link hdr-mono text-xs tracking-[0.2em] uppercase transition-colors duration-200 ${
              pathname === "/resources"
                ? "text-white active"
                : "text-white/75 hover:text-white"
            }`}
          >
            Resources
          </Link>

          {/* Glossary */}
          <Link
            href="/glossary"
            className={`hdr-link hdr-mono text-xs tracking-[0.2em] uppercase transition-colors duration-200 ${
              pathname === "/glossary"
                ? "text-white active"
                : "text-white/75 hover:text-white"
            }`}
          >
            Glossary
          </Link>

          {/* About */}
          <Link
            href="/about"
            className={`hdr-link hdr-mono text-xs tracking-[0.2em] uppercase transition-colors duration-200 ${
              pathname === "/about"
                ? "text-white active"
                : "text-white/75 hover:text-white"
            }`}
          >
            About
          </Link>

          {/* Contact CTA button */}
          <Link
            href="/contact"
            className={`hdr-mono text-xs tracking-[0.2em] uppercase px-5 py-2.5 border transition-all duration-200 ${
              pathname === "/contact"
                ? "bg-[#c62931] border-[#c62931] text-white"
                : "border-[#c62931] text-white bg-[#c62931]/90 hover:bg-[#a91f27] hover:border-[#a91f27]"
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Mobile Hamburger — minimum 44x44px touch target (w-11 h-11) */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
          aria-expanded={isOpen}
          aria-controls="mobile-nav-menu"
          className="md:hidden flex flex-col justify-center items-center w-11 h-11 gap-1.5 cursor-pointer"
        >
          <span
            className={`block h-0.5 bg-white transition-all duration-300 ${
              isOpen ? "w-6 rotate-45 translate-y-2" : "w-6"
            }`}
          />
          <span
            className={`block h-0.5 bg-[#c62931] transition-all duration-300 ${
              isOpen ? "w-0 opacity-0" : "w-4 self-end"
            }`}
          />
          <span
            className={`block h-0.5 bg-white transition-all duration-300 ${
              isOpen ? "w-6 -rotate-45 -translate-y-2" : "w-6"
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile Navigation"
          className="md:hidden bg-[#111111] border-t border-white/8 border-b-2 border-b-[#c62931] px-6 py-6 flex flex-col gap-1"
        >
          {/* Home */}
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className={`hdr-mono text-xs tracking-[0.2em] uppercase py-3 border-b border-white/6 transition-colors ${
              pathname === "/"
                ? "text-[#c62931]"
                : "text-white/80 hover:text-white"
            }`}
          >
            Home
          </Link>

          {/* Tanks accordion */}
          <div className="border-b border-white/6">
            <button
              type="button"
              aria-expanded={mobileTanksOpen}
              aria-controls="mobile-tanks-submenu"
              onClick={() => setMobileTanksOpen(!mobileTanksOpen)}
              className={`hdr-mono w-full flex items-center justify-between text-xs tracking-[0.2em] uppercase py-3 transition-colors ${
                isTankActive ? "text-[#c62931]" : "text-white/80"
              }`}
            >
              <span>Tanks</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  mobileTanksOpen ? "rotate-180 text-[#c62931]" : ""
                }`}
              />
            </button>

            {mobileTanksOpen && (
              <div
                id="mobile-tanks-submenu"
                className="pl-4 pb-3 flex flex-col gap-1 border-l border-[#c62931]/40 mb-2"
              >
                {tankLinks.map((sub, i) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    onClick={() => setIsOpen(false)}
                    className={`hdr-mono flex items-center gap-3 text-[11px] tracking-widest uppercase py-2 transition-colors ${
                      pathname === sub.href
                        ? "text-[#c62931]"
                        : "text-white/75 hover:text-white"
                    }`}
                  >
                    <span className="text-white/50 text-[9px]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {sub.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Resources */}
          <Link
            href="/resources"
            onClick={() => setIsOpen(false)}
            className={`hdr-mono text-xs tracking-[0.2em] uppercase py-3 border-b border-white/6 transition-colors ${
              pathname === "/resources"
                ? "text-[#c62931]"
                : "text-white/80 hover:text-white"
            }`}
          >
            Resources
          </Link>

          {/* Glossary */}
          <Link
            href="/glossary"
            onClick={() => setIsOpen(false)}
            className={`hdr-mono text-xs tracking-[0.2em] uppercase py-3 border-b border-white/6 transition-colors ${
              pathname === "/glossary"
                ? "text-[#c62931]"
                : "text-white/80 hover:text-white"
            }`}
          >
            Glossary
          </Link>

          {/* About */}
          <Link
            href="/about"
            onClick={() => setIsOpen(false)}
            className={`hdr-mono text-xs tracking-[0.2em] uppercase py-3 border-b border-white/6 transition-colors ${
              pathname === "/about"
                ? "text-[#c62931]"
                : "text-white/80 hover:text-white"
            }`}
          >
            About
          </Link>

          {/* Contact */}
          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="hdr-mono text-xs tracking-[0.2em] uppercase mt-3 py-3 text-center bg-[#c62931] text-white hover:bg-[#a91f27] transition-colors"
          >
            Contact Us
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Header;
