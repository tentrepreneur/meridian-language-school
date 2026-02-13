import type { Metadata } from "next";
import { Newsreader, Source_Sans_3 } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const bodyFont = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
});

const headingFont = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Meridian English Institute",
    template: "%s | Meridian English Institute",
  },
  description:
    "Premium digital brochure MVP for a high-end online English language school.",
  icons: {
    icon: "/brand/meridian-english-school-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${bodyFont.variable} ${headingFont.variable} antialiased`}>
        <div className="relative min-h-screen overflow-x-clip">
          <div className="pointer-events-none fixed inset-0 -z-20 bg-[radial-gradient(circle_at_14%_8%,rgba(45,79,109,0.16),transparent_48%),radial-gradient(circle_at_84%_14%,rgba(162,122,77,0.15),transparent_38%),linear-gradient(180deg,#f7f3ec_0%,#f2ece1_100%)]" />
          <div className="pointer-events-none fixed inset-0 -z-10 bg-[linear-gradient(to_right,rgba(30,52,74,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(30,52,74,0.03)_1px,transparent_1px)] bg-[size:44px_44px]" />

          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
