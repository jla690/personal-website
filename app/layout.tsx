import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const description =
  "Portfolio of Jason Li, a software developer based in Vancouver, Canada.";

export const metadata: Metadata = {
  title: "Jason Li | Portfolio",
  description,
  openGraph: {
    title: "Jason Li | Portfolio",
    description,
    type: "website",
    locale: "en_CA",
    siteName: "Jason Li",
  },
  twitter: {
    card: "summary",
    title: "Jason Li | Portfolio",
    description,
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
      data-theme="lofi"
      className={`${inter.variable} scroll-pt-16 motion-safe:scroll-smooth`}
    >
      <body className="bg-base-100 font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
