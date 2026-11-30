import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Husam Ali — AI Software Engineer",
  description:
    "Husam Ali is an AI software engineer in Passau, Germany. I build tool-using agents, reliable full-stack systems and thoughtful Android products.",
  openGraph: {
    title: "Husam Ali — AI Software Engineer",
    description: "Building useful AI systems with the engineering to make them dependable.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
