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

export const metadata: Metadata = {
  title: "Andrii Positko — Software Developer",
  description:
    "Personal portfolio of Andrii Positko, a software developer specializing in React, Next.js, and TypeScript.",
  metadataBase: new URL("https://andrii-positko.dev"),
  openGraph: {
    title: "Andrii Positko — Software Developer",
    description:
      "Building scalable, accessible, and performant web applications with modern technologies.",
    type: "website",
    locale: "en_US",
    siteName: "Andrii Positko",
  },
  twitter: {
    card: "summary_large_image",
    title: "Andrii Positko — Software Developer",
    description:
      "Building scalable, accessible, and performant web applications with modern technologies.",
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    "theme-color": "#1f272d",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
