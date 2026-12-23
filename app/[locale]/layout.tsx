import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { notFound } from "next/navigation";
import "./globals.css";
import { DiscourseScript } from "./discourse-script";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { locales, type Locale } from "@/i18n/config";
import Footer from "@/components/footer/Footer";
import { motionScript } from "@/lib/motion";
import en from "@/messages/en.json";

const geist = Geist({ subsets: ["latin"] });
const siteUrl = new URL("https://getaurora.dev");

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: "Aurora - The Linux-based ultimate workstation",
  description:
    "The ultimate productivity workstation, stable and streamlined for you.",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Aurora - The Linux-based ultimate workstation",
    description:
      "The ultimate productivity workstation, stable and streamlined for you.",
    siteName: "Aurora",
    images: [
      {
        url: "/art/wallpapers/wallpaper-11.png",
        width: 3840,
        height: 2160,
        alt: "Skywrecker - Aurora wallpaper",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aurora - The Linux-based ultimate workstation",
    description:
      "The ultimate productivity workstation, stable and streamlined for you.",
    images: ["/art/wallpapers/wallpaper-11.png"],
  },
  icons: {
    icon: "/aurora-logo.svg",
  },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  setRequestLocale(locale);

  // Sections a language has not translated yet show up in English.
  const messages = {
    ...en,
    ...(await import(`../../messages/${locale}.json`)).default,
  };

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body className={geist.className}>
        <DiscourseScript />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
