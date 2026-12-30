import type { Metadata } from "next";
import { Poppins, Work_Sans } from "next/font/google";
import { ProductionGoogleAnalytics } from "@/components/analytics/ProductionGoogleAnalytics";
import { JsonLd } from "@/components/seo/JsonLd";
import { HtmlLang } from "@/components/ui/HtmlLang";
import { getContent } from "@/lib/content";
import { siteJsonLd } from "@/lib/seo/jsonld";
import { indexingRobots, siteConfig } from "@/lib/site";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-work-sans",
});

const content = getContent("en");

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: content.metadata.title,
    template: "%s",
  },
  description: content.metadata.description,
  robots: indexingRobots(),
  openGraph: {
    siteName: "Yourmind",
    type: "website",
    images: [{ url: "/images/film-cover.jpg", alt: "Yourmind — Turning ideas into impact" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${poppins.variable} ${workSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper text-ink">
        <JsonLd data={siteJsonLd()} />
        <HtmlLang />
        {children}
        <ProductionGoogleAnalytics />
      </body>
    </html>
  );
}
