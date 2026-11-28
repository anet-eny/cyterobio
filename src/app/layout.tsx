import type { Metadata } from "next";
import { IBM_Plex_Serif, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
  variable: "--font-outfit",
});

const ibmPlexSerif = IBM_Plex_Serif({
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
  variable: "--font-ibm-plex-serif",
});

export const metadata: Metadata = {
  title: "CyteroBio",
  description:
    "We shape proteins around what your research needs. Protein and enzyme engineering, in silico feasibility analysis and confidential contract research.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${ibmPlexSerif.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
