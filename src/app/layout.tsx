import type { Metadata, Viewport } from "next";
import { Lora, Poppins } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ContactBar } from "@/components/contact-bar";
import { site } from "@/config/site";
import { JsonLd } from "@/components/json-ld";
import { homeSeo, pageMeta, siteGraph } from "@/lib/seo";

const lora = Lora({ variable: "--font-lora", subsets: ["latin"], display: "swap" });
const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });

// Defaults; every page sets its own title, description, canonical and social card through pageMeta().
const home = pageMeta({ ...homeSeo, path: "/", absoluteTitle: true });
export const metadata: Metadata = {
  ...home,
  metadataBase: new URL(site.url),
  title: { default: homeSeo.title, template: `%s | ${site.name}` },
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "Business consulting",
  formatDetection: { telephone: false, email: false, address: false },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 } },
};

export const viewport: Viewport = { themeColor: "#f7f3ea" };

// Marks the page as script-enabled before paint, so reveal effects never hide content without JavaScript.
const jsFlag = `document.documentElement.classList.add('js')`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={site.locale} className={`${lora.variable} ${poppins.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
        <JsonLd data={siteGraph()} />
      </head>
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <ContactBar />
      </body>
    </html>
  );
}
