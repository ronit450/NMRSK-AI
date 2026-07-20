import type { Metadata } from "next";
import { Outfit, DM_Sans } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const siteUrl = "https://nmrsk.ai";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "NMRSK AI — Vision Intelligence for Real-World Decisions",
    template: "%s · NMRSK AI",
  },
  description:
    "NMRSK AI designs, builds, and deploys production-grade computer vision systems — object detection, multi-object tracking, OCR, and Sentinel satellite analytics — across logistics, agriculture, retail, and manufacturing.",
  keywords: [
    "computer vision",
    "object detection",
    "multi-object tracking",
    "satellite imagery AI",
    "Sentinel-1",
    "Sentinel-2",
    "YOLO",
    "computer vision consultancy",
  ],
  authors: [{ name: "Ronit Kumar" }],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "NMRSK AI",
    title: "NMRSK AI — Vision Intelligence for Real-World Decisions",
    description:
      "Production-grade computer vision systems that transform how organizations see, understand, and act on visual information.",
  },
  twitter: {
    card: "summary_large_image",
    title: "NMRSK AI — Vision Intelligence for Real-World Decisions",
    description:
      "Production-grade computer vision systems that transform how organizations see, understand, and act on visual information.",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: siteUrl },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "NMRSK AI",
  url: siteUrl,
  description:
    "Production-grade computer vision systems for logistics, agriculture, retail, manufacturing, and satellite intelligence.",
  founder: { "@type": "Person", name: "Ronit Kumar" },
  email: "ronitkataria450@gmail.com",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScrollProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
