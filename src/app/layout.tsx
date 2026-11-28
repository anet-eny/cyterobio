import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cytero Bio",
  description: "Protein design and engineering.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
