import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yoseph Aderaw | Full-Stack & Mobile Developer",
  description:
    "Full-Stack Developer & Mobile App Engineer based in Addis Ababa, Ethiopia. Specializing in React, Next.js, React Native, Node.js, and Express.",
  keywords: [
    "Yoseph Aderaw",
    "Full-Stack Developer",
    "Mobile App Developer",
    "React Native",
    "React",
    "Next.js",
    "Node.js",
    "Express",
    "Ethiopia",
  ],
  authors: [{ name: "Yoseph Aderaw" }],
  openGraph: {
    title: "Yoseph Aderaw | Full-Stack & Mobile Developer",
    description:
      "Building scalable web platforms, real-time apps, and cross-platform mobile experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
