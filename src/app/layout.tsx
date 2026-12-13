import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yoseph Aderaw | Full-Stack & Mobile Software Engineer",
  description:
    "Full-Stack & Mobile Software Engineer at Haye Fintax. NestJS microservices, React Native, AI/ML, Kubernetes, Apache Pulsar — Addis Ababa, Ethiopia.",
  keywords: [
    "Yoseph Aderaw",
    "Full-Stack Software Engineer",
    "Mobile Software Engineer",
    "React Native",
    "NestJS",
    "React",
    "Next.js",
    "Node.js",
    "Haye Fintax",
    "Besew",
    "Ethiopia",
    "AI",
    "Microservices",
  ],
  authors: [{ name: "Yoseph Aderaw" }],
  openGraph: {
    title: "Yoseph Aderaw | Full-Stack & Mobile Software Engineer",
    description:
      "Building production-grade microservices, AI-powered platforms, and cross-platform mobile apps.",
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
