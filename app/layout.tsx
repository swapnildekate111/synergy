import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://swapnildekate.dev"
).replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Swapnil Dekate — Independent Software Engineer & Freelance Consultant",
  description:
    "Independent freelance software engineer helping growing businesses build client-owned web applications, mobile apps, analytics, AI solutions, and cloud infrastructure with zero vendor lock-in.",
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
    title: "Swapnil Dekate — Independent Software Engineer & Freelance Consultant",
    description:
      "Work directly with Swapnil Dekate to build client-owned web applications, mobile apps, analytics, AI solutions, and cloud infrastructure with zero vendor lock-in.",
    type: "website",
    siteName: "Swapnil Dekate",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "Swapnil Dekate — Independent Software Engineer & Freelance Consultant",
    description:
      "Work directly with Swapnil Dekate to build client-owned web applications, mobile apps, analytics, AI solutions, and cloud infrastructure with zero vendor lock-in.",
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
  name: "Swapnil Dekate",
  jobTitle: "Independent Software Engineer & Freelance Consultant",
  description:
    "Independent freelance software engineer building client-owned custom web applications, mobile apps, analytics, AI solutions, and cloud infrastructure with zero vendor lock-in.",
  url: siteUrl,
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
