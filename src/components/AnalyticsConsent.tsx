"use client";

import { useState, useEffect } from "react";
import Script from "next/script";

export default function AnalyticsConsent() {
  const [consentGiven, setConsentGiven] = useState<boolean | null>(null);

  useEffect(() => {
    // Check localStorage on mount
    const storedConsent = localStorage.getItem("cookieConsent");
    if (storedConsent === "true") {
      setConsentGiven(true);
    } else if (storedConsent === "false") {
      setConsentGiven(false);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookieConsent", "true");
    setConsentGiven(true);
  };

  const handleDecline = () => {
    localStorage.setItem("cookieConsent", "false");
    setConsentGiven(false);
  };

  return (
    <>
      {/* Cookie Consent Banner */}
      {consentGiven === null && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] z-[9999] p-6 px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-700 font-sans max-w-4xl">
            We use analytics cookies to understand website traffic and improve your experience. 
            By clicking &quot;Accept&quot;, you consent to our use of these tracking technologies.
          </p>
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={handleDecline}
              className="px-6 py-2 border border-gray-300 text-gray-700 text-xs font-semibold tracking-wider uppercase hover:bg-gray-50 transition-colors"
            >
              Decline
            </button>
            <button
              onClick={handleAccept}
              className="px-6 py-2 bg-[#a91f27] text-white text-xs font-semibold tracking-wider uppercase hover:bg-[#8a1920] transition-colors"
            >
              Accept
            </button>
          </div>
        </div>
      )}

      {/* Google Analytics Injection */}
      {consentGiven === true && (
        <>
          <Script
            strategy="afterInteractive"
            src="https://www.googletagmanager.com/gtag/js?id=G-5Y0YVX1DPN"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-5Y0YVX1DPN');
            `}
          </Script>
        </>
      )}
    </>
  );
}
