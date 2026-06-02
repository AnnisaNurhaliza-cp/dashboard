import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BrightSpeak English Academy",
  description:
    "Landing page frontend untuk kursus Bahasa Inggris modern dengan program kids dan dewasa.",
  openGraph: {
    title: "BrightSpeak English Academy",
    description: "Speak with Confidence, Learn with Joy.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="font-sans">{children}</body>
    </html>
  );
}
