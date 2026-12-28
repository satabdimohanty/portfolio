import type { Metadata } from "next";
import "./globals.css";
import SmoothScrollProvider from "../src/componets/smooth-scroll"

export const metadata: Metadata = {
  metadataBase: new URL("https://satabdi-dev.netlify.app"),
  alternates: {
    canonical: "/",
  },
  title: "Satabdi Mohanty | Software Engineer (React, Next.js, TypeScript & SharePoint SPFx)",
  description:
    "Portfolio of Satabdi Mohanty — Software Engineer specializing in Frontend & Full-Stack Web Development with React.js, Next.js, TypeScript, Node.js, Sanity CMS, and SharePoint Online (SPFx, PnP JS, SPHttpClient).",
  keywords: [
    "Satabdi Mohanty",
    "Satabdi Mohanty Portfolio",
    "Software Engineer",
    "Frontend & Full-Stack Web Development",
    "React.js Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Node.js Developer",
    "SharePoint Online Developer",
    "SPFx Developer",
    "PnP JS",
    "Sanity CMS"
  ],
  authors: [{ name: "Satabdi Mohanty" }],
  creator: "Satabdi Mohanty",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://satabdi-dev.netlify.app",
    title: "Satabdi Mohanty | Software Engineer (React, Next.js, TypeScript & SharePoint SPFx)",
    description:
      "Software Engineer specializing in React.js, Next.js, TypeScript, Node.js, Sanity CMS, and SharePoint Online (SPFx) web applications.",
    siteName: "Satabdi Mohanty Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Satabdi Mohanty | Software Engineer (React, Next.js, TypeScript & SharePoint SPFx)",
    description:
      "Software Engineer specializing in React.js, Next.js, TypeScript, Node.js, Sanity CMS, and SharePoint Online (SPFx) web applications.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "CBKqqECDJRj5OGKmASLx9E8oM6XET_LWY_4_mWL5A3k",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" style={{ colorScheme: "light" }}>
      <body className="min-h-full bg-[#f4f6f9] text-slate-700 font-sans">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}