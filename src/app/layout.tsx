import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { StructuredData } from "@/components/StructuredData";
import { ThemeInitScript } from "@/components/ThemeInitScript";
import { ThemeProvider } from "@/components/ThemeProvider";
import { BRAND_NAME, PROFESSIONAL_DESIGNATION, getSiteUrl } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#101010" },
    { media: "(prefers-color-scheme: light)", color: "#F5F2EA" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${BRAND_NAME} | ${PROFESSIONAL_DESIGNATION}`,
    template: `%s | ${BRAND_NAME}`,
  },
  description:
    "Personal portfolio of Cliff Matunduri, Advocate of the High Court of Kenya. Practice focus across corporate governance, company secretarial services, Public Benefit Organizations compliance, data protection, and private dispute resolution.",
  keywords: [
    "Cliff Matunduri",
    "Cliff Matunduri Nyandusi",
    "Advocate of the High Court of Kenya",
    "Corporate Governance Kenya",
    "Private Mediation Family Business",
    "Public Benefit Organizations PBO Advisory",
    "Company Secretarial Services Kenya",
    "Data Protection Kenya",
  ],
  authors: [{ name: BRAND_NAME }],
  creator: BRAND_NAME,
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${cormorant.variable} ${manrope.variable}`}
    >
      <body className="min-h-screen flex flex-col font-sans antialiased">
        <ThemeInitScript />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-[var(--btn-primary-bg)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.16em] focus:text-[var(--btn-primary-text)]"
        >
          Skip to main content
        </a>
        <StructuredData />
        <ThemeProvider>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
