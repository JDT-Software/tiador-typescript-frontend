import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE } from "@/lib/site";
import { localBusinessJsonLd } from "@/lib/structuredData";

// One family (see .ux-profile.md): Inter Tight for display, text and the
// small uppercase labels. Self-hosted by next/font, no font CDN request.
const sans = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-sans",
});

const title = "Tiador | Borehole drilling in South Africa";
const description =
  "Borehole drilling, surveys, maintenance, repairs, water quality testing and green energy water pumps across South Africa, from Mokopane, Limpopo. 23+ years of experience.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title,
  description,
  keywords: [
    "borehole drilling South Africa",
    "water borehole drilling",
    "borehole services Limpopo",
    "Mokopane drilling",
    "water survey services",
    "borehole maintenance",
    "borehole repairs",
    "green energy water pumps",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE.name,
    locale: "en_ZA",
    title,
    description,
    images: ["/images/og-image.png"],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/og-image.png"] },
  other: {
    "geo.region": "ZA-LP",
    "geo.placename": "Mokopane",
    "geo.position": `${SITE.geo.latitude};${SITE.geo.longitude}`,
    ICBM: `${SITE.geo.latitude}, ${SITE.geo.longitude}`,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA" className={sans.variable}>
      <body>
        <script
          type="application/ld+json"
          // Static, built from our own constants: no user input reaches this.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd()) }}
        />
        <a href="#top" className="skip-link">
          Skip to main content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
