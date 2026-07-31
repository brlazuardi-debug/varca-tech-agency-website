import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Varca Tech — Built to Last, Designed to Impress",
    template: "%s | Varca Tech",
  },
  description:
    "Varca Tech adalah agency pengembangan web, aplikasi mobile, dan solusi digital untuk startup, UMKM, dan korporasi. Built to Last, Designed to Impress.",
  metadataBase: new URL("https://varca.tech"),
  openGraph: {
    type: "website",
    locale: "id_ID",
    title: "Varca Tech — Built to Last, Designed to Impress",
    description:
      "Agency pengembangan web, aplikasi mobile, dan solusi digital. Built to Last, Designed to Impress.",
    siteName: "Varca Tech",
  },
  twitter: {
    card: "summary_large_image",
    title: "Varca Tech — Built to Last, Designed to Impress",
    description:
      "Agency pengembangan web, aplikasi mobile, dan solusi digital. Built to Last, Designed to Impress.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
