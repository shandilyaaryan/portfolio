import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { Mona_Sans } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { SiteHeader } from "@/components/site-header";
import { USER } from "@/data/user";
import "./globals.css";

const sans = Mona_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--font-mona", display: "swap" });

const title = "Aryan Shandilya, Full-Stack Engineer";
const description =
  "Full-stack engineer at Dataring, where I built a CRM and an ERP from the ground up. Try three projects right on the page.";

export const metadata: Metadata = {
  metadataBase: new URL(USER.website),
  title,
  description,
  openGraph: { title, description, url: "/", type: "website" },
  twitter: { card: "summary_large_image", creator: "@shandilyaaryan7" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" disableTransitionOnChange>
          <SiteHeader />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
