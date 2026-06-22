import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const sans = Jost({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://elunor.example"),
  title: {
    default: "ÉLUNOR · Fragrances for the night",
    template: "%s · ÉLUNOR",
  },
  description:
    "ÉLUNOR is a luxury perfume house composing deep, cinematic fragrances inspired by night, memory, and hidden emotion.",
  openGraph: {
    title: "ÉLUNOR · Fragrances for the night",
    description:
      "Deep, cinematic fragrances inspired by night, memory, and hidden emotion.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} dark`}>
      <body className="min-h-dvh bg-background text-foreground antialiased">
        {children}
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
