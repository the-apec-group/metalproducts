"use client";

import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const COOLDOWN_MS = 30_000;

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    message: "",
    gotcha: "",
  });

  const [status, setStatus] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const lastSubmittedAt = useRef<number>(0);
  const mountedAtRef = useRef<number>(0);

  if (mountedAtRef.current === 0 && typeof window !== "undefined") {
    mountedAtRef.current = Date.now();
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const now = Date.now();
    if (now - lastSubmittedAt.current < COOLDOWN_MS) {
      const waitSeconds = Math.ceil(
        (COOLDOWN_MS - (now - lastSubmittedAt.current)) / 1000,
      );
      setStatus(
        `Please wait ${waitSeconds}s before submitting another inquiry.`,
      );
      return;
    }

    setSubmitting(true);
    setStatus("Sending...");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          company: formData.company.trim(),
          message: formData.message.trim(),
          _gotcha: formData.gotcha.trim(),
          _jsToken: "mp-human-v1",
          _elapsedMs: Date.now() - (mountedAtRef.current || Date.now()),
        }),
      });

      if (response.ok) {
        lastSubmittedAt.current = Date.now();
        setStatus("Message sent successfully!");
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          company: "",
          message: "",
          gotcha: "",
        });
      } else {
        setStatus("Oops! Something went wrong.");
      }
    } catch {
      setStatus("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "cf-mono w-full bg-[#efefef] border border-black/10 px-4 py-3 text-xs text-[#1a1a1a] placeholder-[#595959] focus:outline-none focus:border-[#c62931] transition-colors duration-200";
  const labelClass =
    "cf-mono block text-[10px] tracking-widest uppercase text-[#595959] mb-2";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      className="w-full"
    >
      <style>{`
        .cf-display { font-family: var(--font-oswald), sans-serif; }
        .cf-mono    { font-family: var(--font-space-mono), monospace; }
      `}</style>

      {/* Form header */}
      <div className="mb-8 pb-6 border-b border-black/[0.08]">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-4 h-px bg-[#c62931]" />
          <span className="cf-mono text-[#c62931] text-[10px] tracking-[0.4em] uppercase">
            Inquiry Form
          </span>
        </div>
        <h3 className="cf-display font-bold uppercase text-[#1a1a1a] text-2xl">
          Send Us a Message
        </h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* First & Last Name */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="firstName" className={labelClass}>
              First Name *
            </label>
            <input
              id="firstName"
              type="text"
              name="firstName"
              autoComplete="given-name"
              maxLength={100}
              placeholder="John"
              value={formData.firstName}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="lastName" className={labelClass}>
              Last Name *
            </label>
            <input
              id="lastName"
              type="text"
              name="lastName"
              autoComplete="family-name"
              maxLength={100}
              placeholder="Doe"
              value={formData.lastName}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </div>
        </div>

        {/* Email & Phone */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="email" className={labelClass}>
              Email *
            </label>
            <input
              id="email"
              type="email"
              name="email"
              autoComplete="email"
              maxLength={100}
              placeholder="john.doe@example.com"
              value={formData.email}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="phone" className={labelClass}>
              Phone *
            </label>
            <input
              id="phone"
              type="tel"
              name="phone"
              autoComplete="tel"
              maxLength={30}
              placeholder="(555) 123-4567"
              value={formData.phone}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </div>
        </div>

        {/* Company */}
        <div>
          <label htmlFor="company" className={labelClass}>
            Company Name <span className="text-[#595959]">(Optional)</span>
          </label>
          <input
            id="company"
            type="text"
            name="company"
            autoComplete="organization"
            maxLength={100}
            placeholder="Your Company Inc."
            value={formData.company}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" className={labelClass}>
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            maxLength={2000}
            placeholder="Write your message here..."
            rows={4}
            value={formData.message}
            onChange={handleChange}
            required
            className={inputClass}
          />
        </div>

        {/* Honeypot */}
        <input
          type="text"
          name="gotcha"
          value={formData.gotcha}
          onChange={handleChange}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        {/* Submit */}
        <button
          type="submit"
          disabled={submitting}
          className="cf-mono w-full bg-[#c62931] hover:bg-[#a91f27] disabled:opacity-60 disabled:cursor-not-allowed text-white text-xs tracking-widest uppercase py-4 px-8 flex items-center justify-center gap-2 transition-colors duration-200 cursor-pointer"
        >
          {submitting ? "Sending..." : "Submit Inquiry"}
          <ArrowUpRight className="w-4 h-4" />
        </button>

        {/* Status */}
        {status && (
          <div
            role="status"
            aria-live="polite"
            className={`border-l-2 pl-4 py-1 ${
              status.includes("successfully")
                ? "border-green-600 text-green-700"
                : status === "Sending..."
                  ? "border-[#c62931] text-[#555]"
                  : "border-[#c62931] text-[#c62931]"
            }`}
          >
            <p className="cf-mono text-xs">{status}</p>
          </div>
        )}
      </form>
    </motion.div>
  );
};

export default ContactForm;
