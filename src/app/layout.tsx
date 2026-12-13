import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingActions from "@/components/layout/FloatingActions";
import Preloader from "@/components/layout/Preloader";
import SmoothScroll from "@/components/layout/SmoothScroll";
import { Toaster } from "sonner";
import { siteConfig } from "@/lib/data";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif-family",
  display: "swap",
});

const sans = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans-family",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.brandName} | Bareilly`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description:
    "Experience timeless luxury, bespoke suites, and warm hospitality at Hotel The Jass Grand in Bareilly, Uttar Pradesh.",
  icons: {
    icon: siteConfig.logo,
    apple: siteConfig.logo,
  },
  openGraph: {
    title: `${siteConfig.brandName} | Bareilly`,
    description:
      "Where thoughtful hospitality meets timeless elegance in Bareilly.",
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.brandName,
    images: [{ url: siteConfig.logo, alt: siteConfig.brandName }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="bg-ink text-cream font-sans antialiased">
        <MotionConfig reducedMotion="user">
          <Preloader />
          <SmoothScroll>
            <Navbar />
            <main id="main-content">{children}</main>
            <Footer />
          </SmoothScroll>
          <FloatingActions />
          <Toaster
            theme="dark"
            toastOptions={{
              style: {
                background: "#111111",
                border: "1px solid rgba(201, 169, 97, 0.45)",
                color: "#f5f0e6",
                borderRadius: "0px",
              },
            }}
          />
        </MotionConfig>
      </body>
    </html>
  );
}
