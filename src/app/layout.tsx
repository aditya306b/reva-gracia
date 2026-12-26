import type { Metadata, Viewport } from "next";
import { Lora, Poppins } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ContactBar } from "@/components/contact-bar";
import { site } from "@/config/site";

const lora = Lora({ variable: "--font-lora", subsets: ["latin"], display: "swap" });
const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });

const defaultTitle = `${site.name} | Growth advice for founder and family-led businesses`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: defaultTitle, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: ["growth consultant", "fractional CMO", "family business consulting", "Bhopal", "Indore"],
  openGraph: { type: "website", siteName: site.name, title: defaultTitle, description: site.description, locale: "en_IN" },
  twitter: { card: "summary_large_image", title: defaultTitle, description: site.description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#f7f3ea" };

// Marks the page as script-enabled before paint, so reveal effects never hide content without JavaScript.
const jsFlag = `document.documentElement.classList.add('js')`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  const org = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    slogan: site.tagline,
    description: site.description,
    url: site.url,
    areaServed: ["Bhopal", "Indore", "India"],
    founder: { "@type": "Person", name: site.founder.name },
  };
  return (
    <html lang={site.lang} className={`${lora.variable} ${poppins.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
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
