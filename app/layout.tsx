import type { Metadata } from "next";
import { Cormorant_Garamond, Be_Vietnam_Pro } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages, getTranslations } from "next-intl/server";
import "./globals.css";
import DocumentTranslator from "./components/DocumentTranslator";
import StructuredData from "./components/StructuredData";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "./lib/seo";

// Serif font — dùng cho tiêu đề lớn
const cormorant = Cormorant_Garamond({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

// Sans-serif — font chính của PHG Brand
const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-be-vietnam",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Metadata");
  return {
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,
    title: t("title"),
    description: t("description"),
    keywords: t("keywords"),
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    category: "Boutique Hospitality",
    manifest: "/manifest.webmanifest",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    openGraph: {
      title: t("title"),
      description: t("openGraph"),
      type: "website",
      siteName: SITE_NAME,
      url: SITE_URL,
      locale: (await getLocale()) === "en" ? "en_US" : "vi_VN",
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 2048,
          height: 1365,
          alt: t("title"),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: [DEFAULT_OG_IMAGE],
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
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${cormorant.variable} ${beVietnam.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <StructuredData />
        <NextIntlClientProvider messages={messages}>
          <DocumentTranslator />
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
