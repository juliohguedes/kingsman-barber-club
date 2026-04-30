import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";

import { siteConfig } from "@/constants/site";
import { Providers } from "./providers";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Barbearia premium em São Paulo`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.displayDescription,
  alternates: {
    canonical: "/",
  },
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  category: "Barbearia premium",
  creator: siteConfig.name,
  keywords: [
    "barbearia premium",
    "barbearia em São Paulo",
    "barbearia masculina",
    "corte masculino",
    "corte masculino premium",
    "barba",
    "barba completa",
    "agendamento WhatsApp",
    "Kingsman Barber Club",
  ],
  openGraph: {
    title: `${siteConfig.name} | ${siteConfig.displayHeadline}`,
    description: siteConfig.displayDescription,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - barbearia premium moderna`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.displayHeadline}`,
    description: siteConfig.displayDescription,
    images: ["/opengraph-image"],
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      className={`${manrope.variable} ${cormorant.variable} dark`}
      lang="pt-BR"
    >
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
