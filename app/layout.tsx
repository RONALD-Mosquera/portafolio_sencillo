import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { site, contact } from "@/lib/content";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const ogImage = {
  url: "/foto_ronald_pro.png",
  alt: "Ronald Mosquera, AI Engineer y técnico en redes corporativas",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  applicationName: site.shortName,
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: "/" },
  keywords: [
    "AI Engineer",
    "agentes de IA",
    "redes corporativas",
    "Linux",
    "ciberseguridad",
    "Python",
    "Django",
    "Docker",
    "soporte IT N2/N3",
    "Valencia",
  ],
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.shortName,
    locale: "es_ES",
    title: site.title,
    description: site.description,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [ogImage.url],
  },
};

export const viewport: Viewport = {
  themeColor: "#1E1C27",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: contact.email,
  jobTitle: "AI Engineer (Agentes) y Técnico en Redes Corporativas, Linux y Ciberseguridad",
  address: { "@type": "PostalAddress", addressLocality: "Valencia", addressCountry: "ES" },
  sameAs: [contact.linkedin, contact.github],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
