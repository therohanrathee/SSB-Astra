import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import InteractiveRadarBackground from "@/components/InteractiveRadarBackground";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#0B0F0A",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "SSB Astra | Complete SSB Interview Preparation — OIR, PPDT, Psych, GTO & PIQ",
  description:
    "Prepare for Services Selection Board (SSB), AFSB, and NSB interviews. Understand the 5-day SSB selection process and practice OIR booklets, PPDT story writing, CSSS & OPAM tests, and PIQ review for NDA, CDS, and AFCAT.",
  keywords: [
    "SSB preparation",
    "SSB interview preparation",
    "Services Selection Board",
    "SSB 5 day process",
    "OIR test practice",
    "PPDT practice online",
    "SSB screening test",
    "TAT WAT SRT practice",
    "GTO tasks SSB",
    "SSB PIQ form",
    "NDA SSB preparation",
    "CDS SSB preparation",
    "AFCAT AFSB",
    "15 OLQs",
    "CSSS OPAM test",
  ],
  openGraph: {
    title: "SSB Astra | Complete SSB Interview Preparation Guide & Simulators",
    description:
      "Learn how the 5-day SSB process works and practice OIR reasoning, PPDT story writing, computerised CSSS/OPAM screening, and PIQ interview prep.",
    type: "website",
  },
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "SSB Astra",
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
      className={`${geistSans.variable} ${geistMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){
              try {
                var theme = localStorage.getItem('ssb-theme');
                if (theme === 'light') {
                  document.documentElement.classList.remove('dark');
                } else if (theme === 'dark') {
                  document.documentElement.classList.add('dark');
                }
              } catch (e) {}
            })();`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col selection:bg-amber-500/20 selection:text-amber-500">
        <InteractiveRadarBackground className="min-h-screen flex flex-col flex-1">
          {children}
        </InteractiveRadarBackground>
      </body>
    </html>
  );
}
