import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_OG_DESCRIPTION,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "Swapnil Dekate",
    "freelance software engineer",
    "independent developer",
    "custom software development",
    "web application development",
    "mobile app development",
    "data analytics",
    "business intelligence",
    "DevOps",
    "cloud infrastructure",
    "SMB software",
    "IP sovereignty",
  ],
  openGraph: {
    title: SITE_TITLE,
    description: SITE_OG_DESCRIPTION,
    type: "website",
    siteName: SITE_NAME,
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_OG_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  jobTitle: "Independent Software Engineer & Freelance Consultant",
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  knowsAbout: [
    "Web Application Development",
    "Mobile App Development",
    "Data Analytics & Business Intelligence",
    "AI & Machine Learning Solutions",
    "DevOps & Cloud Infrastructure",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} antialiased scroll-smooth`}
    >
      <body className="min-h-screen bg-[#fafaf7] text-[#191a23] font-sans selection:bg-[#b9ff66] selection:text-[#191a23] overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
