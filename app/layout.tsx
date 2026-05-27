import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NeuroScore — Credit Improvement Backed by Neuroscience",
  description:
    "India's first neuroscience-driven credit monitoring app. Track your CIBIL, CRIF, and Experian scores with zero hidden fees and behavioral insights that actually work.",
  keywords: [
    "credit score India",
    "CIBIL score",
    "credit monitoring",
    "neuroscience finance",
    "credit improvement",
    "behavioral finance",
    "NeuroScore",
  ],
  openGraph: {
    title: "NeuroScore — Credit Improvement Backed by Neuroscience",
    description:
      "Track, understand, and improve your credit score using behavioral neuroscience. No hidden fees. No anxiety.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
