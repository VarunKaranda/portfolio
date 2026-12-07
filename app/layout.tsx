import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Varun Karanda | Senior Frontend Engineer",
  description:
    "Senior Frontend Engineer with 5+ years of experience engineering high-performance, accessible web applications using React.js, JavaScript, and TypeScript. Core contributor to a state-scale platform serving 35M+ citizens with 150+ REST API integrations.",
  keywords: [
    "Senior Frontend Engineer",
    "Senior React Engineer",
    "React.js",
    "TypeScript",
    "JavaScript ES6+",
    "Redux-Saga",
    "State-Scale E-Governance",
    "Claude Code",
    "Google Antigravity",
    "AI-Assisted Development",
    "Kerala",
    "India",
  ],
  authors: [{ name: "Varun Karanda" }],
  openGraph: {
    title: "Varun Karanda | Senior Frontend Engineer",
    description:
      "5+ years engineering high-performance web applications with React.js, TypeScript, and AI-assisted workflows. 35M+ citizens supported.",
    type: "website",
    url: "https://portfolio-tau-inky-33.vercel.app/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#020617] text-slate-200 antialiased overflow-x-hidden selection:bg-blue-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
