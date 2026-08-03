import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="id" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                // Check localStorage first, default to light mode
                const stored = localStorage.getItem('varca-theme');
                const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                const theme = stored || (prefersDark ? 'dark' : 'light');
                if (theme === 'dark') {
                  document.documentElement.classList.add('dark');
                }
              })();
            `,
          }}
        />
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
