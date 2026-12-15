import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans/index.css";
import "@fontsource-variable/manrope/index.css";
import "@fontsource-variable/jetbrains-mono/index.css";
import "./globals.css";
import { domain, links } from "../config/site";
const title =
  "Astafofo — Independent Software Developer & Technology Researcher";
const description =
  "Discover Astafofo, an independent technology enthusiast exploring software engineering, reverse engineering, C++, Windows internals, binary analysis, and modern computing systems.";
export const metadata: Metadata = {
    verification: {
    google: "TpBVP8bhEGq4l3jzUbj-NVm_KECdGSOl8tTbEtikX1w",
  },
  title,
  description,
  alternates: { canonical: domain },
  openGraph: {
    title,
    description,
    url: domain,
    type: "website",
    images: domain ? [domain + "/chrome.webp"] : [],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: domain ? [domain + "/chrome.webp"] : [],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Astafofo",
              jobTitle: "Independent Software Developer",
              url: domain,
              sameAs: [links.GitHub, links["Dev.to"]].filter(Boolean),
            }).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
