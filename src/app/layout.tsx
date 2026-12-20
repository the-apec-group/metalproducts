import "../styles/globals.css";
import {
  Raleway,
  Oswald,
  Space_Mono,
  Libre_Baskerville,
} from "next/font/google";
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import Header from "@/components/header";
import FooterNew from "@/components/footer";
import AnalyticsConsent from "@/components/AnalyticsConsent";

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-raleway",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-libre",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.metalproductsusa.com"),
  title: {
    default: "Metal Products Company | Custom Steel Tanks Since 1941",
    template: "%s",
  },
  description:
    "USA-made UL 142 and UL 2085 Fireguard aboveground tanks, UL 58 underground tanks, oil-water separators, and oilfield tanks built since 1941.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.metalproductsusa.com",
    siteName: "Metal Products Company",
    title: "Metal Products Company | Custom Steel Tanks Since 1941",
    description:
      "USA-made UL 142 and UL 2085 Fireguard aboveground tanks, UL 58 underground tanks, oil-water separators, and oilfield tanks built since 1941.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Metal Products Company | Custom Steel Tanks Since 1941",
    description:
      "USA-made UL 142 and UL 2085 Fireguard aboveground tanks, UL 58 underground tanks, oil-water separators, and oilfield tanks built since 1941.",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${raleway.variable} ${oswald.variable} ${spaceMono.variable} ${libreBaskerville.variable} text-gray-800`}
    >
      <head>
        <link rel="manifest" href="/site.webmanifest" />
        {/* Google Search Console */}
        <meta
          name="google-site-verification"
          content="ab17f-mm4AqpK64XXFbo8c1RFFRPUqDxVcIQ4YVOI80"
        />
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="LLM Index & Corporate Summary"
        />
        <link
          rel="alternate"
          type="text/plain"
          href="/llms-full.txt"
          title="LLM Complete Engineering & Product Knowledge Base"
        />
        <link
          rel="alternate"
          type="application/json"
          href="/api/llm"
          title="Structured Entity & Product Catalog JSON"
        />
      </head>
      <body className="min-h-screen bg-[#efefef]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10000] focus:px-5 focus:py-3 focus:bg-[#c62931] focus:text-white focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest focus:shadow-lg"
        >
          Skip to main content
        </a>
        <Header />
        {/* Render children */}
        <div className="max-w-[2560px] mx-auto">{children}</div>
        <FooterNew />
        {/* Google Analytics Cookie Consent */}
        <AnalyticsConsent />
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
