import type { Metadata, Viewport } from "next";
import { Rubik } from "next/font/google";
import "./globals.css";

const rubik = Rubik({
  variable: "--font-main",
  subsets: ["hebrew", "latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "NexaFlow | אוטומציה עסקית ופתרונות AI",
    template: "%s | NexaFlow",
  },

  description:
    "NexaFlow בונה פתרונות אוטומציה עסקית, סוכני AI ואינטגרציות בין מערכות כדי לחסוך זמן, לצמצם עבודה ידנית ולשפר את התפעול והמכירות.",

  keywords: [
    "אוטומציה עסקית",
    "פתרונות AI לעסקים",
    "סוכני AI",
    "אינטגרציות בין מערכות",
    "Monday",
    "Make",
    "n8n",
    "CRM",
    "WhatsApp automation",
    "NexaFlow",
  ],

  authors: [{ name: "NexaFlow" }],
  creator: "NexaFlow",
  publisher: "NexaFlow",

  alternates: {
    canonical: "/",
    languages: {
      "he-IL": "/",
      "en-US": "/",
    },
  },

  openGraph: {
    type: "website",
    locale: "he_IL",
    alternateLocale: ["en_US"],
    url: "/",
    siteName: "NexaFlow",
    title: "NexaFlow | אוטומציה עסקית ופתרונות AI",
    description:
      "מחברים מערכות, מצמצמים עבודה ידנית ובונים תהליכים חכמים שמאפשרים לעסק לצמוח.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "NexaFlow - Business Automation and AI Solutions",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "NexaFlow | אוטומציה עסקית ופתרונות AI",
    description: "פתרונות אוטומציה, סוכני AI ואינטגרציות מותאמות לעסקים.",
    images: ["/opengraph-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png" }],
  },

  category: "technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#287fca",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="he"
      dir="rtl"
      className={`${rubik.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white font-sans text-[#00182e]">
        {children}
      </body>
    </html>
  );
}
