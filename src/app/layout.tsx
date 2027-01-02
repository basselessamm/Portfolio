import type { Metadata } from "next";
import "./globals.css";
import "./ledger.css";

export const metadata: Metadata = {
  title: "Bassel Essam · Web systems for shops",
  description:
    "Web systems for small businesses in Egypt: a gym desk, a clothing store, a phone shop's installment book, a car showroom.",
  keywords: [
    "Bassel Essam",
    "web systems",
    "POS",
    "installment management",
    "Egypt",
    "Laravel",
  ],
  openGraph: {
    title: "Bassel Essam · Web systems for shops",
    description:
      "A gym desk, a clothing store, a phone shop's installment book, a car showroom.",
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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;1,9..144,300;1,9..144,400&family=Inter+Tight:wght@300;400;500&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
