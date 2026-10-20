"use client";

import { useState } from "react";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);
  const [botField, setBotField] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(false);

    // Spam mitigation: If honeypot is filled, simulate success and abort
    if (botField) {
      setSubmitted(true);
      return;
    }

    try {
      const response = await fetch("https://formspree.io/f/xovwoppj", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    }
  };

  return (
    <>
      <style>{`
        .cf-mono { font-family: var(--font-space-mono), monospace; }
        .cf-display { font-family: var(--font-oswald), sans-serif; }

        .cf-input {
          border-bottom: 1px solid rgba(0,0,0,0.15);
          transition: border-color 0.3s;
        }
        .cf-input:focus {
          border-color: #c62931;
        }

        .cf-btn {
          background: #a91f27;
          color: #fff;
          font-family: var(--font-space-mono), monospace;
          font-size: 11px;
          letter-spacing: 0.4em;
          text-transform: uppercase;
          padding: 14px 32px;
          transition: background 0.3s;
        }
        .cf-btn:hover { background: #8a1920; }
      `}</style>

      <form onSubmit={handleSubmit} className="space-y-6 mt-4">
        {/* Honeypot Field */}
        <div style={{ display: "none" }} aria-hidden="true">
          <label htmlFor="bot-field">Don&apos;t fill this out if you&apos;re human:</label>
          <input
            type="text"
            id="bot-field"
            name="bot-field"
            value={botField}
            onChange={(e) => setBotField(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
        <div>
          <label htmlFor="name" className="cf-mono text-[#a91f27] text-[10px] tracking-widest uppercase block mb-2">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="cf-mono cf-input w-full bg-transparent outline-hidden py-3 text-[#1a1a1a] text-sm placeholder-[#999]"
            required
          />
        </div>
        <div>
          <label htmlFor="email" className="cf-mono text-[#a91f27] text-[10px] tracking-widest uppercase block mb-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="cf-mono cf-input w-full bg-transparent outline-hidden py-3 text-[#1a1a1a] text-sm placeholder-[#999]"
            required
          />
        </div>
        <div>
          <label htmlFor="phone" className="cf-mono text-[#a91f27] text-[10px] tracking-widest uppercase block mb-2">
            Phone
          </label>
          <input
            type="text"
            id="phone"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="cf-mono cf-input w-full bg-transparent outline-hidden py-3 text-[#1a1a1a] text-sm placeholder-[#999]"
          />
        </div>
        <div>
          <label htmlFor="message" className="cf-mono text-[#a91f27] text-[10px] tracking-widest uppercase block mb-2">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            rows={4}
            className="cf-mono cf-input w-full bg-transparent outline-hidden py-3 text-[#1a1a1a] text-sm placeholder-[#999] resize-none"
            required
          />
        </div>
        <button type="submit" className="cf-btn">
          Submit
        </button>

        {submitted && (
          <p role="alert" aria-live="polite" className="cf-mono mt-4 text-green-700 text-sm">
            Thank you! Message sent.
          </p>
        )}
        {error && (
          <p role="alert" aria-live="polite" className="cf-mono mt-4 text-[#a91f27] text-sm">
            Something went wrong. Please try again.
          </p>
        )}
      </form>
    </>
  );
}
