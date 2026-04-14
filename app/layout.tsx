import type { Metadata } from "next";
import "./globals.css";

const baseUrl = "https://timestamp-converter.vercel.app";

export const metadata: Metadata = {
  title: "Unix Timestamp Converter — Epoch to Date, Date to Epoch | Free Online",
  description: "Convert Unix timestamps to human-readable dates and back. Free online Unix timestamp converter — milliseconds, seconds, ISO 8601, relative time. No signup.",
  keywords: ["unix timestamp converter", "epoch converter", "timestamp to date", "date to timestamp", "epoch time converter", "unix time", "javascript date converter"],
  openGraph: {
    title: "Unix Timestamp Converter — Epoch to Date, Date to Epoch",
    description: "Convert Unix timestamps (epoch) to readable dates and vice versa. Supports seconds, milliseconds, ISO 8601, and relative time display.",
    url: baseUrl,
    siteName: "Timestamp Converter",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Unix Timestamp Converter — Free Online",
    description: "Convert Unix epoch timestamps to dates instantly. No signup.",
  },
  alternates: {
    canonical: baseUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              "name": "Unix Timestamp Converter",
              "description": "Convert Unix timestamps (epoch) to human-readable dates and vice versa. Free, browser-based.",
              "url": baseUrl,
              "applicationCategory": "DeveloperApplication",
              "operatingSystem": "Any",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD"
              }
            })
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
