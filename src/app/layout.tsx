import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE = "https://c-tonneslan-portfolio.vercel.app";
const DESCRIPTION =
  "Charlie Tonneslan, a software engineer in Philadelphia building LLM applications (RAG, tool-calling agents, evals) and civic data tools for housing, transit, and city government. TypeScript, Go, and Python.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Charlie Tonneslan | Software Engineer, LLM apps and civic data",
    template: "%s | Charlie Tonneslan",
  },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Charlie Tonneslan | Software Engineer",
    description: DESCRIPTION,
    url: SITE,
    siteName: "Charlie Tonneslan",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Charlie Tonneslan | Software Engineer",
    description: DESCRIPTION,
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
        {children}
      </body>
    </html>
  );
}
