import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hailemariam Eyayu | Full-Stack Developer",
  description:
    "Full-Stack Developer & Software Engineer based in Addis Ababa, Ethiopia. Specializing in Laravel, Flutter, and Next.js.",
  keywords: [
    "Hailemariam Eyayu",
    "Full-Stack Developer",
    "Software Engineer",
    "Laravel",
    "Flutter",
    "Next.js",
    "Ethiopia",
  ],
  authors: [{ name: "Hailemariam Eyayu" }],
  openGraph: {
    title: "Hailemariam Eyayu | Full-Stack Developer",
    description:
      "Passionate software engineer with 5+ years of experience building modern web and mobile applications.",
    type: "website",
    url: "https://hailemariameyayu.vercel.app",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
