import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ahmad Cahyadi Rahman | Full Stack Developer Portfolio",
  description:
    "Portfolio Ahmad Cahyadi Rahman - Full Stack Developer. Building Modern Web Experiences with Clean Code & Beautiful Design.",
  keywords: [
    "Ahmad Cahyadi Rahman",
    "Full Stack Developer",
    "Portfolio",
    "Next.js",
    "React",
    "TypeScript",
    "Web Developer",
    "Frontend Developer",
    "Backend Developer",
  ],
  authors: [{ name: "Ahmad Cahyadi Rahman" }],
  creator: "Ahmad Cahyadi Rahman",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://ahmadcahyadirahman.vercel.app",
    title: "Ahmad Cahyadi Rahman | Full Stack Developer Portfolio",
    description:
      "Building Modern Web Experiences with Clean Code & Beautiful Design.",
    siteName: "Ahmad Cahyadi Rahman Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahmad Cahyadi Rahman | Full Stack Developer Portfolio",
    description:
      "Building Modern Web Experiences with Clean Code & Beautiful Design.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
