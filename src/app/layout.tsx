import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Open Haus — Tour Homes Without Signing Your Life Away",
  description:
    "Enter any listing address, choose a time, and get matched with a local licensed agent for a no-pressure showing. No buyer-agent contract required.",
  openGraph: {
    title: "Open Haus — Tour Homes Without Signing Your Life Away",
    description:
      "Enter any listing address, choose a time, and get matched with a local licensed agent for a no-pressure showing.",
    type: "website",
    siteName: "Open Haus",
  },
  twitter: {
    card: "summary_large_image",
    title: "Open Haus — Tour Homes Without Signing Your Life Away",
    description:
      "Request home showings without a buyer-agent contract. Get matched with a local licensed agent.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
