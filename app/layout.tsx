import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/lib/site";

const title = "Brave Gorkha Manpower Services | Nepal Manpower for Cyprus Jobs";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Brave Gorkha Manpower Services" },
  description: site.description,
  keywords: [
    "Brave Gorkha Manpower Services",
    "Manpower Agency in Kathmandu",
    "Nepal Manpower for Cyprus",
    "Cyprus Jobs from Nepal",
    "Nepalese Workers for Cyprus",
    "Hospitality Jobs in Cyprus",
    "Cook Jobs in Cyprus",
    "Waiter Jobs in Cyprus",
    "Housekeeping Jobs in Cyprus",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title,
    description: site.description,
    url: site.url,
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image", title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#3A1A12",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
