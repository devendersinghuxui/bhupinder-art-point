import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import ScrollReveal from "@/components/ScrollReveal";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://bhupinderartpoint.in"), // DUMMY domain
  title: {
    default: "Bhupinder Art Point | Hoardings, Sign Boards & Branding in Solan",
    template: "%s | Bhupinder Art Point",
  },
  description:
    "Design, printing and installation of hoardings, sign boards, glow boards, flex, vehicle and event branding. Based in Solan, Himachal Pradesh, working across India for 10+ years.",
  openGraph: {
    title: "Bhupinder Art Point",
    description: "Hoardings, sign boards & branding that get noticed. Solan, HP.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&family=Noto+Sans+Devanagari:wght@400;600&display=swap"
        />
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <Header />
          <main id="top">{children}</main>
          <Footer />
          <WhatsAppFab />
          <ScrollReveal />
        </ThemeProvider>
      </body>
    </html>
  );
}
