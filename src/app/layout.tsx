import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Vishwas B — SAP Consultant & Deep Learning Enthusiast",
  description:
    "Portfolio of Vishwas B — Senior Analyst & SAP Functional Consultant (PP / PM / S/4HANA) with expertise in Machine Learning, Deep Learning and Powertrain engineering.",
  keywords: [
    "Vishwas B",
    "SAP Consultant",
    "SAP PP",
    "SAP PM",
    "S/4HANA",
    "Deep Learning",
    "Machine Learning",
    "Portfolio",
  ],
  authors: [{ name: "Vishwas B" }],
  openGraph: {
    title: "Vishwas B — SAP Consultant & Deep Learning Enthusiast",
    description:
      "Senior Analyst & SAP Functional Consultant with a passion for AI and motorsport engineering.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="aurora" />
        <div className="grid-overlay" />
        {children}
      </body>
    </html>
  );
}
